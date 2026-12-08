var crypto = require('crypto'),
    fs = require('fs'),
    gulp = require('gulp'),
    uglify = require('gulp-uglify'),
    concat = require('gulp-concat'),
    rename = require('gulp-rename'),
    cssmin = require('gulp-clean-css'),
    mmq = require('gulp-merge-media-queries');
	
gulp.task('bundle-minify-js', function () {
  return gulp.src(['assets/js/classie.js', 'assets/js/main.js', 'assets/js/blog-data.js', 'assets/js/disqus.js', 'assets/js/subscribe.js'])
    .pipe(uglify())
    .pipe(concat('app.js'))
    .pipe(gulp.dest('assets/js'))
    .pipe(rename('inline-app.hbs'))
    .pipe(gulp.dest('partials'));
});

gulp.task('bundle-minify-google-analytics', function () {
  return gulp.src(['assets/js/google-analytics.js'])
    .pipe(uglify())
    .pipe(concat('google-analytics.min.js'))
    .pipe(gulp.dest('assets/js'))
    .pipe(rename('inline-google-analytics.hbs'))
    .pipe(gulp.dest('partials'));
});

gulp.task('bundle-minify-events-js', function () {
  return gulp.src(['assets/js/events.js'])
    .pipe(uglify())
	  .pipe(concat('events.min.js'))
    .pipe(gulp.dest('assets/js'))
});

gulp.task('styles-build', function() {
  return gulp.src('assets/css/main.css')
    .pipe(mmq())
	  .pipe(cssmin())
    .pipe(rename({suffix: '.min'}))
    .pipe(gulp.dest('assets/css'))
});

function reportInlineScriptHashes(done) {
  ['inline-google-analytics', 'inline-app'].forEach(function (name) {
    var script = fs.readFileSync('partials/' + name + '.hbs', 'utf8').replace(/\r\n?/g, '\n');
    var hash = crypto.createHash('sha256').update(script).digest('base64');
    console.log(name + " CSP: 'sha256-" + hash + "'");
  });
  done();
}

var build = gulp.series(['bundle-minify-js', 'bundle-minify-google-analytics', 'bundle-minify-events-js', 'styles-build', reportInlineScriptHashes]);

exports.default = build;