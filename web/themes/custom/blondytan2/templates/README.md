# Шаблоны темы BlondyTan2

Twig-переопределения темы.

- **Базовые:** `html.html.twig`, `page.html.twig`, `page--front.html.twig`, `region--content.html.twig`.
- **Меню / блоки:** `menu*.html.twig`, `block--*.html.twig` (брендинг — шапка `block--system-branding-block`, футер `block--sitebranding`).
- **Ноды и views** — по папкам: `news/`, `documents/`, `photoalbum/`, `portal/`.

## Как добавить шаблон

1. Определите имя хука и доступные suggestion'ы (Twig debug: `?debug` на странице, или `drush php:eval "print_r(\Drupal::service('theme.manager')->getActiveTheme());"` / модуль Twig Xdebug).
2. Скопируйте дефолтный шаблон в эту папку под именем `hook--suggestion.html.twig` (например `node--news.html.twig`) и отредактируйте.
3. Очистите кэш: `drush cr`.
