#!/usr/bin/env bash

# Vivaldi Mod Uninstaller for Arch Linux
set -euo pipefail

HOOK_FILE="/etc/pacman.d/hooks/vivaldi-patch.hook"
KEEP_LOCAL_FILES="false"

print_usage() {
  cat <<'EOF'
Remove the Vivaldi Tree Style Tabs mod and Arch Linux auto-patcher.

Usage:
  ./uninstall-linux.sh [--keep-files] [-h|--help]

Options:
  --keep-files   Keep ~/.local/share/vivaldi-patch (only unpatch Vivaldi and remove the pacman hook)
  -h, --help     Show this help
EOF
}

for arg in "$@"; do
  case "$arg" in
    --keep-files)
      KEEP_LOCAL_FILES="true"
      ;;
    -h|--help)
      print_usage
      exit 0
      ;;
    *)
      echo "Unknown option: $arg" >&2
      print_usage >&2
      exit 1
      ;;
  esac
done

resolve_user_home() {
  if [[ "$EUID" -eq 0 && -n "${SUDO_USER:-}" && "${SUDO_USER}" != "root" ]]; then
    local sudo_home=""
    sudo_home="$(getent passwd "$SUDO_USER" | cut -d: -f6 || true)"
    if [[ -n "$sudo_home" ]]; then
      printf '%s\n' "$sudo_home"
      return
    fi
  fi
  printf '%s\n' "$HOME"
}

TARGET_HOME="$(resolve_user_home)"
INSTALL_DIR="${VIVALDI_PATCH_INSTALL_DIR:-$TARGET_HOME/.local/share/vivaldi-patch}"
VIVALDI_GLOB_ROOT="${VIVALDI_OPT_GLOB_ROOT:-/opt}"
HOOK_PATH="${VIVALDI_PATCH_HOOK_FILE:-$HOOK_FILE}"

run_priv_for_path() {
  local target_path="$1"
  shift
  local check_path="$target_path"
  if [[ ! -e "$check_path" ]]; then
    check_path="$(dirname "$target_path")"
  fi
  if [[ "$EUID" -ne 0 && ! -w "$check_path" ]]; then
    sudo "$@"
  else
    "$@"
  fi
}

unpatch_vivaldi_dir() {
  local vivaldi_res_dir="$1"
  local window_html="$vivaldi_res_dir/window.html"
  local window_html_bak="$vivaldi_res_dir/window.html.bak"
  local custom_js_dest="$vivaldi_res_dir/custom.js"
  local folder_html_dest="$vivaldi_res_dir/svb-folder.html"
  local touched="false"

  [[ -f "$window_html" ]] || return 0

  if [[ -f "$window_html_bak" ]]; then
    echo "Restoring window.html from backup in $vivaldi_res_dir..."
    run_priv_for_path "$window_html" mv "$window_html_bak" "$window_html"
    touched="true"
  elif grep -q 'custom\.js' "$window_html"; then
    echo "Removing custom.js script tag from $window_html..."
    run_priv_for_path "$window_html" sed -i -E 's/[[:space:]]*<script[^>]*src="custom\.js"[^>]*><\/script>//g' "$window_html"
    if grep -q 'custom\.js' "$window_html"; then
      echo "Error: failed to remove custom.js reference from $window_html" >&2
      exit 1
    fi
    touched="true"
  fi

  if [[ -f "$custom_js_dest" ]]; then
    echo "Removing $custom_js_dest..."
    run_priv_for_path "$custom_js_dest" rm -f "$custom_js_dest"
    touched="true"
  fi

  if [[ -f "$folder_html_dest" ]]; then
    echo "Removing $folder_html_dest..."
    run_priv_for_path "$folder_html_dest" rm -f "$folder_html_dest"
    touched="true"
  fi

  if [[ "$touched" == "true" ]]; then
    echo "Unpatched $vivaldi_res_dir."
  fi
}

echo "--- Видалення Vivaldi Tree Style Tabs ---"

shopt -s nullglob
FOUND_VIVALDI="false"
for vivaldi_res_dir in "$VIVALDI_GLOB_ROOT"/vivaldi*/resources/vivaldi; do
  if [[ -f "$vivaldi_res_dir/window.html" ]]; then
    FOUND_VIVALDI="true"
    unpatch_vivaldi_dir "$vivaldi_res_dir"
  fi
done
shopt -u nullglob

if [[ "$FOUND_VIVALDI" == "false" ]]; then
  echo "Не знайдено встановлених версій Vivaldi у $VIVALDI_GLOB_ROOT/vivaldi*/resources/vivaldi."
fi

if [[ -f "$HOOK_PATH" ]]; then
  echo "Видалення Pacman Hook: $HOOK_PATH..."
  run_priv_for_path "$HOOK_PATH" rm -f "$HOOK_PATH"
fi

if [[ "$KEEP_LOCAL_FILES" == "false" && -d "$INSTALL_DIR" ]]; then
  echo "Видалення локальних файлів патчера: $INSTALL_DIR..."
  rm -rf "$INSTALL_DIR"
fi

echo "--- Видалення завершено. Перезапустіть Vivaldi, якщо він запущений. ---"
