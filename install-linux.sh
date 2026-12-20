#!/bin/bash

# Vivaldi Auto-Patch Installer for Arch Linux
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$SCRIPT_DIR" || exit 1

INSTALL_DIR="$HOME/.local/share/vivaldi-patch"
HOOK_DIR="/etc/pacman.d/hooks"
HOOK_FILE="vivaldi-patch.hook"

echo "--- Встановлення автоматичного патчера Vivaldi ---"

# 1. Створення папки в домівці
mkdir -p "$INSTALL_DIR"
echo "Створено директорію: $INSTALL_DIR"

# 2. Копіювання файлів
if [ -f "dist/custom.js" ]; then
    cp "dist/custom.js" "$INSTALL_DIR/"
    echo "Актуальний custom.js скопійовано у $INSTALL_DIR"
else
    echo "Помилка: dist/custom.js не знайдено! Спочатку запустіть 'npm run build'."
    exit 1
fi

if [ -f "dist/svb-folder.html" ]; then
    cp "dist/svb-folder.html" "$INSTALL_DIR/"
    echo "Актуальний svb-folder.html скопійовано у $INSTALL_DIR"
fi

# Створюємо автономний скрипт патчування в папці встановлення
cat << 'EOF' > "$INSTALL_DIR/patch.sh"
#!/bin/bash
# Цей скрипт автоматично підключає мод до всіх встановлених версій Vivaldi (stable, snapshot тощо)
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
SCRIPT_PATH="$DIR/custom.js"
FOLDER_HTML_PATH="$DIR/svb-folder.html"

patch_vivaldi_dir() {
    local vivaldi_res_dir="$1"
    local window_html="$vivaldi_res_dir/window.html"
    local custom_js_dest="$vivaldi_res_dir/custom.js"
    local folder_html_dest="$vivaldi_res_dir/svb-folder.html"

    [ -f "$window_html" ] || return 0

    # Перевіряємо чи потрібно оновити файл custom.js
    if [ ! -f "$custom_js_dest" ] || ! cmp -s "$SCRIPT_PATH" "$custom_js_dest"; then
        cp "$SCRIPT_PATH" "$custom_js_dest"
        echo "Файл custom.js оновлено у $vivaldi_res_dir."
    fi

    if [ -f "$FOLDER_HTML_PATH" ]; then
        if [ ! -f "$folder_html_dest" ] || ! cmp -s "$FOLDER_HTML_PATH" "$folder_html_dest"; then
            cp "$FOLDER_HTML_PATH" "$folder_html_dest"
            echo "Файл svb-folder.html оновлено у $vivaldi_res_dir."
        fi
    fi

    # Патчимо window.html якщо підключення відсутнє
    if ! grep -q "custom.js" "$window_html"; then
        sed -i 's/<\/body>/<script src="custom.js"><\/script><\/body>/' "$window_html"
        echo "window.html патчовано у $vivaldi_res_dir: додано підключення custom.js"
    fi
}

shopt -s nullglob
for vivaldi_res_dir in /opt/vivaldi*/resources/vivaldi; do
    patch_vivaldi_dir "$vivaldi_res_dir"
done
EOF

chmod +x "$INSTALL_DIR/patch.sh"
echo "Скрипт патчування створено/оновлено: $INSTALL_DIR/patch.sh"

# 3. Створення та встановлення хука
echo "Налаштування Pacman Hook..."

cat << EOF > "$HOOK_FILE"
[Trigger]
Operation = Install
Operation = Upgrade
Type = Package
Target = vivaldi
Target = vivaldi-snapshot

[Action]
Description = Автоматичне патчування Vivaldi (Tree Style Tabs)...
When = PostTransaction
Exec = /usr/bin/bash "$INSTALL_DIR/patch.sh"
EOF

# Встановлюємо хук та ОДРАЗУ застосовуємо патч
if [ "$EUID" -ne 0 ]; then
    echo "Запитую права sudo для встановлення хука та негайного застосування змін..."
    sudo mkdir -p "$HOOK_DIR"
    sudo cp "$HOOK_FILE" "$HOOK_DIR/"
    rm "$HOOK_FILE"
    # Запускаємо патч негайно
    sudo "$INSTALL_DIR/patch.sh"
else
    mkdir -p "$HOOK_DIR"
    cp "$HOOK_FILE" "$HOOK_DIR/"
    rm "$HOOK_FILE"
    # Запускаємо патч негайно
    "$INSTALL_DIR/patch.sh"
fi

echo "--- Встановлення завершено успішно! ---"
echo "1. Новий код збережено у вашій домівці."
echo "2. Зміни вже застосовані до поточної версії Vivaldi."
echo "3. Pacman Hook активний — оновлення браузера більше не страшні."
