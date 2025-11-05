# Автоматизація веб-розробки з Gulp

- Демонстраційний проєкт з автоматизацією зборки через Gulp: компіляція SCSS → CSS, автопрефікси, лайв-перезавантаження браузера, форматування стилів і мініфікація.

## 📁 Структура проєкту

- .
- ├─ assets/
- │ ├─ scss/
- │ │ ├─ \_variables.scss
- │ │ ├─ \_mixins-media-standard.scss
- │ │ ├─ \_common.scss
- │ │ ├─ \_header.scss
- │ │ ├─ \_inner.scss
- │ │ └─ style.scss # кореневий SCSS (імпортує всі partials)
- │ ├─ css/ # туди потрапляє зібраний CSS (_.css, _.min.css)
- │ └─ js/
- │ └─ main.js # логіка
- ├─ index.html
- ├─ gulpfile.js
- ├─ package.json
- └─ .csscomb.json # правила форматування CSS/SCSS (CSSComb)

---

## ⚙️ Що вміє збірка

- SCSS → CSS.

- Live Reload через browser-sync (автоматичне оновлення сторінки).

- Autoprefixer (сумісність зі старими браузерами).

- CSSComb (стиль та порядок CSS-властивостей).

- Мініфікація CSS через cssnano (створюється .min.css).

---

## 🧩 Основні плагіни

- gulp-sass + sass — компіляція SCSS

- browser-sync — live-reload

- gulp-postcss + autoprefixer — вендорні префікси

- cssnano — мініфікація CSS

- gulp-rename — додавання суфікса .min

- csscomb — стиль коду (через .csscomb.json)

---

## ✅ Коротка інструкція для перевірки

- npm install

- gulp watch (або gulp dev) — відкрити локальний сервер з live-reload.

- gulp scss / gulp scssMin — перевірити збірку стилів.

- gulp comb — перевірити форматування SCSS згідно .csscomb.json.

---

## 📎 Посилання на сторінку

- ( https://ecaterini.github.io/homework-33-yakovenko/)
