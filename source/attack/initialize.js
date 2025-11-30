/**
 * Init ionic sebagai backbone app
 * @param {window} $w
 * @returns {undefined}
 */
(function ($w) {
    var $ionicPlatform;
    var $ = $w.jQuery;

    function onIonicReady() {
        if ($w.cordova && $w.cordova.plugins.Keyboard) {
            // Hide the accessory bar by default (remove this to show the accessory bar above the keyboard
            // for form inputs)
            $w.cordova.plugins.Keyboard.hideKeyboardAccessoryBar(true);

            // Don't remove this line unless you know what you are doing. It stops the viewport
            // from snapping when text inputs are focused. Ionic handles this internally for
            // a much nicer keyboard experience.
            $w.cordova.plugins.Keyboard.disableScroll(true);
        }
        if ($w.StatusBar) {
            $w.StatusBar.styleDefault();
            $w.StatusBar.hide();
        }

        /** Handling back button to exit **/
        $ionicPlatform.registerBackButtonAction(function () {
            if ($w.cordova && $w.cordova.plugins.Keyboard && $w.cordova.plugins.Keyboard.isVisible) {
                $w.cordova.plugins.Keyboard.close();
                return false;
            }

            //if ($w.document.getElementById('gameLayout').style.display == 'none') {
            //    var confirm = $w.confirm('Exit app ?');
            //    if (confirm) {
            //        $w.navigator.app.exitApp();
            //    }
            //}

            //-- back to home
            if ($w.plugins && $w.plugins.NativeAudio) {
                $w.plugins.NativeAudio.stop('island');
            }
            //$w.location.href = 'app.html';
        }, 100);

        function keyBoardHandler(e) {
            if ($w.StatusBar) {
                $w.StatusBar.hide();
                $w.focus();
            }
        }

        $w.addEventListener('native.keyboardshow', function () {
            $('.popup-container').css({
                'position': 'relative',
                'padding-top': '15%'
            });

            $('#inputNicknameForm').addClass('onKeyboardShow');
            keyBoardHandler();
        });
        $w.addEventListener('native.keyboardhide', function () {
            $('.popup-container').css({
                'position': 'absolute',
                'padding-top': 'initial'
            });
            $('#inputNicknameForm').removeClass('onKeyboardShow');
            keyBoardHandler();
        });


        var waitingT;
        $w.addEventListener('pause', function () {
            $w.GameApp.Sounds.bgm1().pause();

            waitingT = $w.setTimeout(function () {
                $w.navigator.app.exitApp();
            }, 60000);
        });
        $w.addEventListener('resume', function () {
            $w.clearTimeout(waitingT);
            $w.GameApp.Sounds.bgm1().play();
            //$w.open('index.html', '_self');
        });
    }

    function InitializeModule(ionicPlatform, $rootScope, $http, $ionicLoading, $q) {
        $ionicPlatform = ionicPlatform;
        $w.GameApp.http = $http;
        $w.GameApp.ionicLoading = $ionicLoading;
        $w.GameApp.rootScope = $rootScope;

        $w.GameApp.rootScope.reloadPlayerData = function () { };
        $w.GameApp.rootScope.$q = $q;

        $ionicPlatform.ready(function () {
            onIonicReady();
            $w.runGame();
        });

        $http.defaults.transformRequest = function (_data) {
            if (_data === undefined) {
                return _data;
            }

            var data = Object(_data);
            data.sessid = $w.GameApp.getSess();
            return $.param(data);
        };
    }
    function ConfigurationModule($httpProvider) {
        $httpProvider.defaults.transformRequest = function (_data) {
            if (_data === undefined) {
                return _data;
            }

            var data = Object(data);
            data.sessid = $w.GameApp.getSess();
            //console.log($w.GameApp.getSess());
            return $.param(data);
        };
        $httpProvider.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded;charset=utf-8;';
    }

    $w.angular.module('gamesapp', ['ionic']).run(['$ionicPlatform', '$rootScope', '$http', '$ionicLoading', '$q', InitializeModule]);
    $w.angular.module('gamesapp').config(['$httpProvider', ConfigurationModule]);
})(this);



/**
 * Init player info dari server
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {
    var $ = $w.jQuery;
    var serverURL = $w.GameApp.serverURL;
    var rendererOptions = {
        antialiasing: false,
        transparent: true,
        resolution: $w.devicePixelRatio,
        autoResize: true
    };


    function initGame() {
        $w.GameApp.isInitialized = true;

        function checkVersion() {
            if ($w.cordova) {
                $w.GameApp.uuid = $w.device.uuid;
                $w.cordova.getAppVersion.getVersionNumber(function (version) {
                    $w.GameApp.version = version;
                    checkServer();
                });
            } else {
                checkServer();
            }
        }

        function checkServer() {
            var oData = {};
            var pref = $w.izyObject('preference').get(1);
            if ($w.device) {
                oData = {
                    uuid: $w.GameApp.uuid,
                    platform: $w.device.platform,
                    connectedAccountId: pref.connectedAccountId,
                    device: JSON.stringify($w.device),
                    version: $w.GameApp.version
                };
            } else {
                //-- run gm account
                oData = {
                    uuid: 'hatchmarket',
                    platform: 'none',
                    connectedAccountId: 'hatchmarket_2',
                    version: '3.1.1',
                    device: 'emulator'
                };
            }


            $.get(serverURL, oData, responCheckServer).error(function (response) {
                console.log(response, oData);
                if ($w.device) {
                    //alert('Unable connect to server !');
                    return $w.navigator.notification.alert('Unable connect to server !', function () {
                        $w.location = 'index.html';
                    });

                }
            });

            console.log('running to server');
        }

        function responCheckServer(response) {
            if (response) {
                var _response = response;

                /** Save Sess id **/
                $w.GameApp.sessid = response.sessid;
                $w.izyObject('sessid').store({id: 1, sessid: $w.GameApp.sessid});

                /** running server time **/
                $w.GameApp.serverDate = new Date(_response.serverdate);

                /** validate version **/
                var isVersionAvailable = $w.GameApp.appversion.validate(_response.version);
                if (!isVersionAvailable) {
                    $w.showAlert('Update available, please install the new version.');
                }

                /** validate server status **/
                if (_response.serverstatus !== 'active') {
                    //alert(_response.servermsg);
                    //$w.open('index.html', '_self');
                    //return;
                    return $w.navigator.notification.alert(_response.servermsg, function () {
                        $w.location = 'index.html';
                    });
                }
            }

            //$w.GameApp.loadSound('island');
            //var regionId = $w.getQueryVariable('regionId');
            $w.initAttack();
        }

        /*
         $w.addEventListener('hnmready', function () {
         $('#loadertrans').fadeOut();
         });
         */
        $w.loadAttackFont(function () {
            $w.GameApp.initializePreference(checkVersion);
        });

        console.log('begin run');
    }

    $w.GameApp = $w.GameApp || {};
    $w.GameApp.serverURL = serverURL;
    $w.GameApp.rendererOptions = rendererOptions;

    $w.runGame = initGame;
})(this);

/** 
 * Font Attack Battle
 * @param $w 
 **/
(function ($w) {
    function loadFont(callbackFunc) {
        $w.WebFontConfig = {
            custom: {
                families: ['Quicksand-Bold', 'PineappleDemo'],
                urls: ['asset/fonts/Quicksand-Bold/styles.css', 'attack/PineappleDemo/styles.css']
            }, active: function () {
                callbackFunc();
            }
        };

        // include the web-font loader script
        /* jshint ignore:start */
        (function () {
            var wf = $w.document.createElement('script');
            //wf.src = ('https:' === document.location.protocol ? 'https' : 'http') + '://ajax.googleapis.com/ajax/libs/webfont/1/webfont.js';
            wf.src = 'asset/js/webfontloader.js';
            wf.type = 'text/javascript';
            wf.async = 'true';
            var s = $w.document.getElementsByTagName('script')[0];
            s.parentNode.insertBefore(wf, s);
        })();
        /* jshint ignore:end */
    }

    $w.loadAttackFont = loadFont;
})(this);

/**
 * versioning
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {
    'use strict';
    var av = {};

    av.minVer = '1.0.5';
    av.validate = function (version) {
        var ver1 = String(av.minVer).split('.');
        var ver2 = String(version).split('.');

        var v1 = Number(ver1[0] + ver1[1] + ver1[2]);
        var v2 = Number(ver2[0] + ver2[1] + ver2[2]);

        if (v1 > v2) {
            return false;
        }

        return true;
    };

    $w.GameApp.appversion = av;
})(this);

