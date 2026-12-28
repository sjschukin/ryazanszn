# BlondyTan2

Кастомная тема для портала ryazanszn на основе **Drupal Bootstrap 3**.
Базовая тема: `bootstrap` (contrib); сам Bootstrap 3 подключается локально из
`/libraries/bootstrap` (модуль `bootstrap_library`), `cdn_provider` отключён.

## Структура

| Путь | Назначение |
|---|---|
| `blondytan2.info.yml` | метаданные, регионы, глобальные библиотеки |
| `blondytan2.libraries.yml` | библиотеки: `bootstrap`, `global-styling`, `chat-widget-library`, `social-navigator-library` |
| `blondytan2.theme` | PHP: preprocess_block, суггешены меню/views, `page_attachments_alter` (чат-виджет), настройка `second_text` |
| `config/install`, `config/schema` | дефолты и schema настроек темы |
| `styles/scss/` | исходники: `style.scss`, `blind.scss` — entrypoints; `base/`, `components/`, `blind/` — partials |
| `styles/css/` | **сгенерировано сборкой** — не редактировать вручную |
| `styles/vendor/` | вручную поддерживаемые CSS (например `overrides.min.css`) |
| `templates/` | twig-шаблоны (см. `templates/README.md`) |
| `js/` | `global.js` (версия для слабовидящих, back-to-top, поиск), `social-navigator.js` |
| `images/`, `favicon/`, `logo.svg`, `screenshot.png` | медиа |

## Сборка стилей

Требуется Node.js и `npm install` в корне проекта.

```bash
npm run dev     # watch + browser-sync (прокси: $BROWSER_SYNC_PROXY, дефолт upr.ryazanszn.test)
npm run build   # production: clean + sass + autoprefixer + минификация → styles/css/
npm run clean   # удаляет styles/css/
```

Правила:
- Правки стилей — **только** в `styles/scss/*.scss`; `styles/css/` перезаписывается при сборке.
- Новый SCSS-файл: положите partial `_*.scss` в нужную папку и подключите его `@import` в `style.scss` (или `blind.scss`).
- Перед коммитом обязателен `npm run build`; коммитятся и SCSS, и скомпилированные CSS. `*.css.map` не коммитить.
- После деплоя — `drush -l <site> cr` (сброс кэша Twig/агрегированных CSS).

## Версия для слабовидящих (blind)

- Панель: разметка в `templates/html.html.twig`, якорь `#to-blind-version` — в `templates/block--system-branding-block.html.twig`.
- Логика: `js/global.js` (cookie `blindVersion` + настройки, `core/js-cookie`), тело — класс `css-blind` на `<body>`.
- Стили: `styles/scss/blind/_content.scss`.

## Поиск

Форма в `page.html.twig` → `path('search.view_node_search')` (страница `/search/node`, GET-параметр `keys`).

## Настройки

- `second_text` — поле в настройках темы (admin > appearance > BlondyTan2 > settings); schema: `config/schema/blondytan2.schema.yml`, дефолт — в `config/install/`.
