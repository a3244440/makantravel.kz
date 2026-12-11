# MAKAN TRAVEL — сайт makantravel.kz

Сайт туристического агентства MAKAN TRAVEL (ранее Smart Travel).
Статический сайт на **Astro 7** с анимациями на **GSAP 3** (ScrollTrigger, SplitText, DrawSVG, MotionPath) и плавным скроллом **Lenis**.
Дизайн — по референсам Nutriva, Balkan Bros, HETH и брендборду RICHA: дорогой изумрудно-золотой бренд. План и решения — в [`docs/plan.md`](docs/plan.md).

## Быстрый старт

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # готовый сайт в папке dist/
npm run preview   # посмотреть сборку локально
```

Нужен Node.js 22+.

## Что заменить перед запуском

- **`src/data/site.ts`** — телефон, WhatsApp, Instagram, адрес (помечены TODO). Пока там заглушки, телефон и WhatsApp
  на сайт не выводятся, а форма открывает письмо на `info@makantravel.kz`. Как только впишете реальный WhatsApp,
  форма начнёт открывать WhatsApp с готовым сообщением. Если подключите сервис форм — впишите адрес в `form.endpoint`.
- **`src/data/content.ts`** — все тексты главной. Что подтвердить у Алины — в `docs/plan.md`.
- **`src/assets/photos/`** — фото. Сейчас все 15 — свободные фото с Wikimedia Commons (авторы на `/credits`).
  Свои фото кладите с теми же именами и обновите `credits` в `src/data/photos.ts`.

## Структура

```
public/fonts/      Tenor Sans + Manrope, woff2 с кириллицей (SIL OFL, лицензии рядом)
src/assets/brand/  логотип (вариант 03): эмблема и надпись, SVG, цвет через currentColor
src/assets/photos/ фото (Astro делает WebP и srcset)
src/components/    Header (меню), Preloader, Hero, Marquee, Manifest (манифест + 4 шага), Directions,
                   Umrah, Selection, Trust, Faq, Contact, Footer, Logo, Photo, Icon
src/data/          site.ts (контакты, форма, меню), content.ts (тексты), photos.ts (фото, alt, авторы)
src/layouts/       Base.astro: SEO, Open Graph, JSON-LD, включение анимаций
src/scripts/       motion.ts: меню, форма, FAQ и все анимации
src/styles/        global.css: цвета, шрифты, кнопки, общие стили
src/pages/         / · /credits · /privacy · 404
tools/install-skills.sh  установка дизайн-скиллов Claude Code
```

## Дизайн-система

| | |
|---|---|
| Цвета | onyx `#0E241D`, emerald `#17392E`, forest `#263B32`, jade `#B7CDBF`, ivory `#F2EEE5`, gold `#C2A36B` (золото для текста на светлом — `#7A6139`) |
| Шрифты | **Tenor Sans** — заголовки (близок к Belleza из брендборда RICHA, но с кириллицей); **Manrope** — текст и крупные утверждения (гротеск как у Balkan Bros / HETH) |
| Узор | арки в стиле ар-деко (`.arches`), рамки-арки вокруг фото |

### Анимации

- заставка при первом заходе: эмблема заполняется золотом, счётчик 0–100, занавес уходит вверх (один раз за сессию);
- первый экран: огромные слова «ПУТЕШЕСТВИЯ / со смыслом» выезжают по буквам, арка с фото раскрывается снизу,
  фото в арке сменяются каждые 5 с, стеклянные карточки парят и следуют за курсором, при скролле слова разъезжаются;
- заголовки появляются по строкам (SplitText), блоки — с подъёмом; золотое подчёркивание под «место»;
- бегущая строка городов ускоряется и меняет направление вместе со скроллом;
- пунктир «Как мы работаем» рисуется по скроллу, точки загораются;
- маршрут Умры: линия рисуется, точка-путешественник едет по ней;
- «Выбор MAKAN»: рамки-арки и шторка фото; значки доверия: кольца рисуются; параллакс фото;
- направления раскрываются при наведении; FAQ раскрывается плавно; кнопки «магнитные», заливка золотом;
- плавный скролл Lenis, шапка прячется при скролле вниз и появляется при скролле вверх.
- золотой шлейф за курсором (`src/scripts/sparkle.ts`): свечение догоняет мышь, за ним мерцают и осыпаются искры,
  на тёмных секциях они светятся, на светлых — насыщенное золото; по клику — маленький всплеск. Только для мыши.

При «Уменьшить движение» в системе анимации выключаются и весь контент виден сразу. Если скрипт не загрузился,
контент показывается через 3 секунды.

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
