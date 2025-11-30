'use strict';
/**
 * Peddle Event
 * @param $w as window
 */
(function ($w) {
    var uri = (function () {
        var s = 'http://hatchmarket.southeastasia.cloudapp.azure.com:8000';
        if (!$w.cordova) {
            s = 'http://127.0.0.1:8000';
        }
        return s;
    })();
    var $ = $w.jQuery;
    var peddle = null;

    /**
     * Comunication with server
     * @param {string} endpoint
     * @param {object} objdata
     * @returns {premise} http.post
     */
    function http(endpoint, objdata) {
        var obj = Object(objdata);
        obj.pid = $w.GameApp.sessid.toString().split('-')[0];
        obj.sid = $w.GameApp.sessid.toString().split('-')[1];

        return $w.GameApp.http.post(uri + endpoint, obj);
    }

    function amCtrl($scope, $ionicModal, $ionicPopup) {
        var initRenderer = function () {
            var self = {};
            var scale = $w.devicePixelRatio;
            var buttonBusiness = (function () {
                var onButtonDown = function () {
                    this.alpha = 0.8;
                };
                var onButtonUp = function () {
                    this.alpha = 1;
                };
                var noop = function () {
                    if (typeof this.callback === 'function') {
                        this.callback();
                    } else {
                        console.log(callback);
                    }
                };
                return {
                    setup: function (btn) {
                        btn.interactive = true;
                        // set the mousedown and touchstart callback...
                        btn.on('mousedown', onButtonDown);
                        btn.on('touchstart', onButtonDown);
                        // set the mouseup and touchend callback...
                        btn.on('mouseup', onButtonUp);
                        btn.on('touchend', onButtonUp);
                        btn.on('mouseupoutside', onButtonUp);
                        btn.on('touchendoutside', onButtonUp);
                        btn.tap = noop;
                        btn.click = noop;
                        return btn;
                    }
                };
            })();

            self.root = new $w.PIXI.Container();
            self.setup = function () {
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

                $w.GameApp.renderer = new $w.PIXI.autoDetectRenderer(tWidth, tHeight, $w.GameApp.rendererOptions, true);
                //window.GameApp.renderer = new $w.PIXI.WebGLRenderer(tWidth, tHeight, $w.GameApp.rendererOptions);
                $w.GameApp.renderer.view.style.margin = 'auto';
                //window.GameApp.renderer.view.style.border = '1px solid red';
                window.GameApp.renderer.view.style.postion = 'relative';
                // window.GameApp.renderer.plugins.interaction.destroy();

                scale = Math.min(($w.GameApp.renderer.width) / 1080, ($w.GameApp.renderer.height) / 1920);
                scale = scale / $w.devicePixelRatio;
                $('#register-layout').html($w.GameApp.renderer.view);

                self.initAssets();
            };
            self.initAssets = function () {
                var assetToLoad = [];
                var assets = [
                    {name: 'peddle_bg', url: 'peddleevent/assets/bg-peddle-register.jpg'},
                    {name: 'peddle_registerbtn', url: 'peddleevent/assets/register-button.png'},
                    {name: 'peddle_logo', url: 'peddleevent/assets/logo-1.png'},
                    {name: 'peddle_emblem', url: 'peddleevent/assets/emblem-peddle.png'}
                ];

                for (var i = 0; i < assets.length; i++) {
                    if (!$w.PIXI.loader.resources[assets[i].name] || !$w.PIXI.loader.resources[assets[i].name].texture) {
                        delete $w.PIXI.loader.resources[assets[i].name];
                        assetToLoad.push(assets[i]);
                    }
                }

                if (assetToLoad.length > 0) {
                    $w.PIXI.loader.add(assetToLoad).load(self.createWorld);
                } else {
                    self.createWorld($w.PIXI.loader, $w.PIXI.loader.resources);
                }
            };
            self.createWorld = function (loader, res) {
                var main = (function () {
                    var background = new $w.PIXI.Sprite(res.peddle_bg.texture);
                    var logo = (function (sibling) {
                        var sprite = new $w.PIXI.Sprite(res.peddle_logo.texture);

                        sprite.position.x = (sibling.width - sprite.width) / 2;

                        return sprite;
                    })(background);
                    var regbtn = (function (sibling) {
                        var btn = new $w.PIXI.Sprite(res.peddle_registerbtn.texture);
                        btn.scale.set(0.8, 0.8);
                        btn.position.y = 1605;
                        btn.position.x = (sibling.width - btn.width) / 2;

                        btn = buttonBusiness.setup(btn);
                        btn.callback = $scope.register.open;
                        return btn;
                    })(background);
                    var wrapperText = (function () {
                        var container = new $w.PIXI.Container();
                        var sprite = (function () {
                            var sprite = new $w.PIXI.Sprite(res.peddle_emblem.texture);

                            sprite.scale.set(1, 1.2);
                            return sprite;
                        })();
                        var text1 = (function (sibling) {
                            var kata = (function () {
                                var edate = new Date(peddle.start_on);
                                var hari = $w.getNamahari(edate.getDay());
                                var bulan = $w.getNamabulan(edate.getMonth());

                                //-- 'Senin, 12 November 2016 \n 22:00 WIB'

                                var t = hari + ', ' + edate.getDate() + ' ' + bulan + ' ' + edate.getFullYear();
                                var a = ' \n' + ('0' + (edate.getHours() + 1)).slice(-2) + ' : ' + ('0' + (edate.getMinutes())).slice(-2) + ' WIB';

                                t = t + a;

                                return t;
                            })();
                            var text = new $w.PIXI.Text(kata,
                                    {font: 'normal 40px Quicksand-Bold', fill: '#fff', align: 'center'});

                            text.position.x = (sibling.width - text.width) / 2;
                            text.position.y = 70;
                            return text;
                        })(sprite);


                        container.addChild(sprite);
                        container.addChild(text1);

                        container.position.x = (background.width - sprite.width) / 2;
                        container.position.y = 300;

                        return container;
                    })(background);
                    var exitbtn = (function (sibling) {
                        var text = new $w.PIXI.Text('Maybe Later',
                                {font: 'normal 50px Quicksand-Bold', fill: 0xfff, align: 'center'});
                        text.position.x = (background.width - text.width) / 2;
                        text.position.y = sibling.position.y + sibling.height + 10;

                        text = buttonBusiness.setup(text);
                        text.callback = function () {
                            $scope.modalpopup.hide();
                        };
                        return text;
                    })(regbtn);

                    background.addChild(wrapperText);
                    background.addChild(logo);
                    background.addChild(regbtn);
                    background.addChild(exitbtn);
                    return background;
                })();

                self.root.addChild(main);
                self.root.scale.set(scale, scale);
                self.gameLoop();
            };
            self.gameLoop = function () {
                $w.requestAnimationFrame(self.gameLoop);
                $w.GameApp.renderer.render(self.root);
            };

            self.setup();
        };

        $scope.modalpopup = (function () {
            $scope.modalpopup = {};
            $scope.modalpopup.hide = function () {};
            $ionicModal.fromTemplateUrl('peddleevent/popup-register-event.html', {
                scope: $scope,
                animation: 'slide-in-up',
                backdropClickToClose: false,
                hardwareBackButtonClose: false
            }).then(function (modal) {
                $scope.modalpopup = modal;
            });
            return $scope.modalpopup;

        })();

        /**
         * show auction market / open registration form
         * @returns {undefined}
         */
        $scope.showAutionMarket = function () {
             return $w.showAlert('Coming soon...');
             
            //-- validasi apakah ada event yang aktif
            if (peddle && peddle.id) {
                $scope.modalpopup.show();
                initRenderer();
            } else {
                $w.showAlert('Tunggu Peddle Event selanjutnya.');
            }

        };
        $scope.size = $w.getLayoutSize();
        $scope.register = (function () {
            var self = {};

            self.form = {};
            self.popup = (function () {
                var self = {};
                self.close = function () {};
                return self;
            })();
            self.submit = function () {
                $scope.modalpopup.hide();
                $scope.register.popup.close();
                $w.GameApp.ionicLoading.show();

                var param = {
                    pphone: $scope.register.form.phone,
                    eid: peddle.id,
                    pname: $w.GameApp.rootScope.playerInfo.playerId
                };
                var req = http('/peddle/registration/submit', param);
                req.finally(function () {
                    $w.GameApp.ionicLoading.hide();
                });
                req.success(function (data) {
                    var res = Object(data);
                    var showAlert = function () {
                        var text = 'Pendaftaran gagal';
                        if ($w.navigator.notification && $w.navigator.notification.alert) {
                            $w.navigator.notification.alert(text);
                        } else {
                            $w.alert(text);
                        }
                    };
                    if (String(res.status).toLowerCase() !== 'ok') {
                        return showAlert();
                    }
                    var text = 'Persiapkan monster terbaikmu dan kumpulkan coin sebanyaknya sebelum event ini dimulai.';
                    $ionicPopup.alert({
                        title: 'Pendaftaran berhasil',
                        template: text
                    });
                    $w.GameApp.rootScope.reloadPlayerData();
                });
            };
            self.open = function () {
                //-- check dulu apakah si player udah pernah 
                if (!peddle && !peddle.id) {
                    return false;
                }

                var callback = function (isRegistered) {
                    var validatePlayerCoins = function (cbfn) {
                        var showAlert = function () {
                            var text = 'Coin kamu tidak mencukupi untuk mengikuti event kali ini.`';
                            if ($w.navigator.notification && $w.navigator.notification.alert) {
                                $w.navigator.notification.alert(text);
                            } else {
                                $w.alert(text);
                            }
                        };

                        //-- validasi dulu sebelum kirim ke server;
                        var coinBalance = Number($w.GameApp.rootScope.playerInfo.coinBalance);
                        var fee = Number(peddle.fee);
                        if (coinBalance < fee) {
                            showAlert();
                        } else {
                            cbfn();
                        }
                    };

                    if (isRegistered === 1) {
                        var text = 'Kamu sudah mendaftar di event ini.';
                        if ($w.navigator.notification && $w.navigator.notification.alert) {
                            $w.navigator.notification.alert(text);
                        } else {
                            alert(text);
                        }
                    } else {
                        var showRegistrationForm = function () {
                            $scope.register.popup = $ionicPopup.show({
                                title: 'Registration',
                                subTitle: peddle.name,
                                templateUrl: 'peddleevent/popup-register-form.html',
                                scope: $scope
                            });
                        };
                        validatePlayerCoins(showRegistrationForm);
                    }
                };
                var req = http('/peddle/registration/check', {eid: peddle.id});

                $w.GameApp.ionicLoading.show();

                req.success(function (data) {
                    var res = Number(data);
                    callback(res);
                });
                req.finally(function () {
                    $w.GameApp.ionicLoading.hide();
                });
            };

            return self;
        })();

        $w.addEventListener('gameappready', function () {
            // $scope.showAutionMarket();
        });
    }

    function initialize() {
        var req = http('/peddle/current');
        req.success(function (data) {
            peddle = Object(data);
            //console.debug(peddle);
        });
        req.error(initialize);

        var o = {
            a: '1',
            b: '20'
        };

    }

    //$w.addEventListener('gameappready', initialize);
    $w.angular.module('gamesapp').controller('AuctionCtrl', ['$scope', '$ionicModal', '$ionicPopup', amCtrl]);
})(this);