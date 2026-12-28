/**
 * @file
 * Front-end behaviors for the BlondyTan2 theme:
 * - "version for the visually impaired" panel (font, color and image toggles),
 *   persisted in cookies via js-cookie (core/js-cookie);
 * - "back to top" button;
 * - header search panel toggle.
 *
 * Element lookups are scoped to the provided context so that behaviors are not
 * re-bound on AJAX regions.
 */

(function (Drupal, Cookies) {
  "use strict";

  const fontSizeClasses = ['fontsize-small', 'fontsize-middle', 'fontsize-big'];
  const colorClasses = ['color-white', 'color-black', 'color-blue'];
  const imageClasses = ['image-off', 'image-on'];

  /**
   * Applies the selected option: highlights the toggle and sets the body class.
   */
  function applyOption(elements, classes, index) {
    if (!Number.isInteger(index) || index < 0 || index >= classes.length) {
      index = 0;
    }
    elements.forEach((element, i) => {
      element.classList.toggle('selected', i === index);
    });
    document.body.classList.remove(...classes);
    document.body.classList.add(classes[index]);
  }

  /**
   * Binds the toggle click handlers and persists the selection in a cookie.
   */
  function bindOptionToggle(elements, classes, cookieName) {
    elements.forEach((element, index) => {
      element.addEventListener('click', event => {
        event.preventDefault();
        applyOption(elements, classes, index);
        Cookies.set(cookieName, index, {expires: 7, path: '/'});
      });
    });
  }

  Drupal.behaviors.blindVersionBehavior = {
    attach: function (context) {
      const toBlindVersion = context.querySelector('#to-blind-version');
      const toMainVersion = context.querySelector('.to-main-version');
      const fontSizeElements = context.querySelectorAll('.font-toggle > .js-toggle-fontsize');
      const colorElements = context.querySelectorAll('.color-toggle > .js-toggle-color');
      const imageElements = context.querySelectorAll('.image-toggle > .js-toggle-img');

      const applyBlindStyles = function () {
        applyOption(fontSizeElements, fontSizeClasses, parseInt(Cookies.get('blindFontSize'), 10));
        applyOption(colorElements, colorClasses, parseInt(Cookies.get('blindColor'), 10));
        applyOption(imageElements, imageClasses, parseInt(Cookies.get('blindImage'), 10));
        document.body.classList.add('css-blind');
      };

      const clearBlindStyles = function () {
        document.body.classList.remove('css-blind', ...fontSizeClasses, ...colorClasses, ...imageClasses);
      };

      if (parseInt(Cookies.get('blindVersion'), 10) === 1) {
        applyBlindStyles();
      }
      else {
        clearBlindStyles();
      }

      // Switch to the visually impaired version.
      if (toBlindVersion) {
        toBlindVersion.addEventListener('click', event => {
          event.preventDefault();
          applyBlindStyles();
          Cookies.set('blindVersion', 1, {expires: 7, path: '/'});
        });
      }

      // Switch back to the main version.
      if (toMainVersion) {
        toMainVersion.addEventListener('click', event => {
          event.preventDefault();
          clearBlindStyles();
          Cookies.set('blindVersion', 0, {expires: 7, path: '/'});
        });
      }

      bindOptionToggle(fontSizeElements, fontSizeClasses, 'blindFontSize');
      bindOptionToggle(colorElements, colorClasses, 'blindColor');
      bindOptionToggle(imageElements, imageClasses, 'blindImage');
    },
  };

  Drupal.behaviors.backTopBehavior = {
    attach: function (context) {
      const backTop = context.querySelector('#back-top');
      if (!backTop) {
        return;
      }
      window.addEventListener('scroll', function () {
        backTop.classList.toggle('active', document.body.scrollTop > 20 || document.documentElement.scrollTop > 20);
      }, {passive: true});

      backTop.addEventListener('click', event => {
        event.preventDefault();
        window.scroll({top: 0, left: 0, behavior: 'smooth'});
      });
    },
  };

  Drupal.behaviors.searchPanelBehavior = {
    attach: function (context) {
      const searchButton = context.querySelector('#search-button');
      if (!searchButton) {
        return;
      }
      const menuRow = context.querySelector('#nav-menu-row');
      const searchRow = context.querySelector('#nav-search-row');
      const cancelButton = context.querySelector('#search-button-cancel');

      if (!menuRow || !searchRow || !cancelButton) {
        return;
      }

      searchButton.addEventListener('click', event => {
        event.preventDefault();
        menuRow.classList.add('hidden');
        searchRow.classList.remove('hidden');
      });

      cancelButton.addEventListener('click', event => {
        event.preventDefault();
        searchRow.classList.add('hidden');
        menuRow.classList.remove('hidden');
      });
    },
  };
})(Drupal, window.Cookies);
