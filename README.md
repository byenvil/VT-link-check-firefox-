# VT Link Checker (Firefox)

Firefox-расширение для проверки ссылок через **VirusTotal API v3**.

## Возможности
- ПКМ по ссылке → **Проверить ссылку в VirusTotal**
- На текущей странице появляется toast с прогрессом и результатом
- Кнопка **Открыть отчёт** ведёт на VirusTotal GUI

## Установка (для теста)
1. Открой Firefox: `about:debugging#/runtime/this-firefox`
2. Нажми **Load Temporary Add-on…**
3. Выбери файл `manifest.json` из папки расширения

## Настройка API Key
1. Получи ключ на сайте VirusTotal
2. Открой Options у расширения
3. Вставь ключ и сохрани

## Примечание
На некоторых страницах (about:, addons.mozilla.org и т.п.) toast может не показываться — это ограничение браузера.
