/// <binding BeforeBuild='default' />
var gulp = require('gulp');
var gutil = require('gulp-util');
var bower = require('bower');
var concat = require('gulp-concat');
var sass = require('gulp-sass');
var minifyCss = require('gulp-minify-css');
var rename = require('gulp-rename');
var sh = require('shelljs');
var uglify = require('gulp-uglify');
var js_obfuscator = require('gulp-js-obfuscator');

var srcfiles = {
    minigame: [
        'source/script/app-global-functions.js',
        'source/script/game.js',
        'source/script/sounds.js',
        'source/minigame/minigame.js'
    ],
    hatchnmatch: [
        'source/script/app-global-functions.js',
        'source/script/game.js',
        'source/script/sounds.js',
        'source/hatchnmatch/initialize.js',
        'source/hatchnmatch/globalfunctions.js',
        'source/hatchnmatch/Models.js',
        'source/hatchnmatch/Controller.js',
        'source/hatchnmatch/Popup.js',
        'source/hatchnmatch/main.js',
        'source/hatchnmatch/rubik.js'
    ],
    app: [
        'source/script/app.js',
        'source/script/app-global-functions.js',
        'source/script/controller.js',
        'source/script/controller-page-char.js',
        'source/script/controller-page-main.js',
        'source/script/controller-page-shop.js',
        'source/script/controller-page-redeem.js',
        'source/script/controller-page-island.js',
        'source/script/controller-page-egg.js',
        'source/script/controller-page-share.js',
        'source/script/services.js',
        'source/script/service-inventoryslot.js',
        'source/script/hatching-slot-service.js',
        'source/script/app-service.js',
        'source/script/game.js',
        'source/script/game-iap.js',
        'source/script/game-island-environtment.js',
        'source/script/game-island-business.js',
        'source/script/game-animation.js',
        'source/script/game-char-service.js',
        'source/script/game-island-service.js',
        'source/script/game-stage.js',
        'source/script/game-init-data.js',
        'source/script/game-debug.js',
        'source/script/local-notification.js',
        'source/hatchnmatch/Models.js',
        'source/script/game-account-services.js',
        'source/script/sounds.js',
        'source/script/walkingChar.js',
        'source/peddleevent/auction.js'
    ],
    main: [
        'source/script/app.js',
        'source/script/app-global-functions.js',
        'source/script/controller.js',
        'source/script/controller-page-char.js',
        'source/script/controller-page-main.js',
        'source/script/controller-page-shop.js',
        'source/script/controller-page-redeem.js',
        'source/script/controller-page-island.js',
        'source/script/controller-page-egg.js',
        'source/script/controller-page-share.js',
        'source/script/services.js',
        'source/script/service-inventoryslot.js',
        'source/script/hatching-slot-service.js',
        'source/script/app-service.js',
        'source/script/game.js',
        'source/script/game-iap.js',
        'source/script/game-island-environtment.js',
        'source/script/game-island-business.js',
        'source/script/game-animation.js',
        'source/script/game-char-service.js',
        'source/script/game-island-service.js',
        'source/script/game-stage.js',
        'source/script/game-init-data.js',
        'source/script/game-debug.js',
        'source/script/local-notification.js',
        'source/hatchnmatch/Models.js',
        'source/script/game-account-services.js',
        'source/script/sounds.js',
        'source/script/walkingChar.js',
        'source/peddleevent/auction.js'
    ],
    island: [
        'source/script/island.js',
        'source/script/app-global-functions.js',
        'source/script/controller.js',
        'source/script/controller-page-char.js',
        'source/script/controller-page-main.js',
        'source/script/controller-page-shop.js',
        'source/script/controller-page-redeem.js',
        'source/script/controller-page-island.js',
        'source/script/controller-page-egg.js',
        'source/script/controller-page-share.js',
        'source/script/services.js',
        'source/script/service-inventoryslot.js',
        'source/script/hatching-slot-service.js',
        'source/script/app-service.js',
        'source/script/game.js',
        'source/script/game-iap.js',
        'source/script/game-island-environtment.js',
        'source/script/game-island-business.js',
        'source/script/game-animation.js',
        'source/script/game-char-service.js',
        'source/script/game-island-service.js',
        'source/script/game-stage.js',
        'source/script/game-init-data.js',
        'source/script/local-notification.js',
        'source/hatchnmatch/Models.js',
        'source/script/game-account-services.js',
        'source/script/sounds.js',
        'source/script/walkingChar.js',
        'source/script/chatting.js',
        'source/script/masterpiece.js',
        'source/hatchnmatch/globalfunctions.js',
        'source/attack/services-attack.js',
        'source/attack/on-island.js'
    ],
    attack: [
        'source/script/app-global-functions.js',
        'source/script/game.js',
        'source/script/sounds.js',
        'source/hatchnmatch/globalfunctions.js',
        'source/script/game-island-service.js',
        'source/script/game-char-service.js',
        'source/attack/initialize.js',
        'source/attack/services-attack.js',
        'source/attack/module-attack.js',
        'source/attack/main-attack.js'
    ]
};

function Production() {
    for (var prop in srcfiles) {
        gulp.src(srcfiles[prop])
                .pipe(concat(prop + '.js'))
                .pipe(uglify())
                .pipe(js_obfuscator({}, []))
                .pipe(gulp.dest('./www/dist/'));
    }
}
function Compile(){
    for (var prop in srcfiles) {
        gulp.src(srcfiles[prop])
                .pipe(concat(prop + '.js'))
                .pipe(uglify())
                .pipe(gulp.dest('./www/dist/'));
    }
}
function Debugable(){
    for (var prop in srcfiles) {
        gulp.src(srcfiles[prop])
                .pipe(concat(prop + '.js'))
                .pipe(gulp.dest('./www/dist/'));
    }
}
gulp.task('production', Production);
gulp.task('compile', Compile);
gulp.task('debug', Debugable);

/*
gulp.task('compile', function () {

    //-- hatchnmatch
    gulp.src(srcfiles.hatchnmatch)
            .pipe(concat('hatchnmatch.js'))
            .pipe(uglify())
            //.pipe(js_obfuscator({}, []))
            .pipe(gulp.dest('./www/dist/'));
    //-- minigame
    gulp.src(srcfiles.minigame)
            .pipe(concat('minigame.js'))
            .pipe(uglify())
            //.pipe(js_obfuscator({}, []))
            .pipe(gulp.dest('./www/dist/'));
    //-- app
    gulp.src(srcfiles.app)
            .pipe(concat('app.js'))
            .pipe(uglify())
            //.pipe(js_obfuscator({}, []))
            .pipe(gulp.dest('./www/dist/'));
    //-- main
    gulp.src(srcfiles.main)
            .pipe(concat('main.js'))
            .pipe(uglify())
            //.pipe(js_obfuscator({}, []))
            .pipe(gulp.dest('./www/dist/'));
    //-- island
    gulp.src(srcfiles.island)
            .pipe(concat('island.js'))
            .pipe(uglify())
            //.pipe(js_obfuscator({}, []))
            .pipe(gulp.dest('./www/dist/'));
    //-- attack.html
    gulp.src(srcfiles.attack)
            .pipe(concat('attack.js'))
            .pipe(uglify())
            //.pipe(js_obfuscator({}, []))
            .pipe(gulp.dest('./www/dist/'));
});
*/



