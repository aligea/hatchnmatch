/**
 * Recruit controller
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {
    var $scope = {};
    var $rootScope = {};

    function initializePage() {
        var page = $w.getQueryVariable('page');
        if (page.toString() === 'recruit') {
            $w.setTimeout(function () {
                $rootScope.setSlide(3);
            }, 350);
        }
    }

    function RecruitCtrl(scope, rootScope, $ionicModal, $ionicLoading, EggService, ionicPopup) {
        $scope = scope;
        $rootScope = rootScope;

        function initializeServerData() {
            $w.GameApp.Models.Main.fetchServerData(function (data) {
                scope.totalEnergy = Number(data.MinigameData.totalEnergy);
                scope.scores = data.ScoreData;
                scope.bindCountdownEnergy();
            });
        }

        //--# popup business
        (function ($scope) {
            $ionicModal.fromTemplateUrl('templates/popup-detail-character.html', {
                scope: $scope,
                animation: 'slide-in-up',
                backdropClickToClose: false,
                hardwareBackButtonClose: false
            }).then(function (modal) {
                $scope.detailCharPopup = modal;
                //$scope.detailCharPopup.show();
            });

            function setup(_hatchedChar) {
                $scope.hatchedChar = {}; //-- for normalize data
                // $scope.resetProcessEggIncubator();

                // var text = '{"id":"2","code":"P42KGS50","parent":"FREECODE","stage":"1","nickname":"GLAUCA1","char_id":"9","dead_on":"2016-10-04 14:23:15","hatched_on":"2016-10-01 14:23:15","hatched_by":"1","eggclass":"silver","player_id":"19","is_still_alive":"1"}';
                var objChar = _hatchedChar;
                var masterChar = $w.clone($w.GameApp.CharServices.getChar(objChar.char_id));
                delete masterChar.id;

                var hatchedChar = $w.mergeObjects(objChar, masterChar);
                var thisTimer;

                hatchedChar.expiredDate = objChar.dead_on;

                $scope.availableRegion = [];
                var playerInfo = $w.izyObject('PlayerInfo').getOne();
                var currentStage = Number(playerInfo.currentEnvirontment);
                /*for (var idx = currentStage; idx > 0; idx--) {
                 var obj = window.GameApp.IslandServices.getIsland(idx);
                 $scope.availableRegion.push(obj);
                 }*/
                for (var idx = 0; idx < $w.GameApp.JsonData.island.length; idx++) {
                    var thisObj = {
                        id: $w.GameApp.JsonData.island[idx].id,
                        name: $w.GameApp.JsonData.island[idx].name,
                        isCanChoose: 'cantChoose',
                        isActiveRegion: ''
                    };
                    if (Number(thisObj.id) <= currentStage) {
                        thisObj.isCanChoose = '';
                    }
                    if (Number(thisObj.id) === Number(_hatchedChar.stage)) {
                        thisObj.isActiveRegion = 'activeRegion';
                    }
                    $scope.availableRegion.push(thisObj);
                }

                //-- inject validasi submit new char
                $scope.changeSelectedRegion = function (regionId) {
                    var obj = $('#availableRegionChooser .col');
                    var _regionId = Number(regionId);
                    var selectedRegionObj = $w.GameApp.IslandServices.getIsland(regionId);

                    $('#updateCharError').html('&nbsp;');
                    $w.clearTimeout(thisTimer);

                    //-- validasi region yg di pilih hanya yg available saja
                    if (_regionId > currentStage) {
                        var errMsg = selectedRegionObj.name + ' is not available.';
                        $('#updateCharError').html(errMsg);
                        $('#updateCharError').show();
                        thisTimer = $w.setTimeout(function () {
                            $('#updateCharError').html('&nbsp;');
                        }, 2500);
                        return;
                    }
                    ;

                    //-- validasi apakah region yg di pilih full gak
                    if (Number(selectedRegionObj.id) !== Number(_hatchedChar.stage)) {
                        var charsInSelectedRegion = $w.GameApp.CharServices.getEnviPlayerChar(selectedRegionObj.id);
                        if ((charsInSelectedRegion.length + 1) > 10) {
                            var errMsg = selectedRegionObj.name + ' is full. Choose another.';
                            $('#updateCharError').html(errMsg);
                            $('#updateCharError').show();
                            thisTimer = $w.setTimeout(function () {
                                $('#updateCharError').html('&nbsp;');
                            }, 2500);
                            return;
                        }
                    }

                    //-- jika semua ok, jalankan perintah ini
                    $.each(obj, function (key, value) {
                        var thisValue = Number($(value).attr('value'));
                        if (thisValue === Number(regionId)) {
                            obj.removeClass('activeRegion');
                            $(value).addClass('activeRegion');
                            $scope.data.stage = regionId;
                        }
                    });
                };

                $scope.data.playerCharId = hatchedChar.id;
                $scope.data.stage = hatchedChar.stage;
                $scope.selected = hatchedChar.stage;
                $scope.openDetailChar(hatchedChar, function () { });
            }

            $scope.setupNewChar = setup;
            $scope.data = {};
            $scope.openDetailChar = function (hatchedChar) {
                $scope.hatchedChar = hatchedChar;
                //console.log(hatchedChar);
                $scope.data.nickname = hatchedChar.nickname;
                //var downloadingImage = new Image();
                //downloadingImage.onload = function () {
                //    var imgSrc = this.src;
                //    $('#hatchedCharImg').attr('src', imgSrc);
                //    $scope.detailCharPopup.show();
                //    callback();
                //};
                //downloadingImage.src = hatchedChar.infoImage;

                $ionicLoading.show();
                $w.setTimeout(function () {
                    $scope.detailCharPopup.show();
                    //callback();
                    $ionicLoading.hide();
                    //$w.clearTimeout(thisTimer);
                }, 350);
            };
            $scope.closeDetailChar = function () {
                $scope.detailCharPopup.hide();
            };
            $scope.shareTo = function (socname) {
                $w.GameApp.SpreadCode.showQRCode($scope.hatchedChar.code, function () {
                    $w.GameApp.SpreadCode.shareToSocialMedia(socname);
                });
            };
            $scope.submitUpdateChar = function () {
                var callback = function () {
                    $scope.closeDetailChar();
                    //$rootScope.playerChars = window.GameApp.CharServices.getPlayerChars();

                    //-- inject di deklarasikan di controller-page-share.js
                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        $w.GameApp.rootScope.refreshSharePlayerChars();
                    })

                    //-- inject notifications
                    //window.GameApp.LocalNotif.reload();
                }

                //-- validasi dulu ..
                var params = {
                    nickname: $scope.data.nickname,
                    stage: $scope.data.stage,
                    playerCharId: $scope.data.playerCharId
                };
                var params = $scope.data;
                EggService.updatePlayerChar(params, callback);
            };

        })(scope);
        //--#

        scope.scores = [];
        scope.startCountdown;
        scope.isShowCountdown = false;
        scope.countdownText = '';
        scope.fetchServerData = initializeServerData;
        scope.totalEnergy = 1;
        scope.isCanPlay = true;
        scope.record = {totalEnergy: 5};
        scope.recruitChar = function (cid) {
            var charId = Number(cid);
            var ctext = "Are you sure want to recruit that char ?";
            var callbackSuccess = function (data) {
                $scope.scores = data.ScoreData;

                $rootScope.reloadPlayerData(function () {
                    $scope.setupNewChar(data.newchar);
                });
            };

            //-- proses validasi minReruit
            var $char;
            for (var i = 0; i < scope.scores.length; i++) {
                if (scope.scores[i].cid === charId) {
                    $char = scope.scores[i];
                    break;
                }
            }
            if (Number($char.exch) > Number($char.total)) {
                return $w.showAlert('Need ' + $char.exch + ' to recruit this char.');
            }

            //-- validasi apakah island penuh ?
            var _playerInfo = $w.izyObject('PlayerInfo').getOne();
            var _playerChars = $w.GameApp.CharServices.getPlayerChars();
            if (Number(_playerInfo.maxPopulation) < Number(_playerChars.length + 1)) {
                return $w.alert('You already reach max population. Please expand your island.');
            }

            if ($w.navigator.notification && $w.navigator.notification.confirm) {
                $w.navigator.notification.confirm(ctext, function (confirm) {
                    if (Number(confirm) === 1) {
                        $w.GameApp.Models.Main.exchange(charId, callbackSuccess);
                        scope.exchange.close();
                    }
                }, 'Confirmation', ['Yes', 'Later']);
            } else {
                var konfirm = $w.confirm(ctext);
                if (konfirm) {
                    $w.GameApp.Models.Main.exchange(charId, callbackSuccess);
                    scope.exchange.close();
                }
            }
        };
        scope.playHnm = function () {
            $w.location = 'hatchnmatch.html';
        };
        scope.buyEnergy = function () {
            var playerInfo = $w.GameApp.Models.Main.playerInfo;
            var ctext = 'Are you sure want to refill energy with 5 diamonds ?';
            var callback = function (data) {
                scope.totalEnergy = Number(data.MinigameData.totalEnergy);
                scope.bindCountdownEnergy();
            };

            //-- validasi
            if (Number(playerInfo.diamondBalance) < 5) {
                return $w.showAlert("You don't have enough diamonds.");
            }

            if ($w.navigator.notification && $w.navigator.notification.confirm) {
                $w.navigator.notification.confirm(ctext, function (confirm) {
                    if (Number(confirm) === 1) {
                        $w.GameApp.Models.Main.refillEnergy(callback);
                    }
                }, 'Confirmation', ['Yes', 'Later']);
            } else {
                var konfirm = $w.confirm(ctext);
                if (konfirm) {
                    $w.GameApp.Models.Main.refillEnergy(callback);
                }
            }
        };
        scope.openExchange = function () {
            scope.exchange = ionicPopup.show({
                title: 'Exchange',
                templateUrl: 'templates/popup-recruit.html',
                scope: scope
            });
        };
        scope.bindCountdownEnergy = function () {
            $w.removeEventListener('serverdatetick', scope.countdownListener);
            if (scope.totalEnergy === 5) {
                scope.isShowCountdown = false;
            } else {
                scope.isShowCountdown = true;
                $w.addEventListener('serverdatetick', scope.countdownListener);
            }
        };
        scope.countdownListener = function () {
            var finishOnNumber = Number(Date.parse(new Date($w.GameApp.Models.Main.startCountdown))) + 7200000;
            var countdown = $w.GameApp.getTimeRemaining(finishOnNumber);
            var $now = Number(Date.parse($w.GameApp.serverDate));
            if (finishOnNumber > $now) {
                scope.countdownText = ('0' + countdown.hours).slice(-2) + ':' + ('0' + countdown.minutes).slice(-2) + ':' + ('0' + countdown.seconds).slice(-2);
            } else {
                initializeServerData();
            }
        };

        $w.addEventListener('gameappready', initializeServerData);
    }

    $w.hatchNmatch = $w.hatchNmatch || {Data: {}};
    $w.addEventListener('gameappready', initializePage);
    $w.angular.module('gamesapp').controller('RecruitCtrl', ['$scope', '$rootScope', '$ionicModal', '$ionicLoading', 'EggService', '$ionicPopup', RecruitCtrl]);
})(this);

/**
 *  Help Char Page Controller
 * @param {type} w
 * @returns {undefined}
 */
(function HelpCharClass(w) {
    'use strict';
    var angular = w.angular,
            $ = w.jQuery;
    function HelpCharCtrl(scope, ionicPopup) {
        scope.helpChar = function () {
            scope.char = ionicPopup.show({
                title: 'CHARACTERS',
                templateUrl: 'templates/popup-help-character.html',
                scope: scope
            });
        };

    }

    angular.module('gamesapp').controller('HelpCharCtrl', ['$scope', '$ionicPopup', HelpCharCtrl]);
})(this);

(function HelpEggClass(w) {
    'use strict';
    var angular = w.angular,
            $ = w.jQuery;

    function HelpEggCtrl(scope, ionicPopup) {
        scope.helpEgg = function () {
            scope.egg = ionicPopup.show({
                title: 'EGGCODE',
                templateUrl: 'templates/popup-help-eggcode.html',
                scope: scope
            });
        };
        scope.tutorialEgg = function () {
            if (w.VideoPlayer) {
                w.VideoPlayer.play('http://hatchmarket.id/video/video1.mp4',
                        {
                            volume: 0.5,
                            scalingMode: w.VideoPlayer.SCALING_MODE.SCALE_TO_FIT_WITH_CROPPING
                        },
                        function () {
                            //w.VideoPlayer.close();
                            //.navigator.notification.alert('success');
                        },
                        function (err) {
                            console.log(err);
                            //w.navigator.notification.alert('fail');
                        }
                );
            }

            /*
             w.requestFileSystem(LocalFileSystem.PERSISTENT, 0, function (fs) {
             var basepath = fs.root.path;
             //var videoUrl = basepath + '/www/video/video1.mp4';
             
             // Play a video with callbacks
             var options = {
             successCallback: function () {
             console.log("Video was closed without error.");
             //w.navigator.notification.alert("Video was closed without error.");
             },
             errorCallback: function (errMsg) {
             console.log("Error! " + JSON.stringify(errMsg));
             //w.navigator.notification.alert("Error! " + JSON.stringify(errMsg));
             
             },
             orientation: 'landscape'
             };
             window.plugins.streamingMedia.playVideo('http://hatchmarket.id/video/video1.mp4', options);
             });
             */
        };
    }
    angular.module('gamesapp').controller('HelpEggCtrl', ['$scope', '$ionicPopup', HelpEggCtrl]);
})(this);

(function HelpIslClass(w) {
    'use strict';
    var angular = w.angular,
            $ = w.jQuery;

    function HelpIslCtrl(scope, ionicPopup) {
        scope.helpIsl = function () {
            scope.isl = ionicPopup.show({
                title: 'ISLAND',
                templateUrl: 'templates/popup-help-island.html',
                scope: scope
            });
        };
    }


    angular.module('gamesapp').controller('HelpIslCtrl', ['$scope', '$ionicPopup', HelpIslCtrl]);
})(this);

(function SettingClass(w) {
    'use strict';
    var angular = w.angular,
            $ = w.jQuery;
    var thisPopup = {};
    var $w = w;

    function SettingCtrl(scope, ionicPopup, rootScope, $ionicModal, $ionicSlideBoxDelegate) {
        scope.showSetting = function () {
            scope.isSetting = true;
        };
        scope.closeSetting = function () {
            scope.isSetting = false;
            thisPopup.close();
        };

        scope.isMusicOn = true;
        scope.imageMusic1 = "asset/img/icons/Music_ON.png";
        scope.imageMusic2 = "asset/img/icons/Music_OFF.png";
        scope.musicChange = function () {
            if (scope.isMusicOn === true) {
                scope.isMusicOn = false;
            } else {
                scope.isMusicOn = true;
            }
        };

        scope.isLanguage = true;
        scope.imageLanguage1 = "asset/img/icons/Language_ENG.png";
        scope.imageLanguage2 = "asset/img/icons/Language_IND.png";
        scope.languageChange = function () {
            if (scope.isLanguage === true) {
                scope.isLanguage = false;
            } else {
                scope.isLanguage = true;
            }
        };

        scope.formdata = {};
        scope.version = $w.GameApp.version;
        scope.openSetting = function () {
            var pref = $w.izyObject('preference').get(1);
            scope.formdata.username = rootScope.playerInfo.playerId;
            scope.isLanguage = (pref.lang === 'en') ? true : false;
            scope.isMusicOn = (pref.music === 'on') ? true : false;
            scope.gameAccount = pref.connectedAccountId;
            thisPopup = ionicPopup.show({
                title: 'Settings',
                templateUrl: 'templates/popup-setting.html',
                scope: scope
            });
        };
        scope.saveSetting = function () {
            var preferenceOld = $w.clone($w.izyObject('preference').get(1));
            var preference = $w.clone(preferenceOld);

            preference.username = scope.formdata.username;
            preference.music = (scope.isMusicOn) ? 'on' : 'off';
            preference.lang = (scope.isLanguage) ? 'en' : 'id';
            $w.izyObject('preference').store(preference);

            if (String(preference.username).toLowerCase() !== String($w.GameApp.rootScope.playerInfo.playerId).toLowerCase()) {
                //-- update nama username baru ke database server
                $w.GameApp.ionicLoading.show();
                var iurl = $w.GameApp.serverURL + '/update-username';
                var request = $w.GameApp.http.post(iurl, {username: preference.username});
                request.success(function () {
                    $w.GameApp.rootScope.reloadPlayerData();
                });
                request.finally(function () {
                    $w.GameApp.ionicLoading.hide();
                });
            }


            if (preference.music != preferenceOld.music) {
                if (preference.music == 'on') {
                    $w.GameApp.loadSound('main');
                } else {
                    $w.GameApp.stopBGM();
                }
            }

            $w.GameApp.preference = preference;
            thisPopup.close();
            //console.log(preference);
        };

        //--# popup business
        (function PopupIonicBusiness($scope) {
            $scope.tutorialAssets = [];
            for (var i = 1; i <= 20; i++) {
                //-- inject penyesuaian karna ada gambar yg sama
                if (i === 12) {
                    continue;
                }
                $scope.tutorialAssets.push('tutorial/tutorial-island/tutorial-island-' + i + '.png');
            }
            $ionicModal.fromTemplateUrl('tutorial/tutorial-island/island-tutorial.html', {
                scope: $scope,
                animation: 'slide-in-up',
                backdropClickToClose: false,
                hardwareBackButtonClose: false
            }).then(function (modal) {
                $scope.tutorialPopup = modal;
            });
            $scope.openTutorialPopup = function () {
                $scope.closeSetting();
                $scope.tutorialPopup.show();
                $ionicSlideBoxDelegate.$getByHandle('islandTutorial').slide(0);
            };
            $scope.closeTutorialPopup = function () {
                $scope.tutorialPopup.hide();
            };

        })(scope);
        //--#
    }


    angular.module('gamesapp')
            .controller('SettingCtrl',
                    ['$scope', '$ionicPopup', '$rootScope', '$ionicModal', '$ionicSlideBoxDelegate', SettingCtrl]);
})(this);

(function MusicClass(w) {
    'use strict';
    var angular = w.angular,
            $ = w.jQuery;


    function MusicCtrl(scope) {
        scope.MusicOn = function () {
            scope.isSetting = true;
        };
        scope.CloseSetting = function () {
            scope.isSetting = false;
        };
    }
    angular.module('gamesapp').controller('MusicCtrl', ['$scope', MusicCtrl]);
})(this);
