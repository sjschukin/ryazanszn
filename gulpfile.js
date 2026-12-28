const { src, dest, parallel, series, watch } = require('gulp');
const { rmSync } = require('fs');
const browserSync = require('browser-sync').create();
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');

const themeRoot = "web/themes/custom/blondytan2/";

// Explicit SCSS entry points. Partials (underscored) are only imported.
const scssEntries = [
  themeRoot + 'styles/scss/style.scss',
  themeRoot + 'styles/scss/blind.scss',
];

// Browser-sync target. Override with the BROWSER_SYNC_PROXY env variable.
const proxy = process.env.BROWSER_SYNC_PROXY || 'upr.ryazanszn.test';

// Production build: minify CSS and skip source maps.
// Enable with `gulp build --production` (or `npm run build`).
const production = process.argv.includes('--production');

function clean() {
  // styles/vendor/ holds manually maintained files (e.g. overrides.min.css),
  // so only the generated styles/css/ directory is removed.
  rmSync(themeRoot + 'styles/css/', { recursive: true, force: true });
  return Promise.resolve();
}

function browsersync() {
  browserSync.init({
    proxy,
  });
}

function styles() {
  let stream = src(scssEntries);

  if (!production) {
    stream = stream.pipe(sourcemaps.init());
  }

  stream = stream
    .pipe(sass().on('error', sass.logError))
    .pipe(autoprefixer());

  if (production) {
    stream = stream.pipe(cleanCSS());
  }
  else {
    stream = stream.pipe(sourcemaps.write('./'));
  }

  return stream
    .pipe(dest(themeRoot + 'styles/css'))
    .pipe(browserSync.stream());
}

function startwatch() {
  // Recompile styles on any SCSS change.
  watch(themeRoot + 'styles/scss/**/*.scss', styles);

  const files = [
    themeRoot + "styles/css/*.css",
    themeRoot + "js/*.js",
    themeRoot + "images/**/*",
    themeRoot + "templates/**/*.twig"
  ];

  watch(files, browserSync.reload);
}

exports.browsersync = browsersync;
exports.styles = styles;
exports.clean = clean;
exports.build = series(clean, styles);
exports.default = parallel(styles, browsersync, startwatch);
