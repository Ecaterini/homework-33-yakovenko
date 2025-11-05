const { src, dest, watch, series, parallel } = require('gulp')
const sass = require('gulp-sass')(require('sass'))
const browserSync = require('browser-sync').create()
const cssnano = require('cssnano');
const rename = require('gulp-rename');
const postcss = require('gulp-postcss');
const csscomb = require('gulp-csscomb');
const autoprefixer = require('autoprefixer');
const mqpacker = require('css-mqpacker');
// const sortCSSmq = require('sort-css-media-queries');

const PATH = {
  scssFolder: './assets/scss',
  scssRootFile: './assets/scss/style.scss',
  scssALLFiles: './assets/scss/**/*.scss',
  cssFolder: './assets/css',
  htmlALLFiles: './**/*.html',
  jsALLFiles: './assets/js/**/*.js',
}

const PLUGINS = [
  autoprefixer({
    overrideBrowserslist: ['last 5 versions', '> 1%']
  }),
  mqpacker({ sort: true }),
  // mqpacker({sort: sortCSSmq})
];


function scssBase() {
  return src(PATH.scssRootFile)
    .pipe(sass().on('error', sass.logError))
    .pipe(postcss(PLUGINS))
    .pipe(dest(PATH.cssFolder))
    .pipe(browserSync.stream());
}
function scssDev() {
  const postcssPluginsBaseDev = [...PLUGINS];
  postcssPluginsBaseDev.splice(0, 1);

  return src(PATH.scssRootFile, { sourcemaps: true })
    .pipe(sass().on('error', sass.logError))
    .pipe(postcss(postcssPluginsBaseDev))
    .pipe(dest(PATH.cssFolder, { sourcemaps: true }))
    .pipe(browserSync.stream());
}



function scssMin() {
  const minifyPlugins = [cssnano()];
  const postcssPluginsBaseMin = [...PLUGINS, ...minifyPlugins];

  return src(PATH.scssRootFile)
    .pipe(sass().on('error', sass.logError))
    .pipe(postcss(postcssPluginsBaseMin))
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest(PATH.cssFolder))
    .pipe(browserSync.stream());
}
function scssComb() {
  return src(PATH.scssALLFiles)
    .pipe(csscomb('./.csscomb.json'))
    .pipe(dest(PATH.scssFolder));
}


function syncInit() {
  browserSync.init({
    server: {
      baseDir: './'
    }
  })
}

function watchFiles() {
  syncInit();
  watch(PATH.scssALLFiles, series(scssBase, scssMin));
  watch(PATH.htmlAllFiles).on('change', browserSync.reload);
  watch(PATH.jsAllFiles).on('change', browserSync.reload);
}



exports.scss = series(scssBase, scssMin);
exports.dev = scssDev;
exports.watch = watchFiles;
exports.scssMin = scssMin;
exports.comb = scssComb;
