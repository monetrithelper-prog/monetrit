# Монетрит на GitHub Pages

Статическая версия приложения. Работает в корне сайта и в подпапке
вида https://USERNAME.github.io/monetrit/ — все пути относительные.

## Как выложить (5 минут)

1. Создайте публичный репозиторий `monetrit` и распакуйте этот архив
   в его корень (файл index.html должен лежать прямо в корне).
   Скрытый файл `.nojekyll` тоже нужен — включите показ скрытых файлов.
2. Впишите свой ник: в файлах `index.html`, `robots.txt`, `sitemap.xml`
   найдите `monetrit-xh2ode8quo6.qoder.website` и замените на
   `USERNAME.github.io/monetrit` (вместо USERNAME — ваш ник GitHub).
   В robots.txt и sitemap.xml можно просто раскомментировать готовые
   строки с `USERNAME.github.io` и удалить старые.
   Без замены сайт откроется, но OG-карточка в Telegram и canonical
   будут указывать на старый адрес.
3. Загрузите файлы в ветку `main` (веб-интерфейс или git push).
4. Репозиторий → Settings → Pages → Source: Deploy from a branch,
   Branch: `main`, папка `/ (root)` → Save.
5. Через 1–2 минуты сайт откроется: https://USERNAME.github.io/monetrit/
6. Индексация: добавьте сайт в Google Search Console и Яндекс.Вебмастер,
   отправьте `sitemap.xml` и запросите переобход главной.

## Что внутри

- `index.html`, `styles.css`, `themes.css`, `app.js` — приложение
  (app.js минифицирован).
- `sw.js`, `manifest.webmanifest`, иконки, `art/` — офлайн-режим и PWA;
  установка на Android и iPhone работает с GitHub Pages.
- `monetrit.apk` — Android-сборка; кнопка «Скачать для телефона»
  берёт файл из корня сайта, поэтому обновляйте APK вместе с сайтом.
- `monetrit-pc.zip` — версия для Windows.
- `robots.txt`, `sitemap.xml`, `.nojekyll` — SEO и отключение Jekyll.

## Важно

- Данные пользователей хранятся только в браузере/на устройстве.
- На GitHub Pages нет серверных функций: курсы валют берутся из
  встроенного резервного набора (на сайте Qoder — онлайн с НБРБ).
- При обновлении файлов поднимайте версию кэша в `sw.js`
  (`monetrit-v16` → `v17`), иначе у вернувшихся пользователей
  останется старая версия из service worker.
