# MAKAN TRAVEL — сайт makantravel.kz

Сайт туристического агентства MAKAN TRAVEL (ранее Smart Travel).
Статический сайт на **Astro 7**, собран по скиллу **Taste Skill 2.5.1** (design-taste-frontend): его дизайн-система лежит в `public/assets/` (system.css, system.js, motion, moments). План страницы и раздача — в [`docs/plan.md`](docs/plan.md).

## Быстрый старт

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # готовый сайт в папке dist/
npm run preview   # посмотреть сборку локально
```

Нужен Node.js 22+.

## Что заменить перед запуском

- **`src/data/site.ts`** — контакты (TODO) и `form.endpoint` — адрес сервиса форм (Formspree, Getform, свой бэкенд). Пока адреса нет, форма открывает письмо на заглушку `zayavka@makantravel.example`.
- **`src/data/content.ts`** — все тексты главной. Список утверждений, которые нужно подтвердить у Алины, — в `docs/plan.md`.
- **`src/assets/photos/`** — фото. Сейчас все 16 — свободные фото с Wikimedia Commons (авторы на `/credits`). Свои фото кладите с теми же именами и обновите `credits` в `src/data/photos.ts`.

## Структура

```
public/assets/     кит Taste Skill (не редактировать: гейт сверяет файлы с оригиналом)
public/fonts/      EB Garamond и Jost, вариативные woff2 с кириллицей (SIL OFL)
src/assets/brand/  логотип (вариант 03), SVG, цвет через currentColor
src/assets/photos/ фото (Astro делает WebP и srcset)
src/components/    Nav (nav-centre), Footer (close-type + footer-dark), Logo, Photo
src/data/          site.ts (контакты, форма, главное действие), content.ts (тексты), photos.ts (фото, alt, авторы)
src/layouts/       Base.astro: SEO, Open Graph, JSON-LD, подключение кита и моментов
src/pages/         / · /credits · /privacy · 404
src/styles/page.css шрифты и размеры логотипа (единственный CSS вне кита)
tools/install-skills.sh  установка дизайн-скиллов Claude Code
```

## Дизайн-система

Цвета клиента через `start.mjs brand`: ivory `#F2EEE5` (фон), charcoal `#292A27` (текст и тёмный футер),
forest `#263B32` (главная кнопка), золото `#B49A70` — в логотипе. Шрифты: **EB Garamond** (заголовки) + **Jost** (текст).

Движение по правилам скилла: герой появляется один раз при загрузке; два «момента» — фото-главы Умры по скроллу
и подсветка слов в утверждении; ховеры (кнопки, подчёркивания, зум фото в плитках). Никаких появлений блоков
при скролле, параллакса и каруселей. При «Уменьшить движение» всё стоит на месте и видно сразу.

## Проверки Taste Skill

```bash
npm run build
S=~/.claude/skills/design-taste-frontend
node $S/scripts/copy-lint.mjs dist/index.html --kind service
node $S/assets/layout/check.mjs --url dist/index.html --root dist --profile .taste-skill/chrome-check --sizes 1440x900,1024x768,820x1180,768x1024,390x844
node $S/scripts/perf.mjs dist/index.html --root dist --profile .taste-skill/chrome-perf
node $S/scripts/gate.mjs --start dist/index.html --root dist --kind service --new   # новый цикл гейта после больших правок
node $S/scripts/gate.mjs dist/index.html
```

## Домены и деплой

Основной домен — **makantravel.kz** (прописан в `astro.config.mjs`, canonical, sitemap).
Старый **smart-travel.kz** оставляем оплаченным и настраиваем **301-редирект** на новый домен
с сохранением пути — так сохранятся позиции в поиске и старые ссылки.

- **Apache-хостинг** (ps.kz, hoster.kz и т.п.): загрузить содержимое `dist/`, `.htaccess` уже содержит редирект
  smart-travel.kz → makantravel.kz, www → без www, http → https и кеширование. Оба домена должны смотреть на один хостинг.
- **Nginx**:
  ```nginx
  server {
    server_name smart-travel.kz www.smart-travel.kz;
    return 301 https://makantravel.kz$request_uri;
  }
  ```
- **Vercel / Netlify / Cloudflare Pages**: подключить репозиторий (build `npm run build`, output `dist`),
  добавить smart-travel.kz как домен с редиректом на makantravel.kz.

После переезда: добавить makantravel.kz в Google Search Console и Яндекс.Вебмастер
и указать смену адреса сайта со smart-travel.kz.

## Фото

Сейчас — свободные фото с Wikimedia Commons (авторы на странице `/credits`, ссылка в футере).
Когда появятся собственные фото: положить файлы с теми же именами в `src/assets/photos/`
и обновить `credits` в `src/data/photos.ts`. Размер исходника — от 1920px по ширине, Astro сам сделает AVIF/WebP.
