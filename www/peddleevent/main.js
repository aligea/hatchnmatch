'use strict';

/**
 * Ionic first run
 * @param {type} $w
 * @returns {undefined}
 */
(function FirstRun($w) {
    var $ionicPlatform;

    function onIonicReady() {
        if (window.cordova && window.cordova.plugins.Keyboard) {
            // Hide the accessory bar by default (remove this to show the accessory bar above the keyboard
            // for form inputs)
            cordova.plugins.Keyboard.hideKeyboardAccessoryBar(true);

            // Don't remove this line unless you know what you are doing. It stops the viewport
            // from snapping when text inputs are focused. Ionic handles this internally for
            // a much nicer keyboard experience.
            cordova.plugins.Keyboard.disableScroll(true);
        }
        if (window.StatusBar) {
            StatusBar.styleDefault();
            StatusBar.hide();
        }

        /** Handling back button to exit **/
        $ionicPlatform.registerBackButtonAction(function () {
            if (window.cordova && window.cordova.plugins.Keyboard && window.cordova.plugins.Keyboard.isVisible) {
                cordova.plugins.Keyboard.close();
                return;
            }

            //if ($w.document.getElementById('gameLayout').style.display == 'none') {
            //    var confirm = $w.confirm('Exit app ?');
            //    if (confirm) {
            //        $w.navigator.app.exitApp();
            //    }
            //}

            //-- back to home
            if (window.plugins && window.plugins.NativeAudio) {
                window.plugins.NativeAudio.stop('island');
            }
            //window.location.href = 'app.html';
        }, 100);

        function keyBoardHandler(e) {
            if (window.StatusBar) {
                StatusBar.hide();
                window.focus();
            }
        }

        window.addEventListener('native.keyboardshow', function () {
            $('.popup-container').css({
                'position': 'relative',
                'padding-top': '15%'
            });

            $('#inputNicknameForm').addClass('onKeyboardShow');
            keyBoardHandler();
        });
        window.addEventListener('native.keyboardhide', function () {
            $('.popup-container').css({
                'position': 'absolute',
                'padding-top': 'initial'
            });
            $('#inputNicknameForm').removeClass('onKeyboardShow');
            keyBoardHandler();
        });


        var waitingT;
        window.addEventListener('pause', function () {
            window.GameApp.Sounds.bgm1().pause();

            waitingT = window.setTimeout(function () {
                $w.navigator.app.exitApp();
            }, 60000);
        });
        window.addEventListener('resume', function () {
            window.clearTimeout(waitingT);
            window.GameApp.Sounds.bgm1().play();
            //window.open('index.html', '_self');
        });
    }

    function InitializeModule(ionicPlatform, $rootScope, $http, $ionicLoading) {
        $ionicPlatform = ionicPlatform;
        $w.GameApp.http = $http;
        $w.GameApp.ionicLoading = $ionicLoading;
        $w.GameApp.rootScope = $rootScope;

        $w.GameApp.rootScope.reloadPlayerData = function () { };
        $ionicPlatform.ready(function () {
            onIonicReady();
            $w.runPeddleEvent($w.main.setup);
        });

        $http.defaults.transformRequest = function (_data) {
            if (_data === undefined) {
                return _data;
            }

            var data = Object(_data);
            data.sessid = $w.GameApp.getSess();
            return $.param(data);
        }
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
        }
        $httpProvider.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded;charset=utf-8;';
    }

    $w.angular.module('gamesapp', ['ionic']).run(['$ionicPlatform', '$rootScope', '$http', '$ionicLoading', InitializeModule]);
    $w.angular.module('gamesapp').config(['$httpProvider', ConfigurationModule]);
})(window);

(function ($w) {
    var $ = $w.jQuery;
    var serverURL = $w.GameApp.serverURL;
    var rendererOptions = {
        antialiasing: false,
        transparent: true,
        resolution: window.devicePixelRatio,
        autoResize: true
    };
    var init = function (cb) {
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
                    connectedAccountId: 'hatchmarket'
                };
            }

            $.get(serverURL, oData, responCheckServer).error(function (response) {
                console.log(response, oData);
                if ($w.device) {
                    //alert('Unable connect to server !');
                    return navigator.notification.alert('Unable connect to server !', function () {
                        window.location = 'index.html';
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
                    return navigator.notification.alert(_response.servermsg, function () {
                        window.location = 'index.html';
                    });
                }
            }

            if (typeof cb === 'function') {
                cb();
            }

        }

        $w.GameApp.initializePreference(checkVersion);
        console.log('begin run');
    };

    $w.GameApp = $w.GameApp || {};
    $w.GameApp.serverURL = serverURL;
    $w.GameApp.rendererOptions = rendererOptions;
    $w.runPeddleEvent = init;
})(window);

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
})(window);

/**
 * Global Function
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {
    $w.PIXI.Sprite.prototype.callback = function () { };

    /**
     * Untuk membuat sprite menjadi button
     * @param {function} onClick
     */
    $w.PIXI.Sprite.prototype.clickable = function (onClick) {
        var self = this;
        var onButtonDown = function () {
            this.alpha = 0.8;
        };
        var onButtonUp = function () {
            this.alpha = 1;
        };
        var noop = function () {
            if (typeof this.callback === 'function') {
                self.callback();
            } else {
                $w.console.log(self.callback);
            }
            //$w.console.info('button click/tap');
        };

        self.interactive = true;
        // set the mousedown and touchstart callback...
        self.on('mousedown', onButtonDown);
        self.on('touchstart', onButtonDown);
        // set the mouseup and touchend callback...
        self.on('mouseup', onButtonUp);
        self.on('touchend', onButtonUp);
        self.on('mouseupoutside', onButtonUp);
        self.on('touchendoutside', onButtonUp);
        self.tap = noop;
        self.click = noop;
        self.callback = onClick;
    };

    /**
     * Untuk memunculkan default confirm box
     * @param {string} text
     * @param {function} callback
     * @returns {undefined}
     */
    $w.showConfirm = function (text, callback) {
        if ($w.navigator.notification && $w.navigator.notification.confirm) {
            $w.navigator.notification.confirm(text, function (confirm) {
                if (Number(confirm) === 1 && typeof callback === 'function') {
                    callback();
                }
            }, 'Confirmation', ['OK', 'Cancel']);
        } else {
            var konfirm = $w.confirm(text);
            if (konfirm && typeof callback === 'function') {
                callback();
            }
        }
    };
})(this);

/**
 * Setup Peddle Event
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {
    'use strict';
    var pixiCharm = new $w.Charm($w.PIXI);
    var containerview = (function () {
        var ctrl = {};
        ctrl.diamondBar = new $w.PIXI.Container();
        ctrl.coinBar = new $w.PIXI.Container();
        ctrl.chatBar = {};
        ctrl.playerlistcontainer = {};

        return ctrl;
    })();
    var rendering = (function () {
        var self = {};

        self.fontName = 'OpenSans';
        self.root = new $w.PIXI.Container();
        self.scale = $w.devicePixelRatio;
        self.initRenderer = function () {
            var tWidth = 1080;
            var tHeight = 1920;
            var a = $w.innerWidth / 1080;
            var b = $w.innerHeight / 1920;
            var scl = Math.min(a, b);
            if (scl === b) {
                tHeight = $w.innerHeight;
                tWidth = tHeight / 1920 * 1080;
            } else {
                tWidth = $w.innerWidth;
                tHeight = tWidth / 1080 * 1920;
            }

            //console.log(tWidth, tHeight, $w.devicePixelRatio);

            $w.GameApp.renderer = new $w.PIXI.autoDetectRenderer(tWidth, tHeight, $w.GameApp.rendererOptions, true);
            //window.GameApp.renderer = new $w.PIXI.WebGLRenderer(tWidth, tHeight, $w.GameApp.rendererOptions);
            $w.GameApp.renderer.view.style.margin = 'auto';
            //window.GameApp.renderer.view.style.border = '1px solid red';
            //window.GameApp.renderer.view.style.postion = 'relative';
            // window.GameApp.renderer.plugins.interaction.destroy();

            self.scale = Math.min(($w.GameApp.renderer.width) / 1080, ($w.GameApp.renderer.height) / 1920);
            self.scale = self.scale / $w.devicePixelRatio;
            $('#gameLayout').html($w.GameApp.renderer.view);

            self.initLayout();
        };
        self.initAssets = function () {
            var assets = (function () {
                var assets = [];

                //-- add char
                for (var i = 1; i <= 20; i++) {
                    assets.push({name: 'pchar_' + i, url: 'peddleevent/assets/pchar/' + i + '.png'});
                }

                assets.push({name: 'background', url: 'peddleevent/assets/background-1.jpg'});
                assets.push({name: 'btn_back', url: 'peddleevent/assets/btn-back.png'});
                assets.push({name: 'wrapper_diamond', url: 'peddleevent/assets/wrapper-diamond.png'});
                assets.push({name: 'wrapper_coin', url: 'peddleevent/assets/wrapper-coin.png'});
                assets.push({name: 'reward_image', url: 'peddleevent/assets/event-reward.png'});
                assets.push({name: 'judul', url: 'peddleevent/assets/judul.png'});
                assets.push({name: 'btn_bid', url: 'peddleevent/assets/btn-bid.png'});
                assets.push({name: 'wrapper_value', url: 'peddleevent/assets/wrapper-value.png'});
                assets.push({name: 'wrapper_number', url: 'peddleevent/assets/wrapper-number.png'});
                assets.push({name: 'wrapper_listplayer', url: 'peddleevent/assets/wrapper-listplayer.png'});
                assets.push({name: 'bar_listplayer', url: 'peddleevent/assets/bar-listplayer.png'});
                assets.push({name: 'wrapper_bar', url: 'peddleevent/assets/wrapper-bar.png'});
                assets.push({name: 'bar_chat', url: 'peddleevent/assets/bar-chat.png'});
                assets.push({name: 'bar_history', url: 'peddleevent/assets/bar-history.png'});
                assets.push({name: 'wrapper_row', url: 'peddleevent/assets/wrapper-row.png'});

                assets.push({name: 'arrow_right', url: 'peddleevent/assets/arrow-right.png'});
                assets.push({name: 'arrow_left', url: 'peddleevent/assets/arrow-left.png'});
                assets.push({name: 'arrow_up', url: 'peddleevent/assets/arrow-up.png'});
                assets.push({name: 'arrow_down', url: 'peddleevent/assets/arrow-down.png'});


                assets.push({name: 'charclass_common', url: 'peddleevent/assets/charclass/common.png'});
                assets.push({name: 'charclass_rare', url: 'peddleevent/assets/charclass/rare.png'});
                assets.push({name: 'charclass_epic', url: 'peddleevent/assets/charclass/epic.png'});
                assets.push({name: 'charclass_legend', url: 'peddleevent/assets/charclass/legend.png'});

                return assets;
            })();
            var initFont = function (callback) {
                $w.WebFontConfig = {
                    custom: {
                        families: ['OpenSans', 'Oswald-Bold'],
                        urls: ['peddleevent/assets/OpenSans/styles.css', 'peddleevent/assets/Oswald-Bold/styles.css']
                    }, active: function () {
                        callback();
                    }
                };
                // include the web-font loader script1
                /* jshint ignore:start */
                (function () {
                    var wf = document.createElement('script');
                    //wf.src = ('https:' === document.location.protocol ? 'https' : 'http') + '://ajax.googleapis.com/ajax/libs/webfont/1/webfont.js';
                    wf.src = 'asset/js/webfontloader.js';
                    wf.type = 'text/javascript';
                    wf.async = 'true';
                    var s = document.getElementsByTagName('script')[0];
                    s.parentNode.insertBefore(wf, s);
                })();
                /* jshint ignore:end */
            };

            initFont(function () {
                $w.PIXI.loader.add(assets).load(self.initRenderer);
            });

        };
        self.createPage = function (pageNo) {
            var res = $w.PIXI.loader.resources;
            var playersinthis = (function () {
                var result = [];
                var start = (pageNo - 1) * 10;
                var end = pageNo * 10;

                for (var i = start; i < end; i++) {
                    result.push($w.dataJson.players[i]);
                }

                return result;
            })();
            var createColumnView = function (isLeftCol) {
                var contain = new $w.PIXI.Container();
                var idx = (isLeftCol) ? 0 : 5;
                var start = (pageNo - 1) * 10;
                var nomor = (isLeftCol) ? start + 1 : start + 6;
                for (var i = 0; i < 5; i++) {
                    var participant = Object(playersinthis[idx]);
                    var wrap = (function () {
                        var spr = new $w.PIXI.Sprite(res.wrapper_row.texture);
                        spr.position.y = (spr.height) * i;
                        spr.alpha = 0;
                        return spr;
                    })();
                    var tNo = (function (parent) {

                        var text = new $w.PIXI.Text(nomor,
                                {font: 'bold 35px ' + rendering.fontName, fill: '#663009', align: 'center'});
                        text.position.y = ((parent.height - text.height) / 2) + (i * parent.height);
                        text.position.x = 5;
                        return text;
                    })(wrap);
                    var charimg = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res['pchar_' + participant.pchar_id].texture);
                        spr.position.y = ((parent.height - spr.height) / 2) + (i * parent.height);
                        spr.position.x = 85;
                        return spr;
                    })(wrap);
                    var rowincol = (function (sibling, parent) {
                        var ct = new $w.PIXI.Container();
                        var text = new $w.PIXI.Text(participant.pname,
                                {font: 'bold 30px ' + rendering.fontName, fill: '#663009', align: 'center'});
                        var label = (function (sibling) {
                            var spr = new $w.PIXI.Sprite(res['charclass_' + participant.pchar_class].texture);
                            var text = new $w.PIXI.Text(participant.pchar_name,
                                    {font: 'bold 23px ' + rendering.fontName, fill: '#fff', align: 'center'});
                            text.position.y = (spr.height - text.height) / 2;
                            text.position.x = 5;
                            spr.addChild(text);

                            spr.position.y = sibling.position.y + sibling.height + 5;
                            return spr;
                        })(text);

                        ct.addChild(text);
                        ct.addChild(label);

                        ct.position.x = sibling.position.x + sibling.width + 25;
                        ct.position.y = parent.position.y + ((parent.height - ct.height) / 2);
                        return ct;
                    })(charimg, wrap);
                    contain.addChild(wrap);
                    contain.addChild(tNo);
                    contain.addChild(charimg);
                    contain.addChild(rowincol);
                    idx++;
                    nomor++;
                }

                contain.position.x = (isLeftCol) ? 65 : 625;
                contain.position.y = 10;
                return contain;
            };
            var container1 = new $w.PIXI.Container();

            /*
             var leftCol = (function () {
             var contain = new $w.PIXI.Container();
             for (var i = 0; i < 5; i++) {
             var wrap = (function () {
             var spr = new $w.PIXI.Sprite(res.wrapper_row.texture);
             spr.position.y = (spr.height) * i;
             spr.alpha = 0;
             return spr;
             })();
             var tNo = (function (parent) {
             var text = new $w.PIXI.Text(i + 1,
             { font: 'bold 40px ' + rendering.fontName, fill: '#663009', align: 'center' });
             text.position.y = ((parent.height - text.height) / 2) + (i * parent.height);
             text.position.x = 10;
             return text;
             })(wrap);
             var charimg = (function (parent) {
             var spr = new $w.PIXI.Sprite(res['pchar_' + (i + 1)].texture);
             spr.position.y = ((parent.height - spr.height) / 2) + (i * parent.height);
             spr.position.x = 85;
             return spr;
             })(wrap);
             var rowincol = (function (sibling, parent) {
             var ct = new $w.PIXI.Container();
             var text = new $w.PIXI.Text('Player ' + (i + 1),
             { font: 'bold 30px ' + rendering.fontName, fill: '#663009', align: 'center' });
             var label = (function (sibling) {
             var spr = new $w.PIXI.Sprite(res['charclass_common'].texture);
             var text = new $w.PIXI.Text('Scoloclaw1',
             { font: 'bold 23px ' + rendering.fontName, fill: '#fff', align: 'center' });
             text.position.y = (spr.height - text.height) / 2;
             text.position.x = 5;
             spr.addChild(text);
             
             spr.position.y = sibling.position.y + sibling.height + 5;
             return spr;
             })(text);
             
             ct.addChild(text);
             ct.addChild(label);
             
             ct.position.x = sibling.position.x + sibling.width + 10;
             ct.position.y = parent.position.y + ((parent.height - ct.height) / 2);
             return ct;
             })(charimg, wrap);
             contain.addChild(wrap);
             contain.addChild(tNo);
             contain.addChild(charimg);
             contain.addChild(rowincol);
             
             }
             contain.position.x = 65;
             contain.position.y = 10;
             return contain;
             })();
             var rightCol = (function () {
             var contain = new $w.PIXI.Container();
             for (var i = 0; i < 5; i++) {
             var wrap = new $w.PIXI.Sprite(res.wrapper_row.texture);
             wrap.position.y = (wrap.height) * i;
             
             contain.addChild(wrap);
             }
             contain.position.x = 619;
             contain.position.y = 10;
             return contain;
             })();
             */

            var leftCol = new createColumnView(true);
            var rightCol = new createColumnView(false);

            container1.addChild(leftCol);
            container1.addChild(rightCol);
            return container1;
        };
        self.initLayout = function () {
            var res = $w.PIXI.loader.resources;
            var scale = rendering.scale;
            var background = (function () {
                var bg = new $w.PIXI.Sprite(res.background.texture);

                return bg;
            })();
            var row1 = (function (sibling) {
                var container = new $w.PIXI.Container();
                var btnBack = (function () {
                    var btn = new $w.PIXI.Sprite(res.btn_back.texture);
                    btn.clickable(function () {
                        $w.showConfirm('Are you sure want to quit ?', function () {
                            $w.location = 'app.html';
                        });
                    });

                    return btn;
                })();
                var reward = (function () {
                    var sprite = new $w.PIXI.Sprite(res.reward_image.texture);
                    sprite.position.x = sibling.width - sprite.width;
                    sprite.clickable(function () { });

                    return sprite;
                })();
                var barDiamond = (function () {
                    var spr = new $w.PIXI.Sprite(res.wrapper_diamond.texture);

                    spr.position.set(165, 51);
                    return spr;
                })();
                var barCoin = (function () {
                    var spr = new $w.PIXI.Sprite(res.wrapper_coin.texture);

                    spr.position.set(343, 51);
                    return spr;
                })();
                var judul = (function () {
                    var spr = new $w.PIXI.Sprite(res.judul.texture);
                    spr.position.set(60, 195);
                    return spr;
                })();
                var namaEvent = (function () {
                    var text = new $w.PIXI.Text('Periode Pertama',
                            {font: 'normal 90px Oswald-Bold', fill: '#435073', align: 'center'});
                    text.position.set(60, 260);
                    return text;
                })();
                var penjelasan = (function (sibling) {
                    var text = new $w.PIXI.Text('Lorem ipsum dolor sit amet, consectetuer adipiscing elit, \n seddiam nonummy nibh euismod tinci',
                            {font: 'normal 20px ' + rendering.fontName, fill: '#435073', align: 'left'});

                    text.position.y = sibling.position.y + sibling.height + 20;
                    text.position.x = sibling.position.x;

                    return text;
                })(namaEvent);

                container.addChild(penjelasan);
                container.addChild(namaEvent);
                container.addChild(judul);
                container.addChild(btnBack);
                container.addChild(reward);
                container.addChild(barDiamond);
                container.addChild(barCoin);

                //--setup controller 
                containerview.coinBar = barCoin;
                containerview.diamondBar = barDiamond;

                return container;
            })(background);
            var row2 = (function () {
                var container = new $w.PIXI.Container();

                return container;
            })();
            var row3 = (function () {
                var container = new $w.PIXI.Container();
                var bidbtn = (function () {
                    var btn = new $w.PIXI.Sprite(res.btn_bid.texture);
                    btn.clickable(function () { });
                    btn.position.set(711, 800);
                    //pixiCharm.breathe(btn, 1.01, 1.01, 20);
                    pixiCharm.strobe(btn, 1.01, 1.01, 1.01, 20);
                    return btn;
                })();
                var wrappervalue = (function () {
                    var container = new $w.PIXI.Container();
                    var spr = new $w.PIXI.Sprite(res.wrapper_value.texture);

                    var cols = (function (num) {
                        var makecolumn = function (char) {
                            var container = new $w.PIXI.Container();
                            var spr = new $w.PIXI.Sprite(res.wrapper_number.texture);
                            var text = new $w.PIXI.Text(char,
                                    {font: 'normal 100px Oswald-Bold', fill: '#435073', align: 'center'});
                            text.position.x = (spr.width - text.width) / 2;
                            text.position.y = (spr.height - text.height) / 2;

                            spr.alpha = 0;

                            container.addChild(spr);
                            container.addChild(text);

                            return container;
                        };
                        var container = new $w.PIXI.Container();
                        var str = (function () {
                            var snum = String(num);
                            if (snum.length < 6) {
                                var sisa = 6 - snum.length;
                                for (var i = 0; i < sisa; i++) {
                                    snum = ' ' + snum;
                                }
                            }

                            return snum;
                        })();
                        for (var i = 0; i < str.length; i++) {
                            var obj = new makecolumn(str[i]);
                            obj.position.x = (obj.width * i) - (i * str.length);
                            container.addChild(obj);
                        }


                        return container;
                    })(0);

                    container.addChild(cols);
                    container.addChild(spr);
                    container.position.set(71, 903);

                    return container;
                })();
                var text1 = (function (sibling) {
                    var text = new $w.PIXI.Text('Value :',
                            {font: 'normal 40px Oswald-Bold', fill: '#435073', align: 'center'});
                    text.position.x = sibling.position.x;
                    text.position.y = sibling.position.y - text.height - 10;
                    return text;
                })(wrappervalue);

                container.addChild(text1);
                container.addChild(wrappervalue);
                container.addChild(bidbtn);
                return container;
            })();
            var row4 = (function () {
                var container = new $w.PIXI.Container();
                var barisListplayer = (function () {
                    var cont = new $w.PIXI.Container();
                    var barListplayer = (function () {
                        var spr = new $w.PIXI.Sprite(res.bar_listplayer.texture);
                        spr.clickable(function () {
                            events.toggleChat();
                        });
                        spr.position.set(0, 1155);
                        return spr;
                    })();
                    var wrapperListplayer = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.wrapper_listplayer.texture);
                        //spr.clickable(function () {});
                        spr.position.y = sibling.position.y + sibling.height;
                        return spr;
                    })(barListplayer);
                    var arrowLeft = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.arrow_left.texture);
                        spr.position.y = sibling.position.y + ((sibling.height - spr.height) / 2);
                        spr.clickable(events.listplayer.prev);
                        return spr;
                    })(wrapperListplayer);
                    var arrowRight = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.arrow_right.texture);
                        spr.position.y = sibling.position.y + ((sibling.height - spr.height) / 2);
                        spr.position.x = sibling.width - spr.width;
                        spr.clickable(events.listplayer.next);
                        return spr;
                    })(wrapperListplayer);

                    var listcontainer = (function () {
                        var container = new $w.PIXI.Container();

                        for (var i = 0; i < 10; i++) {
                            var halaman = new self.createPage(i + 1);

                            halaman.position.x = i * res.wrapper_listplayer.texture.width;

                            container.addChild(halaman);
                        }
                        return container;
                    })();


                    wrapperListplayer.addChild(listcontainer);

                    cont.addChild(wrapperListplayer);
                    cont.addChild(barListplayer);
                    cont.addChild(arrowLeft);
                    cont.addChild(arrowRight);

                    //-- setup controller
                    containerview.playerlistcontainer = listcontainer;

                    return cont;
                })();
                var barisChat = (function () {
                    var cont = new $w.PIXI.Container();
                    var barChat = (function () {
                        var spr = new $w.PIXI.Sprite(res.bar_chat.texture);
                        spr.position.y = 1803;
                        spr.clickable(function () {
                            events.toggleChat();
                        });
                        return spr;
                    })();
                    var wrapperChat = (function (barChat) {
                        var spr = new $w.PIXI.Sprite(res.wrapper_bar.texture);
                        spr.position.y = barChat.position.y + barChat.height;
                        return spr;
                    })(barChat);
                    cont.addChild(wrapperChat);
                    cont.addChild(barChat);
                    return cont;
                })();

                container.addChild(barisListplayer);
                container.addChild(barisChat);

                //-- setup controller
                containerview.chatBar = barisChat;

                return container;
            })();

            self.root.addChild(background);
            self.root.addChild(row1);
            self.root.addChild(row2);
            self.root.addChild(row3);
            self.root.addChild(row4);
            self.root.scale.set(scale, scale);
            self.gameLoop();

            $w.dispatchEvent(new CustomEvent('peddleready', {bubble: true, cancelable: true}));
        };

        self.gameLoop = function () {
            $w.requestAnimationFrame(self.gameLoop);
            $w.GameApp.renderer.render(self.root);
            pixiCharm.update();
        };
        return self;
    })();
    var events = (function () {
        var evt = {};
        var res = $w.PIXI.loader.resources;
        evt.isOpenChat = false;
        evt.renderPlayerInfo = function () {
            var diamondValue = 0;
            var coinValue = 100;

            (function (spr) {
                var inner = (function (sibling) {
                    var value = diamondValue;
                    var text = new $w.PIXI.Text(value,
                            {font: 'normal 35px ' + rendering.fontName, fill: '#663009', align: 'center'});
                    text.position.y = (sibling.height - text.height) / 2;
                    text.position.x = (sibling.width - text.width) / 2;
                    return text;
                })(spr);
                spr.addChild(inner);
            })(containerview.diamondBar);

            (function (spr) {
                var inner = (function (sibling) {
                    var value = coinValue;
                    var text = new $w.PIXI.Text(value,
                            {font: 'normal 35px ' + rendering.fontName, fill: '#663009', align: 'center'});
                    text.position.y = (sibling.height - text.height) / 2;
                    text.position.x = (sibling.width - text.width) / 2;
                    return text;
                })(spr);
                spr.addChild(inner);
            })(containerview.coinBar);
        };
        evt.toggleChat = function () {
            var res = $w.PIXI.loader.resources;
            var openChat = function () {
                var barisChat = containerview.chatBar;
                var posy = 0 - Number(barisChat.height) + Number(res.bar_chat.texture.height);

                pixiCharm.slide(barisChat, 0, posy, 16);
            };
            var closeChat = function () {
                var barisChat = containerview.chatBar;
                var posy = containerview.chatBar.position.x + containerview.chatBar.position.height;

                pixiCharm.slide(barisChat, 0, posy, 16);
            };

            if (events.isOpenChat) {
                closeChat();
                events.isOpenChat = false;
            } else {
                openChat();
                events.isOpenChat = true;
            }
        };
        evt.listplayer = (function () {
            var lp = {};
            lp.getWidth = function () {
                return  Number(res.wrapper_listplayer.texture.width);
            };
            lp.currentPage = 0;
            lp.prev = function () {
                var xwidth = lp.getWidth();
                var acontainer = containerview.playerlistcontainer;
                var pageNo = Number(lp.currentPage - 1);
                if (pageNo < 0) {
                    return false;
                }
                var xpos = 0 - (pageNo * xwidth);
                lp.currentPage = pageNo;
                pixiCharm.slide(acontainer, xpos, acontainer.position.y, 16);
            };
            lp.next = function () {
                var xwidth = lp.getWidth();
                var acontainer = containerview.playerlistcontainer;
                var pageNo = Number(lp.currentPage + 1);
                if (pageNo > 9) {
                    return false;
                }
                var xpos = 0 - (pageNo * xwidth);

                lp.currentPage = pageNo;
                pixiCharm.slide(acontainer, xpos, acontainer.position.y, 16);
            };
            return lp;
        })();
        return evt;
    })();
    var main = (function () {
        var self = {};
        self.setup = function () {
            rendering.initAssets();
            $('#loadertrans').fadeOut();
        };
        return self;

    })();

    $w.addEventListener('layoutready', events.renderPlayerInfo);
    $w.addEventListener('peddleready', function () {
        //events.toggleChat();
        events.renderPlayerInfo();
    });
    $w.main = main;
})(this);

(function ($w) {
    'use strict';
    var dataJson = {};
    var players = (function () {
        var arr = [];
        for (var i = 0; i < 100; i++) {
            var j = i + 1;
            var idx = (j > 20) ? j % 20 : j;

            if (idx === 0) {
                idx = 1;
            }

            var cclass = 'common';
            if (idx > 12 && idx < 17) {
                cclass = 'rare';
            }
            if (idx > 17 && idx < 19) {
                cclass = 'epic';
            }
            if (idx === 20) {
                cclass = 'legend';
            }

            var o = {id: i + 1, pname: 'Player ' + (i + 1), pchar_id: idx, pchar_class: cclass, pchar_name: 'CharName' + idx};
            arr.push(o);
        }

        arr = arr.shuffle();

        return arr;
    })();

    dataJson.players = players;
    $w.dataJson = dataJson;
})(this);

