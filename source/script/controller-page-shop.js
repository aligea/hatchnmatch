/**
 * @param $w as window
 * 
 */
(function ($w) {
    'use strict';

    var ng = $w.angular;
    var $ = $w.jQuery;

    function ShopCtrl($scope, $rootScope, $ionicPopup) {
        var fetchIncubatorData = function () {
            var output = [];
            var arrayData = $w.izyObject('IncubatorBalance').getAll();
            arrayData = arrayData.sort($w.sortById);

            var _data = [];
            var outputArray = [];
            var totalColumnPerRow = 3;
            var rowIdx = 0;

            _data = arrayData;

            var row = [];
            for (var i = 0; i < _data.length; i++) {
                if (i % totalColumnPerRow === 0 && i !== 0) {
                    rowIdx++;
                }
                if (!outputArray[rowIdx]) {
                    outputArray[rowIdx] = {};
                    outputArray[rowIdx].dataColumn = [];
                }
                outputArray[rowIdx].dataColumn.push(_data[i]);
            }

            return outputArray;
        };
        var platform = 'android';
        //var endpoint = 'http://207.46.234.140/API';

        function sendRequestPayment(param, callback) {
            var url = $w.GameApp.serverURL + '/purchaseorder/add';
            /*var param = {
             client_ip: '0.0.0.0',
             sku: '30_diamonds',
             paymentmethod: '001'
             };*/
            var req = $w.GameApp.http.post(url, param);

            $w.GameApp.ionicLoading.show();
            req.success(function (data) {
                callback(data);
            });
            req.finally(function () {
                $w.GameApp.ionicLoading.hide();
            });
        }

        // pengaturan untuk shop: diamonds, incubator, dan best deal.
        //-- declaration default object
        $scope.clickedIncubator = {};
        $scope.detailIncubatorShopPopupCoin = {};
        $scope.detailIncubatorShopPopup = {};
        $scope.shopItem = [
            '10_diamonds',
            '20_diamonds',
            '40_diamonds',
            '60_diamonds',
            '85_diamonds',
            '130_diamonds',
            '180_diamonds',
            '370_diamonds'
        ];

        $scope.paymentChannels = [
            {id: 1, type: 'platform', chid: '00', img: 'img/' + platform + '-wallet.png'},
            {id: 2, type: 'doku', chid: '15', img: 'img/creditcard.png'},
            {id: 3, type: 'doku', chid: '07', img: 'img/transferbank.png'},
            {id: 4, type: 'doku', chid: '14', img: 'img/alfamidi.png'},
            {id: 5, type: 'doku', chid: '02', img: 'img/mandiri-clickpay.png'},
            {id: 6, type: 'doku', chid: '04', img: 'img/Doku-wallet.png'}
        ];
        $scope.activeIncubator = {};
        $scope.myPopup = {};
        $scope.setPage = function (index) {
            if ($("#shopTab-" + index).hasClass('active')) {
                return;
            }
            $('.shopPageContent').hide();
            $('#shopPage-' + index).fadeIn('fast');

            $('#shopPageNav li').removeClass('active');
            $("#shopTab-" + index).addClass('active');
        };
        $scope.incubatorData = [];
        $scope.actionButtonDiamondShop = function (pSku) {
            /*
            $scope.paymentMethod = $ionicPopup.show({
                title: 'Select payment method',
                templateUrl: 'templates/popup-payment.html',
                scope: $scope
            });
            $scope.paymentBy = function (id) {
                var channel = (function () {
                    var chan = null;
                    for (var i = 0; i < $scope.paymentChannels.length; i++) {
                        if (Number($scope.paymentChannels[i].id) === Number(id)) {
                            chan = $scope.paymentChannels[i];
                            break;
                        }
                    }
                    return chan;
                })();
                $scope.paymentMethod.close();
                if (Number(id) === 1) {
                    $w.GameApp.IAP.buy(pSku);
                } else {
                    sendRequestPayment({
                        client_ip: '0.0.0.0',
                        sku: pSku,
                        paymentmethod: channel.chid
                    }, function (data) {
                        var target = (platform === 'ios') ? '_system' : '_blank';
                        var options = 'location=no,zoom=no,hardwareback=no,toolbar=yes';
                        var nurl = 'http://hatchmarket.id/order/checkout.php?basket=' + data.sessid;

                        //var iabRef = $w.open(nurl, target, options);
                        var iabRef = $w.open(nurl, '_system');
                        iabRef.addEventListener('loadstop', function (event) {
                            if (event.url.match("result.php")) {
                                $w.setTimeout(function () {
                                    iabRef.close();
                                }, 5000);
                            }
                        });
                        iabRef.addEventListener('exit', function (event) {
                            $w.GameApp.rootScope.reloadPlayerData();
                        });
                    });
                }
            };
            */
            
            $w.GameApp.IAP.buy(pSku);
        };

        $scope.AppendText = function () {
            var myEl = ng.element($w.document.querySelector('#divID'));
            myEl.append($w.GameApp.IAP.loadReceipt);
        };
        $scope.onPurchaseIncubators = function (incID) {
            var _incID = Object(incID);
            $w.GameApp.EggBusiness.onPurchaseIncubators(_incID);
            $scope.myPopup.close();
        };
        $scope.openDetailIncubatorShopPopup = function (incubatorShopId) {
            $scope.activeIncubator = new izyObject('IncubatorBalance').get(incubatorShopId);

            $scope.myPopup = $ionicPopup.show({
                title: $scope.activeIncubator.name,
                subTitle: "<div> <img src='" + $scope.activeIncubator.level + "'</div><div>" + $scope.activeIncubator.level_name + "</div>",
                templateUrl: 'templates/popup-detail-incubatorshop.html',
                scope: $scope
            });
        };

        $scope.coinBusiness = (function () {
            var cobj = {};

            cobj.data = [];
            cobj.init = function () {
                var url = $w.GameApp.serverURL + '/data/coinmarket';
                var req = $w.GameApp.http.get(url);
                var fetchData = function () {
                    var arrayData = $w.izyObject('CoinMarket').getAll();
                    arrayData = arrayData.sort($w.sortById);

                    var _data = [];
                    var outputArray = [];
                    var totalColumnPerRow = 3;
                    var rowIdx = 0;

                    _data = arrayData;

                    for (var i = 0; i < _data.length; i++) {
                        if (i % totalColumnPerRow === 0 && i !== 0) {
                            rowIdx++;
                        }
                        if (!outputArray[rowIdx]) {
                            outputArray[rowIdx] = {};
                            outputArray[rowIdx].dataColumn = [];
                        }
                        outputArray[rowIdx].dataColumn.push(_data[i]);
                    }

                    $scope.coinBusiness.data = outputArray;
                };

                req.success(function (data) {
                    $w.izyObject('CoinMarket').reset();
                    for (var i = 0; i < data.length; i++) {
                        $w.izyObject('CoinMarket').store(Object(data[i]));
                    }
                    fetchData();
                });
            };
            cobj.purchaseCoin = function (cmid) {
                var obj = new $w.izyObject('CoinMarket').get(cmid);
                var player = $w.GameApp.rootScope.playerInfo;
                var confirmText = 'Are you sure want to buy @product_name / @coin_amount coins with @diamond_fee diamnods ?';
                var sendToServer = function () {
                    var iurl = $w.GameApp.serverURL + '/shop/coin';
                    var req = $w.GameApp.http.post(iurl, {cmid: cmid});
                    req.success(function (data) {
                        var playerInfo = Object(data.PlayerInfo);

                        $w.izyObject('PlayerInfo').reset();

                        $w.izyObject('PlayerInfo').store(playerInfo);
                        $w.GameApp.rootScope.playerInfo = playerInfo;

                        $w.navigator.notification.alert('You get ' + obj.coin_amount + ' coins');
                    });
                    req.finally(function () {
                        $w.GameApp.ionicLoading.hide();
                    });
                    $w.GameApp.ionicLoading.show();
                };


                //-- validasi diamond player cukup gak
                if (Number(player.diamondBalance) < Number(obj.diamond_fee)) {
                    $ionicPopup.alert({
                        title: 'Alert',
                        template: 'You dont have enough diamonds.'
                    });
                    return;
                }


                //-- kalau diamond cukup maka muncul kan confirm dulu
                confirmText = confirmText.replace('@product_name', obj.product_name);
                confirmText = confirmText.replace('@coin_amount', obj.coin_amount);
                confirmText = confirmText.replace('@diamond_fee', obj.diamond_fee);
                $ionicPopup.confirm({
                    title: 'Confirmation',
                    template: confirmText
                }).then(function (res) {

                    if (res) {
                        sendToServer();
                    }
                });
            };
            $w.addEventListener('gameappready', cobj.init);

            return cobj;
        })();
        $rootScope.goToShopBuyDiamond = function () {
            $rootScope.setSlide(0);
            $scope.setPage(1);
        };

        $w.addEventListener('gameappready', function () {
            $scope.incubatorData = fetchIncubatorData();
            if ($w.device) {
                platform = String($w.device.platform).toLowerCase();
            }
        });
    }

    function onDeviceReady() {
        if ($w.cordova && $w.cordova.InAppBrowser && $w.cordova.InAppBrowser.open) {
            $w.open = $w.cordova.InAppBrowser.open;
        }
    }

    //$w.document.addEventListener('deviceready', onDeviceReady);
    ng.module('gamesapp').controller('ShopCtrl', ["$scope", "$rootScope", "$ionicPopup", ShopCtrl]);
})(this);