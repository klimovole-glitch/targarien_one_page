#!/bin/sh
set -eu
cd "$(dirname "$0")"
URL="http://localhost:8000"
printf 'Сайт: %s\nОстановка: Ctrl+C\n' "$URL"
( sleep 1; if command -v open >/dev/null 2>&1; then open "$URL"; elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$URL"; fi ) >/dev/null 2>&1 &
if command -v python3 >/dev/null 2>&1; then
  exec python3 -m http.server 8000
elif command -v python >/dev/null 2>&1; then
  exec python -m http.server 8000
else
  echo 'Не найден Python 3 или Python.' >&2
  exit 1
fi
