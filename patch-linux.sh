#!/bin/bash

# Vivaldi Patcher for Arch Linux
# Get the directory where the script is located
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
SCRIPT_PATH="$DIR/dist/custom.js"
FOLDER_HTML_PATH="$DIR/dist/svb-folder.html"

# Check if script is run with sudo
if [ "$EUID" -ne 0 ]; then 
  echo "Будь ласка, запустіть скрипт через sudo: sudo $0"
  exit 1
fi

patch_vivaldi_dir() {
  local vivaldi_res_dir="$1"
  local window_html="$vivaldi_res_dir/window.html"
  local custom_js_dest="$vivaldi_res_dir/custom.js"
  local folder_html_dest="$vivaldi_res_dir/svb-folder.html"

  [ -f "$window_html" ] || return 1

  # Copy custom.js to the resources folder
  if [ -f "$SCRIPT_PATH" ]; then
    cp "$SCRIPT_PATH" "$custom_js_dest"
    echo "Файл custom.js скопійовано до $custom_js_dest"
  else
    echo "Попередження: Файл dist/custom.js не знайдено. Переконайтеся, що ви зібрали проект (npm run build)."
  fi

  if [ -f "$FOLDER_HTML_PATH" ]; then
    cp "$FOLDER_HTML_PATH" "$folder_html_dest"
    echo "Файл svb-folder.html скопійовано до $folder_html_dest"
  fi

  # Patch window.html if not already patched
  if grep -q "custom.js" "$window_html"; then
    echo "window.html у $vivaldi_res_dir вже містить підключення custom.js"
  else
    # Add script tag before </body>
    sed -i 's/<\/body>/<script src="custom.js"><\/script><\/body>/' "$window_html"
    echo "Скрипт успішно підключено у $window_html"
  fi

  return 0
}

shopt -s nullglob
FOUND=0
for vivaldi_res_dir in /opt/vivaldi*/resources/vivaldi; do
  if patch_vivaldi_dir "$vivaldi_res_dir"; then
    FOUND=1
  fi
done

if [ "$FOUND" -eq 0 ]; then
  echo "Помилка: Не знайдено жодної інсталяції Vivaldi (/opt/vivaldi*/resources/vivaldi/window.html)."
  exit 1
fi
