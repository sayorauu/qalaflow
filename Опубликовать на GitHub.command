#!/bin/bash
# Отправляет сайт QalaFlow на GitHub. После подключения Render каждая отправка сама обновляет сайт в интернете.
# Первый раз спросит токен GitHub и сохранит его в «Связке ключей» Mac; дальше отправляет без вопросов.
cd "$(dirname "$0")" || exit 1
REPO="qalaflow"

echo ""
echo "QalaFlow → GitHub"
echo ""

# Новые изменения, если есть, сохраняем в git
if [ -n "$(git status --porcelain)" ]; then
  git add -A && git commit -q -m "Обновление сайта $(date '+%Y-%m-%d %H:%M')" && echo "Сохранила изменения."
fi

# Если всё уже настроено — просто отправляем
if git remote get-url origin >/dev/null 2>&1 && git push -q origin main 2>/dev/null; then
  echo "ГОТОВО! Изменения отправлены: $(git remote get-url origin | sed 's/\.git$//')"
  echo "Render обновит сайт сам примерно через 2–4 минуты."
  echo ""; read -n 1 -s -r -p "Нажмите любую клавишу, чтобы закрыть окно"; exit 0
fi

echo "Нужен токен GitHub (только в первый раз)."
echo "Как получить: github.com → аватар → Settings → Developer settings → Personal access tokens →"
echo "Tokens (classic) → Generate new token (classic) → поставьте галочку «repo» → Generate token."
echo ""
# Сначала берём ключ из буфера обмена: достаточно его скопировать
TOKEN="$(pbpaste 2>/dev/null | tr -d '[:space:]')"
case "$TOKEN" in
  ghp_*|github_pat_*) echo "Нашла ключ в буфере обмена: ${TOKEN:0:7}…${TOKEN: -3}" ;;
  *)
    echo "В буфере обмена ключа нет. Скопируйте ключ на странице GitHub и нажмите здесь Enter."
    read -r _
    TOKEN="$(pbpaste 2>/dev/null | tr -d '[:space:]')"
    ;;
esac
case "$TOKEN" in
  ghp_*|github_pat_*) ;;
  *) echo "Это не похоже на токен: он начинается с ghp_ или github_pat_"; read -n 1 -s -r -p "Нажмите любую клавишу"; exit 1 ;;
esac

LOGIN="$(curl -s -H "Authorization: token $TOKEN" https://api.github.com/user | python3 -c 'import sys,json; print(json.load(sys.stdin).get("login",""))' 2>/dev/null)"
if [ -z "$LOGIN" ]; then
  echo "GitHub не принял токен. Создайте новый (с галочкой «repo») и запустите этот файл снова."
  read -n 1 -s -r -p "Нажмите любую клавишу"; exit 1
fi
echo "Аккаунт GitHub: $LOGIN"

CODE="$(curl -s -o /dev/null -w '%{http_code}' -H "Authorization: token $TOKEN" "https://api.github.com/repos/$LOGIN/$REPO")"
if [ "$CODE" = "404" ]; then
  echo "Создаю репозиторий ${LOGIN}/${REPO}…"
  CODE="$(curl -s -o /dev/null -w '%{http_code}' -X POST -H "Authorization: token $TOKEN" https://api.github.com/user/repos \
    -d "{\"name\":\"$REPO\",\"description\":\"QalaFlow — давка на остановках Астаны\",\"private\":false}")"
  if [ "$CODE" != "201" ]; then
    echo "Не получилось создать репозиторий (код $CODE). Проверьте, что у токена есть галочка «repo»."
    read -n 1 -s -r -p "Нажмите любую клавишу"; exit 1
  fi
fi

git remote remove origin 2>/dev/null
git remote add origin "https://github.com/$LOGIN/$REPO.git"
git config credential.helper osxkeychain
printf 'protocol=https\nhost=github.com\nusername=%s\npassword=%s\n\n' "$LOGIN" "$TOKEN" | git credential approve

echo "Отправляю код…"
if git push -u origin main; then
  echo ""
  echo "ГОТОВО! Код на GitHub: https://github.com/$LOGIN/$REPO"
  echo "Дальше подключите Render по инструкции PUBLISH.md (один раз). После этого каждый запуск"
  echo "этого файла будет сам обновлять сайт в интернете."
else
  echo "Не получилось отправить. Скорее всего у токена нет галочки «repo» — создайте новый."
fi
echo ""; read -n 1 -s -r -p "Нажмите любую клавишу, чтобы закрыть окно"
