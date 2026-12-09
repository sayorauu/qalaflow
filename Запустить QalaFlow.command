#!/bin/bash
# Двойной щелчок по этому файлу запускает сайт QalaFlow и открывает его в браузере.
# ИИ-помощник работает прямо в браузере посетителя, отдельно его запускать не нужно.
cd "$(dirname "$0")" || exit 1
SITE="http://localhost:8000"

echo "QalaFlow — запуск"

if curl -s -m 1 "$SITE/api/reviews" >/dev/null 2>&1; then
  echo "Сайт уже работает, открываю $SITE"
  open "$SITE"
  exit 0
fi

(sleep 2; open "$SITE") &
echo "Сайт: $SITE  (чтобы остановить, закройте это окно или нажмите Ctrl+C)"
exec python3 server.py
