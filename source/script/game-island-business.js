(function IslandBusiness(win) {
    'use strict';
    var self = {},
            $ionicLoading = {},
            $http = {},
            $w = win;
    var $ = win.jQuery;
    var $w = win;

    var scopeEnvi = {};
    var regionData = {};
    var decorationData = [];
    var masterpieceData = {};
    var attackGuardData = {};
    var checkAvailabilityChar = function (playerChar, targetName, jobName) {
        var availability = false;
        var targets = playerChar.action.target;
        var abilities = playerChar.action.ability;
        var isCharCanDoTheJob = false;
        var isCharDoingJob = false;
        var isCharBuildMasterpiece = (function () {
            var ischar = false;
            var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
            var workingchars = mpdata.pcids;
            for (var i = 0; i < workingchars.length; i++) {
                var pcid = Number(workingchars[i]);
                if (pcid === Number(playerChar.id)) {
                    ischar = true;
                    break;
                }
            }

            return ischar;
        })();

        if (isCharBuildMasterpiece) {
            return false;
        }

        //-- cek si char tsb punya ability sesuai parameter gak
        if (targets.indexOf(targetName) >= 0
                && abilities.indexOf(jobName) >= 0
                && Number(regionData[targetName].isWorking) === 0) {
            isCharCanDoTheJob = true;
        }

        //-- cek apakah si char tsb lagi nge job gak
        for (var tname in regionData) {
            if (Number(regionData[tname].farmingStatus) === 2 ||
                    Number(regionData[tname].farmingStatus) === 4) {
                if (Number(regionData[tname].workingPlayerCharId) === Number(playerChar.id) &&
                        Number(regionData[tname].isWorking) === 1) {
                    isCharDoingJob = true;
                }
            }
        }

        //-- validasi result disni
        if (isCharCanDoTheJob && !isCharDoingJob) {
            availability = true;
        }
        //console.log(jobName);
        return availability;
    };

    //-- di inject di game-island-environtment.js
    self.setup = function (ionicLoading, http, scope) {
        $ionicLoading = ionicLoading;
        $http = http;
        scopeEnvi = scope;

    };
    self.getRegionData = function () {
        return regionData;
    };
    self.getDecorationData = function () {
        return decorationData;
    };
    self.getMasterpieceData = function () {
        return Object(masterpieceData);
    };
    self.getAttackGuardData = function () {
        return Object(attackGuardData);
    };

    /**
     * 
     * @param {int} regionId
     * @param {function} callback
     * @returns {undefined}
     */
    self.fetchRegionData = function (regionId, callback) {
        var url = $w.GameApp.serverURL + '/island/region-data';
        win.GameApp.ionicLoading.show();

        $http.post(url, {regionId: regionId}).then(function onSuccess(response) {
            regionData = response.data.RegionData;
            decorationData = response.data.DecorationData;
            masterpieceData = response.data.Masterpiece;
            attackGuardData = response.data.AttackGuard;

            callback();
        }, function onFailed(response) {
            //-- on failed
            console.log('regiondata error :', response);
            if ($w.navigator.notification) {
                $w.navigator.notification.alert('Failed connect to server', function () {
                    $w.location.reload();
                });
            }

        }).finally(function onFinally() {
            //$ionicLoading.hide();
            $w.GameApp.ionicLoading.hide();
            //callbackFunc();
        });

    };
    self.sendCharToHeaven = function (playerCharId, callback) {
        var url = $w.GameApp.serverURL + '/island/kill-char';

        $ionicLoading.show();


        $http.post(url, {playerCharId: playerCharId}).then(function onSuccess(response) {
            var playerChars = response.data.PlayerChars;
            $w.izyObject('PlayerChars').reset();
            for (var i = 0; i < playerChars.length; i++) {
                var objData = Object(playerChars[i]);
                $w.izyObject('PlayerChars').store(objData);
            }

            $w.GameApp.rootScope.playerChars = playerChars;
            callback();
            $ionicLoading.hide();
        }, function onFailed(response) {
            //-- on failed
            $w.GameApp.rootScope.reloadPlayerData();
        }).finally(function onFinally() {
            //$ionicLoading.hide();

            //callbackFunc();
        });

    };
    self.setupFarming = function (regionId, charId, targetName, targetAbility, callback) {
        var url = $w.GameApp.serverURL + '/island/do-farming';

        $ionicLoading.show();
        //console.log(regionId, charId, targetName, targetAbility);
        $http.post(url,
                {
                    regionId: regionId,
                    charId: charId,
                    target: targetName,
                    farmingType: targetAbility
                }).then(function onSuccess(response) {
            regionData = response.data.RegionData;

            callback();
            $ionicLoading.hide();
        }, function onFailed(response) {
            //-- on failed
            self.fetchRegionData(scopeEnvi.island.id, callback);
            console.log('failed setupFarming');
        }).finally(function onFinally() {
            //$ionicLoading.hide();

            //callbackFunc();
        });
    };
    self.fetchStatusInfo = function () {
        var obj = {
            wood: {
                infoText: 'Keep hatching to get monster with planting ability.',
                isCanExploring: false,
                isCanDestroying: false,
                availableAction: 'none',
                explorerActionName: 'Planting',
                destroyerActionName: 'Logging'
            },
            stone: {
                infoText: 'Keep hatching to get monster with planting ability.',
                isCanExploring: false,
                isCanDestroying: false,
                availableAction: 'none',
                explorerActionName: 'Exploring',
                destroyerActionName: 'Mining'
            },
            gold: {
                infoText: 'Keep hatching to get monster with planting ability.',
                isCanExploring: false,
                isCanDestroying: false,
                availableAction: 'none',
                explorerActionName: 'Exploring',
                destroyerActionName: 'Mining'
            }
        };
        var regionData = $w.GameApp.IslandBusiness.getRegionData();
        var charsInEnvi = scopeEnvi.charsInEnvi;

        $.each(regionData, function (targetName, targetNameValue) {
            //-- normalisasi nama dulu
            var exploringName = 'exploring';
            var destroyingName = 'mining';
            if (targetName === 'wood') {
                exploringName = 'planting';
                destroyingName = 'logging';
            }

            switch (targetNameValue.farmingStatus) {
                case 1:
                    obj[targetName].infoText = 'Keep hatching to get monster with ' + exploringName + ' ability.';
                    //-- cek apakah char punya si player ada yg target wood  dan explorer gak
                    $.each(charsInEnvi, function (index, value) {
                        var isCharCanExploring = checkAvailabilityChar(value, targetName, 'explorer');
                        //-- inject validasi nyawa char
                        var isLifespanEnough = $w.GameApp.IslandEnviAnim.validateIsLifespanCharCanWorking(value.id);
                        if (isCharCanExploring && isLifespanEnough) {
                            obj[targetName].infoText = 'You need to do ' + exploringName;
                            obj[targetName].isCanDestroying = false;
                            obj[targetName].isCanExploring = true;
                            obj[targetName].availableAction = 'exploring';
                        }
                    });
                    break;
                case 2:
                    //-- hitung countdown char kerja dan remaining diamond
                    var endtimeJob = Date.parse(targetNameValue.finishWorkingOn);
                    var countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
                    var jobCountdown = ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2);
                    var remainingDiamond = Math.ceil(countdownJob.total / 60 / 60 / 1000);

                    var thisTicker = function () {
                        endtimeJob = Date.parse(targetNameValue.finishWorkingOn);
                        countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
                        jobCountdown = ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2);
                        remainingDiamond = Math.ceil(countdownJob.total / 60 / 60 / 1000);

                        obj[targetName].infoText = exploringName + ' done in ' + jobCountdown;
                        obj[targetName].explorerActionName = 'Finish Now ' + remainingDiamond + ' <i class="icon-diamond"></i>';

                        console.log('ticker ' + scopeEnvi.island.id + ' ' + targetName);

                        if (countdownJob.total <= 0) {
                            $w.removeEventListener('serverdatetick', thisTicker);
                            self.fetchStatusInfo();
                            scopeEnvi.closeMenu();
                        }
                    };
                    $w.addEventListener('serverdatetick', thisTicker);
                    $w.GameApp.IslandBusiness.tickerEvent.push(thisTicker);

                    obj[targetName].infoText = exploringName + ' done in ' + jobCountdown;
                    obj[targetName].isCanDestroying = false;
                    obj[targetName].isCanExploring = true;
                    obj[targetName].availableAction = 'finishnow';
                    obj[targetName].explorerActionName = 'Finish Now ' + remainingDiamond + ' <i class="icon-diamond"></i>';
                    break;
                case 3:
                    obj[targetName].infoText = 'Keep hatching to get monster with ' + destroyingName + ' ability.';
                    //-- cek apakah char punya si player ada yg target wood  dan explorer gak
                    $.each(charsInEnvi, function (index, value) {
                        var isCharCanDestroying = checkAvailabilityChar(value, targetName, 'destroyer');
                        //-- inject validasi nyawa char
                        var isLifespanEnough = $w.GameApp.IslandEnviAnim.validateIsLifespanCharCanWorking(value.id);
                        if (isCharCanDestroying && isLifespanEnough) {
                            obj[targetName].infoText = 'You need to do ' + destroyingName;
                            obj[targetName].isCanDestroying = true;
                            obj[targetName].isCanExploring = false;
                            obj[targetName].availableAction = 'destroying';
                        }
                        //console.log(isLifespanEnough, value.nickname);
                    });
                    break;
                case 4:
                    //-- hitung countdown char kerja dan remaining diamond
                    var endtimeJob = Date.parse(targetNameValue.finishWorkingOn);
                    var countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
                    var jobCountdown = ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2);
                    var remainingDiamond = Math.ceil(countdownJob.total / 60 / 60 / 1000);

                    var thisTicker = function () {
                        endtimeJob = Date.parse(targetNameValue.finishWorkingOn);
                        countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
                        jobCountdown = ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2);
                        remainingDiamond = Math.ceil(countdownJob.total / 60 / 60 / 1000);

                        obj[targetName].infoText = destroyingName + ' done in ' + jobCountdown;
                        obj[targetName].destroyerActionName = 'Finish Now ' + remainingDiamond + ' <i class="icon-diamond"></i>';

                        console.log('ticker ' + scopeEnvi.island.id + ' ' + targetName);

                        if (countdownJob.total <= 0) {
                            $w.removeEventListener('serverdatetick', thisTicker);
                            self.fetchStatusInfo();
                            scopeEnvi.closeMenu();
                        }
                    };
                    $w.addEventListener('serverdatetick', thisTicker);
                    $w.GameApp.IslandBusiness.tickerEvent.push(thisTicker);

                    obj[targetName].infoText = destroyingName + ' done in ' + jobCountdown;
                    obj[targetName].isCanDestroying = true;
                    obj[targetName].isCanExploring = false;
                    obj[targetName].availableAction = 'finishnow';
                    obj[targetName].destroyerActionName = 'Finish Now 4 <i class="icon-diamond"></i>';
                    break;
                case 5:
                    obj[targetName].infoText = 'Now collect the rewards.';
                    obj[targetName].isCanDestroying = false;
                    obj[targetName].isCanExploring = false;
                    obj[targetName].availableAction = 'collectreward';
            }
            ;
        });

        return obj;
    };
    self.finishNowFarming = function (regionId, targetName, callback) {
        var url = $w.GameApp.serverURL + '/island/finishnow-farming';

        $ionicLoading.show();

        $w.izyObject('PlayerInfo').reset();
        $http.post(url,
                {
                    regionId: regionId,
                    target: targetName
                }).then(function onSuccess(response) {
            regionData = response.data.RegionData;
            var playerInfo = Object(response.data.PlayerInfo);

            $w.izyObject('PlayerInfo').store(playerInfo);
            $w.GameApp.rootScope.playerInfo = playerInfo;

            callback();
            $ionicLoading.hide();
        }, function onFailed(response) {
            //-- on failed
            self.fetchRegionData(scopeEnvi.island.id, function () { });
            console.log('failed finishNowFarming');
        }).finally(function onFinally() {
            //$ionicLoading.hide();

            //callbackFunc();
        });
    };
    self.collectFarmingReward = function (regionId, target, callback) {
        var url = $w.GameApp.serverURL + '/island/collect-farming-reward';

        $ionicLoading.show();

        $w.izyObject('PlayerInfo').reset();
        $http.post(url,
                {
                    regionId: regionId,
                    target: target
                }).then(function onSuccess(response) {
            regionData = response.data.RegionData;
            var playerInfo = Object(response.data.PlayerInfo);

            $w.GameApp.rootScope.playerInfo = playerInfo;
            $w.izyObject('PlayerInfo').store(playerInfo);
            callback();
            $ionicLoading.hide();
            $ionicLoading.show({
                template: response.data.Info,
                duration: 2000,
                noBackdrop: true
            });

        }, function onFailed(response) {
            //-- on failed
            self.fetchRegionData(scopeEnvi.island.id, function () { });
            console.log('failed collectFarmingReward');

        }).finally(function onFinally() {
            //$ionicLoading.hide();

            //callbackFunc();
        });
    };
    self.isTargetAbilityAvailable = function (targetName, targetAbility, pcid) {
        var regionData = self.getRegionData();
        var available = 'explorer';
        //console.log(targetAbility);
        //console.log(regionData[targetName].farmingStatus);
        switch (regionData[targetName].farmingStatus) {
            case 1:
                available = 'explorer';
                break;
            case 2:
                available = 'none';
                break;
            case 3:
                available = 'destroyer';
                break;
            case 4:
                available = 'none';
                break;
            case 5:
                available = 'none';
                break;
        }

        //-- cek apakah char lagi kerja ??
        var isWorking = false;
        for (var tname in regionData) {
            var fms = Number(regionData[tname].farmingStatus);
            //console.debug(targetName, fms);
            if (fms === 2 || fms === 4) {
                var tpcid = Number(regionData[tname].workingPlayerCharId);
                if (tpcid === Number(pcid)) {
                    isWorking = true;
                    break;
                }
            }
        }


        if (available === targetAbility && isWorking === false) {
            return true;
        } else {
            return false;
        }


    };

    self.purchasingDecoration = function (regionId, decorItem, callback) {
        var url = $w.GameApp.serverURL + '/island/purchase-decoration';

        $ionicLoading.show();

        $w.izyObject('PlayerInfo').reset();
        $http.post(url,
                {
                    regionId: regionId,
                    decorItem: decorItem
                }).then(function onSuccess(response) {
            decorationData = response.data.DecorationData;

            // console.log(decorationData);
            var playerInfo = Object(response.data.PlayerInfo);

            $w.GameApp.rootScope.playerInfo = playerInfo;
            $w.izyObject('PlayerInfo').store(playerInfo);

            callback();
            $ionicLoading.hide();
        }, function onFailed(response) {
            //-- on failed
            $w.GameApp.rootScope.reloadPlayerData();
            console.log('failed purchasingDecoration');

        }).finally(function onFinally() {


            //callbackFunc();
        });
    };
    self.purchasingEquipment = function (eqId, callbackFn) {
        //-- send data to server

        $ionicLoading.show();
        $w.izyObject('InventorySlot').reset();
        $w.izyObject('PlayerInfo').reset();

        var url = $w.GameApp.serverURL + '/island/purchase-equipment';
        var request = $w.GameApp.http.post(url, {eqId: eqId});
        request.success(function (data, status, header, config) {
            //-- setelah dapat respon, lalu lakukan normalisasi data di client
            var playerInfo = Object(data.PlayerInfo);
            var inventorySlot = data.InventorySlot;

            $w.jQuery.each(inventorySlot, function (key, value) {
                var objData = Object(value);
                $w.izyObject('InventorySlot').store(objData);
            });

            $w.izyObject('PlayerInfo').store(playerInfo);
            //$rootScope.playerInfo = playerInfo;
            $w.GameApp.rootScope.playerInfo = playerInfo;
            callbackFn();
        });
        request.error(function () {
            $w.GameApp.rootScope.reloadPlayerData();
        });
        request.finally(function () {
            $ionicLoading.hide();
        });


    };

    self.purchasingIsland = function (regionId, callback) {
        var url = $w.GameApp.serverURL + '/island/purchase-island';

        $ionicLoading.show();

        $w.izyObject('PlayerInfo').reset();
        $http.post(url,
                {
                    regionId: regionId
                }).then(function onSuccess(response) {
            var playerInfo = Object(response.data.PlayerInfo);

            $w.GameApp.rootScope.playerInfo = playerInfo;
            $w.izyObject('PlayerInfo').store(playerInfo);
            callback();
            $ionicLoading.hide();


        }, function onFailed(response) {
            //-- on failed
            $w.GameApp.rootScope.reloadPlayerData();

        }).finally(function onFinally() {
            //$ionicLoading.hide();

            //callbackFunc();
        });
    };
    self.claimingSpeciality = function (eggcode, specialityName, it, callback) {
        var url = $w.GameApp.serverURL + '/island/claim-speciality';

        $ionicLoading.show();

        $w.izyObject('PlayerInfo').reset();
        $http.post(url,
                {
                    cd: eggcode,
                    sn: specialityName,
                    it: it
                }).then(function onSuccess(response) {
            var playerInfo = Object(response.data.PlayerInfo);

            $w.GameApp.rootScope.playerInfo = playerInfo;
            $w.izyObject('PlayerInfo').store(playerInfo);


            callback(response.data.Info);
        }, function onFailed(response) {
            //-- on failed
            $w.GameApp.rootScope.reloadPlayerData();

        }).finally(function onFinally() {

            $ionicLoading.hide();
        });
    };
    self.fetchSpecialityInfo = function (eggcode, callback) {
        var url = $w.GameApp.serverURL + '/island/fetch-speciality-char';

        $ionicLoading.show();

        $http.post(url, {eggcode: eggcode}).then(function onSuccess(response) {
            // regionData = response.data.RegionData;
            //console.log(regionData);

            //decorationData = response.data.DecorationData;

            callback(response.data.SpecialityData);

        }, function onFailed(response) {
            //-- on failed
            $w.GameApp.rootScope.reloadPlayerData();

        }).finally(function onFinally() {
            //$ionicLoading.hide();
            $ionicLoading.hide();
            //callbackFunc();
        });

    };

    self.useItemLifeInjection = function (invslotId, it, callback) {
        $ionicLoading.show();

        var url = $w.GameApp.serverURL + '/island/use-item-lifeinjection';
        var request = $w.GameApp.http.post(url, {invslotId: invslotId, it: it});
        request.success(function (data, status, header, config) {

            callback(data.Info);
        });
        request.error(function () {
            $w.GameApp.rootScope.reloadPlayerData();
        });
        request.finally(function () {
            $ionicLoading.hide();
        });

    };
    self.useItemPortal = function (invslotId, it, rId, callback) {
        $ionicLoading.show();

        var url = $w.GameApp.serverURL + '/island/use-item-portal';
        var request = $w.GameApp.http.post(url, {invslotId: invslotId, it: it, rId: rId});
        request.success(function (data, status, header, config) {
            callback(data.Info);
        });
        request.error(function () {
            $w.GameApp.rootScope.reloadPlayerData();
        });
        request.finally(function () {
            $ionicLoading.hide();
        });

    };
    self.useItemExplorer = function (invslotId, rId, callback) {
        $ionicLoading.show();

        var url = $w.GameApp.serverURL + '/island/use-item-explorer';
        var request = $w.GameApp.http.post(url, {invslotId: invslotId, rId: rId});
        request.success(function (data, status, header, config) {
            callback();
        });
        request.error(function () {
            $w.GameApp.rootScope.reloadPlayerData();
        });
        request.finally(function () {
            $ionicLoading.hide();
        });

    };
    self.useItemDecoration = function (invslotId, rId, dt, callback) {
        var url = $w.GameApp.serverURL + '/island/use-item-decoration';
        var request = $w.GameApp.http.post(url, {invslotId: invslotId, rId: rId, dt: dt});


        $ionicLoading.show();
        request.success(function (data, status, header, config) {
            $w.izyObject('InventorySlot').reset();
            $w.izyObject('PlayerInfo').reset();
            var playerInfo = data.PlayerInfo;
            var inventorySlot = data.InventorySlot;

            decorationData = data.DecorationData;
            for (var i = 0; i < inventorySlot.length; i++) {
                var objData = Object(inventorySlot[i]);
                $w.izyObject('InventorySlot').store(objData);
            }

            $w.GameApp.rootScope.playerInfo = playerInfo;
            $w.izyObject('PlayerInfo').store(playerInfo);
            callback();
        });
        request.error(function () {
            $w.GameApp.rootScope.reloadPlayerData();
        });
        request.finally(function () {
            $ionicLoading.hide();
        });

    };

    self.checkAvailabilityChar = checkAvailabilityChar;
    self.tickerEvent = [];

    win.GameApp.IslandBusiness = self;
})(this);