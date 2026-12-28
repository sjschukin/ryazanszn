# AGENTS.md — архитектура проекта

Краткая карта проекта, чтобы не исследовать заново. Проект: **ryazanszn** — сайт на Drupal c мультисайт-конфигурацией и кастомной темой на базе **Drupal Bootstrap (3.x)**.

## Общее

- **CMS:** Drupal 10 (`drupal/core ^10`), установка в подкаталог `web/`, document root = `web/`.
- **Composer-проект:** `composer.json` (шаблон `drupal/recommended-project` с relocated document root).
- **Мультисайт:** конфигурация раздельно в `config/<site>/sync/`:
  - Sync-каталоги: `config/di/`, `config/portal/`, `config/semya/`, `config/uc/`, `config/upr/`, `config/urburo/`.
  - Каталоги сайтов в `web/sites/`: `default`, `el-pni`, `semya-kcson`, `uc`, `upr`, `urburo` (маппинг сайт ↔ sync-каталог задаётся в `web/sites/sites.php` и может отличаться от названий).
  - Актуальный конфиг темы/блоков для многих задач — в `config/uc/sync/` (тема используется именно там: `system.theme.yml` → `default: blondytan2`).
- **Сборка стилей:** Gulp 4 + `gulp-sass` (dart-sass). Файлы: `gulpfile.js`, `package.json`, `node_modules/`.
- Инструменты: `drush/drush` (папка `drush/`), `extra/` (вспомогательное).

## Установка зависимостей (installer-paths из composer.json)

| Тип | Куда ставится |
|-----|---------------|
| drupal-core | `web/core` |
| drupal-module | `web/modules/contrib/{$name}` |
| drupal-theme | `web/themes/contrib/{$name}` |
| drupal-custom-theme | `web/themes/custom/{$name}` |
| drupal-library | `web/libraries/{$name}` |
| drupal-profile | `web/profiles/contrib/{$name}` |
| drush command | `drush/Commands/contrib/{$name}` |

> ⚠️ Кастомная тема лежит в `web/themes/custom/blondytan2` (перенесена из `web/themes/blondytan2` в рамках P1).

## Корень проекта

- `web/` — Drupal root (core, modules, themes, libraries, sites).
- `config/` — конфиг-синк по сайтам.
- `gulpfile.js` — сборка SCSS темы в CSS, browser-sync, watch.
- `vendor/`, `node_modules/`, `web/core`, `web/modules/contrib`, `web/themes/contrib`, `web/profiles/contrib` — **в git не коммитятся** (см. `.gitignore`).
- `web/libraries/` — composer-управляемые библиотеки (bootstrap, chosen, colorbox, DOMPurify) — **сейчас закоммичены** (кандидат в `.gitignore`).
- `drush/`, `extra/` — drush-команды и доп. ассеты.

## Тема `blondytan2` (`web/themes/custom/blondytan2`)

Кастомная сабтема **Drupal Bootstrap 3** (`base theme: bootstrap`, contrib 8.x-3.45).

### Структура

- `blondytan2.info.yml` — метаданные: `core_version_requirement: ^10.5 || ^11`, регионы, глобальные библиотеки (`bootstrap`, `global-styling`).
- `blondytan2.libraries.yml` — библиотеки:
  - `bootstrap` — `/libraries/bootstrap/css/bootstrap.min.css` + `js/bootstrap.min.js` (зависит от `core/jquery`), т.е. Bootstrap подключается из `bootstrap_library` модуля локально.
  - `global-styling` — `styles/css/overrides.min.css`, `style.css`, `blind.css` + `js/global.js` (+ `core/drupal`, `core/js-cookie`).
  - `social-navigator-library`, `chat-widget-library` (внешние gov-скрипты).
- `blondytan2.theme` — PHP: `preprocess_block` (пробрасывает атрибут `block`), суггешены меню/views, `page_attachments_alter` (чат-виджет и соц-навигатор), `form_system_theme_settings_alter` (настройка `second_text`).
- `config/install/blondytan2.settings.yml` — дефолты настроек темы (сейчас пусто).
- `config/schema/THEMENAME.schema.yml` — ⚠️ НЕ переименован: должен быть `blondytan2.schema.yml` (todo.md P1).
- `styles/scss/` — исходники: `style.scss`, `blind.scss` + папки `base/`, `components/`, `blind/`.
- `styles/css/` — **выходная папка сборки** (коммитится сейчас): `style.css`, `blind.css`, `overrides.min.css` + `.map`.
- `templates/` — twig-шаблоны: базовые (`html`, `page`, `region--content`, `menu*`), нодовые (`node--employee`, `node--news` и т.д. по папкам `documents/`, `news/`, `photoalbum/`, `portal/`), views/tree (`views-bootstrap-table`, `views__tree`).
- `js/` — `global.js` (версия для слабовидящих, back-to-top, поиск), `social-navigator.js`.
- `fonts/` — Montserrat/SegoeUI, **не используются** (Google Fonts идёт из scss).
- `favicon/`, `images/`, `logo.svg`, `screenshot.png`.

### Сборка стилей (gulpfile.js)

- `gulp styles` / `gulp build` → компилит `styles/scss/**/*.scss` в `styles/css/` с sourcemap'ами.
- `gulp` (default) → `styles` + browser-sync (прокси `upr.ryazanszn.test`) + watch (`css`, `js`, `images`, `templates`).
- ⚠️ Глоб `**/*.scss` компилирует «всё»; работает только потому, что partial-файлы с `_` игнорируются компилятором. `overrides.min.css` сборкой не генерируется.
- ⚠️ Хардкод домена прокси; нет autoprefixer/minify/clean (todo.md P3).

### Ключевые завязки/основные точки

- Bootstrap CSS/JS подключены локально из `/libraries/bootstrap/` (модуль `bootstrap_library`, bootstrap 3.x) — в `bootstrap.settings.yml` `cdn_provider: ''`.
- Базовая тема `bootstrap` требует модули `jquery_ui`, `jquery_ui_draggable`, `jquery_ui_resizable`.
- Blind-версия: JS в `js/global.js` (тело `css-blind`, cookie `blindVersion`), CSS в `styles/scss/blind/_content.scss`, разметка панели в `templates/html.html.twig`, якорь `#to-blind-version` в `templates/block--system-branding-block.html.twig`.
- Поиск: форма в `templates/page.html.twig` → `path('search.view_node_search')` (страница `/search/node`, GET-параметр `keys`).
- Чат-виджет: `page_attachments_alter` вешает внешние `https://new-cw.cc.gov.ru/...` на все страницы.

## Смежные модули в композере (для контекста)

`admin_toolbar`, `antibot`, `bootstrap`, `bootstrap_library`, `captcha`, `chosen`, `colorbox`, `config_filter/ignore/split/update`, `contact_block/emails/storage`, `image_widget_crop`, `imce`, `pathauto`, `recaptcha`, `recaptcha_v3`, `redirect`, `site_settings`, `sitemap`, `smtp`, `snowball_stemmer`, `token_filter`, `views_bootstrap`, `views_extras`, `views_field_view`, `views_tree`, `webform`, `xmlsitemap` (+ `devel` в dev).

## Полезные команды

```bash
# сборка стилей темы
npx gulp styles          # один раз
npx gulp                 # dev-режим: styles + browser-sync + watch

# composer-операции
composer require ...     # ставит в web/... по installer-paths
```
