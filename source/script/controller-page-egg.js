(function EggBusiness(w) {
    var eb = {};
    var $scope = {},
            $ionicPopup, AppService, $ionicLoading;
    var $w = w;

    eb.setup = function (_scope, _ionicPopup, _AppService, _ionicLoading) {
        $scope = _scope;
        $ionicPopup = _ionicPopup;
        AppService = _AppService;
        $ionicLoading = _ionicLoading;
    };
    eb.onPurchaseIncubators = function (incID) {
        //-- validation if diamond enough of not
        var incubator = w.izyObject('IncubatorBalance').get(incID);
        var playerInfo = w.izyObject('PlayerInfo').getOne();

        if (incubator.priceInDiamond > playerInfo.diamondBalance) {
            $ionicPopup.alert({
                title: 'Alert',
                template: 'You dont have enough diamonds.'
            });
            return;
        }
        //AppService.incubators.purchaseIncubator(incID);
        //$scope.activateAvailableIncubator();
        //$ionicLoading.show({
        //    template: "You get " + incubator.name,
        //    duration: 2000,
        //    noBackdrop: true
        //});


        function callback() {
            $scope.activateAvailableIncubator();
            $ionicLoading.show({
                template: "You get " + incubator.name,
                duration: 2000,
                noBackdrop: true
            });
        }

        AppService.incubators.purchaseIncubator(incID, callback);
    };

    w.GameApp.EggBusiness = eb;
})(this);

(function EggClass(win) {
    'use strict';

    var $w = win,
            ng = win.angular,
            $ = win.jQuery;


    function EggService($http, $ionicLoading, $ionicPopup) {
        var svc = {};

        svc.validateCodeOnServer = function (code, successCallback, failCallback) {

            //-- send data to server
            $ionicLoading.show();
            var url = $w.GameApp.serverURL + '/checkcode';
            $http.post(url, {eggcode: code}).then(function onSuccess(response) {
                var result = response.data;

                if (result.availability === 'yes') {
                    successCallback();

                } else {
                    failCallback();
                    $ionicPopup.alert({
                        title: 'Alert',
                        template: result.message
                    });
                    $ionicLoading.hide();
                }

            }, function onFailed(response) {
                //-- on error ??
                $ionicLoading.hide();
                $w.GameApp.rootScope.reloadPlayerData();
            }).finally(function onFinally() {
                // $ionicLoading.hide();


            });
        };
        svc.updatePlayerChar = function (params, callback) {
            //-- send data to server
            $ionicLoading.show();
            var url = $w.GameApp.serverURL + '/character/update';
            $http.post(url, params).then(function onSuccess(response) {
                var playerChars = response.data.PlayerChars;
                $w.izyObject('PlayerChars').reset();
                for (var i = 0; i < playerChars.length; i++) {
                    var objData = Object(playerChars[i]);
                    $w.izyObject('PlayerChars').store(objData);
                }

                callback();

            }, function onFailed(response) {
                //-- on error ??
                $w.GameApp.rootScope.reloadPlayerData();
            }).finally(function onFinally() {
                $ionicLoading.hide();
            });
        };

        return svc;
    }

    function EggController($scope, $ionicLoading, $ionicModal, $ionicPopup, $rootScope, AppService, Incubators, HatchingSlot, EggService) {

        $w.GameApp.EggBusiness.setup($scope, $ionicPopup, AppService, $ionicLoading);

        //-- declaration default object
        $scope.data = {};
        $scope.eggCode = null;
        $scope.incubators = [];
        $scope.numberOfSlot = 2;
        $scope.activeIncubatorId = 0;
        $scope.activeIncubator = {};
        $scope.detailIncubatorPopup = {};
        $scope.hatchingSlot = [];
        $scope.freeIncubator = {};
        $scope.myPopup = {};
        $scope.isCanHatching = false;

        $scope.latestCode = [];
        $scope.submitLatestCode = function (txtcode) {
            $scope.eggCode = txtcode;
            EggService.validateCodeOnServer($scope.eggCode, callbackSuccessValidation, callbackFailValidation);
        };
        $scope.openLatestcode = function () {
            var onLatestcodeReady = function () {
                $scope.myPopup = $ionicPopup.show({
                    title: 'Latest EggCode',
                    templateUrl: 'templates/popup-lastcode.html',
                    scope: $scope
                });
            };
            if ($scope.latestCode.length > 0) {
                onLatestcodeReady();
            } else {
                fetchLatestEggcode(function () {
                    onLatestcodeReady();
                }, true);
            }
        };
        function fetchLatestEggcode(callback, useLoader) {
            var url = $w.GameApp.serverURL + '/lastcode';
            var param = {};
            var req = $w.GameApp.http.post(url, param);

            if (useLoader) {
                $w.GameApp.ionicLoading.show();
            }

            req.success(function (data) {
                $scope.latestCode = data.latestcode;

                if (callback){
                    callback();
                }
            });
            req.finally(function () {
                $w.GameApp.ionicLoading.hide();
            });
        }

        function callbackSuccessValidation() {
            $scope.processCode();
            if ($scope.myPopup && $scope.myPopup.close) {
                $scope.myPopup.close();
            }

        }
        function callbackFailValidation() {
            $scope.eggCode = null;

        }

        (function PageTabBusiness() {
            $scope.setPage = function (index) {
                if ($("#eggTab-" + index).hasClass('active')) {
                    return;
                }
                $('.eggPageContent').hide();
                $('#eggPage-' + index).fadeIn('fast');

                $('#eggPageNav li').removeClass('active');
                $("#eggTab-" + index).addClass('active');

            };
        })();

        (function TabEggIncubator() {
            $scope.onSubmitEggInput = function () {
                $scope.eggCode = $scope.data.eggCode;
                if ($w.cordova) {
                    $w.cordova.plugins.Keyboard.close();
                }

                EggService.validateCodeOnServer($scope.eggCode, callbackSuccessValidation, callbackFailValidation);
            };

            $scope.enterCode = function () {
                $scope.onCancelCode();
                $scope.data.eggCode = null;

                $scope.myPopup = $ionicPopup.show({
                    title: 'Enter Code',
                    templateUrl: 'templates/popup-input-code.html?',
                    scope: $scope
                });

                // $scope.myPopup.then(function(result) {
                //   if (result) {
                //     $scope.eggCode = result;
                //     $ionicLoading.show();
                //     window.setTimeout(function() {
                //       $ionicLoading.hide();
                //       $scope.processCode();
                //     }, 1000);
                //   }

                //});
            };
            $scope.scanning = function () {
                var options = {
                    "preferFrontCamera": false, // iOS and Android
                    "showFlipCameraButton": false, // iOS and Android
                    "prompt": "Place a barcode inside the scan area", // supported on Android only
                    "formats": "QR_CODE,PDF_417", // default: all but PDF_417 and RSS_EXPANDED
                    "orientation": "portrait" // Android only (portrait|landscape), default unset so it rotates with the device
                };

                function onError(error) {
                    //alert("Scanning failed: " + error);
                }


                function onSuccess(result) {
                    /*alert("We got a barcode\n" +
                     "Result: " + result.text + "\n" +
                     "Format: " + result.format + "\n" +
                     "Cancelled: " + result.cancelled);*/
                    if (result.cancelled) {

                        return;
                    }

                    $scope.eggCode = result.text;
                    EggService.validateCodeOnServer($scope.eggCode, callbackSuccessValidation, callbackFailValidation);

                }

                $w.cordova.plugins.barcodeScanner.scan(onSuccess, onError, options);

            };
            $scope.processCode = function () {
                if ($w.cordova && $w.cordova.plugins.Keyboard && $w.cordova.plugins.Keyboard.isVisible) {
                    $w.cordova.plugins.Keyboard.close();
                }
                $('#egg-fill').slideDown();
                $('#inputCodeButton').hide();
                $('#cancelCodeButton').show();

                $ionicLoading.show({
                    template: '<div style="">Choose your incubator ...</div>',
                    noBackdrop: true
                });
                $w.setTimeout(function () {
                    $scope.activateAvailableIncubator();
                    $ionicLoading.hide();
                }, 2000);
            };
            $scope.onCancelCode = function () {
                $('#egg-fill').slideUp();
                $('#inputCodeButton').show();
                $('#cancelCodeButton').hide();

                //-- reset the input text
                $scope.eggCode = null;
                $('.incubators').removeClass('blinking animated');
                $w.setTimeout(function () {
                    $('.incubators').addClass('animated');
                }, 1000);

            };
            $scope.resetProcessEggIncubator = function () {
                $('#egg-fill').slideUp();
                $('#inputCodeButton').show();
                $('#cancelCodeButton').hide();

                $scope.incubators = Incubators.getAll();

                $scope.eggCode = null;
                $scope.isCanHatching = false;
                $('.incubators').removeClass('blinking');
            };
            $scope.onHatchingEgg = function () {
                if ($scope.validateSlot() === false) {
                    return;
                }

                if ($scope.validateBalanceOfIncubator() === false) {
                    return;
                }

                HatchingSlot.addIncubatorToSlot($scope.activeIncubator.id, $scope.eggCode, function () {
                    $scope.incubators = Incubators.getAll();
                    $scope.resetProcessEggIncubator();
                    $scope.hatchingSlot = AppService.hatchingSlot.getAll();

                    $scope.setPage(2);
                    $scope.myPopup.close();

                    //-- inject notifications
                    $w.GameApp.LocalNotif.reload();
                });



            };
            $scope.playEggAnimation = function () {
                $('#egg-fill').removeClass().addClass('shake animated').one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function () {
                    $(this).removeClass();
                });
            };
            $scope.validateBalanceOfIncubator = function () {
                var incubator = new $w.izyObject('IncubatorBalance').get($scope.activeIncubator.id);

                if (parseInt(incubator.playerHave) <= 0) {
                    $ionicPopup.alert({
                        title: 'Alert',
                        template: 'You dont have enough incubutor, try another or buy more.'
                    });
                    return false;
                }
                return true;
            };
            $scope.activateAvailableIncubator = function () {
                $scope.incubators = Incubators.getAll();
                $('.incubators').removeClass('blinking');

                //-- inject this to increase performance
                $ionicLoading.show();
                $w.setTimeout(function () {
                    $w.GameApp.Animations.stop();
                    $w.GameApp.Animations.reload(function () {
                        $ionicLoading.hide();
                    });
                }, 1000);


                if ($scope.eggCode === null) {
                    return;
                }
                var activeList = [],
                        i, obj;
                $scope.incubators.forEach(function (obj) {
                    if (obj.isAvailable === true) {
                        activeList.push(obj.id);
                        $('#incubator-lv-' + obj.id + '-wrapper').addClass('blinking');
                    }
                });

                if (activeList.length > 0) {
                    //for (var i in activeList) {
                    //    window.setTimeout(function () {
                    //        //console.log(obj.id); 
                    //        $('#incubator-lv-' + activeList[i] + '-wrapper').addClass('blinking');
                    //    }, 1000);
                    //}

                    for (var i = 0; i < activeList.length; i++) {
                        requestAnimationFrame(function () {
                            $('#incubator-lv-' + activeList[i] + '-wrapper').addClass('blinking');
                        });
                    }
                }


                // console.log(activeList);
            };

            $scope.closeOpenPopup = function () {
                $scope.eggCode = null;
                $scope.myPopup.close();
            };

            $scope.openDetailIncubatorPopup = function (incubatorId) {
                $scope.activeIncubator = new $w.izyObject('IncubatorBalance').get(incubatorId);

                if (Number($scope.activeIncubator.playerHave) > 0 && $scope.eggCode !== null) {
                    $scope.isCanHatching = true;
                } else {
                    $scope.isCanHatching = false;
                }
                $scope.myPopup = $ionicPopup.show({
                    title: $scope.activeIncubator.name,
                    subTitle: "<div> <img src='" + $scope.activeIncubator.level + "'</div><div>" + $scope.activeIncubator.level_name + "</div>",
                    templateUrl: 'templates/popup-detail-incubator.html',
                    scope: $scope,
                    onTap: function (e) {
                        return true;
                    }
                });
                $scope.myPopup.tutup = function () {
                    $scope.myPopup.close();
                };
                //-- buy incubator
                $scope.myPopup.then(function (result) {
                    if (result) {
                        $scope.onPurchaseIncubator();
                    }
                });
            };

            $scope.onPurchaseIncubator = function () {
                //-- validation if diamond enough of not
                var incubator = new $w.izyObject('IncubatorBalance').get($scope.activeIncubator.id);
                var playerInfo = new $w.izyObject('PlayerInfo').getOne();
                $rootScope.playerInfo = playerInfo;
                if (incubator.priceInDiamond > playerInfo.diamondBalance) {
                    $ionicPopup.alert({
                        title: 'Alert',
                        template: 'You dont have enough diamonds.'
                    });
                    return;
                }


                function callback() {
                    $scope.activateAvailableIncubator();
                    $ionicLoading.show({
                        template: "You get " + incubator.name,
                        duration: 2000,
                        noBackdrop: true
                    });
                }

                AppService.incubators.purchaseIncubator($scope.activeIncubator.id, callback);

            };
        })();

        (function TabSlotBusiness() {
            function successCallback(_hatchedChar) {
                $scope.hatchedChar = {}; //-- for normalize data
                $scope.resetProcessEggIncubator();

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
                    var selectedRegionObj = window.GameApp.IslandServices.getIsland(regionId);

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
                        var charsInSelectedRegion = window.GameApp.CharServices.getEnviPlayerChar(selectedRegionObj.id);
                        if ((charsInSelectedRegion.length + 1) > 10) {
                            var errMsg = selectedRegionObj.name + ' is full. Choose another.';
                            $('#updateCharError').html(errMsg);
                            $('#updateCharError').show();
                            thisTimer = window.setTimeout(function () {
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

            $scope.validateSlot = function () {
                if (HatchingSlot.getAvailableSlot() === false) {
                    $ionicPopup.alert({
                        title: 'Alert',
                        template: 'There is no available slot.'
                    });
                    return false;
                }

                return true;
            };

            $scope.finishNowIncubatorSlot = function (slotId) {
                //-- # validate the player's diamond enough or not
                var listdata = AppService.hatchingSlot.getAll();
                var slot = {};
                for (var i = 0; i < listdata.length; i++) {
                    if (Number(slotId) === Number(listdata[i].id)) {
                        slot = listdata[i];
                    }
                }
                var hatchingEnd = Date.parse(slot.hatchEnd);
                var countdown = $w.GameApp.getTimeRemaining(hatchingEnd);
                var remainingDiamond = Math.ceil(countdown.total / 60 / 60 / 1000);

                var playerInfo = new $w.izyObject('PlayerInfo').getOne();
                if (playerInfo.diamondBalance < remainingDiamond) {
                    $ionicPopup.alert({
                        title: 'Alert',
                        template: 'You dont have enough diamond.'
                    });
                    return;
                }

                if (Number(remainingDiamond) <= 0) {
                    return;
                }

                $ionicPopup.confirm({
                    title: 'Confirmation',
                    template: 'Are you sure want to finish this incubator with ' + remainingDiamond + ' diamonds ?'
                }).then(function (res) {
                    function callback() {
                        $scope.hatchingSlot = AppService.hatchingSlot.getAll();
                    }
                    if (res) {
                        AppService.hatchingSlot.finishingSlot(slotId, callback);
                    }
                });
            };

            $scope.openFinishedIncubator = function (slotId) {
                //-- validate if population full cannot open incubator
                var _playerInfo = $w.izyObject('PlayerInfo').getOne();
                var _playerChars = $w.GameApp.CharServices.getPlayerChars();
                if (_playerInfo.maxPopulation < _playerChars.length + 1) {
                    $ionicPopup.alert({title: 'Alert', template: 'You already reach max population. Please expand your island.'});
                    return false;
                }

                AppService.hatchingSlot.openSlot(slotId, successCallback);
            };

            $scope.expandSlot = function (slotId) {
                var slot = new $w.izyObject('HatchingSlot').get(slotId);
                var playerInfo = new $w.izyObject('PlayerInfo').getOne();
                if (playerInfo.diamondBalance < slot.price) {
                    var alertPopup = $ionicPopup.alert({
                        title: 'Alert',
                        template: 'You dont have enough diamond to buy this slot.'
                    });
                    return;
                }

                $scope.myPopup = $ionicPopup.confirm({
                    title: 'Confirmation',
                    template: 'Are you sure want to expand this slot ?'
                }).then(function (res) {
                    function callback() {
                        $scope.hatchingSlot = AppService.hatchingSlot.getAll();
                    }
                    if (res) {
                        AppService.hatchingSlot.purchaseSlot(slotId, callback);
                    }
                });
            };
            $scope.actionButtonIncubatorSlot = function (slotId) {
                var listdata = AppService.hatchingSlot.getAll();
                var slot = {};
                for (var i in listdata) {
                    if (Number(slotId) === Number(listdata[i].id)) {
                        slot = listdata[i];
                    }
                }

                switch (slot.buttonAction) {
                    case 'finishNow':
                        $scope.finishNowIncubatorSlot(slotId);
                        break;
                    case 'openNow':
                        $scope.openFinishedIncubator(slotId);
                        break;
                    case 'expandSlot':
                        $scope.expandSlot(slotId);
                        break;
                    case 'setPage':
                        $scope.setPage(1);
                        break;
                }
            };

            //-- inject testing
            //window.addEventListener('gameappready', function () {
            //var chars = window.GameApp.CharServices.getPlayerChars();
            //successCallback(chars[0]);
            //});
        })();

        $scope.submitUpdateChar = function () {
            function callback() {
                $scope.closeDetailChar();
                //$rootScope.playerChars = window.GameApp.CharServices.getPlayerChars();

                //-- inject di deklarasikan di controller-page-share.js
                $w.GameApp.rootScope.reloadPlayerData(function () {
                    $w.GameApp.rootScope.refreshSharePlayerChars();
                });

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
        $scope.openFreeIncubator = function () {
            $ionicLoading.show();

            function callback() {
                $scope.activateAvailableIncubator();
                $scope.freeIncubator = AppService.incubators.fetchFreeIncubator();
                $w.setTimeout(function () {
                    $ionicLoading.hide();
                    $ionicLoading.show({
                        template: "You get one mini incubator.",
                        duration: 2000,
                        noBackdrop: true
                    });
                }, 1000);

                //-- inject notifications
                $w.GameApp.LocalNotif.reload();
            }

            AppService.incubators.openFreeIncubator(callback);

        };

        //--# popup business
        (function PopupIonicBusiness($scope) {
            $ionicModal.fromTemplateUrl('templates/popup-detail-character.html', {
                scope: $scope,
                animation: 'slide-in-up',
                backdropClickToClose: false,
                hardwareBackButtonClose: false
            }).then(function (modal) {
                $scope.detailCharPopup = modal;
                //$scope.detailCharPopup.show();
            });

            $scope.openDetailChar = function (hatchedChar, callback) {
                //-- fetch data by incubatorId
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
                var thisTimer = $w.setTimeout(function () {
                    $scope.detailCharPopup.show();
                    callback();
                    $ionicLoading.hide();
                    $w.clearTimeout(thisTimer);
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
        })($scope);
        //--#

        $w.GameApp.EggBusiness.interval = function (e) {
            $scope.freeIncubator = AppService.incubators.fetchFreeIncubator();
            $scope.hatchingSlot = AppService.hatchingSlot.getAll();
            //console.log($scope.freeIncubator.countdown)
        };

        //-- fire once at startup
        $w.addEventListener('serverdatetick', $w.GameApp.EggBusiness.interval);
        $w.addEventListener('gameappready', function () {
            $scope.incubators = Incubators.getAll();
            $scope.hatchingSlot = AppService.hatchingSlot.getAll();

            $('#main-egg-wrapper').click(function () {
                if ($scope.isCanHatching === false) {
                    $scope.enterCode();
                }
            });

            $scope.activateAvailableIncubator();

            var eggcode = $w.getQueryVariable('eggcode');
            if (eggcode) {
                $scope.eggCode = eggcode;
                EggService.validateCodeOnServer($scope.eggCode, callbackSuccessValidation, callbackFailValidation);
            }

        });
    }

    ng.module('gamesapp').factory('EggService', ['$http', '$ionicLoading', '$ionicPopup', EggService]);
    ng.module('gamesapp').controller('EggCtrl', ['$scope', '$ionicLoading', '$ionicModal', '$ionicPopup', '$rootScope',
        'AppService', 'Incubators', 'HatchingSlot', 'EggService', EggController
    ]);
})(this);