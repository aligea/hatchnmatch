(function FirstRun($w) {
    var templateModules = [
        'templates/template.html'
    ];
    var totalTemplateToLoad = templateModules.length;
    //var mainSwiper = {};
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
                return;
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
            $w.location.href = 'app.html';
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
            window.clearTimeout(waitingT);
            window.GameApp.Sounds.bgm1().play();
            //window.open('index.html', '_self');
        });
    }
    

    function onModuleLoaded($rootScope, AppService) {
        $rootScope.playerChars = [];
        $rootScope.playerInfo = {};

        var loadedTemplate = 0;
        $rootScope.$on("$includeContentLoaded", function (event, templateName) {
            //console.log(templateName);
            loadedTemplate += 1;
            //console.log(loadedTemplate, templateName, totalTemplateToLoad);

            if (loadedTemplate === totalTemplateToLoad) {
                // initializeSwiper();
                $w.GameApp.RunIsland(AppService.initApp);

            }
        });

        $w.GameApp.rootScope = $rootScope;
        //AppService.initApp();
    }
    

    function InitializeModule(a, l, i, $http, $ionicLoading) {
        $ionicPlatform = a;
        $w.GameApp.Services = i;
        $w.GameApp.http = $http;
        $w.GameApp.ionicLoading = $ionicLoading;

        //a.ready(onIonicReady);

        a.ready(function () {
            onIonicReady();
            $w.GameApp.RunIsland(i.initApp);
            l.playerChars = [];
            $w.GameApp.rootScope = l;
        });
        //onModuleLoaded(l, i);

        $http.defaults.transformRequest = function (_data) {
            if (_data === undefined) {
                return _data;
            }

            var data = Object(_data);
            data.sessid = $w.GameApp.getSess();
            //console.log($w.GameApp.getSess());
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
            console.log($w.GameApp.getSess());
            return $.param(data);
        };
        $httpProvider.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded;charset=utf-8;';
    }


    $w.angular.module('gamesapp', ['ionic', 'ngCordova']).run(['$ionicPlatform', '$rootScope', 'AppService', '$http', '$ionicLoading', InitializeModule]);
    $w.angular.module('gamesapp').config(['$httpProvider', ConfigurationModule]);
})(this);




(function xmiLoading($w) {
    var gmPopup = {};
    var $ = $w.jQuery;
    var gmLoading = {
        show: function (options) {
            $w.document.getElementById('gmLoader').style.visibility = 'visible';

            if (options) {
                if (options.duration) {
                    $w.setTimeout(gmLoading.hide, options.duration);
                }

            }
        },
        hide: function (callbackFunction) {
            $w.document.getElementById('gmLoader').style.visibility = 'hidden';
            if (callbackFunction && typeof (callbackFunction) === 'function') {
                callbackFunction();
            }
        }
    };


    var enviLoading = {
        show: function (options) {
            if (options.template) {
                $('#enviLoader .loading').html(options.template);
            }
            if (options.duration) {
                $w.setTimeout(enviLoading.hide, options.duration);
            }
            gmLoading.hide();
            $w.document.getElementById('enviLoader').style.visibility = 'visible';
            $w.document.getElementById('enviLoader').addEventListener('click', function () {
                enviLoading.hide();
            });
        },
        hide: function (callbackFunction) {
            $w.document.getElementById('enviLoader').style.visibility = 'hidden';
            if (callbackFunction && typeof (callbackFunction) === 'function') {
                callbackFunction();
            }
        }
    };


    $w.gmLoading = gmLoading;
    $w.gmPopup = gmLoading;
    $w.enviLoading = enviLoading;

    // $w.setTimeout(function() {
    //   $w.gmLoading.show({ duration: 500 });
    // }, 500);
})(this);


//(function xmiSwipeDetect($w) {

//  function swipedetect(el, callback) {

//    var touchsurface = el,
//      swipedir,
//      startX,
//      startY,
//      distX,
//      distY,
//      threshold = 150, //required min distance traveled to be considered swipe
//      restraint = 100, // maximum distance allowed at the same time in perpendicular direction
//      allowedTime = 300, // maximum time allowed to travel that distance
//      elapsedTime,
//      startTime,
//      handleswipe = callback || function (swipedir) { }

//    touchsurface.addEventListener('touchstart', function (e) {
//      var touchobj = e.changedTouches[0]
//      swipedir = 'none'
//      dist = 0
//      startX = touchobj.pageX
//      startY = touchobj.pageY
//      startTime = new Date().getTime() // record time when finger first makes contact with surface
//      e.preventDefault()
//    }, false)

//    touchsurface.addEventListener('touchmove', function (e) {
//      e.preventDefault() // prevent scrolling when inside DIV
//    }, false)

//    touchsurface.addEventListener('touchend', function (e) {
//      var touchobj = e.changedTouches[0]
//      distX = touchobj.pageX - startX // get horizontal dist traveled by finger while in contact with surface
//      distY = touchobj.pageY - startY // get vertical dist traveled by finger while in contact with surface
//      elapsedTime = new Date().getTime() - startTime // get time elapsed
//      if (elapsedTime <= allowedTime) { // first condition for awipe met
//        if (Math.abs(distX) >= threshold && Math.abs(distY) <= restraint) { // 2nd condition for horizontal swipe met
//          swipedir = (distX < 0) ? 'left' : 'right' // if dist traveled is negative, it indicates left swipe
//        } else if (Math.abs(distY) >= threshold && Math.abs(distX) <= restraint) { // 2nd condition for vertical swipe met
//          swipedir = (distY < 0) ? 'up' : 'down' // if dist traveled is negative, it indicates up swipe
//        }
//      }
//      handleswipe(swipedir)
//      e.preventDefault()
//    }, false)
//  }

//  $w.swipeDetector = swipedetect;

//  $w.load = function () {
//    var el = $w.document.getElementById('environtment-1');
//    swipeDetector(el, function (swipedir) {
//      console.log(swipedir);
//    });
//  }
//})(this);

//(function xmiRefresh($w) {
//  function clear() {
//    var els = document.getElementsByTagName('canvas');
//    for (var i in els) {
//      var old_element = els[i];
//      var new_element = old_element.cloneNode(true);
//      old_element.parentNode.replaceChild(new_element, old_element);
//    }

//  }
//  $w.refreshCanvas = clear;
//  $w.refreshListener = function () {
//    var els = document.getElementsByTagName('div');
//    for (var i in els) {
//      var old_element = els[i];
//      var new_element = old_element.cloneNode(true);
//      //old_element.parentNode.replaceChild(new_element, old_element);
//    }
//  }
//})(this);


(function MergeObject(window) {
    /**
     * Overwrites obj1's values with obj2's and adds obj2's if non existent in obj1
     * @param obj1
     * @param obj2
     * @returns obj3 a new object based on obj1 and obj2
     */
    function merge_options(obj1, obj2) {
        var obj3 = {};
        for (var attrname in obj1) {
            obj3[attrname] = obj1[attrname];
        }
        for (var attrname in obj2) {
            obj3[attrname] = obj2[attrname];
        }
        return obj3;
    }


    window.mergeObjects = merge_options;
})(this);

(function GlobalFunctions($w) {
    'use strict';
    var localStorage = $w.localStorage;
    /**
     * Load / fetch localstorage
     * @param object name
     * @returns object service 
     */
    /**
     * 
     * @param {type} name
     * @returns {GlobalFunctions.izyObject.app-global-functionsAnonym$0}
     */
    function izyObject(name) {
        var objectRoot = ($w.globalVar.appName) ? $w.globalVar.appName : 'db_';
        var setObjectName = function (name) {
            _objectName = objectRoot + '_' + name + '_';
            return _objectName;
        };
        var _objectName = setObjectName(name);

        return {
            objectName: function (name) {
                _objectName = objectRoot + '_' + name + '_';
                return _objectName;
            },
            getAll: function () {
                var objectData = [];
                for (var key in localStorage) {
                    if (key.indexOf(_objectName) === 0) {
                        objectData.push(JSON.parse(localStorage[key]));
                    }
                }
                //console.dir(objectData);
                return objectData;
            },
            get: function (objectId) {
                var i = objectId;
                if (localStorage[_objectName + i]) {
                    return JSON.parse(localStorage[_objectName + i]);
                }
            },
            getOne: function () {
                var obj = this.getAll();
                return (obj.length > 0) ? obj[0] : {};
            },
            delete: function (objectId) {
                localStorage.removeItem(_objectName + objectId);
            },
            store: function (obj) {
                if (!obj.hasOwnProperty('id')) {
                    var objectData = this.getAll();
                    var highest = 0;
                    for (var i = 0; i < objectData.length; i++) {
                        if (objectData[i].id > highest) {
                            highest = objectData[i].id;
                        }
                    }
                    obj.id = ++highest;
                }

                localStorage[_objectName + obj.id] = JSON.stringify(obj);
                return obj;
            },
            reset: function () {
                var objectData = this.getAll();
                for (var idx in objectData) {
                    var obj = objectData[idx];
                    this.delete(obj.id);
                }
            },
            findOne: function (field, value) {
                var objectData = this.getAll();
                var result;
                for (var index in objectData) {
                    var obj = objectData[index];
                    for (var propertyObj in obj) {
                        if (propertyObj === field) {
                            if (value === obj[propertyObj]) {
                                return obj;
                            }
                        }
                    }
                }
                return result;
            },
            storeAll: function (objectArray) {
                for (var index in objectArray) {
                    this.store(objectArray[index]);
                }
            }
        };
    }


    function clone(obj) {
        var copy;

        // Handle the 3 simple types, and null or undefined
        if (null === obj || "object" !== typeof obj)
            return obj;

        // Handle Date
        if (obj instanceof Date) {
            copy = new Date();
            copy.setTime(obj.getTime());
            return copy;
        }

        // Handle Array
        if (obj instanceof Array) {
            copy = [];
            for (var i = 0, len = obj.length; i < len; i++) {
                copy[i] = clone(obj[i]);
            }
            return copy;
        }

        // Handle Object
        if (obj instanceof Object) {
            copy = {};
            for (var attr in obj) {
                if (obj.hasOwnProperty(attr))
                    copy[attr] = clone(obj[attr]);
            }
            return copy;
        }

        throw new Error("Unable to copy obj! Its type isn't supported.");
    }


    function compare(a, b) {
        if (Number(a.id) < Number(b.id))
            return -1;
        if (Number(a.id) > Number(b.id))
            return 1;
        return 0;
    }


    function getQueryVariable(variable) {
        var query = $w.location.search.substring(1);
        var vars = query.split("&");
        for (var i = 0; i < vars.length; i++) {
            var pair = vars[i].split("=");
            if (pair[0] === variable) {
                return pair[1];
            }
        }
        return (false);
    }


    function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    $w.getQueryVariable = getQueryVariable;

    $w.globalVar = {
        appName: 'GamesApp',
        baseUrl: 'http://10multi.id/hatchmarket'
    };


    $w.randomInt = randomInt;
    $w.izyObject = izyObject;
    $w.clone = clone;
    $w.sortById = compare;
})(this);


(function (window) {
    "use strict";

    var p = window.Array.prototype;

    p.mergeSort = mergeSort;
    p.bubbleSort = bubbleSort;
    p.shuffle = shuffle;
    p.swap = swap;

    Array.prototype.indexOf || (Array.prototype.indexOf = function (d, e) {
        var a;
        if (null === this)
            throw new TypeError('"this" is null or not defined');
        var c = Object(this),
                b = c.length >>> 0;
        if (0 === b)
            return -1;
        a = +e || 0;
        
        //Infinity === Math.abs(a) && (a = 0);
        
        if (a >= b)
            return -1;
        for (a = Math.max(0 <= a ? a : b - Math.abs(a), 0); a < b; ) {
            if (a in c && c[a] === d)
                return a;
            a++;
        }
        return -1;
    });

    function shuffle() {
        var o = this;
        for (var j, x, i = o.length; i; j = Math.floor(Math.random() * i), x = o[--i], o[i] = o[j], o[j] = x)
            ;
        return o;
    }

    function swap(a, b) {
        var o = this;
        var temp = o[a];
        o[a] = o[b];
        o[b] = temp;
        return o;
    }

    function bubbleSort(compare) {
        var a = this;
        var swapped;
        do {
            swapped = false;
            for (var i = 0; i < a.length - 1; i++) {
                if (compare(a[i], a[i + 1]) > 0) {
                    var temp = a[i];
                    a[i] = a[i + 1];
                    a[i + 1] = temp;
                    swapped = true;
                }
            }
        } while (swapped);
    }

    function mergeSort(compare) {
        var items = this;

        if (items.length < 2) {
            return items;
        }

        var middle = Math.floor(items.length / 2),
                left = items.slice(0, middle),
                right = items.slice(middle),
                params = merge(left.mergeSort(compare), right.mergeSort(compare), compare);

        // Add the arguments to replace everything between 0 and last item in the array
        params.unshift(0, items.length);
        items.splice.apply(items, params);
        return items;
    }

    function merge(left, right, compare) {
        var result = [],
                il = 0,
                ir = 0;

        while (il < left.length && ir < right.length) {
            if (compare(left[il], right[ir]) < 0) {
                result.push(left[il++]);
            } else {
                result.push(right[ir++]);
            }
        }

        return result.concat(left.slice(il)).concat(right.slice(ir));
    }
    //window.Array.prototype = p;
})(this);

/**
 * Show Alert
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {
    'use strict';

    /**
     * Menampilkan alert
     * @param {string} text
     * @returns {undefined}
     */
    function showAlert(text) {

        if ($w.navigator.notification && $w.navigator.notification.alert) {
            $w.navigator.notification.alert(text);
        } else {
            $w.alert(text);
        }
    }

    $w.showAlert = showAlert;
})(this);

/**
 * Function Penanggalan
 * @param {window} $w
 * @returns {undefined}
 */
(function ($w) {
    'use strict';

    $w.getNamahari = function (idx) {
        var namahari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        return namahari[Number(idx)];
    };
    $w.getNamabulan = function (idx) {
        var namabulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
        return namabulan[Number(idx)];
    };
})(this);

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


/**
 * Char Page Controller
 * @param {type} $w window
 */
(function CharClass($w) {
    'use strict';
    var angular = $w.angular;
    var renderer, stage, spineData, spineChar;
    var resources = $w.PIXI.loader.resources;
    var activeIndexAnimation = 0;
    var animationList = ['Idle', 'Move_Left', 'Action'];
    var $ = $w.jQuery;

    function initializeAnimation() {
        var canvas = $w.document.getElementById('rendererActiveChar');
        var gameWidth = $(canvas).width();
        var gameHeight = $(canvas).height();
        var posX = $(canvas).width();
        var posY = $(canvas).height();
        var rendererOptions = {
            antialiasing: false,
            transparent: true,
            resolution: $w.devicePixelRatio,
            autoResize: true,
            view: canvas
        };
        //console.log(gameHeight, gameWidth);

        renderer = new $w.PIXI.autoDetectRenderer(gameWidth, gameHeight, rendererOptions, posX, posY);
        //renderer.width = gameWidth;
        //renderer.height = gameHeight;
        renderer.posX = posX;
        renderer.posY = posY;

        //renderer.plugins.interaction.destroy();

        stage = new $w.PIXI.Container();



        function animate() {
            requestAnimationFrame(animate);

            renderer.render(stage);
        }
        animate();
    }
    

    function changeAnimationStyle() {
        activeIndexAnimation++;
        if (activeIndexAnimation > (animationList.length - 1)) {
            activeIndexAnimation = 0;
        }
        console.log(animationList[activeIndexAnimation]);

        //spineChar.skeleton.setToSetupPose();
        //spineChar.update(Math.random());
        ////spineChar.autoUpdate = true;
        //spineChar.state.setAnimation(0, animationList[activeIndexAnimation], true);
        //spineChar.state.update(Math.random());

    }
    

    function renderActiveCharAnimation(charID) {
        var _charID = charID;
        var pos = [];
        pos[0] = {};
        pos[1] = {x: renderer.posX / 4, y: renderer.posY / 9};
        pos[2] = {x: renderer.posX / 3.5, y: renderer.posY / 6};
        pos[3] = {x: renderer.posX / 5, y: renderer.posY / 6};
        pos[4] = {x: renderer.posX / 5, y: renderer.posY / 6};
        pos[5] = {x: renderer.posX / 5, y: renderer.posY / 7};
        pos[6] = {x: renderer.posX / 4, y: renderer.posY / 7};
        pos[7] = {x: renderer.posX / 5, y: renderer.posY / 7};
        pos[8] = {x: renderer.posX / 5, y: renderer.posY / 7};
        pos[9] = {x: renderer.posX / 5, y: renderer.posY / 7};
        pos[10] = {x: renderer.posX / 4, y: renderer.posY / 7};
        pos[11] = {x: renderer.posX / 5, y: renderer.posY / 7};
        pos[12] = {x: renderer.posX / 5, y: renderer.posY / 7};
        pos[13] = {x: renderer.posX / 5, y: renderer.posY / 3};
        pos[14] = {x: renderer.posX / 4, y: renderer.posY / 7};
        pos[15] = {x: renderer.posX / 6, y: renderer.posY / 7};
        pos[16] = {x: renderer.posX / 6, y: renderer.posY / 7};
        pos[17] = {x: renderer.posX / 4, y: renderer.posY / 7};
        pos[18] = {x: renderer.posX / 4, y: renderer.posY / 7};
        pos[19] = {x: renderer.posX / 4, y: renderer.posY / 7};
        pos[20] = {x: renderer.posX / 4, y: renderer.posY / 7};

        stage.destroy();
        stage = new $w.PIXI.Container();

        function renderChar() {
            spineData = resources['char_' + _charID].spineData;
            if(!spineData){
                return;
            }

            // instantiate the spine animation
            spineChar = new $w.PIXI.spine.Spine(spineData);
            spineChar.skeleton.setToSetupPose();
            spineChar.update(Math.random());
            spineChar.autoUpdate = true;

            // create a container for the spine animation and add the animation to it
            var spineCharCage = new $w.PIXI.Container();
            spineCharCage.addChild(spineChar);

            // measure the spine animation and position it inside its container to align it to the origin
            var localRect = spineChar.getLocalBounds();
            spineChar.position.set(-localRect.x, -localRect.y);

            // now we can scale, position and rotate the container as any other display object
            var scale = Math.min(((renderer.width) * 0.7) / spineChar.width, ((renderer.height) * 0.7) / spineChar.height);
            scale = scale / $w.devicePixelRatio;
            spineCharCage.scale.set(scale, scale);
            spineCharCage.position.x = pos[_charID].x;
            spineCharCage.position.y = pos[_charID].y;


            // add the container to the stage
            stage.addChild(spineCharCage);

            // once position and scaled, set the animation to play
            activeIndexAnimation = $w.randomInt(0, animationList.length - 1);
            spineChar.state.setAnimation(0, animationList[activeIndexAnimation], true);
        }
        

        if (!resources['char_' + _charID]) {
            var char = $w.GameApp.CharServices.getChar(_charID);
            var iUrl = 'animation/characters/' + (String(char.name).toLowerCase()) + '/skeleton.json';
            $w.PIXI.loader.add('char_' + _charID, iUrl).load(renderChar);
        } else {
            renderChar();
        }



    }
    

    function CharCtrl($scope) {
        $scope.activeChar = {};
        $scope.charData = [];
        $scope.dataToView = [];
        $scope.changeAnimationStyle = changeAnimationStyle;

        function getCharByClass(classType) {
            var data = $scope.charData;
            var outputList = [];
            for (var i in data) {
                var char = data[i];
                if (char.type === classType) {
                    outputList.push(char);
                }
            }
            return outputList.sort($w.sortById);
        }

        function getChar(charId) {
            for (var i in $scope.charData) {
                if (Number($scope.charData[i].id) === Number(charId)) {
                    return $scope.charData[i];
                }
            }
            return {};
        }

        function bindingDataToView(arrayData) {
            var _data = [];
            var outputArray = [];
            var totalColumnPerRow = 5;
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
            ;

            //-- normalisasi data
            for (var j = 0; j < outputArray.length; j++) {
                var dataRow = outputArray[j];
                var numberOfColumn = dataRow.dataColumn.length;

                if (numberOfColumn < totalColumnPerRow) {
                    for (var k = numberOfColumn; k < totalColumnPerRow; k++) {
                        var obj = {};
                        dataRow.dataColumn.push(obj);
                    }
                }
            }

            return outputArray;
        }
        ;

        $scope.fetchChar = function (classChar) {
            $scope.dataToView = [];
            var _classChar = String(classChar).toUpperCase();
            var dataToView = [];

            if (_classChar === 'ALL') {
                dataToView = $scope.charData;
            } else {
                dataToView = getCharByClass(_classChar);
            }

            $scope.setActiveChar(dataToView[0].id);
            $scope.dataToView = bindingDataToView(dataToView);

            $('#charPageNav li').removeClass('active');
            $("#charTab-" + classChar).addClass('active');
        };
        $scope.setActiveChar = function (charId) {
            renderActiveCharAnimation(charId);
            $scope.activeChar = getChar(charId);

            $('.charWrapper').removeClass('blinking');
            $('#charWrapper' + charId).addClass('blinking');
            $w.setTimeout(function () {
                $('#charWrapper' + charId).addClass('blinking');
            }, 250);
        };

        //-- fire when everthing is ready, like $(document).ready();
        $w.addEventListener('gameappready', function () {
            $scope.charData = $w.GameApp.JsonData.characters;
            $scope.fetchChar('ALL');

            /* gak jadi pake random chars
             w.setTimeout(function () {
             $scope.setActiveChar(w.randomInt(1, 20));
             }, 2500);
             */
        });
    }
    

    angular.module('gamesapp').controller('CharCtrl', ['$scope', CharCtrl]);

    //-- fire once when ready
    $w.addEventListener('gameappready', function () {
        initializeAnimation();
        // renderActiveCharAnimation(1);
        //$('.playSound').on('touchstart', function () {
        //  w.GameApp.Sounds.select().play();
        //});
    });
})(this);


/** Main Page Controller **/
/**
 * 
 * @param {type} w
 * @returns {undefined}
 */
(function MainClass(w) {
  var angular = w.angular;
  var $w = w;
  var $ = $w.jQuery;

  function MainCtrl(rootScope, scope, AppService, ionicSlideBoxDelegate) {
    rootScope.playerChars = [];

    scope.activePage = 2;

    rootScope.setSlide = function (index) {
      ionicSlideBoxDelegate.slide(index);
      scope.setActivePage(index);
    };

    scope.slideChanged = function (index) {
      //ionicTabsDelegate.select(index);
      scope.setActivePage(index);
    };

    scope.setActivePage = function (index) {
      if ($(".bottomNav li").eq(index).hasClass('active')) {
        return;
      }

      $('.iconmenu.noActive').show();
      $('.iconmenu.onActive').hide();
      $(".bottomNav li").removeClass('active');
      $(".bottomNav li").eq(index).addClass('active');
      $(".bottomNav li.active .iconmenu.noActive").hide();
      $(".bottomNav li.active .iconmenu.onActive").show();

      if (index === 2) {
        $('.incubators.animated').show();
      } else {
        $('.incubators.animated').hide();
      }
      ;

      if (index === 4) {
        rootScope.refreshSharePlayerChars();
      }

    };

    scope.deleteAccount = AppService.deleteAccount;

    w.addEventListener('gameappready', function () {
      scope.setSlide(scope.activePage);
    });
  }


  angular.module('gamesapp').controller('MainCtrl', ['$rootScope', '$scope', 'AppService', '$ionicSlideBoxDelegate', MainCtrl]);
})(this);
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
(function RedeemClass(w) {
    'use strict';
    var $w = w,
            angular = w.angular,
            $ = w.jQuery;

    function RedeemCtrl(scope, ionicPopup, http, $rootScope, $ionicLoading) {
        var redeemData = [];

        function getRedeemData(rId) {
            for (var i = 0; i < redeemData.length; i++) {
                if (Number(redeemData[i].id) === rId) {
                    return redeemData[i];
                }
            }

        }
        function fetchProviderData() {
            var url = $w.GameApp.serverURL + '/redeem/provider';
            http.get(url).success(function (data) {
                var result = data.sort(function (a, b) {
                    if (a.provider < b.provider)
                        return -1;
                    if (a.provider > b.provider)
                        return 1;
                    return 0;
                });
                scope.providers = result;
                //console.log(result);
            }).error(function () {
                //scope.providers = "error in fetching data";
                fetchProviderData();
            });
        }
        function findProviderItem(pid) {
            for (var i = 0; i < scope.providers.length; i++) {
                if (Number(pid) === Number(scope.providers[i].id)) {
                    return scope.providers[i];
                }

            }
            return;
        }

        scope.providers = [];
        scope.dataUserGold = [];
        scope.redeemGold = function (rid) {
            scope.selecteddata = getRedeemData(rid);
            //console.log($rootScope.playerInfo.coinBalance, scope.selecteddata.price);
            if (Number($rootScope.playerInfo.coinBalance) >= Number(scope.selecteddata.price)) {
                scope.PopupGold = ionicPopup.show({
                    title: scope.selecteddata.name,
                    templateUrl: 'templates/popup-detail-finegold.html',
                    scope: scope
                });

                scope.resetGold();
                scope.PopupGold.then(function (result) {
                    if (result) {
                        //scope.showPopupDataGold();
                        scope.cekValue();
                    }
                });
            } else {
                var alertPopup = ionicPopup.alert({
                    title: 'Alert!',
                    template: 'Not Enough Coin Balance'
                });
                alertPopup.then(function (res) {

                });
            }
        };

        scope.cekValue = function () {
            if (scope.dataUserGold.x === 'id') {
                scope.showPopupDataGold();
            } else if (scope.dataUserGold.x === 'other') {
                scope.showPopupDataGold_ln();
            }
        };

        /* scope.showPopupDataGold_ln = function () {
         scope.PopupGold.close();
         scope.PopupUserGold = ionicPopup.show({
         title: 'Fine Gold ' + scope.selecteddata.name,
         templateUrl: 'templates/popup-detail-datagold-ln.html',
         scope: scope
         });
         */
        scope.showPopupDataGold = function () {
            scope.PopupGold.close();
            scope.PopupUserGold = ionicPopup.show({
                title: scope.selecteddata.name,
                templateUrl: 'templates/popup-detail-datagold.html',
                scope: scope
            });

            //scope.dataUserGold.prov = scope.provs[0].prov_id;

            scope.citiesOfProv = [];
            scope.changeCityOfProv = function () {

                scope.citiesOfProv = scope.provs[scope.dataUserGold.prov].kab_kota;
            };
            scope.PopupUserGold.then(function (result) {
                if (result) {
                    scope.showPopupConfirmGold();
                }
            });
        };

        scope.showPopupDataGold_ln = function () {
            scope.PopupGold.close();
            scope.PopupUserGold = ionicPopup.show({
                title: scope.selecteddata.name,
                templateUrl: 'templates/popup-detail-datagold-ln.html',
                scope: scope
            });

            //scope.dataUserGold.prov = scope.provs[0].prov_id;

            /*scope.citiesOfProv = [];
             scope.changeCityOfProv = function () {
             
             scope.citiesOfProv = scope.provs[scope.dataUserGold.prov].kab_kota;
             };*/
            scope.PopupUserGold.then(function (result) {
                if (result) {
                    scope.showPopupConfirmGold_ln();
                }
            });
        };

        scope.showPopupConfirmGold_ln = function () {
            scope.PopupUserGold.close();
            scope.ConfirmDataGold = ionicPopup.show({
                title: scope.selecteddata.name,
                templateUrl: 'templates/popup-confirm-datagold-ln.html',
                scope: scope
            });
            scope.ConfirmDataGold.then(function (result) {
                if (result) {
                    scope.showPopupSuccessGold();
                }
            });
        };


        scope.showPopupConfirmGold = function () {
            scope.PopupUserGold.close();
            scope.ConfirmDataGold = ionicPopup.show({
                title: scope.selecteddata.name,
                templateUrl: 'templates/popup-confirm-datagold.html',
                scope: scope
            });
            scope.ConfirmDataGold.then(function (result) {
                if (result) {
                    scope.showPopupSuccessGold();
                }
            });
        };


        scope.insertRGold = function () {
            $ionicLoading.show();
            var url = $w.GameApp.serverURL + '/redeem/redeem';
            $w.izyObject('PlayerInfo').reset();
            http.post(url, {
                name: scope.dataUserGold.name,
                email: scope.dataUserGold.email,
                phone: scope.dataUserGold.phone,
                address: scope.dataUserGold.address,
                state: scope.getProvName(scope.dataUserGold.prov),
                city: scope.dataUserGold.kota,
                zip: scope.dataUserGold.zipcode,
                itemid: scope.selecteddata.id
            }).then(function onSuccess(response) {
                var playerInfo = Object(response.data.PlayerInfo);

                $w.izyObject('PlayerInfo').store(playerInfo);

                $rootScope.playerInfo = playerInfo;
            }).finally(function onFinally() {
                $ionicLoading.hide();
                scope.ConfirmDataGold.close();
                scope.showPopupSuccessGold();
            });
        };

        scope.insertRGold_ln = function () {
            //var phone = scope.dataUserGold.cc+scope.dataUserGold.phone;
            $ionicLoading.show();
            var url = $w.GameApp.serverURL + '/redeem/redeem';
            $w.izyObject('PlayerInfo').reset();
            http.post(url, {
                name: scope.dataUserGold.name,
                email: scope.dataUserGold.email,
                phone: scope.dataUserGold.cc + scope.dataUserGold.phone,
                address: scope.dataUserGold.address,
                country: scope.dataUserGold.country,
                state: scope.dataUserGold.state,
                city: scope.dataUserGold.city,
                zip: scope.dataUserGold.zipcode,
                itemid: scope.selecteddata.id
            }).then(function onSuccess(response) {
                var playerInfo = Object(response.data.PlayerInfo);

                $w.izyObject('PlayerInfo').store(playerInfo);

                $rootScope.playerInfo = playerInfo;
            }).finally(function onFinally() {
                $ionicLoading.hide();
                scope.ConfirmDataGold.close();
                scope.showPopupSuccessGold();
            });
        };


        scope.showPopupSuccessGold = function () {
            $w.izyObject('PlayerInfo').reset();
            scope.SuccessGold = ionicPopup.show({
                title: 'Redeem Success',
                templateUrl: 'templates/popup-success-gold.html',
                scope: scope,
                onTap: function (e) {

                    scope.SuccessGold.close();
                }
            });
        };

        scope.dataUserPhone = [];
        scope.redeemPhoneBalance = function (rid) {

            scope.selecteddata = getRedeemData(rid);
            console.log($rootScope.playerInfo.coinBalance, scope.selecteddata.price);
            
            if ($rootScope.playerInfo.coinBalance >= scope.selecteddata.price) {
                scope.PopupPulsa = ionicPopup.show({
                    title: scope.selecteddata.name,
                    templateUrl: 'templates/popup-detail-pulsa.html',
                    scope: scope
                });
                scope.resetPhone();
                scope.PopupPulsa.then(function (result) {
                    if (result) {
                        scope.showPopupDataPulsa();
                    }
                });
            } else {
                var alertPopup = ionicPopup.alert({
                    title: 'Alert!',
                    template: 'Not Enough Coin Balance'
                });
                alertPopup.then(function (res) {

                });
            }
        };

        scope.showPopupDataPulsa = function () {
            scope.PopupPulsa.close();
            scope.PopupDataPulsa = ionicPopup.show({
                title: scope.selecteddata.name,
                templateUrl: 'templates/popup-detail-datapulsa.html',
                scope: scope
            });
            scope.dataUserPhone.provider = scope.providers[0].id;
        };

        scope.validateNumber = function () {
            if (scope.dataUserPhone.phone1 !== scope.dataUserPhone.phone2) {
                scope.PopupDataPulsa.close();
                scope.showPopupDataPulsa();
                scope.copo = "Number doesn't match";
            }
            if (scope.dataUserPhone.phone1 === scope.dataUserPhone.phone2) {
                scope.insertRPhone();
                scope.resetPhone();
            }
        };

        scope.insertRPhone = function () {
            var sendRedeemToServer = function () {
                var url = $w.GameApp.serverURL + '/redeem/phone';
                $ionicLoading.show();
                http.post(url, {
                    provider: scope.dataUserPhone.provider,
                    phone: scope.dataUserPhone.phone1,
                    itemid: scope.selecteddata.id
                }).then(function onSuccess(response) {
                    var playerInfo = Object(response.data.PlayerInfo);
                    $w.izyObject('PlayerInfo').reset();
                    $w.izyObject('PlayerInfo').store(playerInfo);

                    $rootScope.playerInfo = playerInfo;

                }).finally(function onFinally() {
                    $ionicLoading.hide();
                    scope.PopupDataPulsa.close();
                    scope.showPopupSuccessPulsa();
                });
            };

            /*var data = {
             name: scope.dataUserGold.name,
             email: scope.dataUserGold.email,
             phone: scope.dataUserGold.phone,
             address: scope.dataUserGold.address,
             state: scope.getProvName(scope.dataUserGold.prov),
             city: scope.dataUserGold.kota,
             zip: scope.dataUserGold.zipcode,
             itemid: scope.selecteddata.id
             };*/

            var provitem = findProviderItem(scope.dataUserPhone.provider);

            var ctext = 'Redeem ' + scope.selecteddata.name + ' with ' + scope.selecteddata.price + ' coins. ';
            ctext += provitem.provider + ' : ' + scope.dataUserPhone.phone1;

            //console.log(ctext);
            $w.navigator.notification.confirm(ctext, function (confirm) {
                if (Number(confirm) === 1) {
                    sendRedeemToServer();
                }
            }, 'Confirmation', ['OK', 'Cancel']);


        };
        scope.showPopupSuccessPulsa = function () {
            scope.SuccessPulsa = ionicPopup.show({
                title: 'Redeem Success',
                templateUrl: 'templates/popup-success-pulsa.html',
                scope: scope
            });
        };

        scope.dataUserMerchandise = [];
        scope.redeemMerchandise = function (rid) {
            scope.selecteddata = getRedeemData(rid);
            console.log($rootScope.playerInfo.coinBalance, scope.selecteddata.price);
            if ($rootScope.playerInfo.coinBalance >= scope.selecteddata.price) {
                scope.PopupMerchandise = ionicPopup.show({
                    title: scope.selecteddata.name,
                    templateUrl: 'templates/popup-detail-merchant.html',
                    scope: scope
                });
                scope.resetMerchandise();
                scope.PopupMerchandise.then(function (result) {
                    if (result) {
                        //scope.showPopupDataMerchandise();
                        scope.cekValueMerchant();
                    }
                });
            } else {
                var alertPopup = ionicPopup.alert({
                    title: 'Alert!',
                    template: 'Not Enough Coin Balance'
                });
                alertPopup.then(function (res) {

                });
            }
        };

        scope.cekValueMerchant = function () {
            if (scope.dataUserMerchandise.y === 'id')
            {
                scope.showPopupDataMerchandise();
            } else if (scope.dataUserMerchandise.y === 'other')
            {
                scope.showPopupDataMerchandise_ln();
            }
        };

        scope.showPopupDataMerchandise = function () {
            scope.PopupMerchandise.close();
            scope.PopupUserMerchandise = ionicPopup.show({
                title: scope.selecteddata.name,
                templateUrl: 'templates/popup-detail-datamerchant.html',
                scope: scope
            });

            scope.PopupUserMerchandise.then(function (result) {
                if (result) {
                    scope.showConfirmDataMerchandise();
                }
            });
        };

        scope.showPopupDataMerchandise_ln = function () {
            scope.PopupMerchandise.close();
            scope.PopupUserMerchandise = ionicPopup.show({
                title: scope.selecteddata.name,
                templateUrl: 'templates/popup-detail-datamerchant-ln.html',
                scope: scope
            });

            scope.PopupUserMerchandise.then(function (result) {
                if (result) {
                    scope.showConfirmDataMerchandise_ln();
                }
            });
        };


        scope.showConfirmDataMerchandise = function () {
            scope.PopupUserMerchandise.close();
            scope.ConfirmDataMerchandise = ionicPopup.show({
                title: scope.selecteddata.name,
                templateUrl: 'templates/popup-confirm-datamerchant.html',
                scope: scope
            });
            scope.ConfirmDataMerchandise.then(function (result) {
                if (result) {
                    scope.showSuccessMerchandise();
                }
            });
        };

        scope.showConfirmDataMerchandise_ln = function () {
            scope.PopupUserMerchandise.close();
            scope.ConfirmDataMerchandise = ionicPopup.show({
                title: scope.selecteddata.name,
                templateUrl: 'templates/popup-confirm-datamerchant-ln.html',
                scope: scope
            });
            scope.ConfirmDataMerchandise.then(function (result) {
                if (result) {
                    scope.showSuccessMerchandise();
                }
            });
        };

        scope.insertRMerchant_ln = function () {
            $ionicLoading.show();
            var url = $w.GameApp.serverURL + '/redeem/redeem';
            $w.izyObject('PlayerInfo').reset();
            http.post(url, {
                name: scope.dataUserMerchandise.name,
                email: scope.dataUserMerchandise.email,
                phone: scope.dataUserMerchandise.cc + scope.dataUserMerchandise.phone,
                address: scope.dataUserMerchandise.address,
                country: scope.dataUserMerchandise.country,
                state: scope.dataUserMerchandise.state,
                city: scope.dataUserMerchandise.city,
                zip: scope.dataUserMerchandise.zipcode,
                itemid: scope.selecteddata.id
            }).then(function onSuccess(response) {
                var playerInfo = Object(response.data.PlayerInfo);

                $w.izyObject('PlayerInfo').store(playerInfo);
                $rootScope.playerInfo = playerInfo;

            }).finally(function onFinally() {
                $ionicLoading.hide();
                scope.ConfirmDataMerchandise.close();
                scope.showSuccessMerchandise();
            });
        };

        scope.insertRMerchant = function () {
            $ionicLoading.show();
            var url = $w.GameApp.serverURL + '/redeem/redeem';
            /*var data = {
             name: scope.dataUserGold.name,
             email: scope.dataUserGold.email,
             phone: scope.dataUserGold.phone,
             address: scope.dataUserGold.address,
             state: scope.getProvName(scope.dataUserGold.prov),
             city: scope.dataUserGold.kota,
             zip: scope.dataUserGold.zipcode,
             itemid: scope.selecteddata.id
             };*/
            $w.izyObject('PlayerInfo').reset();
            http.post(url, {
                name: scope.dataUserMerchandise.name,
                email: scope.dataUserMerchandise.email,
                phone: scope.dataUserMerchandise.phone,
                address: scope.dataUserMerchandise.address,
                state: scope.getProvName(scope.dataUserMerchandise.prov),
                city: scope.dataUserMerchandise.kota,
                zip: scope.dataUserMerchandise.zipcode,
                itemid: scope.selecteddata.id
            }).then(function onSuccess(response) {
                var playerInfo = Object(response.data.PlayerInfo);

                $w.izyObject('PlayerInfo').store(playerInfo);
                $rootScope.playerInfo = playerInfo;

            }).finally(function onFinally() {
                $ionicLoading.hide();
                scope.ConfirmDataMerchandise.close();
                scope.showSuccessMerchandise();
            });
        };

        scope.showSuccessMerchandise = function () {
            scope.ConfirmDataMerchandise.close();
            scope.SuccessMerchant = ionicPopup.show({
                title: 'Redeem Success',
                templateUrl: 'templates/popup-success-merchant.html',
                scope: scope
            });
        };

        scope.resetCountry = function () {
            scope.dataSelectCountry = "";
        };

        scope.resetGold = function () {
            scope.dataUserGold = [];
            /*scope.myForm.$setPristine();
             scope.myForm.$setUntouched();*/
        };

        scope.resetPhone = function () {
            scope.dataUserPhone = [];
            /*scope.copo = "";
             scope.myForm.$setPristine();
             scope.myForm.$setUntouched();*/
        };

        scope.resetMerchandise = function () {
            scope.dataUserMerchandise = [];
            /*scope.myForm.$setPristine();
             scope.myForm.$setUntouched();*/
        };


        scope.country = [
            {
                "c_id": "0",
                "country_name": "Malaysia",
                "country_code": "+60"
            }, {
                "c_id": "1",
                "country_name": "Singapore",
                "country_code": "+65"
            }, {
                "c_id": "2",
                "country_name": "Thailand",
                "country_code": "+66"
            }, {
                "c_id": "3",
                "country_name": "Cambodia",
                "country_code": "+855"
            }, {
                "c_id": "4",
                "country_name": "Philippines",
                "country_code": "+63"
            }, {
                "c_id": "5",
                "country_name": "Laos",
                "country_code": "+856"
            }, {
                "c_id": "6",
                "country_name": "Myanmar",
                "country_code": "+95"
            }, {
                "c_id": "7",
                "country_name": "Vietnam",
                "country_code": "+84"
            }, {
                "c_id": "8",
                "country_name": "Brunei",
                "country_code": "+673"
            }
        ];

        scope.provs = [
            {
                "prov_id": "0",
                "prov_name": "ACEH",
                "kab_kota": ["ACEH BARAT", "ACEH BARAT DAYA", "ACEH BESAR", "ACEH JAYA", "ACEH SELATAN", "ACEH SINGKIL", "ACEH TAMIANG", "ACEH TENGAH", "ACEH TENGGARA", "ACEH TIMUR", "ACEH UTARA", "BENER MERIAH", "BIREUEN", "GAYO LUES", "KOTA BANDA ACEH", "KOTA LANGSA", "KOTA LHOKSEUMAWE", "KOTA SABANG", "KOTA SUBULUSSALAM", "NAGAN RAYA", "PIDIE", "PIDIE JAYA", "SIMEULUE"]
            },
            {
                "prov_id": "1",
                "prov_name": "BALI",
                "kab_kota": ["BADUNG", "BANGLI", "BULELENG", "GIANYAR", "JEMBRANA", "KARANGASEM", "KLUNGKUNG", "KOTA DENPASAR", "TABANAN"]
            },
            {
                "prov_id": "2",
                "prov_name": "BANTEN",
                "kab_kota": ["KOTA CILEGON", "KOTA SERANG", "KOTA TANGERANG", "KOTA TANGERANG SELATAN", "LEBAK", "PANDEGLANG", "SERANG", "TANGERANG"]
            },
            {
                "prov_id": "3",
                "prov_name": "BENGKULU",
                "kab_kota": ["BENGKULU SELATAN", "BENGKULU TENGAH", "BENGKULU UTARA", "KAUR", "KEPAHIANG", "KOTA BENGKULU", "LEBONG", "MUKOMUKO", "REJANG LEBONG", "SELUMA"]
            },
            {
                "prov_id": "4",
                "prov_name": "DI YOGYAKARTA",
                "kab_kota": ["BANTUL", "GUNUNGKIDUL", "KOTA YOGYAKARTA", "KULON PROGO", "SLEMAN"]
            },
            {
                "prov_id": "5",
                "prov_name": "DKI JAKARTA",
                "kab_kota": ["JAKARTA BARAT", "JAKARTA PUSAT", "JAKARTA SELATAN", "JAKARTA TIMUR", "JAKARTA UTARA", "KEPULAUAN SERIBU"]
            },
            {
                "prov_id": "6",
                "prov_name": "GORONTALO",
                "kab_kota": ["BOALEMO", "BONE BOLANGO", "GORONTALO", "GORONTALO UTARA", "KOTA GORONTALO", "PAHUWATO"]
            },
            {
                "prov_id": "7",
                "prov_name": "JAWA BARAT",
                "kab_kota": ["BANDUNG", "BANDUNG BARAT", "BEKASI", "BOGOR", "CIAMIS", "CIANJUR", "CIREBON", "GARUT", "INDRAMAYU", "KARAWANG", "KOTA BANDUNG", "KOTA BANJAR", "KOTA BEKASI", "KOTA BOGOR", "KOTA CIMAHI", "KOTA CIREBON", "KOTA DEPOK", "KOTA SUKABUMI", "KOTA TASIKMALAYA", "KUNINGAN", "MAJALENGKA", "PURWAKARTA", "SUBANG", "SUKABUMI", "SUMEDANG", "TASIKMALAYA"]
            },
            {
                "prov_id": "8",
                "prov_name": "JAMBI",
                "kab_kota": ["BATANGHARI", "BUNGO", "KERINCI", "KOTA JAMBI", "KOTA SUNGAI PENUH", "MERANGIN", "MUARO JAMBI", "SAROLANGUN", "TANJUNG JABUNG BARAT", "TANJUNG JABUNG TIMUR", "TEBO"]
            },
            {
                "prov_id": "9",
                "prov_name": "JAWA TENGAH",
                "kab_kota": ["BANJARNEGARA", "BANYUMAS", "BATANG", "BLORA", "BOYOLALI", "BREBES", "CILACAP", "DEMAK", "GROBOGAN", "JEPARA", "KARANGANYAR", "KEBUMEN", "KENDAL", "KLATEN", "KOTA MAGELANG", "KOTA PEKALONGAN", "KOTA SALATIGA", "KOTA SEMARANG", "KOTA SURAKARTA", "KOTA TEGAL", "KUDUS", "MAGELANG", "PATI", "PEKALONGAN", "PEMALANG", "PURBALINGGA", "PURWOREJO", "REMBANG", "SEMARANG", "SRAGEN", "SUKOHARJO", "TEGAL", "TEMANGGUNG", "WONOGIRI", "WONOSOBO"]
            },
            {
                "prov_id": "10",
                "prov_name": "JAWA TIMUR",
                "kab_kota": ["BANGKALAN", "BANYUWANGI", "BLITAR", "BOJONEGORO", "BONDOWOSO", "GRESIK", "JEMBER", "JOMBANG", "KEDIRI", "KOTA BATU", "KOTA BLITAR", "KOTA KEDIRI", "KOTA MADIUN", "KOTA MALANG", "KOTA MOJOKERTO", "KOTA PASURUAN", "KOTA PROBOLINGGO", "KOTA SURABAYA", "LAMONGAN", "LUMAJANG", "MADIUN", "MAGETAN", "MALANG", "MOJOKERTO", "NGANJUK", "NGAWI", "PACITAN", "PAMEKASAN", "PASURUAN", "PONOROGO", "PROBOLINGGO", "SAMPANG", "SIDOARJO", "SITUBONDO", "SUMENEP", "TRENGGALEK", "TUBAN", "TULUNGAGUNG"]
            },
            {
                "prov_id": "11",
                "prov_name": "KALIMANTAN BARAT",
                "kab_kota": ["BENGKAYANG", "KAPUAS HULU", "KAYONG UTARA", "KETAPANG", "KOTA PONTIANAK", "KOTA SINGKAWANG", "KUBU RAYA", "LANDAK", "MELAWI", "PONTIANAK", "SAMBAS", "SANGGAU", "SEKADAU", "SINTANG"]
            },
            {
                "prov_id": "12",
                "prov_name": "KALIMANTAN SELATAN",
                "kab_kota": ["BALANGAN", "BANJAR", "BARITO KUALA", " HULU SUNGAI SELATAN", "HULU SUNGAI TENGAH", " HULU SUNGAI UTARA", "KOTA BANJARBARU", "KOTA BANJARMASIN", "KOTABARU", "TABALONG", "TANAH BUMBU", "TANAH LAUT", "TAPIN"]
            },
            {
                "prov_id": "13",
                "prov_name": "KALIMANTAN TENGAH",
                "kab_kota": ["BARITO SELATAN", "BARITO TIMUR", "BARITO UTARA", "GUNUNG MAS", "KAPUAS", "KATINGAN", "KOTA PALANGKARAYA", "KOTAWARINGIN BARAT", "KOTAWARINGIN TIMUR", "LAMANDAU", "MURUNG RAYA", "PULANG PISAU", "SERUYAN", "SUKAMARA"]
            },
            {
                "prov_id": "14",
                "prov_name": "KALIMANTAN TIMUR",
                "kab_kota": ["BERAU", "BULUNGAN", "KOTA BALIKPAPAN", "KOTA BONTANG", "KOTA SAMARINDA", "KOTA TARAKAN", "KUTAI BARAT", "KUTAI KARTANEGARA", "KUTAI TIMUR", "MALINAU", "NUNUKAN", "PASER", "PENAJAM PASER UTARA", "TANA TIDUNG"]
            },
            {
                "prov_id": "15",
                "prov_name": "KEP. BANGKA BELITUNG",
                "kab_kota": ["BANGKA", "BANGKA BARAT", "BANGKA SELATAN", "BANGKA TENGAH", "BELITUNG", "BELITUNG TIMUR", "KOTA PANGKALPINANG"]
            },
            {
                "prov_id": "16",
                "prov_name": "KEP. RIAU",
                "kab_kota": ["BINTAN", "KARIMUN", "KEPULAUAN ANAMBAS", "KOTA BATAM", "KOTA TANJUNGPINANG", "LINGGA", "NATUNA"]
            },
            {
                "prov_id": "17",
                "prov_name": "LAMPUNG",
                "kab_kota": ["KOTA BANDAR LAMPUNG", "KOTA METRO", "LAMPUNG BARAT", "LAMPUNG SELATAN", "LAMPUNG TENGAH", "LAMPUNG TIMUR", "LAMPUNG UTARA", "MESUJI", "PESAWARAN", "PRINGSEWU", "TANGGAMUS", "TULANG BAWANG", "TULANG BAWANG BARAT", "WAY KANAN"]
            },
            {
                "prov_id": "18",
                "prov_name": "MALUKU",
                "kab_kota": ["BURU", "BURU SELATAN", "KEPULAUAN ARU", "KOTA AMBON", "KOTA TUAL", "MALUKU BARAT DAYA", "MALUKU TENGAH", "MALUKU TENGGARA", "MALUKU TENGGARA BARAT", "SERAM BAGIAN BARAT", "SERAM BAGIAN TIMUR"]
            },
            {
                "prov_id": "19",
                "prov_name": "MALUKU UTARA",
                "kab_kota": ["HALMAHERA BARAT", "HALMAHERA SELATAN", "HALMAHERA TENGAH", "HALMAHERA TIMUR", "HALMAHERA UTARA", "KEPULAUAN SULA", "KOTA TERNATE", "KOTA TIDORE KEPULAUAN", "PULAU MOROTAI"]
            },
            {
                "prov_id": "20",
                "prov_name": "NUSA TENGGARA BARAT",
                "kab_kota": ["BIMA", "DOMPU", "KOTA BIMA", "KOTA MATARAM", "LOMBOK BARAT", "LOMBOK TENGAH", "LOMBOK TIMUR", "LOMBOK UTARA", "SUMBAWA", "SUMBAWA BARAT"]
            },
            {
                "prov_id": "21",
                "prov_name": "NUSA TENGGARA TIMUR",
                "kab_kota": ["ALOR", "BELU", "ENDE", "FLORES TIMUR", "KOTA KUPANG", "KUPANG", "LEMBATA", "MANGGARAI", "MANGGARAI BARAT", "MANGGARAI TIMUR", "NAGEKEO", "NGADA", "ROTE NDAO", "SABU RAIJUA", "SIKKA", "SUMBA BARAT", "SUMBA BARAT DAYA", "SUMBA TENGAH", "SUMBA TIMUR", "TIMOR TENGAH SELATAN", "TIMOR TENGAH UTARA"]
            },
            {
                "prov_id": "22",
                "prov_name": "PAPUA",
                "kab_kota": ["ASMAT", "BIAK NUMFOR", "BOVEN DIGOEL", "DEIYAI", "DOGIYAI", "INTAN JAYA", "JAYAPURA", "JAYAWIJAYA", "KEEROM", "KEPULAUAN YAPEN", "KOTA JAYAPURA", "LANNY JAYA", "MAMBERAMO RAYA", "MAMBERAMO TENGAH", "MAPPI", "MERAUKE", "MIMIKA", "NABIRE", "NDUGA", "PANIAI", "PEGUNUNGAN BINTANG", "PUNCAK", "PUNCAK JAYA", "SARMI", "SUPIORI", "TOLIKARA", "WAROPEN", "YAHUKIMO", "YALIMO"]
            },
            {
                "prov_id": "23",
                "prov_name": "PAPA BARAT",
                "kab_kota": ["FAKFAK", "KAIMANA", "KOTA SORONG", "MANOKWARI", "MAYBRAT", "RAJA AMPAT", "SORONG", "SORONG SELATAN", "TAMBRAUW", "TELUK BINTUNI", "TELUK WONDAMA"]
            },
            {
                "prov_id": "24",
                "prov_name": "RIAU",
                "kab_kota": ["BENGKALIS", "INDRAGIRI HILIR", "INDRAGIRI HULU", "KAMPAR", "KEPULAUAN MERANTI", "KOTA DUMAI", "KOTA PEKANBARU", "KUANTAN SINGINGI", "PELALAWAN", "ROKAN HILIR", "ROKAN HULU", "SIAK"]
            },
            {
                "prov_id": "25",
                "prov_name": "SULAWESI BARAT",
                "kab_kota": ["MAJENE", "MAMASA", "MAMUJU", "MAMUJU UTARA", "POLEWALI MANDAR"]
            },
            {
                "prov_id": "26",
                "prov_name": "SULAWESI SELATAN",
                "kab_kota": ["BANTAENG", "BARRU", "BONE", "BULUKUMBA", "ENREKANG", "GOWA", "JENEPONTO", "KEPULAUAN SELAYAR", "KOTA MAKASSAR", "KOTA PALOPO", "KOTA PARE PARE", "LUWU", "LUWU TIMUR", "LUWU UTARA", "MAROS", "PANGKAJENE DAN KEPULAUAN", "PINRANG", "SIDENRENG RAPPANG", "SINJAI", "SOPPENG", "TAKALAR", "TANA TORAJA", "TORAJA UTARA", "WAJO"]
            },
            {
                "prov_id": "27",
                "prov_name": "SULAWESI TENGAH",
                "kab_kota": ["BANGGAI", "BANGGAI KEPULAUAN", "BUOL", "DONGGALA", "KOTA PALU", "MOROWALI", "PARIGI MOUTONG", "POSO", "SIGI", "TOJO UNA-UNA", "TOLITOLI"]
            },
            {
                "prov_id": "28",
                "prov_name": "SULAWESI TENGGARA",
                "kab_kota": ["BOMBANA", "BUTON", "BUTON UTARA", "KOLAKA", "KOLAKA UTARA", "KONAWE", "KONAWE SELATAN", "KONAWE UTARA", "KOTA BAU BAU", "KOTA KENDARI", "MUNA", "WAKATOBI"]
            },
            {
                "prov_id": "29",
                "prov_name": "SULAWESI UTARA",
                "kab_kota": ["BOLAANG MONGONDOW", "BOLAANG MONGONDOW SELATAN", "BOLAANG MONGONDOW TIMUR", "BOLAANG MONGONDOW UTARA", "KEP. SIAU TAGULANDANG BIARO", "KEPULAUAN SANGIHE", "KEPULAUAN TALAUD", "KOTA BITUNG", "KOTA KOTAMOBAGU", "KOTA MANADO", "KOTA TOMOHON", "MINAHASA", "MINAHASA SELATAN", "MINAHASA TENGGARA", "MINAHASA UTARA"]
            },
            {
                "prov_id": "30",
                "prov_name": "SUMATERA BARAT",
                "kab_kota": ["AGAM", "DHARMASRAYA", "KEPULAUAN MENTAWAI", "KOTA BUKITTINGGI", "KOTA PADANG", "KOTA PADANG PANJANG", "KOTA PARIAMAN", "KOTA PAYAKUMBUH", "KOTA SAWAHLUNTO", "KOTA SOLOK", "LIMA PULUH KOTA", " PADANG PARIAMAN", "PASAMAN", "PASAMAN BARAT", "PESISIR SELATAN", "SIJUNJUNG", "SOLOK", "SOLOK SELATAN", "TANAH DATAR"]
            },
            {
                "prov_id": "31",
                "prov_name": "SUMATERA SELATAN",
                "kab_kota": ["BANYUASIN", "EMPAT LAWANG", "KOTA LUBUKLINGGAU", "KOTA PAGAR ALAM", "KOTA PALEMBANG", "KOTA PRABUMULIH", "LAHAT", "MUARA ENIM", "MUSI BANYUASIN", "MUSI RAWAS", "OGAN ILIR", "OGAN KOMERING ILIR", "OGAN KOMERING ULU", "OGAN KOMERING ULU SELATAN", "OGAN KOMERING ULU TIMUR"]
            },
            {
                "prov_id": "32",
                "prov_name": "SUMATERA UTARA",
                "kab_kota": ["ASAHAN", "BATU BARA", "DAIRI", "DELI SERDANG", "HUMBANG HASUNDUTAN", "KARO", "KOTA BINJAI", "KOTA GUNUNGSITOLI", "KOTA MEDAN", "KOTA PADANG SIDIMPUAN", "KOTA PEMATANGSIANTAR", "KOTA SIBOLGA", "KOTA TANJUNG BALAI", "KOTA TEBING TINGGI", "LABUHANBATU", "LABUHANBATU SELATAN", "LABUHANBATU UTARA", "LANGKAT", "MANDAILING NATAL", "NIAS", "NIAS BARAT", "NIAS SELATAN", "NIAS UTARA", "PADANG LAWAS", "PADANG LAWAS UTARA", "PAKPAK BHARAT", "SAMOSIR", "SERDANG BEDAGAI", "SIMALUNGUN", "TAPANULI SELATAN", "TAPANULI TENGAH", "TAPANULI UTARA", "TOBA SAMOSIR"]
            }
        ];

        //scope.service_prov = scope.provs[0];
        scope.getCountry = function (id) {
            return scope.country[id].country_name;
        };
        scope.getCities = function (id) {
            return scope.provs[id].kab_kota;
        };

        scope.getProvName = function (id) {
            return scope.provs[id].prov_name;
        };

        w.addEventListener('gamedataready', function () {
            redeemData = w.GameApp.JsonData.redeem;

            //-- load data provider
            fetchProviderData();

        });
    }

    var compareTo = function () {
        return {
            require: "ngModel",
            scope: {
                otherModelValue: "=compareTo"
            },
            link: function (scope, element, attributes, ngModel) {

                ngModel.$validators.compareTo = function (modelValue) {
                    return modelValue === scope.otherModelValue;
                };

                scope.$watch("otherModelValue", function () {
                    ngModel.$validate();
                });
            }
        };
    };

    angular.module('gamesapp').directive("compareTo", compareTo);
    angular.module('gamesapp').controller('RedeemCtrl', ['$scope', '$ionicPopup', '$http', '$rootScope', '$ionicLoading', RedeemCtrl]);
})(this);
(function IslandClass($w) {
    'use strict';

    var ng = $w.angular;
    var $ = $w.jQuery;
    var PIXI = $w.PIXI;
    var Swiper = $w.Swiper;

    function IslandCtrl($scope, $rootScope, $ionicLoading, $ionicPopup, AppService) {
        $scope.limitCharsEachEnvi = 10;
        $scope.charsInEnvi = {};

        $scope.openpopup = function () {
            var scopeEnvi = $scope;
            var renderer;


            scopeEnvi.selectedChar = {};
            scopeEnvi.runSelectedCharAnimation = function () {
                var rendererOptions = {
                    antialiasing: false,
                    transparent: true,
                    resolution: window.devicePixelRatio,
                    autoResize: true
                };
                var gameWidth = 100;
                var gameHeight = 100;

                if (renderer) {
                    renderer.destroy();
                }
                renderer = new PIXI.autoDetectRenderer(gameWidth, gameHeight, rendererOptions);
                renderer.view.style.border = 'none';
                $('#selectedCharAnimatonWrapper').html(renderer.view);

                var stage = new PIXI.Container();
                var container = new PIXI.Container();
                var plateSprite = new PIXI.Sprite(PIXI.loader.resources.charPlate.texture);
                var scalePlate = 0.3;

                stage.addChild(container);
                container.addChild(plateSprite);

                plateSprite.scale.set(scalePlate, scalePlate);

                var xpos = (gameWidth - plateSprite.width) / 2;
                var ypos = gameHeight - plateSprite.height;
                plateSprite.position.set(xpos, ypos);


                var _charID = scopeEnvi.selectedChar.charId;
                _charID = 8;
                var spineData = PIXI.loader.resources['char_' + _charID].spineData;

                // instantiate the spine animation
                var spineChar = new PIXI.spine.Spine(spineData);
                spineChar.skeleton.setToSetupPose();
                spineChar.update(Math.random());
                spineChar.autoUpdate = true;

                // create a container for the spine animation and add the animation to it
                var spineCharCage = new PIXI.Container();
                spineCharCage.addChild(spineChar);

                // measure the spine animation and position it inside its container to align it to the origin
                var localRect = spineChar.getLocalBounds();
                var scaleChar = 0;
                var charPosX = (gameWidth - spineCharCage.width) / 2;
                var charPosY = ((plateSprite.height / 2));

                scaleAndRepositioning();
                spineChar.position.set(-localRect.x, -localRect.y);


                // once position and scaled, set the animation to play
                spineChar.state.setAnimationByName(0, 'Idle', true);

                scaleAndRepositioning();



                container.addChild(spineCharCage);

                animate();

                function animate() {
                    if (!renderer) {
                        return;
                    }
                    renderer.render(stage);
                    requestAnimationFrame(animate);
                    console.log('animating char');
                }
                function scaleAndRepositioning() {
                    var scale = scaleChar;

                    /**-- inject scaling **/
                    switch (_charID) {
                        case 1:
                            scale = 0.2;
                            charPosX = (gameWidth - spineCharCage.width) / 2;
                            charPosY = ((plateSprite.height / 2) - (10 / 100 * gameHeight));
                            break;
                        case 2:
                            scale = 0.2;
                            charPosX = (gameWidth - spineCharCage.width) / 2;
                            charPosY = ((plateSprite.height / 2) - (0 / 100 * gameHeight));
                            break;
                        case 3:
                            scale = 0.2;
                            charPosX = (gameWidth - spineCharCage.width) / 2;
                            charPosY = ((plateSprite.height / 2) - (0 / 100 * gameHeight));
                            break;
                        case 4:
                            scale = 0.2;
                            charPosX = (gameWidth - spineCharCage.width) / 2;
                            charPosY = ((plateSprite.height / 2) + (5 / 100 * gameHeight));
                            break;
                        case 5:
                            scale = 0.2;
                            charPosX = (gameWidth - spineCharCage.width) / 2;
                            charPosY = ((plateSprite.height / 2) + (5 / 100 * gameHeight));
                            break;
                        case 6:
                            scale = 0.25;
                            charPosX = (gameWidth - spineCharCage.width) / 2;
                            charPosY = ((plateSprite.height / 2) + (0 / 100 * gameHeight));
                            break;
                        case 7:
                            scale = 0.25;
                            charPosX = (gameWidth - spineCharCage.width) / 2;
                            charPosY = ((plateSprite.height / 2) + (0 / 100 * gameHeight));
                            break;
                        case 8:
                            scale = 0.7;
                            charPosX = (gameWidth - spineCharCage.width) / 2;
                            charPosY = ((plateSprite.height / 2) + (0 / 100 * gameHeight));
                            break;
                        case 10:
                            scale = 0.5;
                            break;
                        case 11:
                            scale = 0.4;
                            break;
                        case 13:
                            scale = 0.35;
                            break;
                        case 14:
                            scale = 0.4;
                            break;
                        case 17:
                            scale = 0.4;
                            break;
                        case 18:
                            scale = 0.4;
                            break;
                        default:
                            scale = 0.5;
                    }
                    spineCharCage.scale.set(scale, scale);
                    spineCharCage.position.set(charPosX, charPosY);
                }
                

            };

            (function openPopup() {
                var subtitle = '<img src="' + scopeEnvi.selectedChar.level + '" style="width:100%;" />';
                subtitle += '<div>' + scopeEnvi.selectedChar.type + '</div>';
                scopeEnvi.thisPopup = {};
                scopeEnvi.thisPopup.close = function () {
                    scopeEnvi.myPopup.close();
                    renderer.destroy();
                    renderer = null;
                };
                scopeEnvi.myPopup = $ionicPopup.show({
                    title: scopeEnvi.selectedChar.nickname,
                    subTitle: subtitle,
                    templateUrl: 'templates/popup-detail-player-character.html',
                    scope: scopeEnvi
                });

                // window.setTimeout(scopeEnvi.runSelectedCharAnimation, 500);
            })();

        };
        $scope.openEnvirontment = function (environtmentId) {
            //testingProcess();
            var playerInfo = $w.izyObject('PlayerInfo').getOne();
            var IslandEnviAnim = $w.GameApp.IslandEnviAnim;
            if (Number(playerInfo.currentEnvirontment) < Number(environtmentId)) {
                $w.GameApp.IslandEnviAnim.setup($ionicLoading, $ionicPopup, $scope, AppService);
                IslandEnviAnim.openDetailEnvirontment(environtmentId);
            } else {
                //IslandEnviAnim.enterEnvirontment(environtmentId);
                if ($w.GameApp.bgm) {
                    $w.GameApp.bgm.pause();
                }
                $w.location = 'island.html?regionId=' + environtmentId;
                //window.open('island.html?regionId=' + environtmentId, '_self');
                //window.open('file:///android_asset/www/island.html?regionId=' + environtmentId);
            }
        };

        $scope.reloadPlayerInfo = function () {
            $rootScope.playerInfo = $w.izyObject('PlayerInfo').getOne();
        };
        $scope.PurchasingIsland = $w.GameApp.IslandEnviAnim.PurchasingIsland;
    }

    function EnvirontmentCtrl($scope, $rootScope, $ionicLoading, $ionicPopup, AppService) {
        //-- declare variables
        var swiperDecoration, swiperEquipment;

        $w.GameApp.IslandEnviAnim.setup($ionicLoading, $ionicPopup, $scope, AppService);

        //-- inject masterpiece
        $w.GameApp.GameStage.Masterpiece.setup($scope, $ionicPopup);

        $scope.limitCharsEachEnvi = 10;
        $scope.charsInEnvi = {};
        $scope.refresData = refresData;
        $scope.totalAvailableSlot = 0;
        $scope.totalItemInSlot = 0;
        $scope.inventorySlot = [];
        $scope.isOpenStatusInfo = false;
        $scope.statusInfo = {};

        $scope.reloadPlayerInfo = function () {
            $rootScope.playerInfo = $w.izyObject('PlayerInfo').getOne();
        };
        $scope.swapToEnvi = $w.GameApp.IslandEnviAnim.moveIteminInventorySlotToEnvirontment;
        $scope.setTabMenu = function (tabId) {
            if ($('#gameTabMenu #tab' + tabId).hasClass('active')) {
                //return;
            }
            $('#gameTabMenu .col').removeClass('active');
            $('#gameTabMenu #tab' + tabId).addClass('active');

            $('.tab-content').hide();
            $('#tabcontent_' + tabId).show();
        };
        //$scope.backtoHome = $w.GameApp.IslandEnviAnim.leaveEnvirontment;
        $scope.backtoHome = function () {
            if ($w.plugins && $w.plugins.NativeAudio) {
                $w.plugins.NativeAudio.stop('island');
            }
            $w.location.href = 'app.html';
        };

        $scope.openMenu = function () {
            refresData();

            $('#menu-backdrop').addClass('active');
            $('#bottonMenu').hide();
            $('#gameMenu').show();
            //$('#gameMenu').css({ 'opacity': 1, 'visibility': 'visible' });

            $scope.setTabMenu(1);

            $w.requestAnimationFrame(function () {
                fixLayoutContent();
                initializeSwiper();
                //console.log('open menu');
            });
            //$w.setTimeout(function () {
            //    fixLayoutContent();
            //    initializeSwiper();

            //}, 500);

        };
        $scope.closeMenu = function () {
            $('#bottonMenu').show();
            $('#gameMenu').hide();
            //$('#gameMenu').css({ 'opacity': 0, 'visibility': 'hidden' });
            $('#menu-backdrop').removeClass('active');

            $scope.isOpenStatusInfo = false;

            //-- hapus ticker timer action status
            if ($w.GameApp.IslandBusiness.tickerEvent.length > 0) {
                //console.log(window.GameApp.IslandBusiness.tickerEvent);
                for (var i = 0; i < $w.GameApp.IslandBusiness.tickerEvent.length; i++) {
                    $w.removeEventListener('serverdatetick', $w.GameApp.IslandBusiness.tickerEvent[i]);
                    delete $w.GameApp.IslandBusiness.tickerEvent[i];
                }
                $w.GameApp.IslandBusiness.tickerEvent = [];
            }
        };
        $scope.purchaseDecoration = $w.GameApp.IslandEnviAnim.purchaseDecoration;
        $scope.purchaseEquipment = $w.GameApp.IslandEnviAnim.purchaseEquipment;
        $scope.buyInventorySlot = $w.GameApp.IslandEnviAnim.purchaseFiveInventorySlot;
        $scope.onSwipeInActiveEnvi = $w.GameApp.IslandEnviAnim.onSwipingInEnvirontment;
        $scope.PurchasingIsland = $w.GameApp.IslandEnviAnim.PurchasingIsland;
        $scope.showDetailActiveChar = $w.GameApp.IslandEnviAnim.showDetailActiveChar;

        //-- fire when available target list clicked
        $scope.changeTargetChar = function (targetName) {
            var obj = $('#availableActionCharTarget .col');
            obj.removeClass('activeTarget');
            $.each(obj, function (key, value) {
                if (String($(value).attr('value')).toLowerCase() === targetName) {
                    $(value).addClass('activeTarget');
                }
            });

            //-- fetch new ability
            $scope.selectedChar.actionAbility = [];
            for (var i = 0; i < $scope.selectedChar.action.ability.length; i++) {
                var actionAbility = {};

                actionAbility.type = String($scope.selectedChar.action.ability[i]).toLowerCase();

                //-- giving name of ability each target
                if (String(targetName).toLowerCase() === 'wood') {
                    if (String($scope.selectedChar.action.ability[i]).toLowerCase() === 'explorer') {
                        actionAbility.name = 'Planting';
                    } else {
                        actionAbility.name = 'Logging';
                    }
                } else {
                    if (String($scope.selectedChar.action.ability[i]).toLowerCase() === 'explorer') {
                        actionAbility.name = 'Exploring';
                    } else {
                        actionAbility.name = 'Mining';
                    }
                }
                actionAbility.isAvailable = $w.GameApp.IslandBusiness.isTargetAbilityAvailable(targetName, String($scope.selectedChar.action.ability[i]).toLowerCase(), $scope.selectedChar.id);

                $scope.selectedChar.actionAbility.push(actionAbility);
            }

        };

        //$scope.infoStatusAction = $w.GameApp.GameStage.actionChar;
        $scope.infoStatusAction = function (targetName, actionName) {
            $scope.closeMenu();
            // console.log(targetName, actionName);
            $w.GameApp.GameStage.actionChar(targetName, actionName);
        };

        //-- fired when infoStatus clicked
        $scope.toggleOpenStatusInfo = function () {
            if ($scope.isOpenStatusInfo) {
                $scope.closeMenu();
            } else {
                $scope.isOpenStatusInfo = true;
                $('#menu-backdrop').addClass('active');

                //-- do fetching data ...
                $scope.statusInfo = $w.GameApp.IslandBusiness.fetchStatusInfo();
                
                //-- inject masterpiece
                $w.GameApp.GameStage.Masterpiece.loadInfo();
            }

        };

        //-- when click action button in pop up detail player char
        $scope.startFarming = window.GameApp.IslandEnviAnim.letCharDoingFarming;
        $scope.killChar = function (playerCharId) {
            //-- validasi kalo char lagi action gak boleh di bunuh
            $ionicPopup.confirm({title: 'Confirmation', template: 'Really want to kill that char ?'})
                    .then(function (res) {
                        if (res) {
                            $w.GameApp.IslandBusiness.sendCharToHeaven(playerCharId, callback);
                        }

                    });
            //-- proses
            //console.log(playerCharId);
            function callback() {
                $w.GameApp.rootScope.reloadPlayerData(function () {
                    $w.GameApp.GameStage.reloadChar();
                    $scope.refresData();
                    $scope.closeMenu();
                });
            }

        };

        //-- untuk pake fungsi item di inventory
        $scope.useItemInInventory = $w.GameApp.IslandEnviAnim.useItemInInventory;

        var fixLayoutContent = function () {
            var tabContentHeight = ($('#tabcontent_2').height());
            var marginTop = 50;
            $('#tabcontent_2 .inner, #tabcontent_3 ion-scroll').css({
                'height': (tabContentHeight - marginTop) + 'px'
            });
        };

        var initializeSwiper = function () {
            var h = $('#swiper-decoration-parent').height();
            var w = $('#swiper-decoration-parent').width();
            var h2 = $('#tabcontent_1').height() / 2;


            h = h2 - 30;
            w = w * 85 / 100;
            $('#swiper-decoration, .swiper-slider, #swiper-equipment').css({
                height: h + 'px',
                width: w + 'px'
            });
            $('#swiper-decoration img, #swiper-equipment img').css({'height': h + 'px'});

            if (!swiperDecoration) {
                swiperDecoration = new Swiper('#swiper-decoration', {
                    // Navigation arrows
                    nextButton: '#swiper-decoration-next',
                    prevButton: '#swiper-decoration-prev',
                    width: w,
                    height: h,
                    freeMode: false,
                    freeModeMomentum: false,
                    buttonDisabledClass: 'not-available',
                    loop: true
                });

                swiperEquipment = new Swiper('#swiper-equipment', {
                    // Navigation arrows
                    nextButton: '#swiper-equipment-next',
                    prevButton: '#swiper-equipment-prev',
                    width: w,
                    height: h,
                    freeMode: false,
                    freeModeMomentum: false,
                    buttonDisabledClass: 'not-available',
                    loop: true
                });
            }
        };

        function refresData() {
            $scope.totalAvailableSlot = AppService.inventorySlot.getTotalAvailableSlot();
            $scope.totalItemInSlot = AppService.inventorySlot.getTotalItemInSlot();
            $scope.inventorySlot = AppService.inventorySlot.fetchAll();

            $scope.isCanBuySlot = ($scope.totalAvailableSlot >= $scope.inventorySlot.length) ? false : true;

            //$scope.charsInEnvi = [];
            $scope.charsInEnvi = $w.GameApp.CharServices.getEnviPlayerChar($scope.island.id);
            //console.log($scope.charsInEnvi);
        }


        //-- inject masterpiece
        //$scope.mpdetail = $w.GameApp.GameStage.Masterpiece.getInfo();
        //$scope.mpaction = function(actionname){};
        

        $w.addEventListener('gameappready', function () {
            $('#menu-backdrop.active').click(function () {
                $scope.closeMenu();
            });
            $scope.setTabMenu(1);
            $scope.decorationData = $w.GameApp.JsonData.decoration;
            $scope.equipmentData = $w.GameApp.JsonData.equipment;

        });
    }

    ng.module('gamesapp').controller('IslandCtrl', ['$scope', '$rootScope', '$ionicLoading', '$ionicPopup', 'AppService', IslandCtrl]);
    ng.module('gamesapp').controller('EnvirontmentCtrl', ['$scope', '$rootScope', '$ionicLoading', '$ionicPopup', 'AppService', EnvirontmentCtrl]);
})(this);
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
/** Share Page Controller **/
/**
 * 
 * @param {type} w
 * @returns {undefined}
 */
(function ShareClass(w) {
    'use strict';
    var $w = w,
            ng = w.angular,
            $ = w.jQuery,
            kjua = w.kjua;

    function createQRCode(_char) {
        //var playerChar = $w.GameApp.CharServices.getPlayerCharById(playerCharId);
        var char = Object(_char);
        var qrColor = {};
        if (char.eggclass === 'golden') {
            qrColor = {
                // code color
                fill: '#f8931f',
                // background color
                back: '#ffffe3'
            };
        } else {
            qrColor = {
                // code color
                fill: '#b3b3b3',
                // background color
                back: '#ffffff'
            };
        }



        var qrcode = kjua({
            // render method: 'canvas' or 'image'
            render: 'canvas',
            // render pixel-perfect lines
            crisp: false,
            // minimum version: 1..40
            minVersion: 1,
            // error correction level: 'L', 'M', 'Q' or 'H'
            ecLevel: 'L',
            // size in pixel
            size: 100,
            // pixel-ratio, null for devicePixelRatio
            ratio: $w.devicePixelRatio,
            // code color
            fill: qrColor.fill,
            // background color
            back: qrColor.back,
            // content
            text: char.code,
            // roundend corners in pc: 0..100
            rounded: 0,
            // quiet zone in modules
            quiet: 0,
            // modes: 'plain', 'label' or 'image'
            mode: 'plain',
            // label/image size and pos in pc: 0..100
            mSize: 20,
            mPosX: 50,
            mPosY: 50,
            // label
            label: char.code,
            fontname: 'sans',
            fontcolor: '#000',
            // image element
            image: null
        });
        return qrcode;
    }

    function ShareCtrl($scope, $rootScope, $http, $ionicLoading, $ionicPopup) {
        var renderer;
        var renderer2;
        //renderer = new PIXI.autoDetectRenderer(250, 250, {
        //    antialiasing: false,
        //    transparent: true,
        //    resolution: window.devicePixelRatio,
        //    autoResize: true,
        //}, true);
        //$('#shareRenderer').html(renderer.view);
        //renderer.view.addEventListener('tap', $scope.showCharList);

        function fetchPlayerChars() {
            //$('#shareCharList').fadeOut('fast');
            var data = $w.GameApp.CharServices.getEnviPlayerChar($scope.selectedIsland.id);
            var shareChars = [];
            for (var i = 0; i < 10; i++) {
                var _char = data[i] || {nickname: '-'};
                shareChars.push(_char);
            }
            $scope.shareChars = shareChars;
            //$('#shareCharList').fadeIn('fast');
        }


        function renderQRCode(_char) {
            var char = Object(_char);
            var textCode = 'NO CODE';
            var stage = new $w.PIXI.Container();
            var bg = {};
            var textColor = 0xef5725;
            if (char.eggclass === 'golden') {
                bg = new $w.PIXI.Sprite($w.PIXI.loader.resources.goldEgg.texture);
                textColor = 0xef5725;
            } else {
                bg = new $w.PIXI.Sprite($w.PIXI.loader.resources.silverEgg.texture);
                textColor = 0x4d4d4d;
            }

            var qrcode = createQRCode(char);
            var texture = $w.PIXI.Texture.fromCanvas(qrcode);
            var spriteQRCode = new $w.PIXI.Sprite(texture);
            spriteQRCode.position.set(200, 195);
            bg.addChild(spriteQRCode);
            textCode = String(char.code).trim();
            var textSpriteCode = new $w.PIXI.Text(textCode, {
                fontFamily: 'Quicksand-Bold',
                fontSize: '28px',
                fill: 0xffffff,
                align: 'center',
                fontWeight: 'bolder'
            });
            textSpriteCode.position.set(((bg.width - textSpriteCode.width) / 2), 469);
            bg.addChild(textSpriteCode);
            var expired = new Date(char.lifeEnd),
                    day = expired.getDate(),
                    month = expired.getMonth() + 1,
                    year = expired.getFullYear(),
                    hour = expired.getHours(),
                    minute = expired.getMinutes();
            day = (String(day).length === 1) ? '0' + day : day;
            month = (String(month).length === 1) ? '0' + month : month,
                    minute = (String(minute).length === 1) ? '0' + minute : minute,
                    hour = (String(hour).length === 1) ? '0' + hour : hour;
            //var textExpired = 'Expired : ' + day + ' ' + month + ' ' + year;

            var expiredDateText = new $w.PIXI.Text(day + '.' + month + '.' + year,
                    {fontFamily: 'Quicksand-Bold', fontSize: '16px', fill: textColor, align: 'center', fontWeight: 'bolder'});
            expiredDateText.position.x = ((bg.width - expiredDateText.width) / 2);
            expiredDateText.position.y = 534;
            bg.addChild(expiredDateText);
            var expiredTimeText = new $w.PIXI.Text(hour + ' : ' + minute,
                    {fontFamily: 'Quicksand-Bold', fontSize: '16px', fill: textColor, align: 'center', fontWeight: 'bolder'});
            expiredTimeText.position.x = 305;
            expiredTimeText.position.y = 512;
            bg.addChild(expiredTimeText);
            bg.width = 250;
            bg.height = 250;
            stage.addChild(bg);
            renderer.render(stage);
            //var imgEncoded = renderer.view.toDataURL("image/png", 1);
            //var a = document.createElement('img');
            //a.src = imgEncoded;
            //document.getElementById('socmedIconWrapper').appendChild(a);
        }

        $scope.selectedIsland = {};
        $rootScope.refreshSharePlayerChars = fetchPlayerChars;

        $scope.shareChars = [];
        $scope.changeIsland = function () {
            $scope.isDisplayCode = false;
            var nextID = $scope.selectedIsland.id + 1;
            if (nextID > $w.GameApp.JsonData.island.length) {
                nextID = 1;
            }
            $scope.selectedIsland = $w.GameApp.IslandServices.getIsland(nextID);
            fetchPlayerChars();
        };

        $scope.isDisplayCode = false;
        $scope.setPage = function (index) {

            if ($("#shareTab-" + index).hasClass('active')) {
                return;
            }
            $('.sharePageContent').hide();
            $('#sharePage-' + index).fadeIn('fast');
            $('#sharePageNav li').removeClass('active');
            $("#shareTab-" + index).addClass('active');
        };
        $scope.showEggCode = function (charCode) {
            //console.log(charCode);
            if (typeof (charCode) === 'undefined') {
                return;
            }
            //var char = (function () {
            //    var data = $w.GameApp.CharServices.getPlayerChars();
            //    for (var i = 0; i < data.length; i++) {
            //        if (String(data[i].code).toUpperCase() === String(charCode).toUpperCase()) {
            //            return data[i];
            //        }
            //    }
            //})();
            //renderQRCode(char);
            $w.GameApp.SpreadCode.showQRCode(charCode, function () {
                $scope.isDisplayCode = true;
                $w.GameApp.SpreadCode.renderer.view.addEventListener('tap', $scope.showCharList);
            });

        };

        $scope.isDisplayReward = false;

        $scope.showReward = function (charCode) {

            if (typeof (charCode) === 'undefined') {
                return;
            }
            $w.GameApp.SpreadReward.showRewardImage(charCode, function () {
                $scope.isDisplayReward = true;
                $w.GameApp.SpreadReward.renderer.view.addEventListener('tap', $scope.showCharList2);
            });
        };
        $scope.showCharList = function () {
            $scope.isDisplayCode = false;
        };
        $scope.showCharList2 = function () {
            $scope.isDisplayReward = false;
            //clicked = false;
            //$scope.imagecharachter = "";
            //$("#shareReward-1").show();
            //$("#shareReward-2").hide();
        };

        $scope.sharetoFb = function () {
            if ($scope.isDisplayCode) {
                w.GameApp.SpreadCode.shareToFb(renderer);
            }
            /*function successCallback() { }
             ;
             function errorCallback() {
             alert('Cannot share with facebook app');
             }
             ;
             function fileOrFileArray() {
             var imgEncoded = renderer.view.toDataURL("image/png", 1);
             return imgEncoded;
             }
             ;
             function url() {
             return 'http://hatchmarket.id';
             }
             ;
             function message() {
             return 'Hello hatcher';
             }
             ;
             if (window.plugins && window.plugins.socialsharing && $scope.isDisplayCode) {
             window.plugins.socialsharing.shareViaFacebook(message(), fileOrFileArray(), url(), successCallback, errorCallback);
             }*/
        };
        $scope.sharetoIg = function () {
            if ($scope.isDisplayCode) {
                w.GameApp.SpreadCode.shareToIg(renderer);
            }
            /*function successCallback() { }
             ;
             function errorCallback() {
             alert('cannot share');
             }
             ;
             function fileOrFileArray() {
             var imgEncoded = renderer.view.toDataURL("image/png", 1);
             return imgEncoded;
             }
             ;
             function message() {
             return 'Hello hatcher';
             }
             ;
             if (window.plugins && window.plugins.socialsharing && $scope.isDisplayCode) {
             window.plugins.socialsharing.shareViaInstagram(message(), fileOrFileArray(), successCallback, errorCallback);
             }*/
        };
        $scope.sharetoTwit = function () {
            if ($scope.isDisplayCode) {
                w.GameApp.SpreadCode.shareToTwit(renderer);
            }
            /*
             function successCallback() { }
             ;
             function errorCallback() {
             alert('cannot share');
             }
             ;
             function fileOrFileArray() {
             var imgEncoded = renderer.view.toDataURL("image/png", 1);
             return imgEncoded;
             }
             ;
             function message() {
             return 'Hello hatcher';
             }
             ;
             if (window.plugins && window.plugins.socialsharing && $scope.isDisplayCode) {
             window.plugins.socialsharing.shareViaTwitter(message(), fileOrFileArray(), successCallback, errorCallback);
             }*/
        };
        $scope.sharetoWa = function () {
            if ($scope.isDisplayCode) {
                w.GameApp.SpreadCode.shareToWa(renderer);
            }
            /*
             function successCallback() { }
             ;
             function errorCallback() {
             alert('cannot share');
             }
             ;
             function fileOrFileArray() {
             var imgEncoded = renderer.view.toDataURL("image/png", 1);
             return imgEncoded;
             }
             ;
             function url() {
             return 'http://hatchmarket.id';
             }
             ;
             function message() {
             return 'Hello hatcher';
             }
             ;
             if (window.plugins && window.plugins.socialsharing && $scope.isDisplayCode) {
             window.plugins.socialsharing.shareViaWhatsApp(message(), fileOrFileArray(), url(), successCallback, errorCallback);
             }*/
        };
        $scope.sharetoPath = function () {
            function successCallback() { }

            function errorCallback(e) {
                alert('Cannot share');
            }

            function fileOrFileArray() {
                var imgEncoded = renderer.view.toDataURL("image/png", 1);
                return imgEncoded;
            }

            function url() {
                return 'http://hatchmarket.id';
            }

            function message() {
                return 'Hello hatcher';
            }

            function subject() {
                return 'Hatch Market ID';
            }

            if ($w.plugins && $w.plugins.socialsharing && $scope.isDisplayCode) {
                $w.plugins.socialsharing.share(message(), subject(), fileOrFileArray(), url(), successCallback, errorCallback);
            }

        };
        $scope.spreadingSocmed = function (socmedname) {
            if (!$scope.isDisplayCode) {
                $ionicLoading.show({
                    template: '<div style="">Choose a character then click again</div>',
                    duration: 2000
                });
                return;
            } else {
                $w.GameApp.SpreadCode.shareToSocialMedia(socmedname);
            }
        };
        $scope.spreadRewardTo = function (socmedname) {
            if (!$scope.isDisplayReward) {
                $ionicLoading.show({
                    template: '<div style="">Choose a character then click again</div>',
                    duration: 2000
                });
                return;
            } else {
                $w.GameApp.SpreadReward.shareToSocialMedia(socmedname);
            }
        };
        $scope.saveThis = function () {
            /** Process the type1 base64 string **/
            var myBaseString = $w.GameApp.SpreadCode.renderer.view.toDataURL("image/png", 1);
            // Split the base64 string in data and contentType
            var block = myBaseString.split(";");
            // Get the content type
            var dataType = block[0].split(":")[1]; // In this case "image/png"
            // get the real base64 content of the file
            var realData = block[1].split(",")[1]; // In this case "iVBORw0KGg...."

            // The path where the file will be created
            var folderpath = $w.cordova.file.dataDirectory || "file:///storage/emulated/0/";
            // The name of your file, note that you need to know if is .png,.jpeg etc
            var filename = Date.parse(new Date()) + ".png";
            if ($scope.isDisplayCode) {
                $w.savebase64AsImageFile(folderpath, filename, realData, dataType);
            }
        };

        (function ranking() {
            var rankingData = [];
            $scope.ranking = {};
            $scope.showRanking = function () {
                var getServerData = function (callback) {
                    var xurl = $w.GameApp.serverURL + '/reward/ranking';
                    var request = $w.GameApp.http.post(xurl, {});

                    $w.GameApp.ionicLoading.show();
                    request.success(showData);
                    request.finally($w.GameApp.ionicLoading.hide);
                };
                var showData = function (result) {
                    rankingData = result;

                    $scope.page.show(0);
                    $scope.popup = $ionicPopup.show({
                        title: 'Ranking',
                        templateUrl: 'templates/popup-ranking.html',
                        scope: $scope
                    });

                };

                getServerData();

            };
            $scope.page = (function () {
                var page = {};
                var no = 0;
                page.next = function () {
                    console.info('next');
                    no++;
                    if (no >= rankingData.length) {
                        no = 0;
                    }
                    page.show(no);
                };
                page.prev = function () {
                    console.info('prev');
                    no--;
                    if (no < 0) {
                        no = rankingData.length - 1;
                    }

                    page.show(no);
                };
                page.show = function (pageNo) {
                    var tdata = rankingData[pageNo];
                    $scope.ranking.title = tdata.judul;
                    $scope.ranking.data = (function () {
                        var table = '<table class="ranking-data" cellpadding="1" cellspacing="1">';
                        var thead = (function () {
                            var thead = '<thead><tr>';
                            for (var i = 0; i < tdata.header.length; i++) {
                                var o = tdata.header[i];
                                thead += '<th>' + o.alias + '</th>';
                            }
                            thead += '</tr></thead>';
                            return thead;
                        })();
                        var tbody = (function () {
                            var tbody = '<tbody>';
                            for (var j = 0; j < tdata.data.length; j++) {
                                var p = tdata.data[j];
                                tbody += '<tr>';
                                for (var i = 0; i < tdata.header.length; i++) {
                                    var field = tdata.header[i].field;
                                    tbody += '<td>' + p[field] + '</td>';
                                }
                                tbody += '</tr>';
                            }
                            tbody += '</tbody>';
                            return tbody;
                        })();

                        table += thead + tbody;
                        table += '</table>';

                        return table;
                    })();


                    //console.debug(tdata);
                    //console.info('show ' + pageNo)
                };

                return page;
            })();
        })();



        //-- run once
        $w.addEventListener('gameappready', function () {
            $scope.selectedIsland = $w.GameApp.IslandServices.getIsland(1);
            fetchPlayerChars();

            //window.console.clear();
            //window.console['log'] = function () { };
            //window.console['info'] = function () { };
        });
    }


    $w.angular.module('gamesapp').controller('ShareCtrl', ['$scope', '$rootScope', '$http', '$ionicLoading', '$ionicPopup', ShareCtrl]);
})(this);

(function SaveImageFile(window) {
    /**
     * Convert a base64 string in a Blob according to the data and contentType.
     * 
     * @param b64Data {String} Pure base64 string without contentType
     * @param contentType {String} the content type of the file i.e (image/jpeg - image/png - text/plain)
     * @param sliceSize {Int} SliceSize to process the byteCharacters
     * @see http://stackoverflow.com/questions/16245767/creating-a-blob-from-a-base64-string-in-javascript
     * @return Blob
     */
    function b64toBlob(b64Data, contentType, sliceSize) {
        contentType = contentType || '';
        sliceSize = sliceSize || 512;
        var byteCharacters = atob(b64Data);
        var byteArrays = [];
        for (var offset = 0; offset < byteCharacters.length; offset += sliceSize) {
            var slice = byteCharacters.slice(offset, offset + sliceSize);
            var byteNumbers = new Array(slice.length);
            for (var i = 0; i < slice.length; i++) {
                byteNumbers[i] = slice.charCodeAt(i);
            }

            var byteArray = new Uint8Array(byteNumbers);
            byteArrays.push(byteArray);
        }

        var blob = new Blob(byteArrays, {type: contentType});
        return blob;
    }

    /**
     * Create a Image file according to its database64 content only.
     * 
     * @param {String} folderpath {String} The folder where the file will be created
     * @param {String} filename {String} The name of the file that will be created
     * @param {String} content {Base64 String} Important : The content can't contain the following string (data:image/png[or any other format];base64,). Only the base64 string is expected.
     * @param {String} contentType
     **/
    function savebase64AsImageFile(folderpath, filename, content, contentType) {
        // Convert the base64 string in a Blob
        var DataBlob = b64toBlob(content, contentType);
        console.log("Starting to write the file :3");
        window.resolveLocalFileSystemURL(folderpath, function (dir) {
            console.log("Access to the directory granted succesfully");
            dir.getFile(filename, {create: true}, function (file) {
                console.log("File created succesfully.");
                file.createWriter(function (fileWriter) {
                    console.log("Writing content to file");
                    fileWriter.onwriteend = function () {
                        console.log("Successful file write...");
                        var nativePathToJpegImage = folderpath + '/' + filename;
                        cordova.plugins.imagesaver.saveImageToGallery(nativePathToJpegImage, function () {
                            console.log('--------------success');
                            window.navigator.notification.alert('The image saved on the gallery.');
                        }, function (error) {
                            console.log('--------------error: ' + error);
                        });
                    };
                    fileWriter.onerror = function (e) {
                        console.log("Failed file write: " + e.toString());
                    };

                    fileWriter.write(DataBlob);
                }, function () {
                    alert('Unable to save file in path ' + folderpath);
                });
            });
        });
    }

    window.b64toBlob = b64toBlob;
    window.savebase64AsImageFile = savebase64AsImageFile;
})(this);

(function SpreadingReward(win) {
    'use strict';
    var $ = win.jQuery;
    var PIXI = win.PIXI;
    var size = 250;
    var renderer = new PIXI.autoDetectRenderer(size, size, {
        antialiasing: false,
        backgroundColor: 0xf5eec4,
        resolution: win.devicePixelRatio,
        autoResize: true
    }, true);
    var $w = win;

    var rewardInfo = {};
    rewardInfo.imagecharachter = 'asset/img/char/with-egg/Orodocus.png';
    rewardInfo.nickname = 'KRYTENITES1';
    rewardInfo.codechar = 'BK1212QR';
    rewardInfo.numberofhatch = 1000;
    rewardInfo.coinearned = 125000;
    rewardInfo.specialitybonus = 2350;
    rewardInfo.totalcoins = 175000;
    rewardInfo.raritystar = 'asset/img/char/level/Lv.1.png';
    rewardInfo.raritylevel = 'COMMON';

    function successCallback() { }
    function errorCallback(e) {
        console.log(e);
        $w.GameApp.SpreadCode.shareToSocialMedia('default');
    }
    function fileOrFileArray() {
        var imgEncoded = renderer.view.toDataURL("image/png", 1);
        return imgEncoded;
    }

    function url() {
        return 'http://www.hatchmarket.id';
    }
    function message() {
        return 'This is my rewards.';
    }
    function subject() {
        return 'Hatch Market ID';
    }

    function renderRewardImage(callback) {
        var stage = new PIXI.Container();

        var style = {
            fontFamily: 'Arial',
            fontSize: '36px',
            fontStyle: 'italic',
            fontWeight: 'bold',
            fill: '#F7EDCA',
            stroke: '#4a1850',
            strokeThickness: 5,
            dropShadow: true,
            dropShadowColor: '#000000',
            dropShadowAngle: Math.PI / 6,
            dropShadowDistance: 6,
            wordWrap: true,
            wordWrapWidth: 440
        };
        var scale = size / 600;
        var loader = new PIXI.loaders.Loader();
        loader.add('bgReward', 'asset/img/bg-reward.png');
        loader.add('monster', rewardInfo.imagecharachter);
        loader.add('coin', 'asset/img/Coin.png');
        loader.add('star', rewardInfo.raritystar);
        loader.load(function (loader, resources) {
            var bg = new PIXI.Sprite(resources.bgReward.texture);
            bg.width = 600;
            bg.height = 600;

            var rarityContainer = new PIXI.Container();
            var rarityText = new PIXI.Text('RARITY', {
                fontFamily: 'Quicksand-Bold', fontSize: '16px', fill: 0x2e2a0f, align: 'center', fontWeight: 'normal',
                letterSpacing: 3
            });
            var rarityStar = new PIXI.Sprite(resources.star.texture);
            var levelText = new PIXI.Text(rewardInfo.raritylevel, {
                fontFamily: 'Quicksand-Bold', fontSize: '16px', fill: 0x2e2a0f, align: 'center', fontWeight: 'normal',
                letterSpacing: 1
            });
            rarityStar.scale.set(0.7, 0.7);
            rarityContainer.addChild(rarityText);
            rarityContainer.addChild(rarityStar);
            rarityContainer.addChild(levelText);

            rarityText.position.set((rarityContainer.width - rarityText.width) / 2, 0);
            rarityStar.position.set(0, rarityText.height + rarityText.y + 10);
            levelText.position.set((rarityContainer.width - levelText.width) / 2, rarityStar.height + rarityStar.y + 10);
            bg.addChild(rarityContainer);
            rarityContainer.position.set((bg.width - rarityContainer.width - 30), 20);

            var bar1 = new PIXI.Container();
            var graphics = new PIXI.Graphics();
            graphics.beginFill(0xf7b81f, 1);
            graphics.drawRoundedRect(0, 0, 200, 55, 55);
            graphics.endFill();
            bar1.addChild(graphics);

            var border = new PIXI.Graphics();
            border.lineStyle(2, 0xffffff, 1);
            border.drawRoundedRect(0, 0, 200, 55, 55);
            bar1.addChild(border);

            bar1.position.set((bg.width - bar1.width) / 2, 40);
            bar1.height = 35;
            bg.addChild(bar1);

            var charcodeText = new PIXI.Text(rewardInfo.codechar, {
                fontFamily: 'Quicksand-Bold', fontSize: '20px', fill: 0xffffff, align: 'center', fontWeight: 'normal',
                letterSpacing: 2
            });
            charcodeText.position.x = bar1.position.x + ((bar1.width - charcodeText.width) / 2);
            charcodeText.position.y = bar1.position.y + ((bar1.height - charcodeText.height) / 2);
            bg.addChild(charcodeText);

            var nicknameText = new PIXI.Text(rewardInfo.nickname, {
                fontFamily: 'Quicksand-Bold', fontSize: '20px', fill: 0x2e2a0f, align: 'center', fontWeight: 'normal',
                letterSpacing: 3
            });
            nicknameText.position.set(30, (bar1.position.y + bar1.height) + 5);
            bg.addChild(nicknameText);

            var monster = new PIXI.Sprite(resources.monster.texture);
            var scaleMonster = 0.40;
            monster.scale.set(scaleMonster, scaleMonster);
            monster.position.set((bg.width - monster.width) / 2, bar1.position.y + bar1.height);
            bg.addChild(monster);

            function Rowbartext(ctl, ctr, isShowCoin) {
                var height = 55;
                var width = 400;
                var pRadius = (100 / 100) * height;
                var root = new PIXI.Container();
                root.width = 500;
                root.height = 35;

                var container1 = new PIXI.Container();
                var container2 = new PIXI.Container();
                var border = new PIXI.Graphics();
                border.lineStyle(2, 0xfebb2f, 1);
                border.drawRoundedRect(0, 0, width, height, pRadius);
                container1.addChild(border);

                var graphic1 = new PIXI.Graphics();
                graphic1.beginFill(0xfebb2f, 1);
                graphic1.drawRoundedRect(0, 0, width, height, pRadius);
                graphic1.endFill();
                container1.addChild(graphic1);

                var graphic2 = new PIXI.Graphics();
                graphic2.beginFill(0xf5eec4, 1);
                graphic2.drawRoundedRect(0, 0, (0.375 * width), height, pRadius);
                graphic2.endFill();
                graphic2.position.x = graphic1.width - graphic2.width;
                container1.addChild(graphic2);

                var graphic3 = new PIXI.Graphics();
                graphic3.beginFill(0xf5eec4, 1);
                graphic3.drawRect(0, 0, height, height);
                graphic3.endFill();
                graphic3.position.x = graphic2.position.x;
                container1.addChild(graphic3);
                container1.height = 30;

                root.addChild(container1);

                var text1 = new PIXI.Text(ctl, {
                    fontFamily: 'Quicksand-Bold', fontSize: '16px', fill: '#000000', align: 'center', fontWeight: 'normal'
                });
                text1.position.set(20, (root.height - text1.height) / 2);
                root.addChild(text1);

                var text2 = new PIXI.Text(ctr, {
                    fontFamily: 'Quicksand-Bold', fontSize: '16px', fill: '#000000', align: 'center', fontWeight: 'normal',
                    letterSpacing: 1
                });

                root.addChild(text2);

                var coin = new PIXI.Sprite(resources.coin.texture);
                var coinSize = root.height - (root.height * 50 / 100);
                coin.width = coinSize;
                coin.height = coinSize;
                coin.position.set((width - coinSize - 20), (root.height - coin.height) / 2);

                //-- text-align right text  
                text2.position.set(coin.position.x - text2.width - 5, (root.height - text1.height) / 2);

                root.addChild(coin);

                if (!isShowCoin) {
                    coin.visible = false;
                }


                return root;
            }

            var rowbar1 = new Rowbartext('TOTAL REWARD', rewardInfo.totalcoins, true);
            rowbar1.position.set((bg.width - rowbar1.width) / 2, (monster.height + monster.y) + 20);
            bg.addChild(rowbar1);

            var summaryText = new PIXI.Text("EGGCODE SUMMARY", {
                fontFamily: 'Quicksand-Bold', fontSize: '20px', fill: 0x000, align: 'center', fontWeight: 'normal'
            });
            summaryText.position.x = (bg.width - summaryText.width) / 2;
            summaryText.position.y = (rowbar1.height + rowbar1.position.y + 10);
            bg.addChild(summaryText);

            var rowbar2 = new Rowbartext('NUMBER OF HATCHER', rewardInfo.numberofhatch, false);
            rowbar2.position.set((bg.width - rowbar2.width) / 2, (summaryText.position.y + summaryText.height) + 5);
            bg.addChild(rowbar2);

            var rowbar3 = new Rowbartext('COIN EARNED', rewardInfo.coinearned, true);
            rowbar3.position.set((bg.width - rowbar3.width) / 2, (rowbar2.position.y + rowbar2.height) + 5);
            bg.addChild(rowbar3);

            var rowbar4 = new Rowbartext('SPECIALITY BONUS', rewardInfo.specialitybonus, true);
            rowbar4.position.set((bg.width - rowbar4.width) / 2, (rowbar3.position.y + rowbar3.height) + 5);
            bg.addChild(rowbar4);


            var footerText1 = new PIXI.Text('FOR MORE INFO ABOUT YOUR EGGCODE DETAILS', {
                fontFamily: 'Quicksand-Bold', fontSize: '16px', fill: '#caa16d', align: 'center', fontWeight: 'normal'
            });
            var footerText2 = new PIXI.Text('PLEASE VISIT WWW.HATCHMARKET.ID', {
                fontFamily: 'Quicksand-Bold', fontSize: '16px', fill: '#caa16d', align: 'center', fontWeight: 'normal',
                letterSpacing: 1
            });

            footerText2.position.set((bg.width - footerText2.width) / 2, bg.height - footerText2.height - 10);
            footerText1.position.set((bg.width - footerText1.width) / 2, footerText2.position.y - footerText1.height - 5);
            bg.addChild(footerText1);
            bg.addChild(footerText2);

            bg.scale.set(scale, scale);
            stage.addChild(bg);
            renderer.render(stage);
            callback();
        });

        $('#shareRenderer2').html(renderer.view);
    }

    var sr = {};
    sr.renderer = renderer;
    sr.showRewardImage = function (charcode, callback) {
        $w.gmLoading.show();
        var tourl = $w.GameApp.serverURL + '/reward/fetchdata';
        var request = $w.GameApp.http.post(tourl, {eggcode: charcode});
        request.success(function (response) {
            console.log(response);
            rewardInfo = response.Reward;
            //console.log(response);
            renderRewardImage(function () {
                callback();
                $w.gmLoading.hide();
            });
        });
        request.finally(function () {
            //window.gmLoading.hide();
        });

    };
    sr.shareToSocialMedia = function (socmedname) {
        if ($w.plugins && $w.plugins.socialsharing) {
            switch (socmedname) {
                case 'facebook':
                    $w.plugins.socialsharing.shareViaFacebook(message(), fileOrFileArray(), url(), successCallback, errorCallback);
                    break;
                case 'whatsapp':
                    $w.plugins.socialsharing.shareViaWhatsApp(message(), fileOrFileArray(), url(), successCallback, errorCallback);
                    break;
                case 'twitter':
                    $w.plugins.socialsharing.shareViaTwitter(message(), fileOrFileArray(), successCallback, errorCallback);
                    break;
                case 'instagram':
                    $w.plugins.socialsharing.shareViaInstagram(message(), fileOrFileArray(), successCallback, errorCallback);
                    break;
                case 'savetodevice':
                    $w.GameApp.SpreadReward.savePhoto();
                    break;
                case 'path':
                    //window.plugins.socialsharing.shareViaInstagram(message(), fileOrFileArray(), successCallback, errorCallback);
                    //window.plugins.socialsharing.shareVia('com.path', message(), subject(), fileOrFileArray(), url(), successCallback, errorCallback);

                    var pathName = 'com.path';
                    if (String($w.device.platform).toLowerCase() === 'ios') {
                        pathName = 'com.path.Path';
                    }

                    $w.plugins.socialsharing.canShareVia(pathName, message(), subject(), fileOrFileArray(), url(), function () {
                        $w.plugins.socialsharing.shareVia(pathName, message(), subject(), fileOrFileArray(), url(), successCallback, errorCallback);
                    }, errorCallback);
                    break;
                default:
                    //window.plugins.socialsharing.share(message(), subject(), fileOrFileArray(), url(), successCallback, errorCallback);
                    // this is the complete list of currently supported params you can pass to the plugin (all optional)
                    var options = {
                        message: message(), // not supported on some apps (Facebook, Instagram)
                        subject: 'Hatch Market ID', // fi. for email
                        files: fileOrFileArray(), // an array of filenames either locally or remotely
                        url: url(),
                        chooserTitle: 'Pick an app' // Android only, you can override the default share sheet title
                    };
                    //window.plugins.socialsharing.shareWithOptions(options, successCallback, function () { });
                    $w.plugins.socialsharing.share(options.message, options.subject, options.files, options.url, function success() { }, function error() { });
                    break;
            }
        }
        ;
    };
    sr.savePhoto = function () {
        var base64Data = fileOrFileArray();

        /** Process the type1 base64 string **/
        var myBaseString = $w.GameApp.SpreadReward.renderer.view.toDataURL("image/jpeg", 1);
        // Split the base64 string in data and contentType
        var block = myBaseString.split(";");
        // Get the content type
        var dataType = block[0].split(":")[1]; // In this case "image/png"
        // get the real base64 content of the file
        var realData = block[1].split(",")[1]; // In this case "iVBORw0KGg...."

        //window.GameApp.saveImage(realData, dataType, selectedCharInfo.code);
        $w.savebase64AsImageFile($w.cordova.file.cacheDirectory, rewardInfo.codechar + '.jpg', realData, dataType);
    };

    //window.addEventListener('gameappready', function () {
    //    renderRewardImage(function () {
    //        $('#eggPage-1').html(sr.renderer.view);
    //    });
    //});
    win.GameApp.SpreadReward = sr;
})(this);

(function SpreadingEggcode(win) {
    'use strict';
    var kjua = win.kjua;
    var PIXI = win.PIXI;
    var $w = win;
    var renderer = new PIXI.autoDetectRenderer(250, 250, {
        antialiasing: false,
        transparent: true,
        resolution: $w.devicePixelRatio,
        autoResize: true
    }, true);
    var selectedCharInfo = {};

    function successCallback() { }
    function errorCallback(e) {
        console.log(e);
        $w.GameApp.SpreadCode.shareToSocialMedia('default');
    }
    function fileOrFileArray() {
        var imgEncoded = renderer.view.toDataURL("image/png", 1);
        return imgEncoded;
    }

    function url() {
        return selectedCharInfo.hyperlink;
    }
    function message() {
        return selectedCharInfo.pesan;
    }
    function subject() {
        return 'Hatch Market ID';
    }
    function createQRCode(charcode, eggclass) {
        var qrColor = {};
        if (eggclass === 'golden') {
            qrColor = {
                // code color
                fill: '#f8931f',
                // background color
                back: '#ffffe3'
            };
        } else {
            qrColor = {
                // code color
                fill: '#b3b3b3',
                // background color
                back: '#ffffff'
            };
        }

        var qrcode = kjua({
            // render method: 'canvas' or 'image'
            render: 'canvas',
            // render pixel-perfect lines
            crisp: false,
            // minimum version: 1..40
            minVersion: 1,
            // error correction level: 'L', 'M', 'Q' or 'H'
            ecLevel: 'L',
            // size in pixel
            size: 100,
            // pixel-ratio, null for devicePixelRatio
            ratio: window.devicePixelRatio,
            // code color
            fill: qrColor.fill,
            // background color
            back: qrColor.back,
            // content
            text: charcode,
            // roundend corners in pc: 0..100
            rounded: 0,
            // quiet zone in modules
            quiet: 0,
            // modes: 'plain', 'label' or 'image'
            mode: 'plain',
            // label/image size and pos in pc: 0..100
            mSize: 20,
            mPosX: 50,
            mPosY: 50,
            // label
            label: charcode,
            fontname: 'sans',
            fontcolor: '#000',
            // image element
            image: null
        });
        return qrcode;
    }
    
    function renderQRCode(callback) {
        var char = Object(selectedCharInfo);
        var textCode = 'NO CODE';
        var stage = new PIXI.Container();
        var bg = {};
        var textColor = 0xef5725;
        if (char.eggclass === 'golden') {
            bg = new PIXI.Sprite(PIXI.loader.resources.goldEgg.texture);
            textColor = 0xef5725;
        } else {
            bg = new PIXI.Sprite(PIXI.loader.resources.silverEgg.texture);
            textColor = 0x4d4d4d;
        }

        var qrcode = createQRCode(char.code, char.eggclass);
        var texture = PIXI.Texture.fromCanvas(qrcode);
        var spriteQRCode = new PIXI.Sprite(texture);
        var spriteContainer = new PIXI.Container();

        spriteContainer.addChild(spriteQRCode);
        spriteContainer.position.set(200, 195);
        spriteContainer.width = 200;
        spriteContainer.height = 200;

        bg.addChild(spriteContainer);
        textCode = String(char.code).trim();
        var textSpriteCode = new PIXI.Text(textCode, {
            fontFamily: 'Quicksand-Bold',
            fontSize: '28px',
            fill: 0xffffff,
            align: 'center',
            fontWeight: 'bolder'
        });
        textSpriteCode.position.set(((bg.width - textSpriteCode.width) / 2), 469);
        bg.addChild(textSpriteCode);

        var expiredDateText = new PIXI.Text(selectedCharInfo.tanggal,
                {fontFamily: 'Quicksand-Bold', fontSize: '16px', fill: textColor, align: 'center', fontWeight: 'bolder'});

        expiredDateText.position.x = ((bg.width - expiredDateText.width) / 2);
        expiredDateText.position.y = 534;

        bg.addChild(expiredDateText);

        var expiredTimeText = new PIXI.Text(selectedCharInfo.jam,
                {fontFamily: 'Quicksand-Bold', fontSize: '16px', fill: textColor, align: 'center', fontWeight: 'bolder'});
        expiredTimeText.position.x = 305;
        expiredTimeText.position.y = 512;
        bg.addChild(expiredTimeText);
        // bg.width = 250;
        // bg.height = 250;

        var scale = 250 / 600;
        bg.scale.set(scale, scale);

        stage.addChild(bg);
        renderer.render(stage);

        callback();
        $w.requestAnimationFrame(function () {

            renderer.render(stage);
        });


        $('#shareRenderer').html(renderer.view);

        //var imgEncoded = renderer.view.toDataURL("image/png", 1);
        //var a = document.createElement('img');
        //a.src = imgEncoded;
        //document.getElementById('socmedIconWrapper').appendChild(a);
    }
    ;

    var sc = {};
    sc.renderer = renderer;
    sc.spreadInfo = selectedCharInfo;
    sc.showQRCode = function (charcode, callback) {
        $w.gmLoading.show({noBackdrop: true});
        var tourl = $w.GameApp.serverURL + '/character/info';

        var request = $w.GameApp.http.post(tourl, {charcode: charcode});
        request.success(function (response) {
            console.log(response);
            selectedCharInfo = response.SpreadInfo;
            renderQRCode(callback);
        });
        request.finally(function () {
            $w.gmLoading.hide();
        });

    };
    sc.saveQRCode = function () {
        /** Process the type1 base64 string **/
        var myBaseString = $w.GameApp.SpreadCode.renderer.view.toDataURL("image/png", 1);
        // Split the base64 string in data and contentType
        var block = myBaseString.split(";");
        // Get the content type
        var dataType = block[0].split(":")[1]; // In this case "image/png"
        // get the real base64 content of the file
        var realData = block[1].split(",")[1]; // In this case "iVBORw0KGg...."

        // The path where the file will be created
        var folderpath = $w.cordova.file.dataDirectory || "file:///storage/emulated/0/";
        // The name of your file, note that you need to know if is .png,.jpeg etc
        var filename = Date.parse(new Date()) + ".png";

        $w.savebase64AsImageFile(folderpath, filename, realData, dataType);

    };
    sc.savePhoto = function () {
        var base64Data = fileOrFileArray();

        /** Process the type1 base64 string **/
        var myBaseString = $w.GameApp.SpreadCode.renderer.view.toDataURL("image/jpeg", 1);
        // Split the base64 string in data and contentType
        var block = myBaseString.split(";");
        // Get the content type
        var dataType = block[0].split(":")[1]; // In this case "image/png"
        // get the real base64 content of the file
        var realData = block[1].split(",")[1]; // In this case "iVBORw0KGg...."

        //window.GameApp.saveImage(realData, dataType, selectedCharInfo.code);
        $w.savebase64AsImageFile($w.cordova.file.cacheDirectory, selectedCharInfo.code + '.jpg', realData, dataType);
    };
    sc.shareToSocialMedia = function (socmedname) {
        if ($w.plugins && $w.plugins.socialsharing) {
            switch (socmedname) {
                case 'facebook':
                    $w.plugins.socialsharing.shareViaFacebook(message(), fileOrFileArray(), url(), successCallback, errorCallback);
                    break;
                case 'whatsapp':
                    $w.plugins.socialsharing.shareViaWhatsApp(message(), fileOrFileArray(), url(), successCallback, errorCallback);
                    break;
                case 'twitter':
                    $w.plugins.socialsharing.shareViaTwitter(message(), fileOrFileArray(), successCallback, errorCallback);
                    break;
                case 'instagram':
                    $w.plugins.socialsharing.shareViaInstagram(message(), fileOrFileArray(), successCallback, errorCallback);
                    break;
                case 'savetodevice':
                    $w.GameApp.SpreadCode.savePhoto();
                    break;
                case 'path':
                    //window.plugins.socialsharing.shareViaInstagram(message(), fileOrFileArray(), successCallback, errorCallback);
                    //window.plugins.socialsharing.shareVia('com.path', message(), subject(), fileOrFileArray(), url(), successCallback, errorCallback);
                    var pathName = 'com.path';
                    if (String($w.device.platform).toLowerCase() === 'ios') {
                        pathName = 'com.path.Path';
                    }

                    $w.plugins.socialsharing.canShareVia(pathName, message(), subject(), fileOrFileArray(), url(), function () {
                        $w.plugins.socialsharing.shareVia(pathName, message(), subject(), fileOrFileArray(), url(), successCallback, errorCallback);
                    }, errorCallback);

                    break;
                default:
                    //window.plugins.socialsharing.share(message(), subject(), fileOrFileArray(), url(), successCallback, errorCallback);
                    // this is the complete list of currently supported params you can pass to the plugin (all optional)
                    var options = {
                        message: selectedCharInfo.pesan, // not supported on some apps (Facebook, Instagram)
                        subject: 'Hatch Market ID', // fi. for email
                        files: fileOrFileArray(), // an array of filenames either locally or remotely
                        url: selectedCharInfo.hyperlink,
                        chooserTitle: 'Pick an app' // Android only, you can override the default share sheet title
                    };
                    //window.plugins.socialsharing.shareWithOptions(options, successCallback, function () { });
                    $w.plugins.socialsharing.share(options.message, options.subject, options.files, options.url, function success() { }, function error() { });
                    break;
            }
        }
        ;
    };

    $w.GameApp.SpreadCode = sc;
})(this);

(function (window) {
    'use strict';

    function saveImage(base64Data, contentType, filename) {
        function base64toBlob(base64Data, contentType) {
            contentType = contentType || '';
            var sliceSize = 1024;
            var byteCharacters = atob(base64Data);
            var bytesLength = byteCharacters.length;
            var slicesCount = Math.ceil(bytesLength / sliceSize);
            var byteArrays = new Array(slicesCount);

            for (var sliceIndex = 0; sliceIndex < slicesCount; ++sliceIndex) {
                var begin = sliceIndex * sliceSize;
                var end = Math.min(begin + sliceSize, bytesLength);

                var bytes = new Array(end - begin);
                for (var offset = begin, i = 0; offset < end; ++i, ++offset) {
                    bytes[i] = byteCharacters[offset].charCodeAt(0);
                }
                byteArrays[sliceIndex] = new Uint8Array(bytes);
            }
            return new Blob(byteArrays, {type: contentType});
        }

        var base64Blob = base64toBlob(base64Data, contentType);


        cordova.file.writeFile(cordova.file.dataDirectory, filename + '.jpg', base64Blob, true).then(
                function (success) {
                    console.log('success')
                    console.log(success)
                },
                function (error) {
                    console.log(error)
                }
        )
    }
    window.GameApp.saveImage = saveImage;
})(this);

(function ($w) {
    'use strict';

    function xIncubator($rootScope, $http, $ionicLoading) {
        var Incubators = {};
        Incubators.masterData = [
            {
                id: 1,
                name: "Mini Incubator",
                level: 'asset/img/incubators/Star1.png',
                level_name: 'LV 1',
                image_Source: 'asset/img/incubators/Lv1.png',
                imageSource: "asset/img/incubators/Lv.1.png",
                imageUrl: ['asset/img/incubators/Lv1Telur.png'],
                priceInDiamond: 2,
                durationInMinute: 240,
                durationText: '4 Hours',
                durationDetails: '04:00:00',
                characterPosibility: 'Common (no eggcode)'
            },
            {
                id: 2,
                name: "Stone Incubator",
                level: 'asset/img/incubators/Star2.png',
                level_name: 'LV 2',
                image_Source: 'asset/img/incubators/Lv2.png',
                imageSource: "asset/img/incubators/Lv.2.png",
                imageUrl: ['asset/img/incubators/Lv2Telur.png'],
                priceInDiamond: 10,
                durationInMinute: 180,
                durationText: '3 Hours',
                durationDetails: '03:00:00',
                characterPosibility: 'Common'
            },
            {
                id: 3,
                name: "Lava Incubator",
                level: "asset/img/incubators/Star3.png",
                level_name: 'LV 3',
                image_Source: "asset/img/incubators/Lv3.png",
                imageSource: "asset/img/incubators/Lv.3.png",
                imageUrl: ['asset/img/incubators/Lv3Telur.png'],
                priceInDiamond: 20,
                durationInMinute: 120,
                durationText: '2 Hours',
                durationDetails: '02:00:00',
                characterPosibility: 'Common - Rare'
            },
            {
                id: 4,
                name: "Holy Incubator",
                level: "asset/img/incubators/Star4.png",
                level_name: 'LV 4',
                image_Source: "asset/img/incubators/Lv4.png",
                imageSource: "asset/img/incubators/Lv.4.png",
                imageUrl: ['asset/img/incubators/Lv4Telur.png'],
                priceInDiamond: 30,
                durationInMinute: 60,
                durationText: '1 Hours',
                durationDetails: '01:00:00',
                characterPosibility: 'Rare - Epic'
            },
            {
                id: 5,
                name: "Mighty Incubator",
                level: "asset/img/incubators/Star5.png",
                level_name: 'LV 5',
                image_Source: "asset/img/incubators/Lv5.png",
                imageSource: "asset/img/incubators/Lv.5.png",
                imageUrl: ['asset/img/incubators/Lv5Telur.png'],
                priceInDiamond: 50,
                durationInMinute: 15,
                durationText: '15 Minutes',
                durationDetails: '00:15:00',
                characterPosibility: 'Rare - Legend'

            }
        ];

        Incubators.getById = function (id) {
            var data = new $w.izyObject('IncubatorBalance').getAll();
            for (var index in data) {
                var incubator = data[index];
                if (Number(incubator.id) === Number(id)) {
                    return incubator;
                }
            }
            return false;
        };
        Incubators.purchaseIncubator = function (incubatorId, callbackFunction) {
            //var incubator = this.getById(incubatorId);
            //var playerInfo = izyObject('PlayerInfo').getOne();
            //var incubatorTrans = {};
            //var diamondTrans = {};

            //incubatorTrans.transOn = Date.parse($rootScope.serverDate);
            //incubatorTrans.transNo = md5(incubatorTrans.transOn);
            //incubatorTrans.transType = 'buy';
            //incubatorTrans.incubatorId = incubator.id;
            //incubatorTrans.priceInDiamond = incubator.priceInDiamond;
            //incubatorTrans.total = 1;
            //izyObject('IncubatorTrans').store(incubatorTrans);

            //diamondTrans.transOn = Date.parse($rootScope.serverDate);
            //diamondTrans.transType = 'consume';
            //diamondTrans.transTo = 'incubator';
            //diamondTrans.total = incubatorTrans.priceInDiamond;
            //diamondTrans.ref = incubatorTrans.transNo;
            ////izyObject('DiamondTrans').store(diamondTrans);

            //incubator.playerHave += incubatorTrans.total;
            //izyObject('IncubatorBalance').store(incubator);

            //playerInfo.diamondBalance -= diamondTrans.total;
            //izyObject('PlayerInfo').store(playerInfo);

            //$rootScope.playerInfo = playerInfo;



            //-- send data to server
            $ionicLoading.show();
            var url = $w.GameApp.serverURL + '/incubator/purchase';
            $http.post(url, {id: incubatorId}).then(function onSuccess(response) {

                //console.log(response);
                var playerInfo = Object(response.data.PlayerInfo);
                var freeIncubator = Object(response.data.FreeIncubator);
                var incubatorData = response.data.IncubatorBalance;

                //-- reset data in local
                $w.izyObject('PlayerInfo').reset();
                $w.izyObject('IncubatorBalance').reset();

                $w.jQuery.each(incubatorData, function (key, value) {
                    var incubatorBalance = Object(value);

                    $w.izyObject('IncubatorBalance').store(incubatorBalance);
                });

                $w.izyObject('PlayerInfo').store(playerInfo);

                $rootScope.playerInfo = playerInfo;

            }, function onFailed(response) {
                //-- on error ??


            }).finally(function onFinally() {
                $ionicLoading.hide();

                callbackFunction();

            });

        };
        Incubators.getAll = function () {
            var listdata = $w.izyObject('IncubatorBalance').getAll();
            for (var i in listdata) {
                if (Number(listdata[i].playerHave) > 0) {
                    listdata[i].isAvailable = true;
                } else {
                    listdata[i].isAvailable = false;
                }
            }
            return listdata.sort($w.sortById);
        };

        Incubators.openFreeIncubator = function (callbackFunction) {
            //var playerInfo = $rootScope.playerInfo;
            var freeIncubator = $w.izyObject('FreeIncubator').getOne();

            if (Number(freeIncubator.finishOn) < Date.parse($rootScope.serverdate)) {
                return;
            }

            //-- send data to server
            $ionicLoading.show();
            var url = $w.GameApp.serverURL + '/incubator/open';
            $http.post(url, {}).then(function onSuccess(response) {
                var freeIncubator = Object(response.data.FreeIncubator);
                var incubatorData = response.data.IncubatorBalance;

                $w.izyObject('FreeIncubator').reset();

                $w.jQuery.each(incubatorData, function (key, value) {
                    var incubatorBalance = Object(value);

                    $w.izyObject('IncubatorBalance').store(incubatorBalance);
                });

                $w.izyObject('FreeIncubator').store(freeIncubator);


            }, function onFailed(response) {

            }).finally(function onFinally() {
                $ionicLoading.hide();

                callbackFunction();

            });


        };
        Incubators.fetchFreeIncubator = function () {
            //var playerInfo = $rootScope.playerInfo;
            var freeIncubator = $w.izyObject('FreeIncubator').getOne();
            //console.log(window.GameApp.serverDate)
            var finishOnNumber = Number(Date.parse(new Date(freeIncubator.finishOn)));
            var countdown = $w.GameApp.getTimeRemaining(finishOnNumber);
            // console.log(countdown)
            if (finishOnNumber > Number(Date.parse($w.GameApp.serverDate))) {
                freeIncubator.isShowCountdown = true;
                freeIncubator.countdown = ('0' + countdown.hours).slice(-2) + ':' + ('0' + countdown.minutes).slice(-2) + ':' + ('0' + countdown.seconds).slice(-2);
            } else {
                freeIncubator.isShowCountdown = false;
                freeIncubator.countdown = '00:00:00';
            }
            // console.log(freeIncubator.countdown)

            // $rootScope.freeIncubator = freeIncubator;
            //console.log(freeIncubator);
            return freeIncubator;
        };


        Incubators.getTimeRemaining = function (endtime) {
            if ($rootScope.serverDate === 'undefined') {
                return;
            }
            var t = Date.parse(new Date(Number(endtime))) - Date.parse($rootScope.serverDate);
            var seconds = Math.floor((t / 1000) % 60);
            var minutes = Math.floor((t / 1000 / 60) % 60);
            var hours = Math.floor((t / (1000 * 60 * 60)) % 24);
            var days = Math.floor(t / (1000 * 60 * 60 * 24));
            return {
                'total': t,
                'days': days,
                'hours': hours,
                'minutes': minutes,
                'seconds': seconds
            };
        };
        return Incubators;
    }

    $w.angular.module('gamesapp').factory('Incubators', ['$rootScope', '$http', '$ionicLoading', xIncubator]);

    /*
     $w.angular.module('gamesapp').factory('Character', function ($rootScope) {
     var Character = {};
     //var oneDay = 1000 * 60 * 60 * 24;
     Character.masterData = [{
     id: 1,
     name: 'Char-1',
     speciality: 'none',
     lifetime: 86400000,
     lifetimeText: '1 day',
     image: 'asset/char/1.png'
     }];
     });
     */
})(this);

(function ($w) {
    'use strict';
    var ng = $w.angular;
    var izyObject = $w.izyObject;


    function PlayerInfo($rootScope) {
        var PlayerInfo = {};

        PlayerInfo.setDummyData = function () {
            var obj = new izyObject('PlayerInfo').getOne();
            if (true) {
                obj.playerId = 'GM';
                obj.diamondBalance = 100000;
                obj.coinBalance = 100000;
                obj.currentEnvirontment = 4;
                obj.enviPoint = 0;
                obj.totalChars = 0;
                obj.maxPopulation = 10;

                izyObject('PlayerInfo').store(obj);

                //var diamondTrans = {};
                //diamondTrans.transOn = Date.parse($rootScope.serverDate);
                //diamondTrans.transType = 'collect';
                //diamondTrans.transTo = 'self';
                //diamondTrans.transFrom = 'none';
                //diamondTrans.total = 100000;
                //diamondTrans.ref = 'test';
                //izyObject('DiamondTrans').store(diamondTrans);

                //var coinTrans = {};
                //coinTrans.transOn = Date.parse($rootScope.serverDate);
                //coinTrans.transType = 'collect';
                //coinTrans.transTo = 'self';
                //coinTrans.transFrom = 'none';
                //coinTrans.total = 100000;
                //coinTrans.ref = 'test';
                //izyObject('CoinTrans').store(coinTrans);
            }


            $rootScope.playerInfo = obj;
            return obj;
        };

        return PlayerInfo;
    }
    


    ng.module('gamesapp').factory('PlayerInfo', ['$rootScope', PlayerInfo]);


})(this);

 
(function ($w) {
    'use strict';
    var ng = $w.angular;

    function InventorySlot($rootScope, $ionicLoading, $http) {
        var name = 'InventorySlot';
        var obj = this;

        function getDecor(id) {
            return $w.GameApp.IslandServices.getDecorItem(id);
        };

        obj.getAvailableSlot = function () {
            var list = obj.fetchAll();
            for (var idx in list) {
                var item = list[idx];
                if (item.isAvailable && item.isEmpty) {
                    return item;
                }
            };
            return;
        };
        obj.addItem = function (decorId) {
            var slot = obj.getAvailableSlot();
            if (!slot) return;
            slot.isEmpty = 0;
            slot.activeDecorId = decorId;

            return $w.izyObject(name).store(slot);
        };
        obj.fetchAll = function () {
            var list = $w.izyObject('InventorySlot').getAll();
            var data = [];
            //list.forEach(function (item) {
            //  //console.log(item);
            //  if (item.isAvailable) {
            //    item.image = item.imageUrl[0];
            //  } else {
            //    item.image = item.imageUrl[1];
            //  }
            //  if (!item.isEmpty) {
            //    var decor = $w.GameApp.IslandServices.getDecorItem(item.activeDecorId);
            //    item.image = decor.imageUrl[0];
            //  }
            //});

            for (var i = 0; i < list.length; i++) {
                var item = list[i];
               //console.log(item);
                //-- jika kosong
                if (item.isAvailable) {
                    item.image = item.imageUrl[0];
                } else {
                    item.image = item.imageUrl[1];
                }

                //-- jika berisi
                if (!item.isEmpty) {
                    if (item.contentType === 'decoration') {
                        var decor = $w.GameApp.IslandServices.getDecorItem(item.activeDecorId);
                        item.image = decor.imageUrl[0];
                    }
                    if (item.contentType === 'equipment') {
                        var eqm = $w.GameApp.IslandServices.getEquipItem(item.eqId);
                        item.image = eqm.imageUrl[0];
                    }
                    
                }
                data.push(item);
            }
            var output = (data).sort($w.sortById);


            return output;
        };
        obj.getSlot = function (id) {
            return $w.izyObject(name).get(id);
        };
        obj.getTotalAvailableSlot = function () {
            var counter = 0;
            var list = $w.izyObject('InventorySlot').getAll();
            for (var i = 0; i < list.length; i++) {
                if (list[i].isAvailable) {
                    counter += 1;
                }
            }
            return counter;

        };
        obj.save = function (slot) {
            return $w.izyObject(name).store(slot);
        };
        obj.getTotalItemInSlot = function () {
            var counter = 0;
            var list = $w.izyObject('InventorySlot').getAll();
            for (var i = 0; i < list.length; i++) {
                if (!list[i].isEmpty) {
                    counter += 1;
                }
            }
            return counter;
        };
      
        obj.purchaseFiveSlot = function (callbackFn) {
            //-- send data to server
            $ionicLoading.show();
            $w.izyObject('InventorySlot').reset();
            $w.izyObject('PlayerInfo').reset();
            var url = $w.GameApp.serverURL + '/island/purchasefiveslot';
            $http.post(url, {}).then(function onSuccess(response) {
                var playerInfo = Object(response.data.PlayerInfo);
                var inventorySlot = response.data.InventorySlot;

                $w.jQuery.each(inventorySlot, function (key, value) {
                    var objData = Object(value);
                    $w.izyObject('InventorySlot').store(objData);
                });

                $w.izyObject('PlayerInfo').store(playerInfo);
                $rootScope.playerInfo = playerInfo;

                callbackFn();
            }, function onFailed(response) {
                //-- on error ??


            }).finally(function onFinally() {
                // callbackFunc();
                $ionicLoading.hide();

            });
        };

        return obj;
    };
    ng.module('gamesapp').factory('InventorySlot', ['$rootScope', '$ionicLoading', '$http', InventorySlot]);
})(this);
(function (win) {
    'use strict';

    var $w = win;


    function HacthingSlotService($rootScope, $http, $ionicLoading) {
        var HatchingSlot = {};

        HatchingSlot.total = 6;
        HatchingSlot.emptyImageUrl = 'asset/img/incubators/emptyslot.png';
        HatchingSlot.lockedImageUrl = 'asset/img/incubators/lockedslot.png';

        HatchingSlot.getAvailableSlot = function () {
            var data = new $w.izyObject('HatchingSlot').getAll();
            for (var index in data) {
                var obj = data[index];
                if (Number(obj.isAvailable) === 1) {
                    return obj.id;
                }
            }
            return false;
        };
        HatchingSlot.getAll = function () {
            var listdata = [];
            var slotData = $w.izyObject('HatchingSlot').getAll().sort($w.sortById);


            for (var index = 0; index < slotData.length; index++) {
                var obj = slotData[index];

                if (Number(obj.isHatching) === 1) {
                    var hatchingEnd = Date.parse(obj.hatchEnd);
                    //var countdown = this.getTimeRemaining(hatchingEnd);
                    var countdown = $w.GameApp.getTimeRemaining(hatchingEnd);
                    
                    if (countdown.total >= 0) {
                        var remainingDiamond = Math.ceil(countdown.total / 60 / 60 / 1000);

                        obj.countDown = ('0' + countdown.hours).slice(-2) + ':' + ('0' + countdown.minutes).slice(-2) + ':' + ('0' + countdown.seconds).slice(-2);
                        obj.countDown = '<i class="fill-round">' + ('0' + countdown.hours).slice(-2) + '</i> : <i class="fill-round">' + ('0' + countdown.minutes).slice(-2) + '</i> : <i class="fill-round" id="second">' + ('0' + countdown.seconds).slice(-2) + '</i>';
                        obj.buttonText = 'Finish Now ' + remainingDiamond + ' <i class="icon-diamond"><img src="asset/img/icon-diamond.png"></i>';
                        obj.buttonAction = 'finishNow';
                        obj.progress = -(284 / 60) * (Number(countdown.seconds) - 60);
                        obj.isComplete = 0;
                    } else {
                        obj.countDown = 'COMPLETE';
                        obj.buttonText = 'Open Now !';
                        obj.buttonAction = 'openNow';
                        obj.isComplete = 1;
                    }

                    if (Number(obj.isFinishWithDiamond) === 1) {
                        obj.countDown = 'COMPLETE';
                        obj.buttonText = 'Open Now !';
                        obj.buttonAction = 'openNow';
                        obj.isComplete = 1;
                    }

                } else {
                    if (Number(obj.isFree) === 1 || Number(obj.isPurchased) === 1) {
                        obj.imageToShow = this.emptyImageUrl;
                        obj.countDown = '&nbsp;';
                        obj.buttonText = 'Empty Slot';
                        obj.buttonAction = 'setPage';
                        obj.isComplete = 0;
                    } else {
                        obj.imageToShow = this.lockedImageUrl;
                        obj.countDown = '&nbsp;';
                        obj.buttonText = 'Add Slot ' + obj.price + ' <i class="icon-diamond"><img src="asset/img/icon-diamond.png"></i>';
                        obj.buttonAction = 'expandSlot';
                        obj.isComplete = 0;
                    }
                }
                listdata.push(obj);
            }


            return listdata;
        };
        HatchingSlot.finishingSlot = function (slotId, callback) {

            //-- send data to server
            $ionicLoading.show();

            var url = $w.GameApp.serverURL + '/hatchingslot/finishnow';
            $http.post(url, { slotId: slotId }).then(function onSuccess(response) {
                $w.izyObject('HatchingSlot').reset();
                $w.izyObject('PlayerInfo').reset();

                var playerInfo = Object(response.data.PlayerInfo);
                var hatchingSlot = response.data.HatchingSlot;

                $w.jQuery.each(hatchingSlot, function (key, value) {
                    var objData = Object(value);
                    $w.izyObject('HatchingSlot').store(objData);
                });

                $w.izyObject('PlayerInfo').store(playerInfo);
                $rootScope.playerInfo = playerInfo;

                callback();
            }, function onFailed(response) {
                //-- on error ??
                $w.GameApp.rootScope.reloadPlayerData();

            }).finally(function onFinally() {
                // callbackFunc();
                $ionicLoading.hide();

            });
        };
        HatchingSlot.getById = function (id) {
            var listdata = this.getAll();
            for (var index in listdata) {
                var obj = listdata[index];
                if (Number(obj.id) === id) {
                    return obj;
                }
            }
            return false;
        };
        HatchingSlot.addIncubatorToSlot = function (incubatorId, eggCode, callbackFunc) {
            //-- send data to server
            $ionicLoading.show();

            var url = $w.GameApp.serverURL + '/hatchingslot/add';
            $http.post(url, { eggcode: eggCode, incubatorId: incubatorId }).then(function onSuccess(response) {

                $w.izyObject('HatchingSlot').reset();
                $w.izyObject('IncubatorBalance').reset();

                var incubatorData = response.data.IncubatorBalance;
                var hatchingSlot = response.data.HatchingSlot;

                for (var i = 0; i < incubatorData.length; i++) {
                    var incubatorBalance = Object(incubatorData[i]);
                    $w.izyObject('IncubatorBalance').store(incubatorBalance);
                }

                var latest = 0;
                for (var i = 0; i < hatchingSlot.length; i++) {
                    var objData = Object(hatchingSlot[i]);
                    $w.izyObject('HatchingSlot').store(objData);
                    //console.log(objData.hatchStart);
                    var thisTime = Date.parse(objData.hatchStart);
                    if (thisTime > latest) {
                        latest = thisTime;
                    }
                }

                //window.GameApp.interval.cancel(window.GameApp.intervalTimer);
                $w.removeEventListener('serverdatetick', $w.GameApp.EggBusiness.interval);
                $w.GameApp.startServerDateTimer(new Date(latest));
                $w.addEventListener('serverdatetick', $w.GameApp.EggBusiness.interval);
                callbackFunc();
            }, function onFailed(response) {
                //-- on error ??
                $w.GameApp.rootScope.reloadPlayerData();
            }).finally(function onFinally() {
                $ionicLoading.hide();
            });


            //-- after success doing all business, fire the callback function
            if (typeof callbackFunc === 'function') {
                callbackFunc();
            }



            //-- # add to local notification queue


        };
        HatchingSlot.purchaseSlot = function (slotId, callbackFunc) {
            var url = $w.GameApp.serverURL + '/hatchingslot/purchase';

            $ionicLoading.show();
            $http.post(url, { id: slotId }).then(function onSuccess(response) {
                $w.izyObject('PlayerInfo').reset();
                $w.izyObject('HatchingSlot').reset();
                var playerInfo = Object(response.data.PlayerInfo);
                var hatchingSlot = response.data.HatchingSlot;

                for (var i = 0; i < hatchingSlot.length; i++) {
                    var objData = Object(hatchingSlot[i]);
                    $w.izyObject('HatchingSlot').store(objData);
                }

                $w.izyObject('PlayerInfo').store(playerInfo);

                $rootScope.playerInfo = playerInfo;
                callbackFunc();
            }, function onFailed(response) {
                //-- on failed
                $w.GameApp.rootScope.reloadPlayerData();
            }).finally(function onFinally() {
                $ionicLoading.hide();


            });
        };
        HatchingSlot.openSlot = function (slotId, callbackFunc) {
            var url = $w.GameApp.serverURL + '/hatchingslot/open';

            $ionicLoading.show();
            $http.post(url, { id: slotId }).then(function onSuccess(response) {
                $w.izyObject('PlayerInfo').reset();
                $w.izyObject('HatchingSlot').reset();
                $w.izyObject('PlayerChars').reset();

                var playerInfo = Object(response.data.PlayerInfo);
                var hatchingSlot = response.data.HatchingSlot;
                var playerChars = response.data.PlayerChars;
                var hatchedChar = response.data.HatchedChar;

                //-- foreach hatchingSlot
                for (var i = 0; i < hatchingSlot.length; i++) {
                    var objData = Object(hatchingSlot[i]);
                    $w.izyObject('HatchingSlot').store(objData);
                }

                //-- foreach playerchar
                for (var i = 0; i < playerChars.length; i++) {
                    var objData = Object(playerChars[i]);
                    $w.izyObject('PlayerChars').store(objData);
                }
                
                $w.izyObject('PlayerInfo').store(playerInfo);

                $rootScope.playerInfo = playerInfo;
                callbackFunc(hatchedChar);
            }, function onFailed(response) {
                //-- on failed
                $w.GameApp.rootScope.reloadPlayerData();
            }).finally(function onFinally() {
                $ionicLoading.hide();
            });
        };
        HatchingSlot.getTimeRemaining = function (endtime) {
            if ($rootScope.serverDate === 'undefined') {
                return;
            }
            var t = Date.parse(new Date(Number(endtime))) - Date.parse($rootScope.serverDate);
            var seconds = Math.floor((t / 1000) % 60);
            var minutes = Math.floor((t / 1000 / 60) % 60);
            var hours = Math.floor((t / (1000 * 60 * 60)) % 24);
            var days = Math.floor(t / (1000 * 60 * 60 * 24));
            return {
                'total': t,
                'days': days,
                'hours': hours,
                'minutes': minutes,
                'seconds': seconds
            };
        };

        //izyObject('HatchingSlot').reset();

        return HatchingSlot;
    }


    win.angular.module('gamesapp').factory('HatchingSlot', ['$rootScope', '$http', '$ionicLoading', HacthingSlotService]);

})(this);
(function (win) {
    'use strict';

    var ng = win.angular,
            $w = win,
            izyObject = $w.izyObject;

    var $ = win.jQuery;

    function AppService($ionicLoading, $interval, $http, $rootScope, Incubators, HatchingSlot, PlayerInfo, InventorySlot, $q) {
        var AppService = {};
        //var dateProcesInterval;
        // var backgroundProcessInterval;
        //var settings = new izyObject('settings').getOne();
        var callbackFunc;

        AppService.incubators = Incubators;
        AppService.hatchingSlot = HatchingSlot;
        AppService.playerInfo = PlayerInfo;
        AppService.inventorySlot = InventorySlot;

        AppService.serverDate = new Date();
        AppService.http = $http;
        AppService.initApp = function (listenerFunc) {
            callbackFunc = listenerFunc;

            /*/** running time ticker of server time 
             var timeOfServer = Date.parse($w.GameApp.serverDate);
             
             
             dateProcesInterval = $interval(function () {
             timeOfServer += 1000;
             AppService.serverdate = new Date(timeOfServer);
             $rootScope.serverDate = AppService.serverdate;
             //$rootScope.$broadcast('serverdate-tick', AppService.serverdate);
             
             window.GameApp.serverDate = $rootScope.serverDate;
             
             
             
             //console.log(window.GameApp.serverDate);
             
             }, 1000);
             */
            $w.GameApp.interval = $interval;
            $w.GameApp.startServerDateTimer(new Date($w.GameApp.serverDate));
            var url = $w.GameApp.serverURL + '/playerdata';

            $ionicLoading.show();

            $http.post(url, {}).then(function onSuccess(response) {
                $w.izyObject('PlayerInfo').reset();
                $w.izyObject('FreeIncubator').reset();
                $w.izyObject('HatchingSlot').reset();
                $w.izyObject('IncubatorBalance').reset();
                $w.izyObject('PlayerChars').reset();
                $w.izyObject('InventorySlot').reset();

                var playerInfo = Object(response.data.PlayerInfo);
                var freeIncubator = Object(response.data.FreeIncubator);
                var incubatorData = response.data.IncubatorBalance;
                var hatchingSlot = response.data.HatchingSlot;
                var playerChars = response.data.PlayerChars;
                var inventorySlot = response.data.InventorySlot;

                $w.jQuery.each(incubatorData, function (key, value) {
                    var incubatorBalance = Object(value);
                    $w.izyObject('IncubatorBalance').store(incubatorBalance);
                });

                $w.jQuery.each(hatchingSlot, function (key, value) {
                    var objData = Object(value);
                    $w.izyObject('HatchingSlot').store(objData);
                });
                $w.jQuery.each(playerChars, function (key, value) {
                    var objData = Object(value);
                    $w.izyObject('PlayerChars').store(objData);
                });

                $w.jQuery.each(inventorySlot, function (key, value) {
                    var objData = Object(value);
                    $w.izyObject('InventorySlot').store(objData);
                });

                $w.izyObject('PlayerInfo').store(playerInfo);
                $w.izyObject('FreeIncubator').store(freeIncubator);


                //-- inject notification
                $w.GameApp.LocalNotif.setup($http);
                $w.GameApp.LocalNotif.reload();

                $rootScope.playerInfo = playerInfo;
                
                callbackFunc();
                
                //console.log(callbackFunc);
            }, function onFailed(response) {
                console.log('playerdata error :', response);
                if ($w.navigator.notification) {
                    $w.navigator.notification.alert('Failed connect to server', function () {
                        $w.location = 'main.html';
                    });
                }

            }).finally(function onFinally() {
                $ionicLoading.hide();

                
                console.log('init app fired!');
            });
        };
        AppService.deleteAccount = function () {
            var confirm1 = confirm('Are you sure delete this account ?');
            if (!confirm1) {
                return;
            }
            var url = $w.GameApp.serverURL + '/delete-account';


            $ionicLoading.show();


            $http.post(url, {}).then(function onSuccess(response) {


            }, function onFailed(response) {

            }).finally(function onFinally() {
                $ionicLoading.hide();
                $w.open('index.html', '_self');


            });
        };


        $rootScope.reloadPlayerData = function (callback) {
            var url = $w.GameApp.serverURL + '/playerdata';
            $ionicLoading.show();
            $http.post(url, {}).then(function onSuccess(response) {
                $w.izyObject('PlayerInfo').reset();
                $w.izyObject('FreeIncubator').reset();
                $w.izyObject('HatchingSlot').reset();
                $w.izyObject('IncubatorBalance').reset();
                $w.izyObject('PlayerChars').reset();
                $w.izyObject('InventorySlot').reset();

                var playerInfo = Object(response.data.PlayerInfo);
                var freeIncubator = Object(response.data.FreeIncubator);
                var incubatorData = response.data.IncubatorBalance;
                var hatchingSlot = response.data.HatchingSlot;
                var playerChars = response.data.PlayerChars;
                var inventorySlot = response.data.InventorySlot;

                //--foreach incubatorData
                for (var i = 0; i < incubatorData.length; i++) {
                    var incubatorBalance = Object(incubatorData[i]);
                    $w.izyObject('IncubatorBalance').store(incubatorBalance);
                }

                //--foreach hatchingSlot
                for (var i = 0; i < hatchingSlot.length; i++) {
                    var objData = Object(hatchingSlot[i]);
                    $w.izyObject('HatchingSlot').store(objData);
                }

                //--foreach playerChars
                for (var i = 0; i < playerChars.length; i++) {
                    var objData = Object(playerChars[i]);
                    $w.izyObject('PlayerChars').store(objData);
                }

                //--foreach inventorySlot
                for (var i = 0; i < inventorySlot.length; i++) {
                    var objData = Object(inventorySlot[i]);
                    $w.izyObject('InventorySlot').store(objData);
                }

                $w.izyObject('PlayerInfo').store(playerInfo);
                $w.izyObject('FreeIncubator').store(freeIncubator);

                $rootScope.playerInfo = playerInfo;
                $rootScope.playerChars = playerChars;

                var latest = Date.parse(response.data.serverdate);
                $w.GameApp.startServerDateTimer(new Date(latest));

                if (typeof (callback) === 'function') {
                    callback();
                }

                console.log('reloadPlayerData');
                $ionicLoading.hide();
            }, function onFailed(response) {

            }).finally(function onFinally() {
                $ionicLoading.hide();


            });
        };

        $rootScope.$q = $q;
        return AppService;
    }


    ng.module('gamesapp').factory('AppService', ['$ionicLoading', '$interval', '$http', '$rootScope', 'Incubators',
        'HatchingSlot', 'PlayerInfo', 'InventorySlot', '$q', AppService
    ]);
})(this);
/** Custom Event Listener 
 serverdatetick
 gameappready
 gamedataready
 gamedataupdated
 */

/**
 * Inject db version
 * @param {type} $w window
 * @returns {undefined}
 */
(function ($w) {
    var updateDb = false;

    $w.checkDbVersion = function (dbver) {
        var masterdata = $w.izyObject('dbmaster').get(1);
        var updateDbVersion = function () {
            var mdata = {};
            mdata.id = 1;
            mdata.ver = dbver;
            $w.izyObject('dbmaster').store(mdata);
        };

        console.log('check db version');

        if (masterdata && masterdata.ver) {
            if (Number(masterdata.ver) === Number(dbver)) {
                updateDb = false;
                console.log('old version db -');
            } else {
                updateDbVersion();
                updateDb = true;
                console.log('new version db');
            }
        } else {
            updateDbVersion();
            updateDb = true;
            console.log('new version db -2');
        }

    };
    $w.isUpdateDb = function () {
        return updateDb;
    };
})(this);

/** 
 * init first run game - animation 
 * @param $w 
 * */
(function run($w) {
    //var serverURL = 'http://10multi.azurewebsites.net/_dev/API/index.php';
    //var serverURL = 'http://10multindo:800/_API';
    //var serverURL = 'http://hatchmarket.southeastasia.cloudapp.azure.com:8080';
    var serverURL = 'https://teststage.scorpionmonitor.org/API/index.php';
    //var serverURL = 'http://hatchmarket.southeastasia.cloudapp.azure.com:800';
    //var serverURL = 'http://127.0.0.1';
    var rendererOptions = {
        antialiasing: false,
        transparent: true,
        resolution: $w.devicePixelRatio,
        autoResize: true
    };
    //var serverURL = (function () {
    //    var endpoint = {
    //        local: 'http://10multindo:8080/_API',
    //        server: 'http://10multi.azurewebsites.net/_dev/API/index.php'
    //    };

    //    window.document.addEventListener('deviceready', function () {
    //        serverURL = endpoint.server;
    //    });
    //    return endpoint.local;
    //})();

    var $ = $w.jQuery;

    $w.GameApp = $w.GameApp || {};
    $w.GameApp.serverURL = serverURL;
    $w.GameApp.version = '3.2.3';
    $w.GameApp.uuid = 'hatchmarketdevice';
    $w.GameApp.serverDate = new Date();
    $w.GameApp.sessid = 'a' || md5($w.GameApp.uuid + Date.parse($w.GameApp.serverDate));
    $w.GameApp.http = {};
    $w.GameApp.isInitialized = false;
    $w.GameApp.rendererOptions = rendererOptions;
    $w.GameApp.sendingErrorHandler = function (data, header, status, config) {
        console.log(data, header, status, config);
        //alert('Error while connecting to server.');
        //$w.location = 'index.html';
        return $w.navigator.notification.alert('Error while connecting to server.', function () {
            $w.location = 'main.html';
        });
    };
    $w.GameApp.preference = {
        id: 1,
        music: 'on',
        lang: 'en',
        version: $w.GameApp.version,
        connectedAccountId: ''
    };
    $w.GameApp.isNewGame = true;
    $w.GameApp.showMinigame = true;
    $w.GameApp.debugable = $w.GameApp.debugable || false;

    $ = $w.jQuery;

    //-- 
    var checkTicker = $w.setTimeout(function () {
        //alert('Something wrong, the app is not running. Click ok to restart the app');
        return $w.navigator.notification.alert('Something wrong, the app is not running. Click ok to restart the app', function () {
            $w.location = 'index.html';
        });

    }, 60000 * 2);
    $w.addEventListener('gameappready', function () {
        $w.clearTimeout(checkTicker);

        //-- inject ini biar ticker server date stabil
        $w.document.addEventListener('resume', window.GameApp.rootScope.reloadPlayerData);

        //-- inject ini agar matikan console
        if ($w.GameApp.debugable === false) {
            $w.console.clear();
            $w.console['log'] = function () { };
            $w.console['info'] = function () { };
            $w.console['error'] = function () { };
        }
    });

    function normalizeEventListener() {
        $w.removeEventListener('keydown', function () {
            console.log('removed');
        }, false);
        $w.removeEventListener('keydown', function () { }, false);
        $w.removeEventListener('touchstart', function () { }, false);
        $w.removeEventListener('touchend', function () { }, false);

        $w.document.removeEventListener('touchstart', function (e) {
            console.log('removed?');
        });

        // document.addEventListener('touchmove', function (event) {

        //   event.preventDefault();
        //   event.stopImmediatePropagation();
        //   event.stopPropagation();
        //   return false;
        // });
        // document.addEventListener('touchend', function(event) {
        //   event.preventDefault();      
        //   event.stopImmediatePropagation();
        //   event.stopPropagation();
        //   return false;
        // });
        // document.addEventListener('touchstart', function(event) {
        //   event.preventDefault();
        //   event.stopImmediatePropagation();
        //   event.stopPropagation();
        //   return false;
        // });


        Window = null;
    }

    function initializePreference(callback) {
        var pref = $w.izyObject('preference').get(1);

        if (!pref) {
            pref = $w.clone($w.GameApp.preference);
            var newPref = $w.izyObject('preference').store(pref);
            $w.GameApp.preference = newPref;
            console.log('new pref');
        } else {
            $w.GameApp.isNewGame = false;
        }

        if (typeof (callback) === 'function') {
            callback();
        }
    }

    function run(cb) {
        var pbW = $('#bar1').width();
        var InitAppCallback = cb;
        var waitingT;

        $w.GameApp.isInitialized = true;

        var progress = {};
        progress.firstStep = function () {
            /** Progress 20%  */

            //-- loadIslandImage will be called twice to make sure the image map can be click
            //$w.GameApp.IslandServices.loadIslandImage();
            $w.GameApp.InitializeData(progress.onAfterDataLoaded);
            $w.GameApp.loadSound('main');
        };
        progress.onAfterDataLoaded = function () {
            /** Progress 50% **/
            $('#bar2').animate({'width': (pbW * 50 / 100) + 'px'}, 1000, 'swing', function () {
                $w.GameApp.IslandServices.PlayerIsland = $w.GameApp.JsonData.island;
                $w.GameApp.IslandServices.loadIslandImage();

                $w.GameApp.Animations.stop();
                $w.GameApp.Animations.reload(progress.finalStep);
            });

        };
        progress.finalStep = function () {
            /** Progress  100% **/

            normalizeEventListener();
            $('#bar2').animate({'width': (pbW * 100 / 100) + 'px'}, 500, 'swing', showMainLayout);

            $w.dispatchEvent(new CustomEvent('gameappready', {bubble: true, cancelable: true}));
        };

        function checkVersion() {
            if ($w.cordova) {
                $w.GameApp.uuid = $w.device.uuid;
                $w.cordova.getAppVersion.getVersionNumber(function (version) {
                    $w.GameApp.version = version;
                    checkServer();
                    console.log('checking version');
                });
            } else {
                checkServer();
                console.log('use default version');
            }
        }

        /*function initializeShop() {
         if ($w.device && String($w.device.platform).toLowerCase() == 'android') {
         $w.GameApp.IAP.loadProducts();
         }
         };*/
        function initializeGameAccount() {
            //var hal = window.location.pathname;
            var path = $w.location.pathname;
            var page = path.split("/").pop();

            if (page === 'main.html') {
                //-- jika new game, maka harus tunggu dulu setelah user login game accountnya
                if ($w.GameApp.isNewGame) {
                    $w.GameApp.Account.init(checkVersion);
                } else {
                    checkVersion();
                    //window.GameApp.Account.init();
                }
            } else {
                checkVersion();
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
                    //connectedAccountId: 'g03691409297381124896',
                    device: JSON.stringify($w.device),
                    version: $w.GameApp.version
                };
            } else {
                //-- run gm account
                oData = {
                    uuid: 'hatchmarket',
                    platform: 'none',
                    connectedAccountId: 'hatchmarket_2'
                            //connectedAccountId: 'g08858101572161780651'
                };
            }
            console.log(oData);

            //$.ajax({
            //  url: serverURL,
            //  success: responCheckServer,
            //  crossDomain : false,
            //  dataType: 'json',
            //  data: oData,
            //  type: 'get',
            //  //headers: {'X-Requested-With': 'XMLHttpRequest'},
            //  error: function (response) {
            //    console.log(response);
            //    if ($w.device) {
            //      alert('Unable connect to server !');
            //      window.location.href = 'index.html';
            //    }

            //    //$w.open('index.html', '_self');
            //  }
            //});

            $.get(serverURL, oData, responCheckServer).error(function (response) {
                // console.log(response, oData);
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
                var _response = Object(response);


                /** Save Sess id **/
                $w.GameApp.sessid = response.sessid;
                $w.izyObject('sessid').store({id: 1, sessid: $w.GameApp.sessid});

                /** running server time **/
                $w.GameApp.serverDate = new Date(_response.serverdate);
                //$w.GameApp.startServerDateTimer(new Date(_response.serverdate));
                if (!_response.serverdate) {
                    //alert('Sorry, something wrong with our server.');
                    //window.location = 'index.html';
                    //return false;
                    return $w.navigator.notification.alert('Sorry, something wrong with our server.', function () {
                        $w.location = 'index.html';
                    });
                }

                /** validate version **/
                if ($w.GameApp.version !== _response.version) {
                    //alert('Update available, please install the new version.');
                    //$w.open(_response.updateurl, '_self');
                    //return;

                    // return navigator.notification.alert('Update available, please install the new version.', function () {
                    //$w.open(_response.updateurl, '_self');
                    //window.location = 'app.html';
                    //});
                    if ($w.navigator.notification && $w.navigator.notification.alert) {
                        $w.navigator.notification.alert('Update available, please install the new version.');
                    } else {
                        //window.alert('Update available, please install the new version.');
                    }
                }

                /** validate server status **/
                if (_response.serverstatus !== 'active') {
                    //alert(_response.servermsg);
                    //$w.open('index.html', '_self');
                    //return;
                    return $w.navigator.notification.alert(_response.servermsg, function () {
                        $w.location = 'app.html';
                    });
                }

                if (Number(_response.ft) === 0) {
                    var path = $w.location.pathname;
                    var page = path.split("/").pop();
                    if (page !== 'tutorial.html') {
                        $w.location = 'tutorial.html';
                    }
                }
                $w.checkDbVersion(response.dbver);
            }

            //window.GameApp.bgm = new Audio('asset/audio/Monkey-Island-Band_Looping.mp3');
            //window.GameApp.bgm.play();
            //window.GameApp.bgm.loop = true;


            InitAppCallback(function () {
                /** first step **/
                $('#bar2').animate({'width': (pbW * 20 / 100) + 'px'}, 500, 'swing', progress.firstStep);
            });
        }

        function showMainLayout() {
            //-- give time to show progress already 100%
            $w.setTimeout(function () {
                $('#startup-loader').slideUp();

            }, 750);

        }

        $w.loadFont(function () {
            initializePreference(function () {
                //-- check emulator atau device
                if ($w.cordova) {
                    initializeGameAccount();
                } else {
                    checkVersion();
                }
            });
        });

        /*window.addEventListener('gameappready', function () {
         initializeShop();
         });*/
        //if (!window.device) {
        //    checkVersion();
        //    console.log('im here');
        //}
        console.log('begin run');


        //waitingT = window.setTimeout(function () {
        //  //responCheckServer(false);
        //  //checkVersion();
        //}, 3000);

    }

    function runIsland(cb) {
        var pbW = $('#bar1').width();
        var InitAppCallback = cb;
        var waitingT;

        $w.GameApp.isInitialized = true;

        var progress = {};
        progress.firstStep = function () {
            /** Progress 20%  */

            //-- loadIslandImage will be called twice to make sure the image map can be click
            //$w.GameApp.IslandServices.loadIslandImage();
            $w.GameApp.InitializeDataIsland(progress.onAfterDataLoaded);

        };
        progress.onAfterDataLoaded = function () {
            /** Progress 50% **/
            //$('#bar2').animate({ 'width': (pbW * 50 / 100) + 'px' }, 1000, 'swing', function () {
            //    $w.GameApp.IslandServices.PlayerIsland = $w.GameApp.JsonData.island;
            //    $w.GameApp.IslandServices.loadIslandImage();

            //    $w.GameApp.Animations.stop();
            //    $w.GameApp.Animations.reload(progress.finalStep);
            //});
            $w.GameApp.IslandServices.PlayerIsland = $w.GameApp.JsonData.island;
            progress.finalStep();
        };
        progress.finalStep = function () {
            /** Progress  100% **/

            //normalizeEventListener();
            //$('#bar2').animate({ 'width': (pbW * 100 / 100) + 'px' }, 500, 'swing', showMainLayout);

            //console.log('am i here ');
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

            console.log(tWidth, tHeight, $w.devicePixelRatio);

            $w.GameApp.renderer = new $w.PIXI.autoDetectRenderer(tWidth, tHeight, rendererOptions, true);
            $w.GameApp.renderer.view.style.margin = 'auto';
            //window.GameApp.renderer.view.style.border = '1px solid red';

            $('#environtment-1').html($w.GameApp.renderer.view);
            showMainLayout();
            $w.dispatchEvent(new CustomEvent('gameappready', {bubble: true, cancelable: true}));
        };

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

        /*function initializeShop() {
         if ($w.device && String($w.device.platform).toLowerCase() == 'android') {
         $w.GameApp.IAP.loadProducts();
         }
         
         };*/
        function initializeGameAccount() {
            if (!console) {
                //window.GameApp.Account.init();
            }
            $w.GameApp.Account.init();
        }

        function checkServer() {
            var oData = {};
            var pref = $w.izyObject('preference').get(1);
            if ($w.device) {
                oData = {
                    uuid: $w.GameApp.uuid,
                    platform: $w.device.platform,
                    connectedAccountId: pref.connectedAccountId,
                    //connectedAccountId: 'g03691409297381124896',
                    device: JSON.stringify($w.device),
                    version: $w.GameApp.version
                };
            } else {
                //-- run gm account
                oData = {
                    uuid: 'hatchmarket',
                    platform: 'none',
                    connectedAccountId: 'hatchmarket_2'
                };
            }
            console.log(oData);

            //$.ajax({
            //  url: serverURL,
            //  success: responCheckServer,
            //  crossDomain : false,
            //  dataType: 'json',
            //  data: oData,
            //  type: 'get',
            //  //headers: {'X-Requested-With': 'XMLHttpRequest'},
            //  error: function (response) {
            //    console.log(response);
            //    if ($w.device) {
            //      alert('Unable connect to server !');
            //      window.location.href = 'index.html';
            //    }

            //    //$w.open('index.html', '_self');
            //  }
            //});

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
                //$w.GameApp.startServerDateTimer(new Date(_response.serverdate));

                /** validate version **/
                if ($w.GameApp.version !== _response.version) {
                    //alert('Update available, please install the new version.');
                    //$w.open(_response.updateurl, '_system');
                    //return;

                    //return navigator.notification.alert('Update available, please install the new version.', function () {
                    //    $w.open(_response.updateurl, '_system');
                    //});

                    if ($w.navigator.notification && $w.navigator.notification.alert) {
                        $w.navigator.notification.alert('Update available, please install the new version.');
                    } else {
                        //  window.alert('Update available, please install the new version.');
                    }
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

            InitAppCallback(function () {
                progress.firstStep();
            });
        }

        function showMainLayout() {
            //window.GameApp.bgm = new Audio('asset/audio/Music_di_Environment_Pasir.mp3');
            //window.GameApp.bgm.play();
            //window.GameApp.bgm.loop = true;
            $w.GameApp.loadSound('island');

            var regionId = $w.getQueryVariable('regionId');
            $w.GameApp.IslandEnviAnim.enterEnvirontment(regionId);
        }


        //document.addEventListener('deviceready', function () {
        //   // window.clearTimeout(waitingT);

        //    initializeGameAccount();
        //    checkVersion();
        //    console.log('begin here');
        //});


        $w.loadFont(function () {
            initializePreference(checkVersion);
        });

        //window.addEventListener('gameappready', function () {
        //	initializeShop();
        //});

        //if (!window.device) {
        //    //checkVersion();
        //    console.log('im here');
        //}
        console.log('begin run');
    }

    /**
     * @param endtime ; number time in milisecond
     */
    function getTimeRemaining(endtime) {
        var serverDate = (function () {
            return $w.GameApp.serverDate;
        })();
        var serverDate = serverDate;
        var t = Date.parse(new Date(Number(endtime))) - Date.parse(serverDate);
        var seconds = Math.floor((t / 1000) % 60);
        var minutes = Math.floor((t / 1000 / 60) % 60);
        var hours = Math.floor((t / (1000 * 60 * 60)) % 24);
        var days = Math.floor(t / (1000 * 60 * 60 * 24));
        return {
            'total': t,
            'days': days,
            'hours': hours,
            'minutes': minutes,
            'seconds': seconds
        };
    }

    /**
     * @param starttime ; number time in milisecond
     * @param endtime ; number time in milisecond
     */
    function dateDiff(starttime, endtime) {
        var t = endtime - starttime;
        var seconds = Math.floor((t / 1000) % 60);
        var minutes = Math.floor((t / 1000 / 60) % 60);
        var hours = Math.floor((t / (1000 * 60 * 60)) % 24);
        var days = Math.floor(t / (1000 * 60 * 60 * 24));
        return {
            'total': t,
            'days': days,
            'hours': hours,
            'minutes': minutes,
            'seconds': seconds
        };
    }

    $w.GameApp.getSess = function () {
        //var a = $w.izyObject('sessid').getOne();

        //$w.GameApp.sessid = a.sessid;
        //console.log(a.sessid, $w.GameApp.sessid);
        return $w.GameApp.sessid;
    };
    $w.GameApp.serverDate = new Date();
    $w.GameApp.getTimeRemaining = getTimeRemaining;
    $w.GameApp.dateDiff = dateDiff;
    $w.GameApp.initializePreference = initializePreference;
    $w.GameApp.Run = run;
    $w.GameApp.RunIsland = runIsland;
    $w.GameApp.RaiseUpdatedEvent = function (whatever) {
        var evt = new CustomEvent('gamedataupdated', {detail: whatever});
        $w.dispatchEvent(evt);
    };
    $w.GameApp.intervalTimer = function () {
        var timeOfServer = Date.parse($w.GameApp.serverDate);
        var newDate = new Date(timeOfServer + 1000);
        $w.GameApp.serverDate = newDate;
        $w.GameApp.rootScope.serverDate = newDate;

        var event = new CustomEvent('serverdatetick', {
            detail: $w.GameApp.serverDate,
            bubbles: true,
            cancelable: true
        });
        $w.dispatchEvent(event);
        // console.log($w.GameApp.serverDate)
    };
    $w.GameApp.startServerDateTimer = function (newDate) {
        $w.GameApp.interval.cancel($w.GameApp.intervalTimer);
        $w.GameApp.serverDate = newDate;
        /*$w.clearInterval($w.GameApp.intervalTimer);
         $w.setInterval($w.GameApp.intervalTimer, 1000);*/

        function runningTimerFunc() {
            var timeOfServer = Date.parse($w.GameApp.serverDate);
            var newDate = new Date(timeOfServer + 1000);
            $w.GameApp.serverDate = newDate;
            //$w.GameApp.rootScope.serverDate = newDate;
            var event = new CustomEvent('serverdatetick', {
                detail: $w.GameApp.serverDate,
                bubbles: true,
                cancelable: true
            });
            $w.dispatchEvent(event);
        }
        //-- di deklarasikan di app-service.js
        $w.GameApp.interval.cancel($w.GameApp.intervalTimer);
        $w.GameApp.intervalTimer = $w.GameApp.interval(runningTimerFunc, 1000);
    };
})(this);

/** 
 * Font
 * @param $w 
 **/
(function ($w) {
    function loadFont(callbackFunc) {
        $w.WebFontConfig = {
            custom: {
                families: ['Quicksand-Bold'],
                urls: ['asset/fonts/Quicksand-Bold/styles.css']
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

    $w.loadFont = loadFont;
})(this);

/**
 * Promo 
 * @param $w
 * */
(function ($w) {
    'use strict';
    var $ = $w.jQuery;
    var promo = {};

    promo.data = {};
    promo.load = function () {
        var req = $.getJSON($w.GameApp.serverURL + '/data/promo');
        req.success(function (res) {
            var enddate = Date.parse(res.header.enddate);
            var remaining = $w.GameApp.getTimeRemaining(enddate);

            promo.data = Object(res.data);
            if (remaining.total > 0 || Number(res.header) === 1) {
                promo.show();
            }

        });
    };
    promo.show = function () {
        var opts = {};

        opts.scope = (function () {
            var scope = $w.GameApp.rootScope.$new();
            scope.data = promo.data;
            scope.closeBanner = function () {
                $w.GameApp.ionicLoading.hide();
            };
            scope.action = function (type, param) {
                //console.debug(type, param);
                if (type === 'shop') {
                    $w.GameApp.IAP.buy(param);
                }
            };
            scope.$apply();
            return scope;
        })();

        opts.templateUrl = 'templates/promo-banner.html';

        $w.GameApp.ionicLoading.show(opts);
    };
    promo.init = function () {
        var path = $w.location.pathname;
        var page = path.split("/").pop();

        if (String(page).toLowerCase() === 'main.html') {
            $w.setTimeout(promo.load, 2500);
        }
    };

    $w.addEventListener('gameappready', promo.init);
})(this);

/** Hack Tools 
 * add event nohackingtools to window
 * @param $w
 */
(function ($w) {
    var $ = $w.jQuery;
    var ht = {};

    ht.list = [];
    ht.showAlert = function (appname) {
        var textError = 'Please uninstall "' + appname + '" then you can play Hatch Market.';
        $w.navigator.notification.alert(textError, function () {
            $w.navigator.app.exitApp();
        });
    };
    ht.load = function () {
        var fetch = function () {
            var req = $.getJSON($w.GameApp.serverURL + '/data/hackingtools');
            req.success(function (res) {
                ht.list = Object(res);
                ht.check();
                console.debug(res);
            });
            req.error(fetch);
            console.info('fetch hacking tools');
        };
        if ($w.device && String($w.device.platform).toLowerCase() === 'android') {
            fetch();
        }

    };
    ht.check = function (cbFunc) {
        var counter = 0;
        var sendToServer = function (appname) {
            var xurl = $w.GameApp.serverURL + '/minigame/hackingtools';
            var request = $w.GameApp.http.post(xurl, {name: appname});
            request.error(function () {
                sendToServer(appname);
            });
        };
        $.each(ht.list, function (key, value) {
            var sApp = $w.startApp.set({
                "package": value.apk
            });
            console.debug(sApp);
            //console.debug(value.apk);
            sApp.check(function sc(values) {
                ht.showAlert(value.name);
                sendToServer(value.name);
            }, function err() {
                counter++;
                if (counter === ht.list.length) {
                    $w.dispatchEvent(new CustomEvent('nohackingtools', {bubble: true, cancelable: true}));

                    if (typeof (cbFunc) === 'function') {
                        cbFunc();
                    }
                }
            });
        });
    };

    $w.hacktools = ht;

    $w.addEventListener('nohackingtools', function () {
        console.debug('nohackingtools');
    });
    $w.addEventListener('gameappready', ht.load);
})(this);

(function ($w) {
    var tHeight, tWidth;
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

    $w.getLayoutSize = function () {
        return {
            width: tWidth,
            height: tHeight
        };
    };
})(this);

/**
 * Fix bug suara bgm hnm bentrok dengan suara di interface utama
 * Penyesuaian sound Hatch N Match
 * @param $w window
 */
(function ($w) {
    'use strict';

    var fixLayout = function () {
        //console.log('fix layout');
    };

    $w.GameApp.debugable = true;
    //$w.document.addEventListener('DOMContentLoaded', fixLayout);
    $w.document.addEventListener('deviceready', function () {
        if (!$w.plugins && !$w.plugins.NativeAudio) {
            return;
        }
        var path = $w.location.pathname;
        var page = path.split("/").pop();
        if (page !== 'hatchnmatch.html') {
            $w.plugins.NativeAudio.stop('hnm');
            $w.plugins.NativeAudio.unload('hnm');
        }
    });
})(this);
(function IAP(window) {
    var w = window,
            $ = window.jQuery;
    var $w = window;
    var $ = $w.jQuery;

    var IAP = {};
    //var store = {};
    var productIds = [
        {
            id: "10_diamonds",
            alias: "10_diamonds",
            type: "consumable"
        },
        {
            id: "20_diamonds",
            alias: "20_diamonds",
            type: "consumable"
        },
        {
            id: "40_diamonds",
            alias: "40_diamonds",
            type: "consumable"
        },
        {
            id: "60_diamonds",
            alias: "60_diamonds",
            type: "consumable"
        },
        {
            id: "85_diamonds",
            alias: "85_diamonds",
            type: "consumable"
        },
        {
            id: "130_diamonds",
            alias: "130_diamonds",
            type: "consumable"
        },
        {
            id: "180_diamonds",
            alias: "180_diamonds",
            type: "consumable"
        },
        {
            id: "370_diamonds",
            alias: "370_diamonds",
            type: "consumable"
        }
    ];
    var data = {};
    var selectedProductId = '';
    var lastTrans = '';
    var productInStore = [];

    function findProductId(alias) {
        for (var i = 0; i < IAP.products.length; i++) {
            var text = String(IAP.products[i].id);
            var res = text.split('.');
            if (res[res.length - 1] === alias) {
                return IAP.products[i].id;
            }
        }
        return false;
    }

    IAP.platform = 'android';
    IAP.products = productIds;
    IAP.loadProducts = function () {
        if (IAP.platform === 'ios') {
            if (typeof ($w.inAppPurchase) === 'undefined') {
                return;
            }
            var thisProductIds = [];
            for (var i = 0; i < IAP.products.length; i++) {
                thisProductIds.push(IAP.products[i].id);
            }

            //console.log(thisProductIds);
            $w.inAppPurchase.getProducts(thisProductIds).then(function (products) {
                productInStore = products;
                console.log(products);
            }).catch(function (err) {
                console.log(err);
            });

        } else if (IAP.platform === 'android') {
            if (typeof ($w.store) === 'undefined') {
                return;
            }
            // Let's set a pretty high verbosity level, so that we see a lot of stuff
            // in the console (reassuring us that something is happening).
            $w.store.verbosity = $w.store.QUIET;

            console.log('loading product in store');

            // We register a dummy product. It's ok, it shouldn't
            // prevent the store "ready" event from firing.

            for (var i = 0; i < IAP.products.length; i++) {
                $w.store.register(IAP.products[i]);
                //store.when(IAP.products[i].id).approved(IAP.readyToGo);
            }

            $w.store.sandbox = true;

            // When every goes as expected, it's time to celebrate!
            // The "ready" event should be welcomed with music and fireworks,
            // go ask your boss about it! (just in case)
            $w.store.ready(function () {
                console.log("\\o/ STORE READY \\o/");
                //alert('Store is ready');
            });

            // After we've done our setup, we tell the store to do
            // it's first refresh. Nothing will happen if we do not call store.refresh()
            $w.store.refresh();

            // Log all errors
            $w.store.error(function (error) {
                log('ERROR ', error);
            });
        }


    };
    IAP.buy = function (alias) {
        //-- cth : 10_diamonds, 20_diamonds ...
        var productId = findProductId(alias);

        if (IAP.platform === 'android') {
            var order = $w.store.order(productId);

            lastTrans = null;

            //window.GameApp.ionicLoading.show();
            order.then(function (what) {
                console.log(what);
                console.log('success order');
                //window.GameApp.ionicLoading.hide();
            });
            order.error(function (e) {
                console.log('fail error');
                console.log(e);
                //window.GameApp.ionicLoading.hide();
            });

            console.log('purchasing ' + productId);
            selectedProductId = alias;
            $w.store.when(productId).approved(IAP.readyToGo);
        } else if (IAP.platform === 'ios') {
            var thisTransaction = {};
            selectedProductId = alias;
            $w.inAppPurchase.buy(productId).then(function (data) {
                console.log(JSON.stringify(data));
                // The consume() function should only be called after purchasing consumable products
                // otherwise, you should skip this step
                thisTransaction = data;
                return $w.inAppPurchase.consume(data.type, data.receipt, data.signature);
            }).then(function () {
                console.log('consume done!');

                var receipt = thisTransaction.receipt || '';
                var signature = thisTransaction.signature || '';
                //alert(receipt);

                var transaction = thisTransaction;
                var url = window.GameApp.serverURL + '/shop/buy';
                var params = {
                    'platform': IAP.platform,
                    'product': selectedProductId,
                    'transaction': transaction,
                    'signature': signature,
                    'receipt': receipt
                };
                var request = window.GameApp.http.post(url, params);
                window.GameApp.ionicLoading.show();
                request.success(function (data, status, header, config) {
                    if (String(data.status).toUpperCase() === 'OK') {
                        window.izyObject('PlayerInfo').reset();
                        window.izyObject('PlayerInfo').store(data.PlayerInfo);
                        window.GameApp.rootScope.playerInfo = data.PlayerInfo;
                        //product.finish();
                        //store.refresh();
                        window.navigator.notification.alert('Success purchased diamonds');
                    }
                });
                request.finally(function () {
                    w.GameApp.ionicLoading.hide();
                });

            }).catch(function (err) {
                console.log(err);
                //window.navigator.notification.alert('Error when purchasing in store.');
            });
        }

    };
    IAP.makeRequest = function (product) {
        //-- send request with token available
    };
    IAP.readyToGo = function (product) {
        /* if anyone can hack this, but make sure diamond balance of player on the server not effected */
        //product.verify();
        console.log('im here ', product);
        var receipt = product.transaction.receipt || '';
        var signature = product.transaction.signature || '';
        //alert(receipt);

        var transaction = product.transaction;

        if (lastTrans === transaction.purchaseToken) {
            return;
        }
        lastTrans = transaction.purchaseToken;

        var url = window.GameApp.serverURL + '/shop/buy';
        var params = {
            'platform': IAP.platform,
            'product': selectedProductId,
            'transaction': transaction,
            'signature': signature,
            'receipt': receipt
        };
        var request = window.GameApp.http.post(url, params);
        window.GameApp.ionicLoading.show();
        request.success(function (data, status, header, config) {
            if (String(data.status).toUpperCase() === 'OK') {
                window.izyObject('PlayerInfo').reset();
                window.izyObject('PlayerInfo').store(data.PlayerInfo);
                window.GameApp.rootScope.playerInfo = data.PlayerInfo;
                product.finish();
                $w.store.refresh();
                window.navigator.notification.alert('Success purchased diamonds');
            }
        });
        request.finally(function () {
            w.GameApp.ionicLoading.hide();
        });
    };
    IAP.loadReceipt = function () {
        return data;
    };

    //-- sisip inject deklarasi produk
    w.document.addEventListener('deviceready', function () {
        IAP.platform = String(window.device.platform).toLowerCase();
        IAP.products = [];
        for (var i = 0; i < productIds.length; i++) {
            var item = productIds[i];
            if (IAP.platform === 'ios') {
                item.id = 'com.10multindo.hatchmarket.' + productIds[i].id;
                item.alias = item.id;
            }
            IAP.products.push(item);
        }
        IAP.loadProducts();
    });
    w.GameApp.IAP = IAP;
})(this);
/** 
 * GameApp - IslandEnviAnim 
 * @param win
 * */
(function IslandEnviAnim(win) {
    'use strict';
    var self = {};
    var $w = win, PIXI = win.PIXI, $ = win.jQuery;
    var gm = $w.GameApp;

    var renderer,
            stage,
            decorContainer,
            holderContainer,
            backgroundContainer;

    var _playerIsland = [],
            activeEnvi,
            resources = PIXI.loader.resources,
            myLoader = {},
            InventorySlotService = {},
            scopeEnvi = {},
            myPopup = {};

    var IslandServices = {};
    var aPopup = {};
    var _playerInfo = $w.izyObject('PlayerInfo').getOne();
    var AppService;

    var createCountdown = function () {
        var cData = scopeEnvi.charsInEnvi;
        var regionData = $w.GameApp.IslandBusiness.getRegionData();

        for (var i = 0; i < cData.length; i++) {

            var countdown = $w.GameApp.getTimeRemaining(cData[i].lifeEnd);
            var countdownText = '2 days 07:02:01';

            countdownText = '<div>' + ('0' + countdown.days).slice(-2) + ' days </div><div>' + ('0' + countdown.hours).slice(-2) + ':' + ('0' + countdown.minutes).slice(-2) + ':' + ('0' + countdown.seconds).slice(-2) + '</div>';
            cData[i].lifespanCountdownText = countdownText;

            var jobName = 'Free';
            var jobCountdown = '-';
            var isWorking = false;

            if (Number(regionData.wood.isWorking) === 1 &&
                    Number(cData[i].id) === Number(regionData.wood.workingPlayerCharId)) {
                if (Number(regionData.wood.farmingStatus) === 2) {
                    jobName = 'Planting';
                }
                if (Number(regionData.wood.farmingStatus) === 4) {
                    jobName = 'Logging';
                }

                //-- hitung countdown
                var endtimeJob = Date.parse(regionData.wood.finishWorkingOn);
                var countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
                jobCountdown = '<div>' + ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2) + '</div>';
                isWorking = true;
            }

            if (Number(regionData.stone.isWorking) === 1 &&
                    Number(cData[i].id) === Number(regionData.stone.workingPlayerCharId)) {
                if (Number(regionData.stone.farmingStatus) === 2) {
                    jobName = 'Exploring';
                }
                if (Number(regionData.stone.farmingStatus) === 4) {
                    jobName = 'Mining';
                }

                //-- hitung countdown
                var endtimeJob = Date.parse(regionData.stone.finishWorkingOn);
                var countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
                jobCountdown = '<div>' + ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2) + '</div>';
                isWorking = true;
            }

            if (Number(regionData.gold.isWorking) === 1 &&
                    Number(cData[i].id) === Number(regionData.gold.workingPlayerCharId)) {
                if (Number(regionData.gold.farmingStatus) === 2) {
                    jobName = 'Exploring';
                }
                if (Number(regionData.gold.farmingStatus) === 4) {
                    jobName = 'Mining';
                }

                //-- hitung countdown
                var endtimeJob = Date.parse(regionData.gold.finishWorkingOn);
                var countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
                jobCountdown = '<div>' + ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2) + '</div>';
                isWorking = true;
            }

            cData[i].isWorking = (Number(cData[i].ibm) === 1) ? true : isWorking;
            cData[i].jobName = jobName;
            cData[i].jobCountdown = jobCountdown;
        }

        //console.log('countdown');
    };

    var createEnvirontment = function (islandId, callbackFn) {

        myLoader.show();

        scopeEnvi.island = $w.GameApp.IslandServices.getIsland(islandId);
        activeEnvi = scopeEnvi.island;
        _playerInfo = $w.izyObject('PlayerInfo').getOne();

        if (Number(_playerInfo.currentEnvirontment) < Number(activeEnvi.id)) {
            $w.GameApp.IslandEnviAnim.draggingMode.atUnAvailableIsland();
        } else {
            $w.GameApp.IslandEnviAnim.draggingMode.atAvailableIsland();
        }


        //Set the game's current state to `play`:
        var state = play;
        function setup() {
            renderer = $w.GameApp.renderer;

            // create the root of the scene graph
            stage = new PIXI.Container();
            decorContainer = new PIXI.Container();
            holderContainer = new PIXI.Container();
            backgroundContainer = new PIXI.Container();


            $w.GameApp.GameStage.setup(backgroundContainer, renderer, AppService);
            $w.GameApp.GameStage.run(activeEnvi.name);
            stage.addChild(backgroundContainer);
            gameLoop();

            //-- callback to show welcoming text in island;
            console.log('callback show welcoming island');
            callbackFn();

            runLifespanCharsCountdown();

        }

        var isResized = false;
        function gameLoop() {

            //Loop this function at 60 frames per second
            requestAnimationFrame(gameLoop);

            //Update the current game state:
            //state();

            //Render the stage to see the animation
            renderer.render(stage);

        }

        function play() {
            var a = $w.GameApp.GameStage.charContainer;

            for (var i = 0; i < a.children.length; i++) {
                var container1 = a.children[i];
                var spine1 = container1.children[0];
                //console.log(container1);
                //changeDirection(spine1);

                var b = new PIXI.Container();

            }


            //Move the cat 1 pixel to the right each frame
            //cat.x += 1;
        }

        setup();
    };

    var runLifespanCharsCountdown = function () {
        scopeEnvi.charsInEnvi = $w.GameApp.CharServices.getEnviPlayerChar(activeEnvi.id);

        $w.removeEventListener('serverdatetick', createCountdown);
        $w.addEventListener('serverdatetick', createCountdown);
    };

    var stopLifespanCharCountDown = function () {
        $w.removeEventListener('serverdatetick', createCountdown);
    };

    self.isStop = false;
    self.setup = function ($ionicLoading, $ionicPopup, $scope, _AppService) {
        myPopup = $ionicPopup;
        myLoader = $ionicLoading;
        scopeEnvi = $scope;
        AppService = _AppService;

        //-- inject setup of islandbusiness
        $w.GameApp.IslandBusiness.setup($ionicLoading, _AppService.http, scopeEnvi);

    };
    self.draggingMode = {
        on: function () {
            $('#bottonMenu').hide();
            $('#backtoHome').hide();
            $('#actionMenu').hide();
            console.log('drag on');
        },
        off: function () {
            $('#backtoHome').show();
            if (Number($w.GameApp.rootScope.playerInfo.currentEnvirontment) >= Number(activeEnvi.id)) {
                $('#bottonMenu').show();
                $('#actionMenu').show();
            } else {
                $('#bottonMenu').hide();
                $('#actionMenu').hide();
            }
            console.log('drag off');
        },
        atAvailableIsland: function () {
            $('#backtoHome').show();
            $('#bottonMenu').show();
            $('#actionMenu').show();
            //console.log('atAvailableIsland');
        },
        atUnAvailableIsland: function () {
            $('#backtoHome').show();
            $('#bottonMenu').hide();
            $('#actionMenu').hide();
            //console.log('atUnAvailableIsland');
        }
    };
    self.openDetailEnvirontment = function (id) {
        scopeEnvi.island = $w.GameApp.IslandServices.getIsland(id);
        scopeEnvi.myPopup = myPopup.show({
            title: scopeEnvi.island.name,
            subTitle: scopeEnvi.island.description,
            templateUrl: 'templates/popup-detail-environtment.html',
            scope: scopeEnvi
        });
    };
    self.enterEnvirontment = function (id) {
        //$w.gmLoading.show({ duration: 3000 });

        function callbackAfterRegionDataLoaded() {
            // -- change sfx
            //$('#gameLayout').fadeIn('fast');
            //$('#appLayout').hide();
            //var sfx = gm.Sounds.bgm2();
            //gm.Sounds.bgm1().pause();
            //sfx.play();

            createEnvirontment(id, callbackToShowWelcomingIsland);
        }

        function callbackToShowWelcomingIsland() {
            $('#loadertrans').fadeOut('slow', function () {
                $w.enviLoading.show({
                    template: $w.GameApp.IslandServices.getWelcomeTemplateIsland(activeEnvi),
                    duration: 3000
                });
            });

            // var regionData = $w.GameApp.IslandBusiness.getRegionData();
            //console.log(regionData);
        }


        $w.GameApp.IslandBusiness.fetchRegionData(id, callbackAfterRegionDataLoaded);

        //window.GameApp.StopWalkingProcess();

        // console.log($w.GameApp.IslandServices.getIsland(1));

        $w.GameApp.Animations.isStop = true;
        $w.GameApp.Animations.stop();
    };
    self.leaveEnvirontment = function () {
        $('#appLayout').show();

        //$w.gmLoading.show({ duration: 3000 });
        myLoader.show({duration: 3000});
        scopeEnvi.reloadPlayerInfo();

        $w.GameApp.Animations.stop();
        $w.GameApp.Animations.isStop = false;
        $w.GameApp.Animations.reload(function () {
            $('#gameLayout').hide();
            $('map').imageMapResize();
        });

        $w.GameApp.StopWalkingProcess();

        stopLifespanCharCountDown();

        // -- change sfx
        $w.GameApp.Sounds.bgm2().pause();
        $w.GameApp.Sounds.bgm1().play();

        self.destroyEnvirontment();
    };
    self.PurchasingIsland = function (environtId) {
        var playerInfo = $w.izyObject('PlayerInfo').getOne();
        var islandToBuy = $w.GameApp.IslandServices.getIsland(environtId);

        function onReadyBuyIsland() {
            ////-- update player info
            //playerInfo.currentEnvirontment = islandToBuy.id;
            //playerInfo.diamondBalance -= islandToBuy.price.value;
            //playerInfo.maxPopulation = islandToBuy.population.value;
            //$w.izyObject('PlayerInfo').store(playerInfo);

            $w.GameApp.IslandServices.loadIslandImage();
            //if ($w.document.getElementById('gameLayout').style.display != 'none') {
            //  $w.GameApp.IslandEnviAnim.leaveEnvirontment();

            //}

            myPopup.alert({title: 'Notifications', template: 'Success to expand ' + islandToBuy.name})
                    .then(function () {
                        $w.location = 'island.html?regionId=' + environtId;
                    });
            scopeEnvi.myPopup.close();
            // self.enterEnvirontment(islandToBuy.id);
        }


        //-- validate diamond
        if (Number(playerInfo.diamondBalance) < Number(islandToBuy.price.value)) {
            //aPopup.alert("You don't have enough diamond.");
            myPopup.alert({title: 'Alert', template: "You don't have enough diamond."});
            return;
        }

        //-- validate EP
        if (parseInt(playerInfo.enviPoint) < parseInt(islandToBuy.requiredEP)) {
            myPopup.alert({title: 'Alert', template: 'Required ' + islandToBuy.requiredEP + ' EP to expand ' + islandToBuy.name});
            return;
        }



        myPopup.confirm({template: 'Expand to ' + islandToBuy.name + ' ?', title: 'Confirmation'})
                .then(function (res) {
                    if (!res) {
                        return;
                    }
                    $w.GameApp.IslandBusiness.purchasingIsland(islandToBuy.id, onReadyBuyIsland);
                });

    };
    self.purchaseDecoration = function (decorId) {
        var decor = $w.GameApp.IslandServices.getDecorItem(decorId);
        var playerInfo = $w.izyObject('PlayerInfo').getOne();
        var envi = activeEnvi;
        var price = 5;

        //console.log(playerInfo.diamondBalance, decor);

        //-- validate diamond
        if (Number(playerInfo.diamondBalance) < 5) {

            myPopup.alert({
                title: 'Alert',
                template: 'You dont have enough diamond.'
            });

            //aPopup.alert("You dont have enough diamond.");
            return;
        }


        //-- validate decor can put in island or not, and then inventory slot full or not
        var maxLand = 4,
                maxAir = 1,
                totalDecorInLand = 0,
                totalDecorInAir = 0,
                totalItem = 0,
                maxItem = 0;

        //var decorationItems = $w.GameApp.IslandServices.fetchDecorationItems(envi.name);
        var decorationItems = $w.GameApp.IslandBusiness.getDecorationData();

        for (var i = 0; i < decorationItems.length; i++) {
            var path = decorationItems[i].path;
            if (String(path.area).toLowerCase() === 'air') {
                totalDecorInAir += 1;
            }
            if (String(path.area).toLowerCase() === 'land') {
                totalDecorInLand += 1;
            }
        }

        if (decor.area === 'land') {
            maxItem = maxLand;
            totalItem = totalDecorInLand;
        } else {
            maxItem = maxAir;
            totalItem = totalDecorInAir;
        }


        scopeEnvi.totalAvailableSlot = AppService.inventorySlot.getTotalAvailableSlot();
        scopeEnvi.totalItemInSlot = AppService.inventorySlot.getTotalItemInSlot();

        if (totalItem === maxItem && Number(scopeEnvi.totalAvailableSlot) === Number(scopeEnvi.totalItemInSlot)) {
            myPopup.alert({
                title: 'Alert',
                template: 'You dont have any slot to save this item !'
            });
            //aPopup.alert('You dont have any slot to save this item !');
            return;
        }

        myPopup.confirm({
            title: 'Confirmation',
            template: 'Buy this decoration ?'
        }).then(function (res) {
            if (res) {
                scopeEnvi.closeMenu();
                $w.GameApp.GameStage.putDecorItemToEnvirontment(decorId, true);
                scopeEnvi.refresData();
                // envi.draggingItem(decor);
                //refresData();
            }
        });


        //aPopup.confirm('Buy this decoration ?', 'Confirmation', ['OK', 'Try Later'])
        //  .then(function (btnIndex) {
        //    if (btnIndex == 1) {
        //      $scope.closeMenu();
        //      envi.draggingItem(decor);
        //      refresData();
        //    }
        //  });
    };
    self.purchaseFiveInventorySlot = function () {
        var price = 20;
        var playerInfo = $w.izyObject('PlayerInfo').getOne();

        if (scopeEnvi.totalAvailableSlot === 25) {
            return;
        }

        //-- validate diamond
        if (playerInfo.diamondBalance < price) {
            myPopup.alert({
                title: 'Alert',
                template: 'You dont have enough diamond.'
            });
            return;
        }

        function onAfterConfirmation(result) {
            if (!result)
                return;

            //playerInfo.diamondBalance -= 20;
            //$w.izyObject('PlayerInfo').store(playerInfo);
            AppService.inventorySlot.purchaseFiveSlot(function () {
                scopeEnvi.refresData();
            });

        }


        ////-- confirmation dialog
        //$cordovaDialogs.confirm('Buy 5 slots ?', 'Confirmation', ['OK', 'Try Later'])
        //  .then(function (buttonIndex) {
        //    // no button = 0, 'OK' = 1, 'Cancel' = 2
        //    var btnIndex = buttonIndex;
        //    if (buttonIndex !== 1) return;

        //    playerInfo.diamondBalance -= 20;
        //    izyObject('PlayerInfo').store(playerInfo);
        //    AppService.inventorySlot.purchaseFiveSlot();
        //    refresData();
        //  });
        myPopup.confirm({title: 'Confirmation', template: 'Buy 5 slots ?'}).then(onAfterConfirmation);

    };
    self.destroyEnvirontment = function () {
        if (renderer) {
            renderer.destroy();
            this.isStop = true;
            console.log('envi destroyed');
        }

    };
    self.moveIteminInventorySlotToEnvirontment = function (slotId) {
        /** 
         - this run every user click one of displayed inventory slot
         - leave - cancel if slot not cointain decoration item
         **/
        var slot = AppService.inventorySlot.getSlot(slotId);
        if (slot.isEmpty) {
            return;
        }

        var decor = $w.GameApp.IslandServices.getDecorItem(slot.activeDecorId);

        $w.GameApp.GameStage.putDecorItemToEnvirontment(decor.id);



        scopeEnvi.closeMenu();
        scopeEnvi.refresData();


        //-- remove decor item in this inventory slot
        slot.activeDecorId = 0;
        slot.isEmpty = 1;
        AppService.inventorySlot.save(slot);
    };
    self.onSwipingInEnvirontment = function (nextOrPrev) {
        var changedId, gm = $w.GameApp;
        if (nextOrPrev === 'next') {
            //console.log('on swipe down');
            changedId = Number(activeEnvi.id) + 1;
            if (changedId > gm.JsonData.island.length)
                return;
        }

        if (nextOrPrev === 'prev') {
            //console.log('on swipe up');
            changedId = Number(activeEnvi.id) - 1;
            if (changedId <= 0)
                return;
        }


        //$ionicLoading.show();

        activeEnvi = $w.GameApp.IslandServices.getIsland(changedId);

        function callbackAfterRegionDataLoaded() {
            createEnvirontment(changedId, function () {
                $w.enviLoading.show({
                    template: $w.GameApp.IslandServices.getWelcomeTemplateIsland(activeEnvi),
                    duration: 3000
                });
            });
        }
        
        $w.GameApp.IslandBusiness.fetchRegionData(changedId, callbackAfterRegionDataLoaded);


        //swithActiveEnvi();

        /*
         $ionicLoading.show({
         template: getWelcomeTemplateIsland(),
         duration: 50000,
         noBackdrop: true
         });
         */
        //$w.enviLoading.show({ template: getWelcomeTemplateIsland(), duration: 2500 });
    };
    self.purchaseEquipment = function (eId) {
        //-- ambil data equipment
        var equipm = {};
        for (var i = 0; i < $w.GameApp.JsonData.equipment.length; i++) {
            var thisObj = $w.GameApp.JsonData.equipment[i];
            if (Number(thisObj.id) === Number(eId)) {
                equipm = Object(thisObj);
            }
        }


        //-- validasi saldo player cukup gak
        var playerInfo = $w.GameApp.rootScope.playerInfo;
        if (Number(playerInfo.diamondBalance) < Number(equipm.price)) {
            myPopup.alert({
                title: 'Alert',
                template: 'You dont have enough diamond.'
            });

            //aPopup.alert("You dont have enough diamond.");
            return false;
        }


        //-- validasi ada tempat di inventory
        scopeEnvi.totalAvailableSlot = AppService.inventorySlot.getTotalAvailableSlot();
        scopeEnvi.totalItemInSlot = AppService.inventorySlot.getTotalItemInSlot();
        //console.log(scopeEnvi.totalAvailableSlot, scopeEnvi.totalItemInSlot);
        if (scopeEnvi.totalAvailableSlot <= scopeEnvi.totalItemInSlot) {
            myPopup.alert({
                title: 'Alert',
                template: 'You dont have any slot to save this item !'
            });
            return false;
        }

        //-- munculkan konfirmasi, jika ok lalu di proses
        myPopup.confirm({
            title: 'Confirmation',
            template: 'Purchase ' + equipm.name + ' ?'
        }).then(function (res) {
            if (res) {
                $w.GameApp.IslandBusiness.purchasingEquipment(eId, function () {
                    myLoader.show({
                        template: 'The item is ready in your inventory.',
                        duration: 2000,
                        noBackdrop: true
                    });
                    scopeEnvi.setTabMenu(2);
                    scopeEnvi.refresData();
                });
            }
        });

    };

    /**
     * @param {int} aCharId description
     * Popup Detail Char
     * When click tab meenu charatcter in Environtment
     */
    self.showDetailActiveChar = function (aCharId) {
        var chardata = scopeEnvi.charsInEnvi;
        var activeTarget = '';
        var regionData = $w.GameApp.IslandBusiness.getRegionData();
        var openPopup = function () {
            var subtitle = '<img src="' + scopeEnvi.selectedChar.level + '" style="width:100%;" />';
            subtitle += '<div>' + scopeEnvi.selectedChar.type + '</div>';

            scopeEnvi.thisPopup = myPopup.show({
                title: scopeEnvi.selectedChar.nickname,
                subTitle: subtitle,
                templateUrl: 'templates/popup-detail-player-character.html',
                scope: scopeEnvi
            });
            scopeEnvi.closeThisPopup = function () {
                $w.removeEventListener('serverdatetick', charTimerTick);
                scopeEnvi.thisPopup.close();
                console.log('removed listener serverdatetick');
            };

        };
        var charTimerTick = function () {
            //scopeEnvi.selectedChar;
            var countdown = $w.GameApp.getTimeRemaining(scopeEnvi.selectedChar.lifeEnd);
            var countdownText = '';
            //console.log(scopeEnvi.selectedChar);
            countdownText = '<div>' + ('0' + countdown.days).slice(-2) + ' days </div><div>' + ('0' + countdown.hours).slice(-2) + ':' + ('0' + countdown.minutes).slice(-2) + ':' + ('0' + countdown.seconds).slice(-2) + '</div>';
            scopeEnvi.selectedChar.lifespanCountdownText = countdownText;

            var endtimeJob = 0;
            var countdownJob = countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
            var jobCountdown = '-';

            if (Number(regionData.wood.isWorking) === 1 &&
                    Number(regionData.wood.workingPlayerCharId) === Number(scopeEnvi.selectedChar.id)) {
                //-- hitung countdown
                endtimeJob = Date.parse(regionData.wood.finishWorkingOn);
                countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
                jobCountdown = '<div>' + ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2) + '</div>';
                //console.log(regionData.wood.finishWorkingOn);
            }

            if (Number(regionData.stone.isWorking) === 1 &&
                    Number(regionData.stone.workingPlayerCharId) === Number(scopeEnvi.selectedChar.id)) {
                //-- hitung countdown
                endtimeJob = Date.parse(regionData.stone.finishWorkingOn);
                countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
                jobCountdown = '<div>' + ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2) + '</div>';

            }

            if (Number(regionData.gold.isWorking) === 1 &&
                    Number(regionData.gold.workingPlayerCharId) === Number(scopeEnvi.selectedChar.id)) {
                //-- hitung countdown
                endtimeJob = Date.parse(regionData.gold.finishWorkingOn);
                countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
                jobCountdown = '<div>' + ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2) + '</div>';

            }

            scopeEnvi.selectedChar.jobCountdown = jobCountdown;
        };
        var isRunningSpecialityProcess = false;

        scopeEnvi.selectedChar = {};
        scopeEnvi.spcData = [];
        scopeEnvi.shareTo = function (socname) {
            $w.GameApp.SpreadCode.showQRCode(scopeEnvi.selectedChar.code, function () {
                $w.GameApp.SpreadCode.shareToSocialMedia(socname);
            });
        };
        scopeEnvi.claimSpeciality = function (eggcode, specialityName, isAvailable) {
            if (Number(isAvailable) === 0 || isRunningSpecialityProcess) {
                return;
            }

            isRunningSpecialityProcess = true;

            //-- code ini harus nya langsung di eksekusi, jangan nunggu callback
            scopeEnvi.closeMenu();
            scopeEnvi.closeThisPopup();

            var it = 0;

            var callback = function (info) {
                var text = (info) ? info : '-';
                $w.enviLoading.show({
                    template: text,
                    duration: 3000
                });
                if (specialityName === 'lifeinjection') {
                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        runLifespanCharsCountdown();
                    });
                }

                if (specialityName === 'getdecoration') {
                    $w.GameApp.rootScope.reloadPlayerData();
                }

                isRunningSpecialityProcess = false;

                scopeEnvi.closeMenu();
                scopeEnvi.closeThisPopup();

            };
            var lifeinjection = function () {
                //var cdata = [];
                //for (var a = 0; a < 10; a++) {
                //    cdata.push({ id: a + 1, nickname: 'test' + a + 1, lifespanCountdownText: '2 days 00:00:00' });
                //}

                var cRi = $w.GameApp.rootScope.playerInfo.currentEnvirontment;
                var charInSelectedEnvi = $w.GameApp.CharServices.getEnviPlayerChar(cRi);

                var bindingdata = function () {
                    var cdata = charInSelectedEnvi.filter(function (value) {
                        //var a = (value.id == scopeEnvi.selectedChar.id);
                        //console.log(value.id, scopeEnvi.selectedChar.id);
                        return !(Number(value.id) === Number(scopeEnvi.selectedChar.id));
                    });
                    scopeEnvi.enableToInject = [];

                    for (var key = 0; key < 10; key++) {
                        var char = Object(cdata[key]);
                        //if (char.id != scopeEnvi.selectedChar.id) {
                        //    char = {};
                        //}
                        scopeEnvi.enableToInject.push(char);
                    }


                    $w.removeEventListener('serverdatetick', createCountdownLifespan);
                    $w.addEventListener('serverdatetick', createCountdownLifespan);
                };

                var createCountdownLifespan = function () {
                    var cData = scopeEnvi.enableToInject;

                    for (var i = 0; i < cData.length; i++) {
                        var countdown = $w.GameApp.getTimeRemaining(cData[i].lifeEnd);
                        var countdownText = '';

                        if (!cData[i].lifeEnd) {
                            continue;
                        }
                        countdownText = ('0' + countdown.days).slice(-2) + ' days ' + ('0' + countdown.hours).slice(-2) + ':' + ('0' + countdown.minutes).slice(-2) + ':' + ('0' + countdown.seconds).slice(-2);
                        cData[i].lifespanCountdownText = countdownText;
                    }

                    //console.log('countdown');
                };

                scopeEnvi.changeIsland = function () {
                    var cId = scopeEnvi.selectedIsland.id + 1;
                    if (cId > 4) {
                        cId = 1;
                    }
                    scopeEnvi.selectedIsland = $w.GameApp.IslandServices.getIsland(cId);
                    charInSelectedEnvi = [];
                    charInSelectedEnvi = $w.GameApp.CharServices.getEnviPlayerChar(scopeEnvi.selectedIsland.id);

                    bindingdata();
                };
                scopeEnvi.enableToInject = [];
                scopeEnvi.selectedIsland = $w.GameApp.IslandServices.getIsland(cRi);
                scopeEnvi.chooseChar = function (char) {
                    if (!char.id) {
                        return false;
                    }
                    myPopup.confirm({
                        title: 'Confirmation ',
                        template: 'give additional life to ' + char.nickname + '?'
                    }).then(function (res) {
                        if (res) {
                            console.log('doing injecting');
                            scopeEnvi.closeItPopup();
                            it = char.code;
                            $w.GameApp.IslandBusiness.claimingSpeciality(eggcode, specialityName, it, callback);
                            $w.removeEventListener('serverdatetick', createCountdown);
                        }
                    });
                };
                scopeEnvi.openItPopup = myPopup.show({
                    title: 'Choose character',
                    templateUrl: 'templates/popup-char-injection.html',
                    scope: scopeEnvi
                });
                scopeEnvi.closeItPopup = function () {
                    scopeEnvi.openItPopup.close();
                };

                bindingdata();
            };

            switch (specialityName) {
                case 'lifeinjection':
                    lifeinjection();
                    break;
                default:
                    $w.GameApp.IslandBusiness.claimingSpeciality(eggcode, specialityName, it, callback);
                    break;
            }

        };

        for (var i = 0; i < chardata.length; i++) {
            var value = Object(chardata[i]);
            if (Number(value.id) === Number(aCharId)) {
                scopeEnvi.selectedChar = $w.clone(value);
                scopeEnvi.selectedChar.actionTarget = [];
                scopeEnvi.selectedChar.actionAbility = [];
                for (var i = 0; i < scopeEnvi.selectedChar.action.target.length; i++) {
                    var actionTarget = {};
                    actionTarget.name = scopeEnvi.selectedChar.action.target[i];
                    if (i === 0) {
                        actionTarget.isActiveTarget = 'activeTarget';
                        activeTarget = String(actionTarget.name).toLowerCase();
                    } else {
                        actionTarget.isActiveTarget = '';
                    }

                    scopeEnvi.selectedChar.actionTarget.push(actionTarget);
                }

                for (var i = 0; i < scopeEnvi.selectedChar.action.ability.length; i++) {
                    var actionAbility = {};
                    actionAbility.type = String(scopeEnvi.selectedChar.action.ability[i]).toLowerCase();

                    //-- giving name of ability name each target
                    if (activeTarget === 'wood') {
                        if (String(scopeEnvi.selectedChar.action.ability[i]).toLowerCase() === 'explorer') {
                            actionAbility.name = 'Planting';
                        } else {
                            actionAbility.name = 'Logging';
                        }
                    } else {
                        if (String(scopeEnvi.selectedChar.action.ability[i]).toLowerCase() === 'explorer') {
                            actionAbility.name = 'Exploring';
                        } else {
                            actionAbility.name = 'Mining';
                        }
                    }

                    //-- filter build masterpiece
                    if (Number(scopeEnvi.selectedChar.ibm) === 1) {
                        actionAbility.isAvailable = false;
                    } else {
                        actionAbility.isAvailable = $w.GameApp.IslandBusiness.isTargetAbilityAvailable(activeTarget, String(scopeEnvi.selectedChar.action.ability[i]).toLowerCase(), scopeEnvi.selectedChar.id);

                    }

                    scopeEnvi.selectedChar.actionAbility.push(actionAbility);
                }


                window.GameApp.IslandBusiness.fetchSpecialityInfo(value.code, function (sdata) {
                    scopeEnvi.spcData = [];
                    $.each(sdata, function (key, spc) {
                        if (Number(spc.isAvailable) === 1) {
                            spc.tagClass = 'block-info clickable blink_me';
                        } else {
                            spc.tagClass = 'block-info';
                        }
                        scopeEnvi.spcData.push(spc);
                        //console.log(spc);
                    });

                    openPopup();
                });
                $w.addEventListener('serverdatetick', charTimerTick);
                break;
            }
        }

    };
    self.letCharDoingFarming = function (abilityName, playerCharId) {
        scopeEnvi.closeThisPopup();
        $w.GameApp.ionicLoading.show();
        //-- identify var parameter
        var regionId = Object(activeEnvi).id;

        var targetName = '';// wood, stone, gold
        // var targetAbility = '';//-- explorer, destroyer
        var charId = '';
        var listdata = $('#availableActionCharTarget .col');
        var isLifespanEnough = self.validateIsLifespanCharCanWorking(playerCharId);

        //-- inject validasi nyawa char
        if (!isLifespanEnough) {
            var thisChar = $w.GameApp.CharServices.getPlayerCharById(playerCharId);
            var text = thisChar.nickname + "'s lifespan less than " + String(thisChar.action.duration).toLowerCase() + ". Cannot " + String(thisChar.ability).toLowerCase();
            //console.log(text);
            return $w.navigator.notification.alert(text);
        }


        $.each(listdata, function (key, value) {
            targetName = $(value).attr('value');
            if ($(value).hasClass('activeTarget')) {
                console.log(regionId, playerCharId, targetName, abilityName);
                return $w.GameApp.IslandBusiness.setupFarming(regionId, playerCharId, targetName, abilityName, onAfterSendingRequestToServer);
            }
        });

        function onAfterSendingRequestToServer() {
            $w.GameApp.GameStage.reloadChar();
            //scopeEnvi.closeThisPopup();

            //-- inject notifications
            $w.GameApp.LocalNotif.reload();
        }

    };

    /**
     * @param targetName ; string wood / stone / gold
     */
    self.finishNowFarmingChar = function (targetName) {
        var stageid = activeEnvi.id;
        var regionData = $w.GameApp.IslandBusiness.getRegionData();

        //-- validasi itu diamond cukup gak
        var endtime = Date.parse(regionData[targetName].finishWorkingOn);
        var countdown = $w.GameApp.getTimeRemaining(endtime);
        var remainingDiamond = Math.ceil(countdown.total / 60 / 60 / 1000);
        var playerInfo = new izyObject('PlayerInfo').getOne();
        if (playerInfo.diamondBalance < remainingDiamond) {
            myPopup.alert({
                title: 'Alert',
                template: 'You dont have enough diamond.'
            });
            return;
        }

        //-- munculkan popup konfirmasi berisi info berapa diamond lagi yg harus dibayar
        if (Number(remainingDiamond) <= 0) {
            return;
        }
        myPopup.confirm({
            title: 'Confirmation ',
            template: 'Are you sure to Finish Now with ' + remainingDiamond + ' diamonds ?'
        }).then(function (res) {
            if (res) {
                $w.GameApp.IslandBusiness.finishNowFarming(stageid, targetName, function callback() {
                    $w.GameApp.GameStage.reloadChar();

                    //-- inject notifications
                    $w.GameApp.LocalNotif.reload();
                });
            }
        });


    };
    self.useItemInInventory = function (invSlotId) {
        var service = AppService.inventorySlot;
        var slot = Object(service.getSlot(invSlotId));
        var totalChar = $w.GameApp.CharServices.getPlayerChars().length;

        function runEquipmentModule(eqitem) {
            var _eqitem = Object(eqitem);
            var eqFunc = {};
            var funcName = 'obj' + _eqitem.id;
            var lifeAmount = 0;
            var playerInfo = $w.GameApp.rootScope.playerInfo;

            //var a = window.GameApp.IslandBusiness.getRegionData();
            //console.log(a);

            var useLifeInjection = function () {
                var cRi = $w.GameApp.rootScope.playerInfo.currentEnvirontment;
                var charInSelectedEnvi = $w.GameApp.CharServices.getEnviPlayerChar(cRi);
                var _slot = Object(slot);

                function bindingdata() {
                    var cdata = charInSelectedEnvi;
                    scopeEnvi.enableToInject = [];

                    for (var key = 0; key < 10; key++) {
                        var char = Object(cdata[key]);
                        //if (char.id != scopeEnvi.selectedChar.id) {
                        //    char = {};
                        //}
                        scopeEnvi.enableToInject.push(char);
                    }


                    $w.removeEventListener('serverdatetick', createCountdownLifespan);
                    $w.addEventListener('serverdatetick', createCountdownLifespan);
                }

                function createCountdownLifespan() {
                    var cData = scopeEnvi.enableToInject;

                    for (var i = 0; i < cData.length; i++) {
                        var countdown = $w.GameApp.getTimeRemaining(cData[i].lifeEnd);
                        var countdownText = '';

                        if (!cData[i].lifeEnd) {
                            continue;
                        }
                        countdownText = ('0' + countdown.days).slice(-2) + ' days ' + ('0' + countdown.hours).slice(-2) + ':' + ('0' + countdown.minutes).slice(-2) + ':' + ('0' + countdown.seconds).slice(-2);
                        cData[i].lifespanCountdownText = countdownText;
                    }

                    //console.log('countdown');
                }

                function callback(info) {
                    var text = (info) ? info : '-';

                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        runLifespanCharsCountdown();
                        $w.GameApp.ionicLoading.show({
                            template: text,
                            duration: 3000
                        });
                    });
                    scopeEnvi.closeMenu();
                }

                if (totalChar <= 0) {
                    return;
                }

                scopeEnvi.changeIsland = function () {
                    var cId = scopeEnvi.selectedIsland.id + 1;
                    if (cId > 4) {
                        cId = 1;
                    }
                    scopeEnvi.selectedIsland = $w.GameApp.IslandServices.getIsland(cId);
                    charInSelectedEnvi = [];
                    charInSelectedEnvi = $w.GameApp.CharServices.getEnviPlayerChar(scopeEnvi.selectedIsland.id);

                    bindingdata();
                };
                scopeEnvi.enableToInject = [];
                scopeEnvi.selectedIsland = $w.GameApp.IslandServices.getIsland(cRi);
                scopeEnvi.chooseChar = function (char) {
                    if (!char.id) {
                        return false;
                    }
                    myPopup.confirm({
                        title: 'Confirmation ',
                        template: 'give ' + lifeAmount + ' day additional life to ' + char.nickname + '?'
                    }).then(function (res) {
                        if (res) {
                            console.log('doing injecting');
                            scopeEnvi.closeItPopup();

                            $w.GameApp.IslandBusiness.useItemLifeInjection(_slot.id, char.code, callback);
                            $w.removeEventListener('serverdatetick', createCountdown);
                        }
                    });
                };
                scopeEnvi.openItPopup = myPopup.show({
                    title: 'Choose character',
                    templateUrl: 'templates/popup-char-injection.html',
                    scope: scopeEnvi
                });
                scopeEnvi.closeItPopup = function () {
                    scopeEnvi.openItPopup.close();
                };

                scopeEnvi.closeThisPopup = function () {
                    scopeEnvi.thisPopup.close();
                };
                scopeEnvi.closeMenu();
                bindingdata();
            };

            var usePortal = function () {
                var cRi = $w.GameApp.rootScope.playerInfo.currentEnvirontment;
                var charInSelectedEnvi = $w.GameApp.CharServices.getEnviPlayerChar(cRi);
                var _slot = Object(slot);
                var selectedChar = {};

                var bindingdata = function () {
                    var cdata = (function (charInSelectedEnvi) {
                        var result = [];
                        for (var i = 0; i < charInSelectedEnvi.length; i++) {
                            var char = Object(charInSelectedEnvi[i]);
                            if (char && Number(char.ibm) === 0) {
                                result.push(char);
                            }
                        }
                        return result;
                    })(charInSelectedEnvi);
                    scopeEnvi.enableToInject = [];

                    for (var key = 0; key < 10; key++) {
                        var char = Object(cdata[key]);
                        //if (char.id != scopeEnvi.selectedChar.id) {
                        //    char = {};
                        //}
                        scopeEnvi.enableToInject.push(char);
                    }

                    $w.removeEventListener('serverdatetick', createCountdownLifespan);
                    $w.addEventListener('serverdatetick', createCountdownLifespan);
                };

                var createCountdownLifespan = function () {
                    var cData = scopeEnvi.enableToInject;

                    for (var i = 0; i < cData.length; i++) {
                        var countdown = $w.GameApp.getTimeRemaining(cData[i].lifeEnd);
                        var countdownText = '';

                        if (!cData[i].lifeEnd) {
                            continue;
                        }
                        countdownText = ('0' + countdown.days).slice(-2) + ' days ' + ('0' + countdown.hours).slice(-2) + ':' + ('0' + countdown.minutes).slice(-2) + ':' + ('0' + countdown.seconds).slice(-2);
                        cData[i].lifespanCountdownText = countdownText;
                    }

                    //console.log('countdown');
                };

                var showAvailableRegion = function () {
                    //-- cek apakah ada region yang available untuk char ini
                    var availableRegionCounter = 0;
                    var regionList = [];
                    for (var i = 1; i <= Number(playerInfo.currentEnvirontment); i++) {
                        if (i === Number(selectedChar.stage)) {
                            regionList.push({id: i, isAvailable: false});
                            //console.log(i);
                            continue;
                        }


                        //-- cek total char di region ini
                        var thisRegion = $w.GameApp.CharServices.getEnviPlayerChar(i);
                        if (thisRegion.length < 10) {
                            regionList.push({id: i, isAvailable: true});
                            availableRegionCounter++;
                        } else {
                            regionList.push({id: i, isAvailable: false});
                        }
                    }
                    //console.log(selectedChar.stage);

                    if (availableRegionCounter <= 0) {
                        $w.GameApp.ionicLoading.show({
                            template: "You don't have any available region. Cannot use this item.",
                            duration: 3000
                        });
                        return false;
                    }

                    //console.log(regionList);

                    //-- munculkan popup region target
                    scopeEnvi.regionList = regionList;
                    scopeEnvi.chooseRegion = function (rId) {
                        scopeEnvi.openRtPopup.close();
                        scopeEnvi.closeMenu();
                        $w.GameApp.IslandBusiness.useItemPortal(_slot.id, selectedChar.code, rId, function (info) {
                            //console.log(rId);
                            //scopeEnvi.openRtPopup.close();
                            var text = (info) ? info : '-';
                            $w.GameApp.ionicLoading.show({
                                template: text,
                                duration: 3000
                            });
                            $w.GameApp.rootScope.reloadPlayerData(function () {
                                scopeEnvi.closeMenu();
                                window.GameApp.IslandEnviAnim.enterEnvirontment(rId);
                            });
                        });

                    };
                    scopeEnvi.openRtPopup = myPopup.show({
                        title: 'Choose Region',
                        templateUrl: 'templates/popup-region-selection.html',
                        scope: scopeEnvi
                    });

                };


                if (totalChar <= 0) {
                    return;
                }

                scopeEnvi.changeIsland = function () {
                    var cId = scopeEnvi.selectedIsland.id + 1;
                    if (cId > 4) {
                        cId = 1;
                    }
                    scopeEnvi.selectedIsland = window.GameApp.IslandServices.getIsland(cId);
                    charInSelectedEnvi = [];
                    charInSelectedEnvi = window.GameApp.CharServices.getEnviPlayerChar(scopeEnvi.selectedIsland.id);

                    bindingdata();
                };
                scopeEnvi.enableToInject = [];
                scopeEnvi.selectedIsland = window.GameApp.IslandServices.getIsland(cRi);
                scopeEnvi.chooseChar = function (char) {
                    if (!char.id) {
                        return false;
                    }
                    myPopup.confirm({
                        title: 'Confirmation ',
                        template: 'Move ' + char.nickname + '?'
                    }).then(function (res) {

                        if (res) {
                            console.log('doing move');
                            selectedChar = char;
                            scopeEnvi.closeItPopup();
                            $w.removeEventListener('serverdatetick', createCountdown);
                            showAvailableRegion();
                        }

                    });
                };
                scopeEnvi.openItPopup = myPopup.show({
                    title: 'Choose character',
                    templateUrl: 'templates/popup-char-injection.html',
                    scope: scopeEnvi
                });
                scopeEnvi.closeItPopup = function () {
                    scopeEnvi.openItPopup.close();
                };

                scopeEnvi.closeThisPopup = function () {
                    scopeEnvi.thisPopup.close();
                };
                scopeEnvi.closeMenu();
                bindingdata();
            };

            var useItemExplorer = function () {
                scopeEnvi.closeMenu();
                $w.GameApp.IslandBusiness.useItemExplorer(slot.id, activeEnvi.id, function (info) {
                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        $w.GameApp.IslandBusiness.fetchRegionData(activeEnvi.id, function () {
                            $w.GameApp.GameStage.reloadChar();

                            //-- inject notifications
                            $w.GameApp.LocalNotif.reload();
                        });
                    });


                });
            };


            /** 
             * Mystical Potion
             * give extra 2 days of life to monster.
             */
            eqFunc.obj1 = function () {
                //-- validasi ada char gak
                if (totalChar <= 0) {
                    $w.GameApp.ionicLoading.show({
                        template: "You don't have any character. Cannot use this item.",
                        duration: 3000
                    });
                    return false;
                }
                var konfirm = myPopup.confirm({
                    title: 'Confirmation',
                    template: 'Use  ' + _eqitem.name + ' to a character?'
                });
                lifeAmount = 3;

                konfirm.then(function (isOk) {
                    if (isOk)
                        useLifeInjection();
                });
            };

            /** 
             * Special Syringe
             * give extra 2 days of life to monster.
             */
            eqFunc.obj2 = function () {
                //-- validasi ada char gak
                if (totalChar <= 0) {
                    $w.GameApp.ionicLoading.show({
                        template: "You don't have any character. Cannot use this item.",
                        duration: 3000
                    });
                    return false;
                }
                var konfirm = myPopup.confirm({
                    title: 'Confirmation',
                    template: 'Use  ' + _eqitem.name + ' to a character?'
                });
                lifeAmount = 2;

                konfirm.then(function (isOk) {
                    if (isOk)
                        useLifeInjection();
                });
            };

            /** 
             * Normal Pellet
             * give an extra day of life to monster.
             */
            eqFunc.obj3 = function () {
                //-- validasi ada char gak
                if (totalChar <= 0) {
                    $w.GameApp.ionicLoading.show({
                        template: "You don't have any character. Cannot use this item.",
                        duration: 3000
                    });
                    return false;
                }
                var konfirm = myPopup.confirm({
                    title: 'Confirmation',
                    template: 'Use  ' + _eqitem.name + ' to a character?'
                });
                lifeAmount = 1;

                konfirm.then(function (isOk) {
                    if (isOk)
                        useLifeInjection();
                });
            };

            /** 
             * Vortex Portal
             * a portal that transports monsters from one region to the other
             */
            eqFunc.obj4 = function () {
                //-- validasi ada char gak
                //-- eliminasi char yg lagi kerja gak boleh ikut2an di pindahin
                if (totalChar <= 0) {
                    $w.GameApp.ionicLoading.show({
                        template: "You don't have any character. Cannot use this item.",
                        duration: 3000
                    });
                    return false;
                }

                //-- validasi region yang terbuka
                if (Number(playerInfo.currentEnvirontment) <= 1) {
                    $w.GameApp.ionicLoading.show({
                        template: "You don't have any available region. Cannot use this item.",
                        duration: 3000
                    });
                    return false;
                }



                var konfirm = myPopup.confirm({
                    title: 'Confirmation',
                    template: 'Use  ' + _eqitem.name + ' to a character?'
                });
                lifeAmount = 3;

                konfirm.then(function (isOk) {
                    if (isOk)
                        usePortal();
                });
            };

            /**
             * Lucky Seed
             * will grow into tree. Period : 4 hours.
             */
            eqFunc.obj5 = function () {
                //-- validasi region aktif perlu explorer item gak
                var regionData = $w.GameApp.IslandBusiness.getRegionData();
                if (Number(regionData.wood.farmingStatus) !== 1) {
                    $w.GameApp.ionicLoading.show({
                        template: "You can't use this item for this region status.",
                        duration: 3000
                    });
                    return false;
                }

                var konfirm = myPopup.confirm({
                    title: 'Confirmation',
                    template: 'Use  ' + _eqitem.name + ' to planting wood?'
                });


                konfirm.then(function (isOk) {
                    if (isOk)
                        useItemExplorer();
                });
            };

            /**
             * Gold Radar
             * detect nearby gold material. Period : 4 hours.
             */
            eqFunc.obj6 = function () {
                //-- validasi region aktif perlu explorer item gak
                var regionData = $w.GameApp.IslandBusiness.getRegionData();
                if (Number(regionData.gold.farmingStatus) !== 1) {
                    $w.GameApp.ionicLoading.show({
                        template: "You can't use this item for this region status.",
                        duration: 3000
                    });
                    return false;
                }

                var konfirm = myPopup.confirm({
                    title: 'Confirmation',
                    template: 'Use  ' + _eqitem.name + ' to exploring gold?'
                });


                konfirm.then(function (isOk) {
                    if (isOk)
                        useItemExplorer();
                });
            };

            /**
             * Stone Radar
             * detect nearby stone material. Period : 4 hours.
             */
            eqFunc.obj7 = function () {
                //-- validasi region aktif perlu explorer item gak
                var regionData = $w.GameApp.IslandBusiness.getRegionData();
                if (Number(regionData.stone.farmingStatus) !== 1) {
                    $w.GameApp.ionicLoading.show({
                        template: "You can't use this item for this region status.",
                        duration: 3000
                    });
                    return false;
                }

                var konfirm = myPopup.confirm({
                    title: 'Confirmation',
                    template: 'Use  ' + _eqitem.name + ' to exploring stone?'
                });

                konfirm.then(function (isOk) {
                    if (isOk)
                        useItemExplorer();
                });
            };

            eqFunc[funcName]();

        }


        function runDecorModule(decorItem) {
            scopeEnvi.closeMenu();
            $w.GameApp.GameStage.putDecorItemToEnvirontment(decorItem.id, function (decorinregion, callbackFn) {

                $w.GameApp.IslandBusiness.useItemDecoration(slot.id, activeEnvi.id, decorinregion, function () {
                    scopeEnvi.refresData();
                    callbackFn();
                });
            });

        }


        if (slot.contentType === 'equipment') {
            var eqitem = $w.GameApp.IslandServices.getEquipItem(slot.eqId);
            if (!eqitem.hasOwnProperty('id')) {
                return false;
            }
            runEquipmentModule(eqitem);
        }

        if (slot.contentType === 'decoration') {
            var decor = $w.GameApp.IslandServices.getDecorItem(slot.activeDecorId);
            if (!decor.hasOwnProperty('id')) {
                return false;
            }

            var konfirm = myPopup.confirm({
                title: 'Confirmation',
                template: 'Put  ' + decor.name + ' to ' + activeEnvi.name + '?'
            });
            konfirm.then(function (isOk) {
                if (isOk)
                    runDecorModule(decor);
            });
        }
    };

    //-- untuk fix bug speciality thorod;
    self.refreshDataInMenuIsland = function () {
        scopeEnvi.refresData();
    };

    //-- inject validasi char gak boleh kerja kalau umur char gak mencukupi;
    self.validateIsLifespanCharCanWorking = function (playerCharId, hourstring) {
        var char = $w.GameApp.CharServices.getPlayerCharById(playerCharId);
        if (!char || !char.id) {
            return false;
        }
        ;
        var lifeRemaining = $w.GameApp.getTimeRemaining(char.lifeEnd);
        var duration = (function () {
            var result = 0;
            var hour = Number(String(char.action.duration).substr(0, 1));

            if (hourstring) {
                hour = Number(String(hourstring).substr(0, 1));
            }

            //-- konversi ke milisecond
            result = hour * (60 * 60 * 1000);

            return result;
        })();

        if (lifeRemaining.total > duration) {
            return true;
        } else {
            return false;
        }

        //-- slow=4, medium=2, rapid=1
        //console.log(char, lifeRemaining, duration);
    };

    //-- inject minigame
    self.minigame = (function () {
        var mg = {};
        mg.enterGame = function () {
            var totalEnergy = Number($w.GameApp.MinigameData.totalEnergy);
            var charInRegion = $w.GameApp.CharServices.getEnviPlayerChar($w.GameApp.MinigameData.id);

            if (charInRegion.length === 0) {
                $w.enviLoading.show({
                    template: 'You must have a character to play.',
                    duration: 3000
                });

                return;
            }

            if (totalEnergy > 0) {
                $w.location = 'minigame.html?regionId=' + $w.GameApp.MinigameData.id;
            } else {
                $w.enviLoading.show({
                    template: 'You dont have enough energy.',
                    duration: 3000
                });
            }
        };
        mg.fnEnergy = function (callback) {
            var playerInfo = $w.izyObject('PlayerInfo').getOne();
            var price = Number($w.GameApp.MinigameSettings.productsPrice.refill);
            var cnf = 'Are you sure want to fill energy for ' + price + ' diamonds ?';
            myPopup.confirm({template: cnf, title: 'Confirmation'})
                    .then(function (res) {
                        if (!res) {
                            return;
                        }

                        //-- validate diamond
                        if (Number(playerInfo.diamondBalance) < price) {
                            myPopup.alert({title: 'Alert', template: "You don't have enough diamond."});
                            return;
                        }
                        mg.refillEnergy(callback);
                    });

        };
        mg.refillEnergy = function (callback) {
            var xurl = $w.GameApp.serverURL + '/minigame/refill';
            var request = $w.GameApp.http.post(xurl, {regionId: $w.GameApp.MinigameData.id});

            $w.GameApp.ionicLoading.show();
            request.success(function (data) {
                $w.GameApp.MinigameData = data.MinigameData;

                $w.GameApp.rootScope.reloadPlayerData(callback);

            });
            request.finally(function () {
                $w.GameApp.ionicLoading.hide();
            });
            request.error(function () {
                mg.refillEnergy(callback);
            });
        };
        return mg;
    })();

    $w.GameApp.IslandEnviAnim = self;
})(this);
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
/** GameApp - Animations */
/**
 * 
 * @param {type} $w
 * @returns {undefined}
 */
(function Animations($w) {
  "use strict";
  var $ = $w.jQuery;
  var rendererList = [];
  var anim = {
    res: $w.PIXI.loader.resources,
    run: function (callback) {
      var that = this;
      if (callback === 'function') {
        callback();
      }

    },
    incubator: function () {

      anim.createIncubator(1);
      anim.createIncubator(2);
      anim.createIncubator(3);
      anim.createIncubator(4);
      anim.createIncubator(5);

    },
    cloud: function () {
      var _this = this;
      $.each($('.islandAnimation'), function () {
        _this.createCloud({
          cloudHolder: $(this).attr('id'),
          perc: 1,
          posX: 0,
          posY: 0,
          timeScale: 1
        });
      });
    },
    wave: function () {
      var _this = this;
      $.each($('.islandWave'), function (key, value) {
        _this.createWave(value.id);
      });
    },
    createIncubator: function (id) {
      //-- inject this to increase preformance, if player have incubator, dont render animation
      //console.log($('#incubator-lv-' + id + '-wrapper').attr('is-available'));
      if ($('#incubator-lv-' + id + '-wrapper').hasClass('true')) {
        var img = '<img class="fill" src="animation/incubators/assets/Lv.' + id + '.png" />';
        $('#incubator-lv-' + id + '-wrapper').html(img);
        //console.log('not create incuator ' + id);
        return;
      };

      var rendererOptions = {
        antialiasing: false,
        transparent: true,
        resolution: $w.devicePixelRatio,
        autoResize: true
      };


      var incubatorTagHolder = $('#incubator-lv-' + id + '-wrapper');
      var gameWidth = $(incubatorTagHolder).width();
      var gameHeight = $(incubatorTagHolder).height();

      var renderer = new $w.PIXI.autoDetectRenderer(gameWidth, gameHeight, rendererOptions);
      $(incubatorTagHolder).html(renderer.view);
      renderer.plugins.interaction.destroy();
      rendererList.push(renderer);

      // create the root of the scene graph
      var stage = new $w.PIXI.Container();
      //console.log(this.res['Incubator_1']);

      // instantiate the spine animation
      var spineData = this.res['Incubator_' + id].spineData;
      var incubator1 = new $w.PIXI.spine.Spine(spineData);
      incubator1.skeleton.setToSetupPose();
      incubator1.update(0);
      incubator1.autoUpdate = true;

      // create a container for the spine animation and add the animation to it
      var incubatorWrapper = new $w.PIXI.Container();
      incubatorWrapper.addChild(incubator1);

      // measure the spine animation and position it inside its container to align it to the origin
      var localRect = incubator1.getLocalBounds();
      incubator1.position.set(-localRect.x, -localRect.y);

      // now we can scale, position and rotate the container as any other display object
      //var scale = Math.min((renderer.width * 0.7) / incubatorWrapper.width, (renderer.height * 0.7) / incubatorWrapper.height);
      var scale = Math.min((renderer.width) / incubatorWrapper.width, (renderer.height) / incubatorWrapper.height);
      scale = scale / $w.devicePixelRatio;
      incubatorWrapper.scale.set(scale, scale);
      //incubatorWrapper.position.set((renderer.width - incubatorWrapper.width) * 0.5, (renderer.height - incubatorWrapper.height) * 0.5);

      // add the container to the stage
      stage.addChild(incubatorWrapper);

      // once position and scaled, set the animation to play
      incubator1.state.setAnimation(0, 'animation', true);
      incubator1.state.timeScale = 0.5;
      //incubator1.state.timeScale = Math.random();

      animate();
      renderer.plugins.interaction.destroy();

      function animate() {
        if ($w.GameApp.Animations.isStop) {
          return;
        }
        requestAnimationFrame(animate);


        // update the spine animation, only needed if dragon.autoupdate is set to false
        //incubator1.update(0.01666666666667); // HARDCODED FRAMERATE!
        renderer.render(stage);
      }

      //var intervalId = window.setInterval(function () {
      //    renderer.render(stage);
      //}, 1000 / 60);
      // MyAnimations.rendererList.push(renderer);
      //MyAnimations.stageList.push(stage);
    },
    createCloud: function (cloudParams) {
      var rendererOptions = {
        antialiasing: false,
        transparent: true,
        resolution: window.devicePixelRatio,
        autoResize: true
      };

      var cloudHolder = $w.document.getElementById(cloudParams.cloudHolder);
      var gameWidth = $(cloudHolder).width();
      var gameHeight = $(cloudHolder).height();

      //var parent = document.getElementById('islandView');
      //var topPercent = parent.offsetHeight * 10 / 100;
      //console.log(cloudHolder.offsetTop, topPercent);

      var renderer = new $w.PIXI.autoDetectRenderer(gameWidth, gameHeight, rendererOptions, true);
      cloudHolder.appendChild(renderer.view);
      renderer.plugins.interaction.destroy();
      rendererList.push(renderer);


      // create the root of the scene graph
      var stage = new $w.PIXI.Container();

      // instantiate the spine animation
      var spineData = this.res.cloudSkeleton.spineData;
      //var spineData = this.res[cloudParams.cloudHolder].spineData;

      var cloud = new $w.PIXI.spine.Spine(spineData);

      cloud.skeleton.setToSetupPose();
      cloud.update(0);
      cloud.autoUpdate = true;

      // once position and scaled, set the animation to play
      cloud.state.setAnimation(0, cloudHolder.getAttribute('cloudtype'), true);
      cloud.state.timeScale = 2;

      // measure the spine animation and position it inside its container to align it to the origin
      var localRect = cloud.getLocalBounds();
      cloud.position.y = -localRect.y + cloudParams.posY;
      cloud.position.x = -localRect.x + cloudParams.posX;

      // create a container for the spine animation and add the animation to it
      var cloudContainer = new $w.PIXI.Container();
      cloudContainer.addChild(cloud);

      // now we can scale, position and rotate the container as any other display object
      //var scale = Math.min((renderer.width * 0.7) / incubatorWrapper.width, (renderer.height * 0.7) / incubatorWrapper.height);
      var scale = Math.min((renderer.width) / cloudContainer.width, (renderer.height) / cloudContainer.height);
      scale = scale / window.devicePixelRatio;
      cloudContainer.scale.set(scale, scale);

      // add the container to the stage
      stage.addChild(cloudContainer);

      animate();
      renderer.plugins.interaction.destroy();

      function animate() {
        if ($w.GameApp.Animations.isStop) {
          return;
        }
        //requestAnimationFrame(animate);
        renderer.render(stage);
      }

      //var intervalId = window.setInterval(function () {
      //    renderer.render(stage);
      //}, 1000 / 60);
      //console.log(intervalId);
    },
    createWave: function (waveId) {
      var rendererOptions = {
        antialiasing: false,
        transparent: true,
        resolution: $w.devicePixelRatio,
        autoResize: true
      };

      var waveHolder = $w.document.getElementById(waveId);
      var gameWidth = $(waveHolder).width();
      var gameHeight = $(waveHolder).height();

      var renderer = new $w.PIXI.autoDetectRenderer(gameWidth, gameHeight, rendererOptions, true);
      waveHolder.appendChild(renderer.view);
      renderer.plugins.interaction.destroy();
      rendererList.push(renderer);


      // create the root of the scene graph
      var stage = new $w.PIXI.Container();

      // instantiate the spine animation
      var spineData = this.res.waveSkeleton.spineData;
      var wave = new $w.PIXI.spine.Spine(spineData);

      wave.skeleton.setToSetupPose();
      wave.update(0);
      wave.autoUpdate = true;

      // once position and scaled, set the animation to play
      wave.state.setAnimation(0, 'animation', true);
      wave.state.timeScale = 2;

      // measure the spine animation and position it inside its container to align it to the origin
      var localRect = wave.getLocalBounds();
      wave.position.y = -localRect.y;
      wave.position.x = -localRect.x;

      // create a container for the spine animation and add the animation to it
      var waveContainer = new $w.PIXI.Container();
      waveContainer.addChild(wave);

      // now we can scale, position and rotate the container as any other display object
      //var scale = Math.min((renderer.width * 0.7) / incubatorWrapper.width, (renderer.height * 0.7) / incubatorWrapper.height);
      var scale = Math.min((renderer.width) / waveContainer.width, (renderer.height) / waveContainer.height);
      scale = scale / $w.devicePixelRatio;
      waveContainer.scale.set(scale, scale);

      // add the container to the stage
      stage.addChild(waveContainer);
      renderer.plugins.interaction.destroy();
      animate();

      function animate() {
        if ($w.GameApp.Animations.isStop) {
          return;
        }
        //requestAnimationFrame(animate);
        renderer.render(stage);
      }
      //var intervalId = window.setInterval(function () {
      //    renderer.render(stage);
      //}, 1000 / 60);
      //console.log(intervalId);
    }
  };

  function clearRenderer() {
    for (var idx = 0; idx < rendererList.length; idx++) {
      var rn = rendererList[idx];
      rn.destroy();
      rendererList.splice(idx, 1);
      rn = null;
    }

  }

  anim.isStop = false;
  anim.stop = function () {
    this.isStop = true;
    clearRenderer();
    (function clearCloud() {
      $.each($('.islandAnimation canvas'), function (key, value) {
        $(value).remove();
      });
    })();
    (function clearWave() {
      $.each($('.islandWave canvas'), function (key, value) {
        $(value).remove();
      });
    })();
    (function clearWave() {
      $.each($('.incubators canvas'), function (key, value) {
        $(value).remove();
      });
    })();


  };
  anim.reload = function (callbackFunction) {
    anim.res = $w.PIXI.loader.resources;
    anim.isStop = false;

    anim.wave();
    anim.cloud();
    anim.incubator();

    callbackFunction();
  };

  $w.GameApp.Animations = anim;
})(this);
/** CharServices **/
/**
 * 
 * @param {type} a
 * @returns {undefined}
 */
(function CharServices(a) {
    /** 
     ######## Dont forget to put parent code of hatched char
     **/
    var cs = {};
    var is = {};
    var masterdata = [],
            _listdata = [];
    var $w = a;

    function randomize(array) {
        var currentIndex = array.length,
                temporaryValue, randomIndex;

        // While there remain elements to shuffle...
        while (0 !== currentIndex) {

            // Pick a remaining element...
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex -= 1;

            // And swap it with the current element.
            temporaryValue = array[currentIndex];
            array[currentIndex] = array[randomIndex];
            array[randomIndex] = temporaryValue;
        }

        return array;
    }

    function createRandomCode() {
        var a = md5(new Date().getTime());
        return a.substr(0, 8).toUpperCase();
    }

    function getFromMiniAndStone() {
        /** 
         posibility : all common; destroyer + explorer {
         6 = 1 x 6;
         90 = 15 x 6;
         }
         **/
        var shuffledata = []; //-- total must be 96 data
        var qDestroyer = 15;
        var qExplorer = 1;

        var commonChars = cs.getCharByGrade('D');

        //-- classify common chars
        var commonChars_destroyer = [];
        var commonChars_explorer = [];
        for (var i = 0; i < commonChars.length; i++) {
            if (String(commonChars[i].stats.job).toLowerCase() === 'destroyer') {
                commonChars_destroyer.push(commonChars[i]);
            }
            if (String(commonChars[i].stats.job).toLowerCase() === 'explorer') {
                commonChars_explorer.push(commonChars[i]);
            }
        }
        ;


        //-- inject orodocus 
        var oroducus = cs.searchCharByProperty('name', 'ORODOCUS')[0];
        for (var i = 0; i < 4; i++) {
            shuffledata.push(oroducus);
        }

        //-- put common - destroyer char to shuffle data
        for (var i = 0; i < commonChars_destroyer.length; i++) {
            for (var j = 0; j < qDestroyer; j++) {
                shuffledata.push(commonChars_destroyer[i]);
            }
        }
        ;

        //-- put common - explorer char to shuffle data
        for (var i = 0; i < commonChars_explorer.length; i++) {
            for (var j = 0; j < qExplorer; j++) {
                shuffledata.push(commonChars_explorer[i]);
            }
        }
        ;

        //-- shuffling
        shuffledata = randomize(shuffledata);

        //-- pick one
        var randomNumber = Math.floor(Math.random() * shuffledata.length);
        var char = shuffledata[randomNumber];

        return char;
    }

    function getEnvirontment(id) {
        var data = a.GameApp.IslandServices.PlayerIsland;
        var output = {};
        for (var idx = 0; idx < data.length; idx++) {
            if (Number(data[idx].id) === Number(id)) {
                output = data[idx];
                break;
            }
        }
        return output;
    }

    function createNickname(charname) {
        var nickname = charname;
        var highest = 0;
        var _playerChars = a.GameApp.CharServices.addPlayerChars();
        for (var i = 0; i < _playerChars.length; i++) {
            if (_playerChars[i].id > highest) {
                highest = _playerChars[i].id;
            }
        }
        nickname = nickname + (highest + 1);
        if (nickname.length < 10) {
            nickname = nickname.substr(0, 10);
        }

        return nickname.toUpperCase().trim();
    }

    is.incubator5 = function () {
        /** 
         possibility : epic(98 %) - legend (2%)
         **/
        var qLegend = 2;
        var qEpic = 98;

        var legendChars = cs.getCharByGrade('A');
        var epicChars = cs.getCharByGrade('B');

        var shuffledata = []; //-- total must be 100 data

        //-- put char to shuffle data
        for (var i = 0; i < epicChars.length; i++) {
            var limitOfThisChar = Math.ceil(qEpic / epicChars.length);
            for (var j = 0; j < limitOfThisChar; j++) {
                shuffledata.push(epicChars[i]);
            }
        }
        for (var i = 0; i < legendChars.length; i++) {
            var limitOfThisChar = Math.ceil(qLegend / legendChars.length);
            for (var j = 0; j < limitOfThisChar; j++) {
                shuffledata.push(legendChars[i]);
            }
        }

        //-- shuffling ..
        for (var i = 0; i < 100; i++) {
            shuffledata = randomize(shuffledata);
        }

        var randomNumber = Math.floor(Math.random() * shuffledata.length);
        var char = shuffledata[randomNumber];

        char.code = createRandomCode();
        char.hatched = Date.parse(a.GameApp.serverDate);
        char.hatchby = 5;
        char.parent = 'psmi2016';

        return char;
    };
    is.incubator4 = function () {
        /** 
         epic 10 %
         rare 90 %
         **/
        var qEpic = 10;
        var qRare = 90;

        var rareChars = cs.getCharByGrade('C');
        var epicChars = cs.getCharByGrade('B');

        var shuffledata = []; //-- total must be 100 data

        //-- put char to shuffle data
        for (var i = 0; i < epicChars.length; i++) {
            var limitOfThisChar = Math.ceil(qEpic / epicChars.length);
            for (var j = 0; j < limitOfThisChar; j++) {
                shuffledata.push(epicChars[i]);
            }
        }

        for (var i = 0; i < rareChars.length; i++) {
            var limitOfThisChar = Math.ceil(qRare / rareChars.length);
            for (var j = 0; j < limitOfThisChar; j++) {
                shuffledata.push(rareChars[i]);
            }
        }


        //-- shuffling ..
        for (var i = 0; i < 100; i++) {
            shuffledata = randomize(shuffledata);
        }

        var randomNumber = Math.floor(Math.random() * shuffledata.length);
        var char = shuffledata[randomNumber];

        char.code = createRandomCode();
        char.hatched = Date.parse(a.GameApp.serverDate);
        char.hatchby = 4;
        char.parent = 'psmi2016';

        return char;
    };
    is.incubator3 = function () {
        /** 
         posibility : rare 10 % ; common 90 %
         rare { 10 = 2 x 5 } 
         common {
         90 = explorer + destroyer
         90 = (1 x 6) + (12 x 6)
         }
         **/
        var qCommon = 90;
        var qRare = 10;

        var rareChars = cs.getCharByGrade('C');
        var commonChars = cs.getCharByGrade('D');

        var shuffledata = []; //-- total must be 100 data

        //-- classify common chars
        var commonChars_destroyer = [];
        var commonChars_explorer = [];
        for (var i = 0; i < commonChars.length; i++) {
            if (String(commonChars[i].stats.job).toLowerCase() === 'destroyer') {
                commonChars_destroyer.push(commonChars[i]);
            }
            if (String(commonChars[i].stats.job).toLowerCase() === 'explorer') {
                commonChars_explorer.push(commonChars[i]);
            }
        }
        ;

        //-- put common - destroyer @14 to shuffle data
        var limitOfThisChar = 14;
        for (var i = 0; i < commonChars_destroyer.length; i++) {
            for (var j = 0; j < limitOfThisChar; j++) {
                shuffledata.push(commonChars_destroyer[i]);
            }
        }



        //-- for common explorer @1 to shuffle data
        var limitOfThisChar = 1;
        for (var i = 0; i < commonChars_explorer.length; i++) {
            for (var j = 0; j < limitOfThisChar; j++) {
                shuffledata.push(commonChars_explorer[i]);
            }
        }



        //-- put rare to shuffle data; for rare 10%
        var limitOfThisChar = Math.ceil(qRare / rareChars.length);
        for (var i = 0; i < rareChars.length; i++) {
            for (var j = 0; j < limitOfThisChar; j++) {
                shuffledata.push(rareChars[i]);
            }
        }



        //-- shuffling ..
        for (var i = 0; i < 100; i++) {
            shuffledata = randomize(shuffledata);
        }

        var randomNumber = Math.floor(Math.random() * shuffledata.length);

        var char = shuffledata[randomNumber];
        char.code = createRandomCode();
        char.hatched = Date.parse(a.GameApp.serverDate);
        char.hatchby = 3;
        char.parent = 'psmi2016';

        return char;
    };
    is.incubator2 = function () {
        var char = getFromMiniAndStone();
        char.code = createRandomCode();
        char.hatched = Date.parse(a.GameApp.serverDate);
        char.hatchby = 2;
        char.parent = 'psmi2016';

        return char;
    };
    is.incubator1 = function () {
        var char = getFromMiniAndStone();

        //-- 2016-09-17
        char.code = String('00' + createRandomCode()).substr(0, 8);
        char.hatched = Date.parse(a.GameApp.serverDate);
        char.hatchby = 1;
        char.parent = 'psmi2016';

        return char;
    };

    cs.PlayerChars = [];
    /*
     cs.getAllData = function () {
     masterdata = a.clone(a.GameApp.JsonData.characters);
     return masterdata;
     };
     */
    cs.getAllData = function () {
        masterdata = $w.izyObject('json_characters').getOne();
        return masterdata;
    };
    cs.getCharByGrade = function (grade) {
        masterdata = this.getAllData();
        _listdata = [];
        for (var idx = 0; idx < masterdata.length; idx++) {
            var a = String(masterdata[idx].stats.grade).toLowerCase();
            var b = String(grade).toLowerCase();
            if (a === b) {
                _listdata.push(masterdata[idx]);
            }
        }
        ;
        return _listdata;
    };
    cs.searchCharByProperty = function (param, value) {
        masterdata = this.getAllData();
        var _param = String(param).toLowerCase();
        _listdata = [];
        for (var idx = 0; idx < masterdata.length; idx++) {
            var a = String(masterdata[idx][_param]).toLowerCase();
            var b = String(value).toLowerCase();
            if (a === b) {
                _listdata.push(masterdata[idx]);
            }
        }
        ;
        return _listdata;
    };
    cs.searchCharByStats = function (param, value) {
        masterdata = this.getAllData();
        var _param = String(param).toLowerCase();
        _listdata = [];
        for (var idx = 0; idx < masterdata.length; idx++) {
            var a = String(masterdata[idx].stats[_param]).toLowerCase();
            var b = String(value).toLowerCase();
            if (a === b) {
                _listdata.push(masterdata[idx]);
            }
        }
        ;
        return _listdata;
    };
    cs.getCharFromIncubator = function (incubatorId, parentCode) {
        var hatchedChar = is['incubator' + incubatorId]();
        var oneDay = 1000 * 60 * 60 * 24;

        if (incubatorId === 1) {
            hatchedChar.shareImg = 'asset/img/icons/no_eggcode.png';
            hatchedChar.isWithCode = 0;
        } else {
            hatchedChar.shareImg = 'asset/img/icons/share_eggcode.png';
            hatchedChar.isWithCode = 1;
        }
        ;

        hatchedChar.lifeEnd = Number(hatchedChar.hatched) + (oneDay * Number(hatchedChar.stats.lifespanday));
        hatchedChar.parent = parentCode;

        //-- already have environtmentId property
        hatchedChar = a.GameApp.CharServices.addPlayerChars(hatchedChar);


        return hatchedChar;
    };
    cs.getPlayerChars = function () {
        var data = a.izyObject('PlayerChars').getAll();
        var PlayerChars = [];

        for (var i = 0; i < data.length; i++) {
            var pChar = Object(data[i]);

            // console.log(pChar);
            var mChar = $w.clone(cs.getChar(pChar.char_id));
            delete mChar.id;

            //console.log(pChar.dead_on_clientFormat);

            pChar.charId = pChar.char_id;
            pChar.lifeEnd = Date.parse(pChar.dead_on_clientFormat);

            var char = $w.mergeObjects(pChar, mChar);

            // console.log(char);
            PlayerChars.push(char);


        }

        //-- validate char is still alive or not
        cs.PlayerChars = PlayerChars;

        $w.GameApp.rootScope.playerChars = PlayerChars;

        return cs.PlayerChars;
    };
    cs.addPlayerChars = function (char) {
        var _char = Object(char);
        var _playerInfo = Object(a.izyObject("PlayerInfo").getOne());

        if (_playerInfo.maxPopulation < this.PlayerChars.length + 1) {
            //throw "Oh god, total population must not bigger than total player chars";
            return false;
        }


        //-- create nickname'
        var nickname = char.name;
        var _pc = a.GameApp.CharServices.PlayerChars;
        var highest = 0;
        for (var i = 0; i < _pc.length; i++) {
            if (_pc[i].id > highest) {
                highest = _pc[i].id;
            }
        }

        nickname = nickname + (highest + 1);
        if (nickname.length > 10) {
            nickname = nickname.substr(0, 10);
        }
        _char.nickname = nickname.toUpperCase();
        _char.charId = char.id;
        delete _char.id;

        /** -- choose where char will be put in island **/
        //-- get latest island, if full change to previous island
        var limitCharsEachEnvi = 10;
        var currentEnvi = _playerInfo.currentEnvirontment;
        var _thisEnvi = {};
        var _charsInEnvi = [];
        for (var id = parseInt(currentEnvi); id > 0; id--) {
            _thisEnvi = getEnvirontment(id);
            _charsInEnvi = _thisEnvi.chars;

            //-- if this environtment is available, put char to this
            if (_charsInEnvi.length < limitCharsEachEnvi) {
                _char.environtmentId = id;
                break;
            }
            ;
        }
        /** -- **/


        //-- put char in global variable to access, after have environtmentId property  
        _playerInfo.totalChars += 1;
        a.izyObject('PlayerInfo').store(_playerInfo);
        a.izyObject('PlayerChars').store(_char);


        return _char;
    };

    cs.getPlayerCharById = function (charId) {
        var _char = {};
        var data = this.getPlayerChars();
        for (var i = 0; i < data.length; i++) {
            if (Number(data[i].id) === Number(charId)) {
                _char = data[i];
                break;
            }
        }
        return _char;
    };
    cs.getEnviPlayerChar = function (enviID) {
        var envi = getEnvirontment(enviID);
        var data = this.getPlayerChars();
        var _list = [];

        //window.jQuery.each(data, function (key, value) {
        //    var pChar = Object(value);
        //    if (pChar.stage == enviID) {

        //        _list.push(pChar);
        //    }
        //});

        for (var idx = 0; idx < data.length; idx++) {
            var pChar = Object(data[idx]);
            if (Number(pChar.stage) === Number(enviID)) {
                _list.push(pChar);
            }
        }


        envi.chars = _list;

        return envi.chars;
    };
    cs.getChar = function (charId) {
        var charmaster = $w.izyObject('json_characters').getOne();

        for (var i = 0; i < charmaster.length; i++) {
            var char = Object(charmaster[i]);
            if (Number(char.id) === Number(charId)) {
                return char;
            }
        }
    };
    /** -- update gak pake lagi. gak usah di simpan jadi memory, kalo perlu langsung ambil dari db local
     cs.getChar = function (charId) {
     for (var i = 0; i < $w.GameApp.JsonData.characters.length; i++) {
     var char = Object($w.GameApp.JsonData.characters[i]);
     if (Number(char.id) === Number(charId)) {
     return char;
     }
     }
     };
     */

    a.GameApp.CharServices = cs;
})(this);
/** IslandServices - Island Game Services */
/**
 * 
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {
    var gm = $w.GameApp;
    var $ = $w.jQuery;

    function loadIslandImage() {
        var image = $w.document.getElementById('imgIsland');
        var downloadingImage = new Image();
        var _playerInfo = $w.izyObject('PlayerInfo').getOne();

        loadEPImage();
        downloadingImage.onload = function () {
            image.src = this.src;
            $('map').imageMapResize();
        };
        downloadingImage.src = "asset/img/island/mode_" + _playerInfo.currentEnvirontment + ".png";
    }
    

    function loadEPImage() {
        var _playerInfo = $w.izyObject('PlayerInfo').getOne();
        $('#epInfo').css({width: (($w.innerWidth / 2) - 10) + 'px'});
        $('#epImage').attr('src', 'asset/img/island/EP/ep_' + _playerInfo.enviPoint + '.png');
    }
    

    function _IslandServices() {
        var _this = {};
        _this.PlayerIsland = {};
        _this.increaseEnviPoint = function () {
            var playerInfo = $w.izyObject('PlayerInfo').getOne(),
                    pts = 50;
            //_activeEnvi = activeEnvi;
            playerInfo.enviPoint = Number(playerInfo.enviPoint) + pts;
            $w.izyObject('PlayerInfo').store(playerInfo);

            loadEPImage();

            return playerInfo;
        };
        _this.saveDecorationInEnvirontment = function (islandName, decorationItems, cbfn) {
            var _this = [];
            var _playerIsland = (function () {
                return gm.IslandServices.PlayerIsland;
            })();
            for (var i = 0; i < _playerIsland.length; i++) {
                if (_playerIsland[i].name === islandName) {
                    _playerIsland[i].decorationItems = decorationItems;
                    _this = decorationItems;
                    break;
                }
            }
            if (typeof cbfn === 'function') {
                cbfn();
            }

            return _this;
        };
        _this.fetchDecorationItems = function (islandName) {
            var _this = [];
            var _playerIsland = this.PlayerIsland;
            for (var i = 0; i < _playerIsland.length; i++) {
                if (_playerIsland[i].name === islandName) {
                    _this = (_playerIsland[i].decorationItems) ? _playerIsland[i].decorationItems : _this;
                    break;
                }
            }
            return _this;
        };
        _this.getIsland = function (islandId) {
            var islandData = $w.GameApp.JsonData.island;
            var island = {};
            for (var i = 0; i < islandData.length; i++) {
                if (Number(islandData[i].id) === Number(islandId)) {
                    return island = islandData[i];
                }
            }
            return island;
        };
        _this.getWelcomeTemplateIsland = function (activeEnvi) {
            var playerInfo = $w.izyObject('PlayerInfo').getOne(),
                    top = '',
                    middle = '',
                    bottom = '',
                    nextIsland = this.getIsland(Number(activeEnvi.id) + 1),
                    prevIsland = this.getIsland(Number(activeEnvi.id) - 1);
            if (nextIsland.name) {
                top = '<div >Swipe Down to ' + nextIsland.name + '</div> <img src="animation/SwipeDown.gif" style="width:20vw;height:auto;">';
            }
            if (prevIsland.name) {
                bottom = '<img src="animation/SwipeUp.gif" style="width:20vw;height:auto;"><div>Swipe Up to ' + prevIsland.name + '</div>';
            }

            if (Number(playerInfo.currentEnvirontment) < Number(activeEnvi.id)) {
                middle = '<div style="font-size:20px;margin:50% 0;opacity:0;">Welcome to  ' + activeEnvi.name + ' &nbsp;</div>';
            } else {
                middle = '<div style="font-size:20px;margin:50% 0;">Welcome to ' + activeEnvi.name + '</div>';
            }


            return ('<div style="height:20vh;position:relative;display:block;"><div style="position:absolute;bottom:0;display:block;width:100%;">' + top + '</div></div>' + middle + '<div style="height:20vh;">' + bottom + '</div>');
        };
        _this.loadIslandImage = loadIslandImage;
        _this.getEquipItem = function (id) {
            var data = $w.GameApp.JsonData.equipment;
            for (var i = 0; i < data.length; i++) {
                if (Number(data[i].id) === Number(id)) {
                    return data[i];
                }
            }
            return {};
        };
        _this.getDecorItem = function (id) {
            var data = $w.GameApp.JsonData.decoration;
            var obj = {};

            //for (var i in data) {
            //  if (data[i].id == id) {
            //    return data[i];
            //  }
            //}
            $.each(data, function (key, value) {
                if (Number(value.id) === Number(id)) {
                    obj = value;
                    return true;
                }
            });


            return obj;
        };


        return _this;
    }

    $w.GameApp.IslandServices = _IslandServices();
})(this);
/**
 * Game Stage
 * @param {type} $w
 * @returns {undefined}
 */
(function GameStage($w) {
    'use strict';

    var _renderer,
            _containerStage,
            _decorContainer = new $w.PIXI.Container(),
            _holderContainer;
    //var decorChildContainer, holderChildContainer;
    var _decorMapLocations = [];
    var _resources = $w.PIXI.loader.resources;
    var _selectedDecorItem = {};
    var gs = {};
    var world = {};
    var _AppService;
    var _activeWorld;
    var _backgroundContainer = new $w.PIXI.Container();
    var $ = $w.jQuery;

    var _charContainer = new $w.PIXI.Container();
    var _objectTargetContainer = new $w.PIXI.Container();

    var _woodActionChar, _stoneActionChar, _goldActionChar;

    var progressBarContainer = new $w.PIXI.Container();

    var callbackDecor;

    var isDecorPathLocationAvailable = function (path) {
        var totalAvailableSlot = _AppService.inventorySlot.getTotalAvailableSlot();
        var totalItemInSlot = _AppService.inventorySlot.getTotalItemInSlot();

        var decorationItems = $w.GameApp.IslandBusiness.getDecorationData();
        if (!decorationItems || decorationItems.length === 0) {
            return true;
        }


        var isPathContainsItem = false;
        for (var idx = 0; idx < decorationItems.length; idx++) {
            var decorationItem = decorationItems[idx];
            if (Number(decorationItem.path.id) === Number(path.id)) {
                isPathContainsItem = true;
                break;
            }
        }

        if (totalAvailableSlot === totalItemInSlot && isPathContainsItem) {
            return false;
        }

        return true;
    };

    var onSelectedPathDecorLocation = function (holder, path) {
        //-- save decor to server with this path
        var itemDecoration = {
            decorItem: _selectedDecorItem,
            path: path,
            holder: {x: holder.x, y: holder.y, height: holder.height, width: holder.width}
        };
        //console.log(itemDecoration);

        function callbackSuccess() {
            //-- reset holder container
            _holderContainer.destroy();
            _backgroundContainer.removeChild(_holderContainer);
            $w.GameApp.rootScope.reloadPlayerData(function () {
                $w.GameApp.IslandBusiness.fetchRegionData(_activeWorld.id, function () {

                    showDecorInEnvirontment();


                    // _holderContainer = new PIXI.Container();
                });
            });

        }

        if (typeof (callbackDecor) === 'function') {
            callbackDecor(itemDecoration, callbackSuccess);
        } else {
            $w.GameApp.IslandBusiness.purchasingDecoration(_activeWorld.id, itemDecoration, callbackSuccess);
        }

    };

    var showDecorHolder = function () {
        var paths = _decorMapLocations;
        _holderContainer.destroy();
        _holderContainer = new $w.PIXI.Container();

        paths.forEach(function (path) {
            if (!path.x)
                return;
            var activeHolder;
            var isAvailable = isDecorPathLocationAvailable(path);


            if (path.area === _selectedDecorItem.area && isAvailable) {
                var onAcHolderClick = function () {
                    onSelectedPathDecorLocation(this, path);
                };
                activeHolder = new $w.PIXI.Sprite(_resources.enableHolder.texture);
                activeHolder.interactive = true;
                activeHolder.on('mousedown', onAcHolderClick);
                activeHolder.on('touchstart', onAcHolderClick);
            } else {
                activeHolder = new $w.PIXI.Sprite(_resources.disableHolder.texture);
            }

            activeHolder.scale.set(_backgroundContainer.scale.x / 1.5, _backgroundContainer.scale.y / 1.5);
            activeHolder.position.set(path.x, path.y);

            _holderContainer.addChild(activeHolder);
        });

        _holderContainer.displayGroup = $w.GameApp.GameStage.displayOrder.frontLayer;
        _backgroundContainer.addChild(_holderContainer);
    };

    var showDecorInEnvirontment = function () {
        _backgroundContainer.removeChild(_decorContainer);
        _decorContainer = new $w.PIXI.Container();
        //_decorContainer.displayGroup = $w.GameApp.GameStage.displayOrder.backLayer;
        //Environtments.Atea.decorationItems = IslandServices.fetchDecorationItems('Atea');
        var decorationItems = $w.GameApp.IslandBusiness.getDecorationData();
        var renderingAssetDecoration = function (loader, resources) {
            decorationItems = $w.GameApp.IslandBusiness.getDecorationData();
            for (var i = 0; i < decorationItems.length; i++) {
                var value = Object(decorationItems[i]);
                var decorItem = Object(value.decorItem);
                var holder = Object(value.holder);
                var path = Object(value.path);

                var texture = resources['decorItem-' + decorItem.id];
                var decorSprite = new $w.PIXI.Sprite(texture.texture);
                //decorSprite.anchor.x = 0.5;
                //decorSprite.anchor.y = 0.5;

                var scale = Number(path.scale);
                decorSprite.scale.set(scale, scale);

                //-- to make center point same as holder
                decorSprite.x = Number(holder.x) - (Number(decorSprite.width) / 2) + (Number(holder.width) / 2);

                //-- to make item landing same as holder
                decorSprite.y = Number(holder.y) - Number(decorSprite.height) + Number(holder.height);

                if (String(path.area).toLowerCase() === 'air') {
                    //decorSprite.y = holder.y;
                    decorSprite.y = holder.y - (decorSprite.height / 2) + (holder.height / 2);
                }
                _decorContainer.addChild(decorSprite);

                decorSprite.displayGroup = $w.GameApp.GameStage.displayOrder.middleLayer;
                //_decorContainer.displayGroup = window.GameApp.GameStage.displayOrder.middleLayer;
                gs.decorContainer = _decorContainer;
            }
        };
        var assettoload = [];
        var indexAsset = [];

        //-- cek texture apa saja yang belum ada
        for (var i = 0; i < decorationItems.length; i++) {
            var value = Object(decorationItems[i]);
            var decorItem = Object(value.decorItem);
            var imageUrl = decorItem.imageUrl[1];
            //-- sisip inject image url untuk enghild hold
            if (Number(_activeWorld.id) === 2 && Number(decorItem.id) === 9) {
                imageUrl = decorItem.imageUrl[2];
            }
            if (!$w.PIXI.loader.resources['decorItem-' + decorItem.id] || !$w.PIXI.loader.resources['decorItem-' + decorItem.id].texture) {
                delete $w.PIXI.loader.resources['decorItem-' + decorItem.id];
                var aObj = {name: 'decorItem-' + decorItem.id, url: imageUrl};
                var checkIndex = indexAsset.indexOf(decorItem.id);
                if (checkIndex < 0) {
                    indexAsset.push(decorItem.id);
                    assettoload.push(aObj);
                }
            }

        }

        if (assettoload.length > 0) {
            $w.PIXI.loader.add(assettoload).load(renderingAssetDecoration);
        } else {
            renderingAssetDecoration($w.PIXI.loader, $w.PIXI.loader.resources);
        }


        _backgroundContainer.addChild(_decorContainer);
        $w.GameApp.IslandEnviAnim.draggingMode.off();
    };

    var createBlur = function (container) {
        /*
         function showDetailInsland() {
         scopeEnvi.island = activeEnvi;
         scopeEnvi.myPopup = myPopup.show({
         title: activeEnvi.name,
         subTitle: activeEnvi.description,
         templateUrl: 'templates/popup-detail-environtment.html',
         scope: scopeEnvi
         });
         }
         */

        var playerInfo = $w.izyObject('PlayerInfo').getOne();

        if (Number(playerInfo.currentEnvirontment) >= Number(_activeWorld.id)) {
            return;
        }
        var sprite = new $w.PIXI.Sprite(_resources.blurbg.texture);
        sprite.alpha = 0.8;
        container.addChild(sprite);

        var onLockedClick = function () {
            $w.GameApp.IslandEnviAnim.openDetailEnvirontment(_activeWorld.id);
        };
        var locked = new $w.PIXI.Sprite(_resources.locked.texture);
        locked.x = (sprite.width * 50 / 100) - (locked.width / 2);
        locked.y = (sprite.height * 50 / 100) - (locked.height / 1.5);
        locked.interactive = true;
        locked.on('mousedown', onLockedClick);
        locked.on('touchstart', onLockedClick);


        /*
         locked.on('tap', function () {
         $w.GameApp.IslandEnviAnim.openDetailEnvirontment(_activeWorld.id);
         });
         */


        container.addChild(locked);
    };

    var showCharInEnvirontment = function () {
        var charsInEnvi = [];
        _backgroundContainer.removeChild(_charContainer);
        //_charContainer.destroy();
        _charContainer = new $w.PIXI.Container();

        //-- reset counter char
        $w.GameApp.reservedArea = [];

        charsInEnvi = $w.GameApp.CharServices.getEnviPlayerChar(_activeWorld.id);
        var regionData = $w.GameApp.IslandBusiness.getRegionData();
        var indexCharInWorld = 0;
        //window.GameApp.StopWalkingProcess();

        //-- inisiasikan dulu asset char apa saja yg perlu di load
        var assetToLoad = [];
        var assetIndex = [];
        var charToDisplay = [];
        for (var i = 0; i < charsInEnvi.length; i++) {
            var thisChar = Object(charsInEnvi[i]);

            //-- inject, biar char yang lagi kerja gak masuk sini
            if (Number(thisChar.id) === Number(regionData.wood.workingPlayerCharId) &&
                    Number(regionData.wood.isWorking) === 1) {
                continue;
            }
            if (Number(thisChar.id) === Number(regionData.stone.workingPlayerCharId) &&
                    Number(regionData.stone.isWorking) === 1) {
                continue;
            }
            if (Number(thisChar.id) === Number(regionData.gold.workingPlayerCharId) &&
                    Number(regionData.gold.isWorking) === 1) {
                continue;
            }

            //-- inject char yang lagi build masterpiece gak masuk sini
            if (Number(thisChar.ibm) && Number(thisChar.ibm) === 1) {
                continue;
            }


            var char = $w.GameApp.CharServices.getChar(thisChar.char_id);
            var iUrl = 'animation/characters/' + (String(char.name).toLowerCase()) + '/skeleton.json';
            var resName = 'char_' + char.id;
            var asObj = {name: resName, url: iUrl};
            var xres = $w.PIXI.loader.resources;

            char.pcid = thisChar.id;
            charToDisplay.push(char);

            if (!xres[resName] || !xres[resName].spineData) {
                //-- validasi biar asset gak double/gak boleh ada yg kembar
                delete $w.PIXI.loader.resources[resName];
                var checkIndex = assetIndex.indexOf(char.id);
                if (checkIndex < 0) {
                    assetIndex.push(char.id);
                    assetToLoad.push(asObj);
                }
            }
        }
        var renderingChar = function (loader, resources) {
            for (var i = 0; i < charToDisplay.length; i++) {
                var char = charToDisplay[i];
                var spineData = resources['char_' + char.id].spineData;

                // instantiate the spine animation
                //temp['pchr' + indexCharInWorld] = spineData;
                var spineChar = new $w.PIXI.spine.Spine(spineData);
                spineChar.skeleton.setToSetupPose();
                spineChar.update(Math.random());
                spineChar.autoUpdate = true;

                // create a container for the spine animation and add the animation to it
                var spineCharCage = new $w.PIXI.Container();
                spineCharCage.addChild(spineChar);

                // measure the spine animation and position it inside its container to align it to the origin
                var localRect = spineChar.getLocalBounds();
                spineChar.position.set(-localRect.x, -localRect.y);

                // now we can scale, position and rotate the container as any other display object
                var scale = Math.min(((_renderer.width) * 0.7) / spineCharCage.width, ((_renderer.height) * 0.7) / spineCharCage.height);
                scale = scale / $w.devicePixelRatio;

                /**-- inject scaling **/
                switch (Number(char.id)) {
                    case 2:
                        scale = 0.45;
                        break;
                    case 3:
                        scale = 0.45;
                        break;
                    case 4:
                        scale = 0.4;
                        break;
                    case 6:
                        scale = 0.45;
                        break;
                    case 8:
                        scale = 1;
                        break;
                    case 10:
                        scale = 0.5;
                        break;
                    case 11:
                        scale = 0.6;
                        break;
                    case 13:
                        scale = 0.35;
                        break;
                    case 14:
                        scale = 0.4;
                        break;
                    case 17:
                        scale = 0.4;
                        break;
                    case 18:
                        scale = 0.4;
                        break;
                    default:
                        scale = 0.5;
                }
                // console.log(_charID, scale);
                spineCharCage.scale.set(scale, scale);

                // once position and scaled, set the animation to play
                spineChar.state.setAnimation(0, spineData.animations[2].name, true);

                spineChar.char = char;

                /*
                 var onWalkingCharClicked = function () {
                 window.GameApp.ionicLoading.show();
                 if (window.GameApp.isOpeningCharDetail) {
                 return;
                 }
                 window.GameApp.isOpeningCharDetail = true;
                 //$w.GameApp.IslandEnviAnim.showDetailActiveChar(this.char.pcid);
                 console.log(this.char);
                 window.GameApp.ionicLoading.hide();
                 window.GameApp.isOpeningCharDetail = false;
                 };
                 
                 spineCharCage.interactive = true;
                 spineCharCage.on('mousedown', onWalkingCharClicked);
                 spineCharCage.on('touchstart', onWalkingCharClicked);
                 */



                //-- inject untuk mempermudah testing
                spineCharCage.charName = char.name;
                spineCharCage.charObj = char;

                $w.GameApp.currentWalking = new $w.GameApp.Walking(spineCharCage, _activeWorld, indexCharInWorld);
                $w.GameApp.currentWalking.move();

                //new $w.GameApp.Walking(spineCharCage, _activeWorld, i).move();
                //array.push(walking);
                _charContainer.addChild(spineCharCage);
                indexCharInWorld++;
            }
        };
        if (assetToLoad.length > 0) {
            $w.PIXI.loader.add(assetToLoad).load(renderingChar);
        } else {
            renderingChar($w.PIXI.loader, $w.PIXI.loader.resources);
        }

        _backgroundContainer.addChild(_charContainer);
    };

    var showCharObjectTargetInEnvirontment = function () {
        var stageName = String(_activeWorld.name);

        var mapTargets = {
            Atea: {
                gold: {
                    x: 600,
                    y: 410,
                    coin: {
                        x: 600 + 210,
                        y: 410 + 170
                    }
                },
                stone: {
                    x: 177,
                    y: 1050,
                    coin: {
                        x: 177 + 53,
                        y: 1050 + 80
                    }
                },
                wood: {
                    x: 717,
                    y: 961,
                    coin: {
                        x: 717 + 33,
                        y: 961 + 189
                    }
                }
            },
            Oidur: {
                gold: {
                    x: 570,
                    y: 1150,
                    coin: {
                        x: 570 + 210,
                        y: 1150 + 170
                    }
                },
                stone: {
                    x: 714,
                    y: 750,
                    coin: {
                        x: 714 + 53,
                        y: 750 + 80
                    }
                },
                wood: {
                    x: 390,
                    y: 903,
                    coin: {
                        x: 390 + 33,
                        y: 903 + 189
                    }
                }
            },
            Frusht: {
                gold: {
                    x: 0,
                    y: 530,
                    coin: {
                        x: 0 + 210,
                        y: 530 + 170
                    }
                },
                stone: {
                    x: 286,
                    y: 1390,
                    coin: {
                        x: 286 + 53,
                        y: 1390 + 80
                    }
                },
                wood: {
                    x: 723,
                    y: 579,
                    coin: {
                        x: 723 + 33,
                        y: 579 + 189
                    }
                }
            },
            Routh: {
                gold: {
                    x: 0,
                    y: 791,
                    coin: {
                        x: 0 + 210,
                        y: 791 + 170
                    }
                },
                stone: {
                    x: 406,
                    y: 1350,
                    coin: {
                        x: 406 + 53,
                        y: 1350 + 80
                    }
                },
                wood: {
                    x: 751,
                    y: 1020,
                    coin: {
                        x: 751 + 33,
                        y: 1020 + 189
                    }
                }
            }
        };

        _backgroundContainer.removeChild(_objectTargetContainer);
        //_objectTargetContainer.destroy();
        _objectTargetContainer = new $w.PIXI.Container();

        function showTargetGold() {
            var _spineData = _resources.targetGold.spineData;
            var _spineObj = new $w.PIXI.spine.Spine(_spineData);
            var _containerSpine = new $w.PIXI.Container();

            var localRect = _spineObj.getLocalBounds();

            _spineObj.skeleton.setToSetupPose();
            _spineObj.update(0);
            _spineObj.autoUpdate = true;
            _spineObj.state.timeScale = 0.5;

            _containerSpine.addChild(_spineObj);
            _spineObj.position.set(-localRect.x, -localRect.y);

            var animstage = '';
            var regionData = $w.GameApp.IslandBusiness.getRegionData();
            if (Number(regionData.gold.farmingStatus) === 3) {
                animstage = stageName + '_Mining';
            } else {
                animstage = stageName;
            }

            _spineObj.state.setAnimation(0, animstage, true);
            _containerSpine.position.set(mapTargets[stageName].gold.x, mapTargets[stageName].gold.y);

            _objectTargetContainer.addChild(_containerSpine);
        }

        function showTargetStone() {
            var _spineData = _resources.targetStone.spineData;
            var _spineObj = new $w.PIXI.spine.Spine(_spineData);
            var _containerSpine = new $w.PIXI.Container();

            var localRect = _spineObj.getLocalBounds();

            _spineObj.skeleton.setToSetupPose();
            _spineObj.update(0);
            _spineObj.autoUpdate = true;
            _spineObj.state.timeScale = 0.5;

            _containerSpine.addChild(_spineObj);
            _spineObj.position.set(-localRect.x, -localRect.y);

            _spineObj.state.setAnimation(0, stageName, true);
            _containerSpine.position.set(mapTargets[stageName].stone.x, mapTargets[stageName].stone.y);

            _objectTargetContainer.addChild(_containerSpine);
        }

        function showTargetWood() {
            var _spineData = _resources.targetWood.spineData;
            var _spineObj = new $w.PIXI.spine.Spine(_spineData);
            var _containerSpine = new $w.PIXI.Container();

            var localRect = _spineObj.getLocalBounds();

            _spineObj.skeleton.setToSetupPose();
            _spineObj.update(0);
            _spineObj.autoUpdate = true;
            _spineObj.state.timeScale = 0.5;

            _containerSpine.addChild(_spineObj);
            _spineObj.position.set(-localRect.x, -localRect.y);

            _spineObj.state.setAnimation(0, stageName, true);

            _containerSpine.position.set(mapTargets[stageName].wood.x, mapTargets[stageName].wood.y);

            _objectTargetContainer.addChild(_containerSpine);
        }

        function showRewardCoin(targetLocation) {
            var _spineData = _resources.targetCoin.spineData;
            var _spineObj = new $w.PIXI.spine.Spine(_spineData);
            var _containerSpine = new $w.PIXI.Container();

            var localRect = _spineObj.getLocalBounds();

            _spineObj.skeleton.setToSetupPose();
            _spineObj.update(0);
            _spineObj.autoUpdate = true;
            _spineObj.state.timeScale = 1;

            _containerSpine.addChild(_spineObj);
            _spineObj.position.set(-localRect.x, -localRect.y);

            _spineObj.state.setAnimation(0, _spineData.animations[0].name, true);

            _containerSpine.scale.set(0.25, 0.25);
            _containerSpine.position.set(
                    mapTargets[stageName][targetLocation].coin.x,
                    mapTargets[stageName][targetLocation].coin.y
                    );

            //-- inject claim reward
            var onThisObjClicked = function () {
                $w.GameApp.IslandBusiness.collectFarmingReward(_activeWorld.id, targetLocation, function () {
                    showCharObjectTargetInEnvirontment();
                });
            };
            _containerSpine.interactive = true;
            _containerSpine.on('mousedown', onThisObjClicked);
            _containerSpine.on('touchstart', onThisObjClicked);

            _objectTargetContainer.addChild(_containerSpine);
        }

        function showRewardItem(targetLocation) {
            var _spineData = _resources.targetCoin.spineData;
            var _spineObj = new $w.PIXI.spine.Spine(_spineData);
            var _containerSpine = new $w.PIXI.Container();

            var localRect = _spineObj.getLocalBounds();

            _spineObj.skeleton.setToSetupPose();
            _spineObj.update(0);
            _spineObj.autoUpdate = true;
            _spineObj.state.timeScale = 1;

            _containerSpine.addChild(_spineObj);
            _spineObj.position.set(-localRect.x, -localRect.y);

            _spineObj.state.setAnimation(0, 'Item', true);

            _containerSpine.scale.set(0.2, 0.2);
            _containerSpine.position.set(
                    mapTargets[stageName][targetLocation].coin.x + 100,
                    mapTargets[stageName][targetLocation].coin.y
                    );

            //-- inject claim reward
            var onThisObjClicked = function () {
                $w.GameApp.IslandBusiness.collectFarmingReward(_activeWorld.id, targetLocation, function () {
                    showCharObjectTargetInEnvirontment();

                    //-- refresh item di inventory
                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        $w.GameApp.IslandEnviAnim.refreshDataInMenuIsland();
                    });
                });
            };
            _containerSpine.interactive = true;
            _containerSpine.on('mousedown', onThisObjClicked);
            _containerSpine.on('touchstart', onThisObjClicked);

            _objectTargetContainer.addChild(_containerSpine);
        }

        function showRewardDiamond(targetLocation) {
            var _spineData = _resources.targetCoin.spineData;
            var _spineObj = new $w.PIXI.spine.Spine(_spineData);
            var _containerSpine = new $w.PIXI.Container();

            var localRect = _spineObj.getLocalBounds();

            _spineObj.skeleton.setToSetupPose();
            _spineObj.update(0);
            _spineObj.autoUpdate = true;
            _spineObj.state.timeScale = 1;

            _containerSpine.addChild(_spineObj);
            _spineObj.position.set(-localRect.x, -localRect.y);

            _spineObj.state.setAnimation(0, 'Diamond', true);

            _containerSpine.scale.set(0.25, 0.25);
            _containerSpine.position.set(
                    mapTargets[stageName][targetLocation].coin.x + 100,
                    mapTargets[stageName][targetLocation].coin.y
                    );

            //-- inject claim reward
            var onThisObjClicked = function () {
                $w.GameApp.IslandBusiness.collectFarmingReward(_activeWorld.id, targetLocation, function () {
                    showCharObjectTargetInEnvirontment();
                });
            };
            _containerSpine.interactive = true;
            _containerSpine.on('mousedown', onThisObjClicked);
            _containerSpine.on('touchstart', onThisObjClicked);

            _objectTargetContainer.addChild(_containerSpine);
        }


        //-- validasi island yang terbuka
        var playerInfo = $w.GameApp.rootScope.playerInfo;
        if (Number(playerInfo.currentEnvirontment) >= Number(_activeWorld.id)) {
            showTargetGold();
        }


        var regionData = $w.GameApp.IslandBusiness.getRegionData();

        if (Number(regionData.wood.farmingStatus) !== 1 && Number(regionData.wood.farmingStatus) !== 2) {
            showTargetWood();
        }
        if (Number(regionData.stone.farmingStatus) !== 1 && Number(regionData.stone.farmingStatus) !== 2) {
            showTargetStone();
        }

        //-- munculin coin
        if (Number(regionData.wood.farmingStatus) === 5) {
            showRewardCoin('wood');
            var workingchar = $w.GameApp.CharServices.getPlayerCharById(regionData.wood.workingPlayerCharId);
            //console.log(workingchar);
            if (Number(workingchar.charId) === 3 && Number(workingchar.s_tc) === 0) {
                showRewardItem('wood');
            }

            //-- inject speciality starkad (tukeran dengan gnupi)
            if (Number(workingchar.charId) === 7) {
                showRewardDiamond('wood');
            }
        }
        if (Number(regionData.stone.farmingStatus) === 5) {
            showRewardCoin('stone');
            /* -- gak ada lagi muncul bonus diamond di stone karna gnupi diganti starkad
             * 
             var workingchar = $w.GameApp.CharServices.getPlayerCharById(regionData.stone.workingPlayerCharId);
             if (Number(workingchar.charId) === 10) {
             showRewardDiamond('stone');
             }
             */
        }
        if (Number(regionData.gold.farmingStatus) === 5) {
            showRewardCoin('gold');
            //showRewardDiamond('gold');
            var workingchar = $w.GameApp.CharServices.getPlayerCharById(regionData.gold.workingPlayerCharId);
            //console.log(workingchar);
            if (Number(workingchar.charId) === 5) {
                showRewardDiamond('gold');
            }
        }

        _backgroundContainer.addChild(_objectTargetContainer);
    };

    var createPlayerCharAction = function (charId, callback) {
        var _charID = charId;

        var renderChar = function (loader, resources, char) {
            var spineCharCage = new $w.PIXI.Container();
            var spineData = resources['char_' + _charID].spineData;
            // instantiate the spine animation
            var spineChar = new $w.PIXI.spine.Spine(spineData);
            spineChar.skeleton.setToSetupPose();
            spineChar.update(Math.random());
            spineChar.autoUpdate = true;

            // create a container for the spine animation and add the animation to it

            spineCharCage.addChild(spineChar);

            // measure the spine animation and position it inside its container to align it to the origin
            var localRect = spineChar.getLocalBounds();
            spineChar.position.set(-localRect.x, -localRect.y);

            // now we can scale, position and rotate the container as any other display object
            var scale = Math.min(((_renderer.width) * 0.7) / spineCharCage.width, ((_renderer.height) * 0.7) / spineCharCage.height);
            scale = scale / $w.devicePixelRatio;

            /**-- inject scaling **/
            switch (Number(_charID)) {
                case 2:
                    scale = 0.45;
                    break;
                case 3:
                    scale = 0.45;
                    break;
                case 4:
                    scale = 0.4;
                    break;
                case 6:
                    scale = 0.45;
                    break;
                case 8:
                    scale = 1;
                    break;
                case 10:
                    scale = 0.5;
                    break;
                case 11:
                    scale = 0.4;
                    break;
                case 13:
                    scale = 0.35;
                    break;
                case 14:
                    scale = 0.4;
                    break;
                case 17:
                    scale = 0.4;
                    break;
                case 18:
                    scale = 0.4;
                    break;
                default:
                    scale = 0.5;
            }

            //      console.log(_charID, scale);
            spineCharCage.scale.set(scale, scale);

            // once position and scaled, set the animation to play
            spineChar.state.setAnimation(0, 'Action', true);

            spineCharCage.displayGroup = window.GameApp.GameStage.displayOrder.frontLayer;
            callback(spineCharCage);
        };

        //if (!window.PIXI.loader.resources['char_' + _charID]) {
        //	var char = window.GameApp.CharServices.getChar(_charID);
        //	var iUrl = 'animation/characters/' + (String(char.name).toLowerCase()) + '/skeleton.json';

        //	console.log('load farming char from cache ' + charId);
        //	window.PIXI.loader.add('char_' + _charID, iUrl).load(renderChar);
        //} else {
        //	console.log(charId+' load farming char from cache');
        //	renderChar();
        //}


        var char = $w.GameApp.CharServices.getChar(_charID);
        var iUrl = 'animation/characters/' + (String(char.name).toLowerCase()) + '/skeleton.json';

        //var loader = new PIXI.loaders.Loader();
        //loader.add('char_' + _charID, iUrl);
        //loader.load(renderChar);

        if (!$w.PIXI.loader.resources['char_' + char.id]) {
            $w.PIXI.loader.add('char_' + char.id, iUrl).load(function (loader, resources) {
                renderChar(loader, resources, char);
            });
        } else {

            renderChar($w.PIXI.loader, $w.PIXI.loader.resources, char);
        }

        //return spineCharCage;
    };

    var showPlayerCharFarming = function () {
        var regionData = $w.GameApp.IslandBusiness.getRegionData();
        var farmingPosition = {
            atea: {
                wood: {
                    x: 875,
                    y: 1267
                },
                stone: {
                    x: 320,
                    y: 1235
                },
                gold: {
                    x: 950,
                    y: 643
                }
            },
            oidur: {
                wood: {
                    x: 500,
                    y: 1210
                },
                stone: {
                    x: 920,
                    y: 926
                },
                gold: {
                    x: 900,
                    y: 1423
                }
            },
            frusht: {
                wood: {
                    x: 847,
                    y: 871
                },
                stone: {
                    x: 451,
                    y: 1560
                },
                gold: {
                    x: 335,
                    y: 815
                }
            },
            routh: {
                wood: {
                    x: 875,
                    y: 1335
                },
                stone: {
                    x: 547,
                    y: 1515
                },
                gold: {
                    x: 271,
                    y: 1083
                }
            }
        };

        //-- reload - restart data
        _backgroundContainer.removeChild(_woodActionChar);
        _backgroundContainer.removeChild(_stoneActionChar);
        _backgroundContainer.removeChild(_goldActionChar);
        progressBarContainer.destroy();
        //_backgroundContainer.removeChild(progressBarContainer);
        progressBarContainer = new $w.PIXI.Container();
        _backgroundContainer.addChild(progressBarContainer);

        //-- sebelum render char , normalisasikan dulu progress bar sebelumnya
        if ($w.GameApp.GameStage.progressbarEvent.length > 0) {
            for (var i = 0; i < $w.GameApp.GameStage.progressbarEvent.length; i++) {
                $w.removeEventListener('serverdatetick', $w.GameApp.GameStage.progressbarEvent[i]);
                delete $w.GameApp.GameStage.progressbarEvent[i];
            }
            $w.GameApp.GameStage.progressbarEvent = [];
        }

        if (Number(regionData.wood.isWorking) === 1) {
            var wChar = $w.GameApp.CharServices.getPlayerCharById(regionData.wood.workingPlayerCharId);
            _woodActionChar = new $w.PIXI.Container();

            var wCallback = function (wchspine) {
                _woodActionChar.addChild(wchspine);

                //console.log(farmingPosition[String(_activeWorld.name).toLowerCase()].wood.x);
                _woodActionChar.position.x = farmingPosition[String(_activeWorld.name).toLowerCase()].wood.x - (wchspine.width);
                _woodActionChar.position.y = farmingPosition[String(_activeWorld.name).toLowerCase()].wood.y - (wchspine.height);

                //-- posisi progress bar center horizontal di antara char - pas di bawah char
                createProgressBar(_woodActionChar, 'wood');
            };

            if (regionData.wood.iwir) {
                showExploringItem('wood', wCallback);
            } else {
                createPlayerCharAction(wChar.charId, wCallback);
            }

            // add the container to the stage
            _backgroundContainer.addChild(_woodActionChar);
        }

        if (Number(regionData.stone.isWorking) === 1) {
            var sChar = $w.GameApp.CharServices.getPlayerCharById(regionData.stone.workingPlayerCharId);
            _stoneActionChar = new $w.PIXI.Container();
            var sCallback = function (schspine) {
                _stoneActionChar.addChild(schspine);

                _stoneActionChar.position.x = farmingPosition[String(_activeWorld.name).toLowerCase()].stone.x - (schspine.width);
                _stoneActionChar.position.y = farmingPosition[String(_activeWorld.name).toLowerCase()].stone.y - (schspine.height);

                //-- posisi progress bar center horizontal di antara char - pas di bawah char
                createProgressBar(_stoneActionChar, 'stone');
            };


            if (regionData.stone.iwir) {
                showExploringItem('stone', sCallback);
            } else {
                createPlayerCharAction(sChar.charId, sCallback);
            }



            // add the container to the stage
            _backgroundContainer.addChild(_stoneActionChar);
        }

        if (Number(regionData.gold.isWorking) === 1) {
            var gChar = $w.GameApp.CharServices.getPlayerCharById(regionData.gold.workingPlayerCharId);
            _goldActionChar = new $w.PIXI.Container();
            var gCallback = function (gchspine) {
                _goldActionChar.addChild(gchspine);

                _goldActionChar.position.x = farmingPosition[String(_activeWorld.name).toLowerCase()].gold.x - (gchspine.width);
                _goldActionChar.position.y = farmingPosition[String(_activeWorld.name).toLowerCase()].gold.y - (gchspine.height); // kaki si char ada di bawah pohon

                //-- posisi progress bar center horizontal di antara char - pas di bawah char
                createProgressBar(_goldActionChar, 'gold');
            };

            if (regionData.gold.iwir) {
                showExploringItem('gold', gCallback);

            } else {
                createPlayerCharAction(gChar.charId, gCallback);
            }

            // add the container to the stage
            _backgroundContainer.addChild(_goldActionChar);
        }

    };

    var createProgressBar = function (pointedChar, targetName) {
        var fullbar = 150;
        var barWidth = 160;
        var barHeight = 38;
        var percent = 50;
        var output = fullbar * percent / 100;
        var regionData = $w.GameApp.IslandBusiness.getRegionData();
        var container = new $w.PIXI.Container();
        var outerbar, innerbar;

        //-- inject text, make it center vertical-horizontal
        var durationText = String(regionData[targetName].workingSpan).replace('hours', 'HRS');
        var basicText = new $w.PIXI.Text(durationText);
        basicText.x = (barWidth - basicText.width) / 2;
        basicText.y = (barHeight - basicText.height) / 2;

        var onThisAssetLoaded = function (loader, resources) {
            outerbar = new $w.PIXI.Sprite(resources.outerbar.texture);
            innerbar = new $w.PIXI.Sprite(resources.innerbar.texture);

            outerbar.height = barHeight;
            outerbar.width = barWidth;

            innerbar.width = fullbar;
            innerbar.height = 22;

            var outerborderbar = new $w.PIXI.Sprite(resources.outerbarborder.texture);

            var posx = (outerbar.width - innerbar.width) / 2;
            innerbar.position.y = (outerbar.height - innerbar.height) / 2;
            innerbar.position.x = posx;
            innerbar.visible = false;

            //-- create tombol finish now
            var texture = $w.PIXI.Texture.fromImage('asset/img/icons/FinishNow.png');
            var fnBtn = new $w.PIXI.Sprite(texture);
            fnBtn.interactive = true;

            //-- posisi di tengah vertical = middle dari progress bar
            fnBtn.height = 60;
            fnBtn.width = 60;
            fnBtn.position.x = barWidth + 10;
            fnBtn.position.y = (barHeight - fnBtn.height) / 2;

            var onFnBtnClicked = function () {
                $w.GameApp.IslandEnviAnim.finishNowFarmingChar(targetName);
            };
            fnBtn.on('mousedown', onFnBtnClicked);
            fnBtn.on('touchstart', onFnBtnClicked);

            container.addChild(outerbar);
            container.addChild(innerbar);
            container.addChild(basicText);
            container.addChild(outerborderbar);

            container.displayGroup = $w.GameApp.GameStage.displayOrder.frontLayer;
            container.addChild(fnBtn);

            //container.scale.set(1.2, 1.2);

            //-- setelan bar di atas char
            container.position.x = (pointedChar.position.x) + ((pointedChar.width - barWidth) / 2);
            container.position.y = (pointedChar.position.y - container.height);

            progressBarContainer.addChild(container);
            $w.addEventListener('serverdatetick', hitungProgressBar);
            $w.GameApp.GameStage.progressbarEvent.push(hitungProgressBar);
        };
        var assetToLoad = [];
        var xres = $w.PIXI.loader.resources;
        if (!xres['outerbar'] || !xres['outerbar'].texture) {
            delete xres['outerbar'];
            assetToLoad.push({name: 'outerbar', url: 'asset/img/bar-outer.png'});
        }
        if (!xres['innerbar'] || !xres['innerbar'].texture) {
            delete xres['innerbar'];
            assetToLoad.push({name: 'innerbar', url: 'asset/img/bar-inner.png'});
        }
        if (!xres['fnicon'] || !xres['fnicon'].texture) {
            delete xres['fnicon'];
            assetToLoad.push({name: 'fnicon', url: 'asset/img/icons/FinishNow.png'});
        }
        if (!xres['outerbarborder'] || !xres['outerbarborder'].texture) {
            delete xres['outerbarborder'];
            assetToLoad.push({name: 'outerbarborder', url: 'asset/img/bar-border.png'});
        }
        if (assetToLoad.length > 0) {
            $w.PIXI.loader.add(assetToLoad).load(onThisAssetLoaded);
        } else {
            onThisAssetLoaded($w.PIXI.loader, $w.PIXI.loader.resources);
        }
        /*
         var loader = new PIXI.loaders.Loader();
         loader.add('outerbar', 'asset/img/bar-outer.png');
         loader.add('innerbar', 'asset/img/bar-inner.png');
         loader.add('fnicon', 'asset/img/icons/FinishNow.png');
         loader.load(onThisAssetLoaded);
         */

        //-- hitung percentase progress bar
        function hitungProgressBar() {
            var a = Date.parse(regionData[targetName].startWorkingOn);
            var b = Date.parse(regionData[targetName].finishWorkingOn);
            var c = $w.GameApp.dateDiff(a, b);
            var d = $w.GameApp.getTimeRemaining(b);
            var totalfull = c.total;
            var totalcurrent = d.total;

            percent = (totalfull - totalcurrent) / totalfull * 100;
            output = (fullbar - 2) * percent / 100;

            innerbar.width = output;
            innerbar.visible = true;

            //-- jika udah selesai kerja, maka otomatis cek data server lagi
            if (d.total < 0) {
                $w.GameApp.IslandBusiness.fetchRegionData(_activeWorld.id, function () {
                    displayAllAboutChar();
                    $w.removeEventListener('serverdatetick', hitungProgressBar);
                });
            }
            //console.log('progressbar tick');
        }

    };

    var displayAllAboutChar = function () {
        showCharObjectTargetInEnvirontment();
        showCharInEnvirontment();
        showPlayerCharFarming();
    };

    var actionChar = function (_targetName, actionName) {
        if (String(actionName).toLowerCase() === 'none') {
            return;
        }

        // var regionData = $w.GameApp.IslandBusiness.getRegionData();
        var ratingSpeed = {
            slow: 1,
            medium: 2,
            rapid: 3
        };
        var targetName = _targetName;

        /*
         function isCharWorking(charId) {
         if (regionData.wood.workingPlayerCharId == value.id && regionData.wood.isWorking == 1) {
         return true;
         }
         }
         */
        function onAfterSendingRequestToServer() {
            $w.GameApp.GameStage.reloadChar();
        }

        switch (actionName) {
            case 'exploring':
                var regionId = _activeWorld.id;
                var abilityName = 'explorer';
                var availableChars = [];
                var theBestChar = {};

                //-- cari the best char untuk exploring
                var eChars = $w.GameApp.CharServices.getEnviPlayerChar(_activeWorld.id);
                var idx = 0;
                $.each(eChars, function (index, value) {
                    //var targets = value.action.target;
                    //var abilities = value.action.ability;
                    // var isCharWorking = false;

                    var isCharAvailable = $w.GameApp.IslandBusiness.checkAvailabilityChar(value, targetName, abilityName);
                    //-- inject validasi nyawa char
                    var isLifespanEnough = $w.GameApp.IslandEnviAnim.validateIsLifespanCharCanWorking(value.id);
                    if (isCharAvailable && isLifespanEnough) {
                        availableChars.push(value);
                        if (availableChars.length > 1) {
                            var rating1 = Number(ratingSpeed[String(value.speed).toLowerCase()]);
                            var rating2 = Number(ratingSpeed[String(theBestChar.speed).toLowerCase()]);
                            if (rating1 > rating2) {
                                theBestChar = value;
                            }
                        } else {
                            theBestChar = value;
                        }
                    }

                    //-- identifikasi jika char sudah selesai di cek semua
                    idx = index + 1;
                    if (idx >= eChars.length) {
                        $w.GameApp.IslandBusiness.setupFarming(regionId, theBestChar.id, targetName, abilityName, onAfterSendingRequestToServer);
                    }
                });

                break;
            case 'destroying':
                var regionId = _activeWorld.id;
                var abilityName = 'destroyer';
                var availableChars = [];
                var theBestChar = {};

                //console.log(_targetName, actionName);

                //-- cari the best char untuk destroying
                var eChars = $w.GameApp.CharServices.getEnviPlayerChar(_activeWorld.id);
                var idx = 0;
                $.each(eChars, function (index, value) {
                    //var targets = value.action.target;
                    //var abilities = value.action.ability;
                    //var isCharWorking = false;

                    //-- pastikan char yang di pilih bukan yang lagi kerja juga
                    //if (regionData.wood.workingPlayerCharId == value.id
                    //  || regionData.stone.workingPlayerCharId == value.id
                    //  || regionData.gold.workingPlayerCharId == value.id) {
                    //	isCharWorking = true;
                    //}


                    //-- cek target dan ability yang sesuai
                    //if (abilities.indexOf('destroyer') >= 0
                    //	&& targets.indexOf(targetName) >= 0 && !isCharWorking) {
                    //	availableChars.push(value);

                    //	if (availableChars.length > 1) {
                    //		var rating1 = Number(ratingSpeed[String(value.speed).toLowerCase()]);
                    //		var rating2 = Number(ratingSpeed[String(theBestChar.speed).toLowerCase()]);
                    //		if (rating1 > rating2) {
                    //			theBestChar = value;
                    //		}
                    //	} else {
                    //		theBestChar = value;
                    //	}
                    //}


                    var isCharAvailable = window.GameApp.IslandBusiness.checkAvailabilityChar(value, targetName, abilityName);
                    //-- inject validasi nyawa char
                    var isLifespanEnough = $w.GameApp.IslandEnviAnim.validateIsLifespanCharCanWorking(value.id);
                    if (isCharAvailable && isLifespanEnough) {
                        availableChars.push(value);
                        if (availableChars.length > 1) {
                            var rating1 = Number(ratingSpeed[String(value.speed).toLowerCase()]);
                            var rating2 = Number(ratingSpeed[String(theBestChar.speed).toLowerCase()]);
                            if (rating1 > rating2) {
                                theBestChar = value;
                            }
                        } else {
                            theBestChar = value;
                        }
                    }

                    //-- identifikasi jika char sudah selesai di cek semua
                    idx = index + 1;
                    if (idx >= eChars.length) {
                        //-- validasi dulu umur char cukup gak melakukan farming
                        $w.GameApp.IslandBusiness.setupFarming(regionId, theBestChar.id, targetName, abilityName, onAfterSendingRequestToServer);
                    }
                });

                break;
            case 'finishnow':
                $w.GameApp.IslandEnviAnim.finishNowFarmingChar(targetName);
                break;
            case 'collectreward':
                console.log('collect reward');
                break;
        }

    };

    var showExploringItem = function (targetName, callback) {
        var equipm = {};
        switch (targetName) {
            case 'wood':
                equipm = $w.GameApp.IslandServices.getEquipItem(5);
                break;
            case 'stone':
                equipm = $w.GameApp.IslandServices.getEquipItem(7);
                break;
            case 'gold':
                equipm = $w.GameApp.IslandServices.getEquipItem(6);
                break;
        }

        function renderObj(loader, resources) {
            var eobj = new $w.PIXI.Sprite(resources['equipm_' + equipm.id].texture);
            var container1 = new $w.PIXI.Container();

            container1.addChild(eobj);
            container1.scale.set(0.5, 0.5);

            callback(container1);
        }


        if (!$w.PIXI.loader.resources['equipm_' + equipm.id]) {
            $w.PIXI.loader.add('equipm_' + equipm.id, equipm.imageUrl[0]).load(function (loader, resources) {
                renderObj(loader, resources);
            });
        } else {
            renderObj($w.PIXI.loader, $w.PIXI.loader.resources);
        }
    };

    var newDisplayOrder = function () {
        _backgroundContainer.displayList = new $w.PIXI.DisplayList();
        gs.displayOrder = {
            backLayer: new $w.PIXI.DisplayGroup(1, true),
            middleLayer: new $w.PIXI.DisplayGroup(2, false),
            frontLayer: new $w.PIXI.DisplayGroup(3, true),
            topLayer: new $w.PIXI.DisplayGroup(4, true),
            highestLayer: new $w.PIXI.DisplayGroup(5, true)
        };
    };

    var createMiniGameIcon = function (regionId) {
        var locationInMap = (function () {
            var loc = [];

            //-- atea
            loc[0] = {x: 636, y: 1363};

            //-- oidur
            loc[1] = {x: 671, y: 1670};

            //-- frusht
            loc[2] = {x: 333, y: 231};

            //-- routh
            loc[3] = {x: 263, y: 319};

            return loc[regionId - 1];
        })();
        var res = $w.PIXI.loader.resources;
        var wrapper = new $w.PIXI.Container();
        var containerEnergy = new $w.PIXI.Container();
        var assets = [
            {name: 'minigamePlay', url: 'minigame/assets/playme_' + regionId + '.png'},
            {name: 'minigameEnergy', url: 'minigame/assets/energy-playbutton.png'},
            {name: 'minigameFn', url: 'minigame/assets/fn-button.png'},
            {name: 'minigameFillEnergy', url: 'minigame/assets/energy-fill-playbottun.png'}
        ];
        var assetToload = [];
        var renderEnergy = function () {
            var playButton = wrapper.children[0];
            var containerTop = wrapper.children[1];
            var fn = containerTop.children[1];
            var totalEnergy = Number($w.GameApp.MinigameData.totalEnergy);

            if (Number(totalEnergy) === 5) {
                fn.visible = false;
            } else {
                fn.visible = true;
            }

            containerEnergy.removeChildren(0, containerEnergy.children.length);
            for (var i = 0; i < totalEnergy; i++) {
                var textureFill = new $w.PIXI.Sprite($w.PIXI.loader.resources.minigameFillEnergy.texture);
                containerEnergy.addChild(textureFill);
                textureFill.position.y += 10;
                textureFill.position.x = 12 + (i * (textureFill.width + 1.5));
            }
        };
        var onAssetLoaded = function (loader, resources) {
            var texturePlay = (function () {
                var texturePlay = new $w.PIXI.Sprite(resources.minigamePlay.texture);
                texturePlay.interactive = true;
                texturePlay.on('tap', $w.GameApp.IslandEnviAnim.minigame.enterGame);
                texturePlay.on('click', $w.GameApp.IslandEnviAnim.minigame.enterGame);
                return texturePlay;
            })();
            var containerTop = (function () {
                var containerTop = new $w.PIXI.Container();
                var containerBar = (function () {
                    //-- energy
                    var containerBar = new $w.PIXI.Container();
                    var textureBar = (function () {
                        var textureBar = new $w.PIXI.Sprite(resources.minigameEnergy.texture);

                        return textureBar;
                    })();


                    containerBar.addChild(textureBar);
                    containerBar.addChild(containerEnergy);

                    return containerBar;
                })();
                var textureFn = (function () {
                    var textureFn = new $w.PIXI.Sprite(resources.minigameFn.texture);
                    var fnEvent = function () {
                        $w.GameApp.IslandEnviAnim.minigame.fnEnergy(renderEnergy);
                    };
                    textureFn.interactive = true;
                    textureFn.on('tap', fnEvent);
                    textureFn.on('click', fnEvent);

                    textureFn.position.x = containerBar.position.x + containerBar.width + 10;
                    textureFn.position.y = containerBar.position.y + ((containerBar.height - textureFn.height) / 2);

                    return textureFn;
                })();

                containerTop.addChild(containerBar);
                containerTop.addChild(textureFn);

                //containerTop.position.x = texturePlay.position.x + ((texturePlay.width - containerTop.width) / 2);
                containerTop.position.y = texturePlay.position.y - (containerBar.height + 10);

                return containerTop;
            })();
            //texturePlay.name = 'playButton';


            wrapper.addChild(texturePlay);
            wrapper.addChild(containerTop);

            wrapper.position.x = locationInMap.x;
            wrapper.position.y = locationInMap.y + (texturePlay.position.y);

            renderEnergy();
            /*
             var timer = 0;
             var thisTickerEvent = function () {
             timer++;
             if (timer % 5 == 0) {
             totalEnergy += 1;
             if (totalEnergy > 5) {
             totalEnergy = 0;
             }
             renderEnergy();
             }
             };
             $w.addEventListener('serverdatetick', thisTickerEvent);
             $w.GameApp.GameStage.energyEvent.push(thisTickerEvent);
             */
        };

        var playerInfo = $w.izyObject('PlayerInfo').getOne();

        //-- validasi jika region belum terbuka, maka gak ada mini game
        if (Number(playerInfo.currentEnvirontment) < Number(_activeWorld.id)) {
            return;
        }

        //-- reset playme txture
        $w.PIXI.loader.resources['minigamePlay'] = null;
        for (var i = 0; i < assets.length; i++) {
            if (!$w.PIXI.loader.resources[assets[i].name] || !$w.PIXI.loader.resources[assets[i].name].texture) {
                delete $w.PIXI.loader.resources[assets[i].name];
                assetToload.push(assets[i]);
            }
        }

        var initAsset = function () {
            if (assetToload.length > 0) {
                $w.PIXI.loader.add(assetToload).load(onAssetLoaded);
                console.log('download minigame asset');
            } else {
                onAssetLoaded($w.PIXI.loader, $w.PIXI.loader.resources);
                console.log('directly render minigame asset');
            }
        };
        var fetchServerData = function () {
            var req = $w.GameApp.http.post($w.GameApp.serverURL + '/minigame/fetchdata', {regionId: _activeWorld.id});
            req.success(function (res) {
                $w.GameApp.MinigameData = Object(res.MinigameData);
                $w.GameApp.MinigameSettings = Object(res.Settings);
                initAsset();
            });
        };

        fetchServerData();
        newDisplayOrder();
        wrapper.displayGroup = gs.displayOrder.frontLayer;
        _backgroundContainer.addChild(wrapper);
    };

    world.Atea = function (callbackFunction) {
        _decorMapLocations = [
            {id: 1, x: 110, y: 1679, area: 'land', scale: 0.95},
            {id: 2, x: 437, y: 885, area: 'land', scale: 0.75},
            {id: 3, x: 75, y: 598, area: 'land', scale: 0.60},
            {id: 4, x: 421, y: 426, area: 'land', scale: 0.55},
            {id: 5, x: 406, y: 90, area: 'air', scale: 0.90}
        ];
        _backgroundContainer = new $w.PIXI.Container();

        var rendering = function () {
            var spinebg = new $w.PIXI.spine.Spine(_resources.atea.spineData);
            spinebg.skeleton.setToSetupPose();
            spinebg.update(0);
            spinebg.autoUpdate = true;
            spinebg.state.setAnimation(0, _resources.atea.spineData.animations[0].name, true);
            //spinebg.state.timeScale = 0.1;

            _backgroundContainer.addChild(spinebg);

            var localRect = spinebg.getLocalBounds();
            spinebg.position.set(-localRect.x, -localRect.y);

            var scale = Math.min((_renderer.width) / _backgroundContainer.width, (_renderer.height) / _backgroundContainer.height);
            scale = scale / $w.devicePixelRatio;
            _backgroundContainer.scale.set(scale, scale);


            //_backgroundContainer.addChild(_decorContainer);
            _containerStage.addChild(_backgroundContainer);

            /*(function () {
             var iconContainer = new $w.PIXI.Container();
             var showMinigameCb = function () {
             var playicon = new createMiniGameIcon();
             //playicon.position.set(687, 1363);
             playicon.position.set(687, 500);
             playicon.scale.set(scale, scale);
             iconContainer.addChild(playicon);
             };
             var errorCount = 0;
             var maxErrorPermited = 120;
             var sendToServer = function () {
             var req = $w.GameApp.http.post($w.GameApp.serverURL + '/minigame/fetchdata', {regionId: _activeWorld.id});
             req.success(function (res) {
             $w.GameApp.MinigameData = Object(res.MinigameData);
             showMinigameCb();
             });
             req.error(function () {
             errorCount++;
             $w.navigator.notification.alert('Failed to load Mini Game.');
             });
             };
             _backgroundContainer.addChild(iconContainer);
             });*/

            callbackFunction();
        };

        if (!_resources.atea) {
            var iUrl = 'animation/atea/skeleton.json';
            $w.PIXI.loader.add('atea', iUrl).load(rendering);
        } else {
            rendering();
        }

    };
    world.Oidur = function (callbackFunction) {
        _decorMapLocations = [
            {id: 1, x: 337, y: 1667, area: 'land', scale: 0.90},
            {id: 2, x: 18, y: 1354, area: 'land', scale: 0.80},
            {id: 3, x: 106, y: 862, area: 'land', scale: 0.70},
            {id: 4, x: 494, y: 503, area: 'land', scale: 0.60},
            {id: 5, x: 597, y: 66, area: 'air', scale: 0.9}
        ];
        _backgroundContainer = new $w.PIXI.Container();

        var rendering = function () {
            var spinebg = new $w.PIXI.spine.Spine(_resources.oidur.spineData);
            spinebg.skeleton.setToSetupPose();
            spinebg.update(0);
            spinebg.autoUpdate = true;
            spinebg.state.setAnimation(0, _resources.oidur.spineData.animations[0].name, true);
            //spinebg.state.timeScale = 0.1;

            _backgroundContainer.addChild(spinebg);

            var localRect = spinebg.getLocalBounds();
            spinebg.position.set(-localRect.x, -localRect.y);

            var scale = Math.min((_renderer.width) / _backgroundContainer.width, (_renderer.height) / _backgroundContainer.height);
            scale = scale / $w.devicePixelRatio;
            _backgroundContainer.scale.set(scale, scale);


            _backgroundContainer.addChild(_decorContainer);
            _containerStage.addChild(_backgroundContainer);

            createBlur(_backgroundContainer);

            callbackFunction();
        };

        if (!_resources.oidur) {
            var iUrl = 'animation/oidur/skeleton.json';
            $w.PIXI.loader.add('oidur', iUrl).load(rendering);
        } else {
            rendering();
        }

    };
    world.Frusht = function (callbackFunction) {
        _decorMapLocations = [
            {id: 1, x: 675, y: 1767, area: 'land', scale: 0.90},
            {id: 2, x: 62, y: 1169, area: 'land', scale: 0.70},
            {id: 3, x: 454, y: 505, area: 'land', scale: 0.60},
            {id: 4, x: 8, y: 418, area: 'land', scale: 0.55},
            {id: 5, x: 115, y: 114, area: 'air', scale: 0.5}
        ];
        _backgroundContainer = new $w.PIXI.Container();

        var rendering = function () {
            var spinebg = new $w.PIXI.spine.Spine(_resources.frusht.spineData);
            spinebg.skeleton.setToSetupPose();
            spinebg.update(0);
            spinebg.autoUpdate = true;
            spinebg.state.setAnimation(0, _resources.frusht.spineData.animations[0].name, false);
            //spinebg.state.timeScale = 0.1;

            _backgroundContainer.addChild(spinebg);

            var localRect = spinebg.getLocalBounds();
            spinebg.position.set(-localRect.x, -localRect.y);

            var scale = Math.min((_renderer.width) / _backgroundContainer.width, (_renderer.height) / _backgroundContainer.height);
            scale = scale / $w.devicePixelRatio;
            _backgroundContainer.scale.set(scale, scale);


            _backgroundContainer.addChild(_decorContainer);
            _containerStage.addChild(_backgroundContainer);

            createBlur(_backgroundContainer);

            callbackFunction();
        };


        if (!_resources.frusht) {
            var iUrl = 'animation/frusht/skeleton.json';
            $w.PIXI.loader.add('frusht', iUrl).load(rendering);
        } else {
            rendering();
        }
    };
    world.Routh = function (callbackFunction) {
        _decorMapLocations = [
            {id: 1, x: 133, y: 1768, area: 'land', scale: 0.95},
            {id: 2, x: 696, y: 800, area: 'land', scale: 0.65},
            {id: 3, x: 425, y: 578, area: 'land', scale: 0.60},
            {id: 4, x: 66, y: 470, area: 'land', scale: 0.55},
            {id: 5, x: 265, y: 109, area: 'air', scale: 0.90}
        ];
        _backgroundContainer = new $w.PIXI.Container();

        var rendering = function () {
            var spinebg = new $w.PIXI.spine.Spine(_resources.routh.spineData);
            spinebg.skeleton.setToSetupPose();
            spinebg.update(0);
            spinebg.autoUpdate = true;
            spinebg.state.setAnimation(0, _resources.routh.spineData.animations[0].name, true);
            //spinebg.state.timeScale = 0.1;

            _backgroundContainer.addChild(spinebg);

            var localRect = spinebg.getLocalBounds();
            spinebg.position.set(-localRect.x, -localRect.y);

            var scale = Math.min((_renderer.width) / _backgroundContainer.width, (_renderer.height) / _backgroundContainer.height);
            scale = scale / $w.devicePixelRatio;
            _backgroundContainer.scale.set(scale, scale);


            _backgroundContainer.addChild(_decorContainer);
            _containerStage.addChild(_backgroundContainer);

            createBlur(_backgroundContainer);

            callbackFunction();
        };


        if (!_resources.routh) {
            var iUrl = 'animation/routh/skeleton.json';
            $w.PIXI.loader.add('routh', iUrl).load(rendering);
        } else {
            rendering();
        }

    };

    gs.setup = function (containerStage, renderer, AppService) {
        _containerStage = containerStage;
        _renderer = renderer;
        _AppService = AppService;

        _holderContainer = new $w.PIXI.Container();
        _decorContainer = new $w.PIXI.Container();
        _charContainer = new $w.PIXI.Container();
    };
    gs.run = function (name) {
        var dataisland = $w.GameApp.IslandServices.PlayerIsland;

        //-- normalisasi event timer energy
        for (var i = 0; i < $w.GameApp.GameStage.energyEvent.length; i++) {
            $w.removeEventListener('serverdatetick', $w.GameApp.GameStage.energyEvent[i]);
            delete $w.GameApp.GameStage.energyEvent[i];
        }
        $w.GameApp.GameStage.energyEvent = [];

        //-- searching data island yg dituju
        for (var i = 0; i < dataisland.length; i++) {
            if (dataisland[i].name === name) {
                _activeWorld = dataisland[i];
                break;
            }
        }

        if (_backgroundContainer.destroy) {
            _backgroundContainer.destroy();
        }
        world[_activeWorld.name](function () {
            newDisplayOrder();
            _backgroundContainer.addChild(progressBarContainer);
            showDecorInEnvirontment();
            displayAllAboutChar();
            createMiniGameIcon(Number(_activeWorld.id));

            $w.GameApp.GameStage.backgroundContainer = _backgroundContainer;
            $w.dispatchEvent(new CustomEvent('layoutrendered', {bubble: true, cancelable: true}));
        });

        gs.backgroundContainer = _backgroundContainer;
        gs.charContainer = _charContainer;
        gs.renderer = _renderer;
    };
    gs.refreshChar = function () {
        showCharInEnvirontment();
    };
    gs.putDecorItemToEnvirontment = function (decorId, callback) {
        callbackDecor = callback;
        _selectedDecorItem = $w.GameApp.IslandServices.getDecorItem(decorId);
        $w.GameApp.IslandEnviAnim.draggingMode.on();

        showDecorHolder();
    };
    gs.backgroundContainer = _backgroundContainer;
    gs.reloadChar = displayAllAboutChar;
    gs.actionChar = actionChar;
    gs.decorContainer = _decorContainer;
    gs.displayOrder = {
        backLayer: {},
        middleLayer: {},
        frontLayer: {},
        topLayer: {}
    };
    gs.progressbarEvent = [];
    gs.energyEvent = [];
    gs.getActiveWorld = function () {
        return _activeWorld;
    };


    /**
     * for walking char business 
     * */
    gs.charContainer = _charContainer;
    gs.renderer = _renderer;
    /**-- */

    $w.GameApp.GameStage = gs;
})(this);


'use strict';
/**
 * JSON DATA
 * @param {window} $w
 * @returns {undefined}
 */

(function JsonData($w) {
    var jsonData = {
        decoration: [],
        equipment: [],
        island: [],
        characters: [],
        redeem: []
    };
    $w.GameApp.JsonData = jsonData;
})(this);


/**
 * Initialize Data (gak pake fetch masterdata from local)
 * @param {window} $w
 * @returns {undefined}
 */
(function InitializeData($w) {
    var baseurl = $w.GameApp.serverURL;

    function initializeData(cbFn) {
        var jsonData = $w.GameApp.JsonData;

        var assets = [
            {name: "Incubator_1", url: 'animation/incubator1/skeleton.json'},
            {name: "Incubator_2", url: 'animation/incubator2/skeleton.json'},
            {name: "Incubator_3", url: 'animation/incubator3/skeleton.json'},
            {name: "Incubator_4", url: 'animation/incubator4/skeleton.json'},
            {name: "Incubator_5", url: 'animation/incubator5/skeleton.json'},
            {name: "cloudSkeleton", url: 'animation/clouds/skeleton.json'},
            {name: "waveSkeleton", url: 'animation/waves/skeleton.json'},
            {name: "goldEgg", url: 'asset/img/gold-egg.jpg'},
            {name: "silverEgg", url: 'asset/img/silver-egg.png'}
            //{ name: "bgReward", url: 'asset/img/bg-reward.jpg' },
            //{ name: "coin", url: 'asset/img/Coin.png' }

        ];
        var jsonAssets = [
            {name: "json_island", url: baseurl + '/data/island'},
            {name: "json_decoration", url: baseurl + '/data/decoration'},
            {name: "json_equipment", url: baseurl + '/data/equipment'},
            {name: "json_characters", url: baseurl + '/data/characters'},
            {name: "json_redeem", url: baseurl + '/data/redeemmaster'}
        ];



        function fetchPixiAsset() {
            //for (var i = 0; i < jsonData.decoration.length; i++) {
            //  var item = jsonData.decoration[i];
            //  assets.push({ name: 'decorItem-' + item.id, url: item.imageUrl[1] });

            //  if (Number(item.id) === 9) {
            //    assets.push({ name: 'decorItem-' + item.id + '-2', url: item.imageUrl[2] });
            //  }
            //};

            //for (var i = 0; i < jsonData.characters.length; i++) {
            //  var char = jsonData.characters[i];
            //  assets.push({
            //    name: 'char_' + char.id,
            //    url: 'animation/characters/' + (String(char.name).toLowerCase()) + '/skeleton.json'
            //  });
            //};

            $w.GameApp.JsonData = jsonData;
            $w.PIXI.loader.add(assets).load(onPixiAssetLoaded);

            $w.dispatchEvent(new CustomEvent('gamedataready', {bubble: true, cancelable: true}));
        }

        function onJsonLoaded(loader, res) {
            jsonData.decoration = $w.jQuery.parseJSON(res.json_decoration.data).sort($w.sortById);
            jsonData.equipment = $w.jQuery.parseJSON(res.json_equipment.data).sort($w.sortById);
            jsonData.island = $w.jQuery.parseJSON(res.json_island.data).sort($w.sortById);
            jsonData.characters = $w.jQuery.parseJSON(res.json_characters.data).sort($w.sortById);
            jsonData.redeem = $w.jQuery.parseJSON(res.json_redeem.data);

            $w.izyObject('json_decoration').store(jsonData.decoration);
            $w.izyObject('json_equipment').store(jsonData.equipment);
            $w.izyObject('json_island').store(jsonData.island);
            $w.izyObject('json_characters').store(jsonData.characters);
            $w.izyObject('json_redeem').store(jsonData.redeem);

            console.log('fetch masterdata from server');
            fetchPixiAsset();
        }

        function onPixiAssetLoaded(loader, res) {
            if (typeof (cbFn) === 'function') {
                cbFn();
            }
        }

        function validateJsonData() {
            //-- penyesuaian untuk update harga equipment
            /*
             var ver = $w.izyObject('version').getOne();
             if (!ver.value && String(ver.value) !== String($w.GameApp.version)) {
             $w.izyObject('json_equipment').reset();
             }
             $w.izyObject('version').store({id: 1, value: $w.GameApp.version});
             */

            if ($w.isUpdateDb()) {
                return $w.PIXI.loader.add(jsonAssets).load(onJsonLoaded);
            }

            for (var i = 0; i < jsonAssets.length; i++) {
                var dataName = jsonAssets[i].name;
                var data = $w.izyObject(dataName).getOne();
                var name = dataName.replace('json_', '');

                if (data.length > 0) {
                    jsonData[name] = $w.izyObject(dataName).getOne();
                } else {
                    return $w.PIXI.loader.add(jsonAssets).load(onJsonLoaded);
                }
            }

            console.log('fetch masterdata from local');
            fetchPixiAsset();
        }

        validateJsonData();
        //$w.PIXI.loader.add(jsonAssets).load(onJsonLoaded);
    }

    function initializeDataIsland(cbFn) {
        var jsonData = $w.GameApp.JsonData;
        var assets = [
            {name: "enableHolder", url: 'asset/img/island/bulat-01.png'},
            {name: "disableHolder", url: 'asset/img/island/bulat-02.png'},
            {name: "blurbg", url: 'asset/img/island/bg-blur.jpg'},
            {name: "targetGold", url: 'animation/targets/gold/skeleton.json'},
            {name: "targetStone", url: 'animation/targets/stone/skeleton.json'},
            {name: "targetWood", url: 'animation/targets/wood/skeleton.json'},
            {name: "targetCoin", url: 'animation/targets/coin/skeleton.json'},
            {name: "goldEgg", url: 'asset/img/gold-egg.jpg'},
            {name: "silverEgg", url: 'asset/img/silver-egg.png'},
            {name: 'outerbar', url: 'asset/img/bar-outer.png'},
            {name: 'innerbar', url: 'asset/img/bar-inner.png'},
            {name: 'fnicon', url: 'asset/img/icons/FinishNow.png'},
            {name: "locked", url: 'asset/img/island/Locked.png'}

        ];
        var jsonAssets = [
            {name: "json_island", url: baseurl + '/data/island'},
            {name: "json_decoration", url: baseurl + '/data/decoration'},
            {name: "json_equipment", url: baseurl + '/data/equipment'},
            {name: "json_characters", url: baseurl + '/data/characters'},
            {name: "json_redeem", url: baseurl + '/data/redeemmaster'}
        ];



        function fetchPixiAsset() {
            //for (var i = 0; i < jsonData.decoration.length; i++) {
            //  var item = jsonData.decoration[i];
            //  assets.push({ name: 'decorItem-' + item.id, url: item.imageUrl[1] });

            //  if (Number(item.id) === 9) {
            //    assets.push({ name: 'decorItem-' + item.id + '-2', url: item.imageUrl[2] });
            //  }
            //};

            $w.GameApp.JsonData = jsonData;

            var datachar = $w.izyObject('PlayerChars').getAll();
            /*var uchid = [];
             for (var i = 0; i < datachar.length; i++) {
             var char = $w.GameApp.CharServices.getChar(datachar[i].char_id);
             console.log(char);
             if (uchid.indexOf(char) < 0) {
             uchid.push(char);
             }
             }*/

            var charids = [];
            for (var i = 0; i < datachar.length; i++) {
                if (charids.indexOf(Number(datachar[i].char_id)) < 0) {
                    charids.push(Number(datachar[i].char_id));
                }
            }

            for (var i = 0; i < charids.length; i++) {
                //var char = Object(uchid[i]);
                var char = $w.GameApp.CharServices.getChar(charids[i]);
                //console.log('char_' + char.id);
                assets.push({
                    name: 'char_' + char.id,
                    url: 'animation/characters/' + (String(char.name).toLowerCase()) + '/skeleton.json'
                });
            }

            $w.PIXI.loader.add(assets).load(onPixiAssetLoaded);
           
            $w.dispatchEvent(new CustomEvent('gamedataready', {bubble: true, cancelable: true}));
        }

        function onJsonLoaded(loader, res) {
            jsonData.decoration = $w.jQuery.parseJSON(res.json_decoration.data).sort($w.sortById);
            jsonData.equipment = $w.jQuery.parseJSON(res.json_equipment.data).sort($w.sortById);
            jsonData.island = $w.jQuery.parseJSON(res.json_island.data).sort($w.sortById);
            jsonData.characters = $w.jQuery.parseJSON(res.json_characters.data).sort($w.sortById);
            jsonData.redeem = $w.jQuery.parseJSON(res.json_redeem.data);

            $w.izyObject('json_decoration').store(jsonData.decoration);
            $w.izyObject('json_equipment').store(jsonData.equipment);
            $w.izyObject('json_island').store(jsonData.island);
            $w.izyObject('json_characters').store(jsonData.characters);
            $w.izyObject('json_redeem').store(jsonData.redeem);

            console.log('fetch masterdata from server');
            fetchPixiAsset();
        }

        function onPixiAssetLoaded(loader, res) {
            if (typeof (cbFn) === 'function') {
                cbFn();
            }
        }

        function validateJsonData() {
            var isExist = true;
            for (var i = 0; i < jsonAssets.length; i++) {
                var dataName = jsonAssets[i].name;
                var data = $w.izyObject(dataName).getOne();
                var name = dataName.replace('json_', '');

                if (data.length > 0) {
                    jsonData[name] = $w.izyObject(dataName).getOne();
                } else {
                    return $w.PIXI.loader.add(jsonAssets).load(onJsonLoaded);
                }
            }
            console.log('fetch masterdata from local');
            fetchPixiAsset();
        }

        validateJsonData();
    }


    $w.GameApp.InitializeData = initializeData;
    $w.GameApp.InitializeDataIsland = initializeDataIsland;
})(this);
(function (w) {
    'use strict';
    var $ = w.jQuery;
    var localnotif = {};
    var $http = {};
    var notifData = [];
    var $w= w;

    function addNotification(id, nText, nTime) {
        var androidObj = {
            id: id,
            text: nText,
            title: "Hatch Market",
            at: nTime,
            icon: "res://icon.png",
            smallIcon: "res://icon.png",
            badge : 1
        };
        var iosObj = {
            id: id,
            text: nText,
            title: "Hatch Market",
            at: nTime,
            badge :1
        };        
        if ($w.cordova) {
            if(String($w.device.platform).toLowerCase() === 'ios'){
                $w.cordova.plugins.notification.local.schedule(iosObj);
                console.log(iosObj);
            }else{
                $w.cordova.plugins.notification.local.schedule(androidObj);
                console.log(androidObj);
            }
            
        }
        //console.log(obj);
    };
    function isIDExist(id) {
        for (var i = 0; i < notifData.length; i++) {
            if (Number(id) === Number(notifData[i].id)) {
                return true;
            }
        }
        return false;
    }
    function registerAllNotif() {
        $.each(notifData, function (key, value) {
            var notif = Object(value);
            var nTime = new Date(notif.notifTime);
            var id = Number(notif.id);
            addNotification(id, notif.text, nTime);
        });
    };

    function sendRequest(callback) {
        var url = $w.GameApp.serverURL + '/notification';

        $http.post(url, {}).then(function onSuccess(response) {
            notifData = response.data.Notifications;

            callback();
        }, function onFailed(response) {

        }).finally(function onFinally() {


        });
    };

    localnotif.setup = function (http) {
        $http = http;
    };


    localnotif.reload = function () {
        //-- ios ga usah pake local notification notif
        if(!$w.device || String($w.device.platform).toLowerCase() === 'ios'){
            return;
        }
        console.log('reload notif');
        if ($w.cordova) {
            w.cordova.plugins.notification.local.registerPermission(function (granted) {
                console.log('cek permission notif');
                if (granted) {
                    //w.cordova.plugins.notification.local.clearAll(function () {
                    //    w.cordova.plugins.notification.local.cancelAll(function () {
                    //        sendRequest(registerAllNotif);
                    //    });
                    //});
                    sendRequest(registerAllNotif);
                }
            });
        }

    };

    w.GameApp.LocalNotif = localnotif;
})(this);
/**
 * Models
 * @param {window} $w
 */
(function ($w) {
    var http = $w.GameApp.http;
    var $this = {};

    $this.RegionId = 0;
    $this.Helper = {
        data: [],
        saldo: [],
        fetch: function (callback) {
            var xurl = $w.GameApp.serverURL + '/hnm/get-helper';
            var params = {};
            var request = $w.GameApp.http.post(xurl, params);

            $w.GameApp.ionicLoading.show();

            request.success(function (data) {
                $this.Helper.data = data.masterdata;
                $this.Helper.saldo = data.saldo;
                callback();
            });
            request.finally(function () {
                $w.GameApp.ionicLoading.hide();
            });
            request.error(function () {
                $this.Helper.fetch(callback);
            });
        },
        fetchSaldo: function () {

        },
        /**
         * Untuk Mengambil salah satu data helper
         * @param {type} id
         * @returns {object} Helper 
         */
        getById: function (id) {
            var helpers = $this.Helper.data;
            var result = {};
            for (var i = 0; i < helpers.length; i++) {
                if (Number(helpers[i].id) === Number(id)) {
                    return helpers[i];
                }
            }
            return result;
        },
        /**
         * Untuk mengambil saldo dari helper
         * @param {type} id helper
         * @returns {Number} saldo helper
         */
        getSaldo: function (id) {
            var saldo = 0;
            var datasaldo = $this.Helper.saldo;
            var idx = datasaldo.length;
            while (idx--) {
                if (Number(datasaldo[idx].id) === Number(id)) {
                    saldo = Number(datasaldo[idx].saldo);
                    break;
                }
            }
            return saldo;
        },
        buyHelper: function (id, callback) {
            var xurl = $w.GameApp.serverURL + '/hnm/buy-helper';
            var params = {helperId: id};
            var request = $w.GameApp.http.post(xurl, params);

            $w.GameApp.ionicLoading.show();

            request.success(function (data) {
                $this.Helper.data = data.masterdata;
                $this.Helper.saldo = data.saldo;
                $this.Main.playerInfo = data.PlayerInfo;
                callback();
            });
            request.finally(function () {
                $w.GameApp.ionicLoading.hide();
            });
            request.error(function () {

            });
        },
        useHelper: function (id, callback) {
            var xurl = $w.GameApp.serverURL + '/hnm/use-helper';
            var params = {helperId: id, regionId: $this.RegionId};
            var request = $w.GameApp.http.post(xurl, params);

            //$w.GameApp.ionicLoading.show();

            request.success(function (data) {
                $this.Helper.saldo = data.saldo;

                if (typeof callback === 'function') {
                    callback();
                }
            });
            request.finally(function () {
                // $w.GameApp.ionicLoading.hide();
            });
            request.error(function () {
                $this.Helper.useHelper(id, callback);
            });
        }
    };
    $this.Main = (function () {
        var main = {};
        main.sessionId = '';
        main.totalEnergy = 0;
        main.playerInfo = {};
        main.record = {};
        main.startCountdown = 0;
        main.consumeEnergy = function (callback) {
            var regionId = $this.RegionId;
            var xurl = $w.GameApp.serverURL + '/hnm/play';
            var request = $w.GameApp.http.post(xurl, {regionId: regionId});

            $w.GameApp.ionicLoading.show();

            request.success(function (data) {
                $this.Main.playerInfo = data.PlayerInfo;
                $this.Main.totalEnergy = data.MinigameData.totalEnergy;
                $this.Main.sessionId = data.MinigameData.sess;

                //-- countdown energy hnm
                $this.Main.startCountdown = Number(Date.parse(new Date(data.MinigameData.startCountdown)));
                if ($this.Main.totalEnergy === 5) {
                    $this.Main.startCountdown = 0;
                }

                $this.Main.record = data.Record;

                if (typeof callback === 'function') {
                    callback();
                }
            });
            request.finally(function () {
                $w.GameApp.ionicLoading.hide();
            });
            request.error(function () {
                main.consumeEnergy(callback);
            });
        };
        main.fetchServerData = function (callback, noLoader) {
            var xurl = $w.GameApp.serverURL + '/hnm/fetchdata';
            var request = $w.GameApp.http.post(xurl, {regionId: $this.RegionId});

            if (!noLoader) {
                $w.GameApp.ionicLoading.show();
            }
            request.success(function (data) {
                $this.Main.playerInfo = data.PlayerInfo;
                $this.Main.totalEnergy = data.MinigameData.totalEnergy;
                $this.Main.sessionId = data.MinigameData.sess;

                //-- countdown energy hnm
                $this.Main.startCountdown = Number(Date.parse(new Date(data.MinigameData.startCountdown)));
                if ($this.Main.totalEnergy === 5) {
                    $this.Main.startCountdown = 0;
                }

                //-- bind score
                $w.hatchNmatch.Data.chars = data.ScoreAsset;
                $w.hatchNmatch.Data.scores = data.ScoreData;

                //console.log(data);

                if (String(typeof callback) === 'function') {
                    callback(data);
                }
            });
            request.finally(function () {
                $w.GameApp.ionicLoading.hide();
            });
            request.error(function () {
                main.fetchServerData(callback);
            });
        };
        main.refillEnergy = function (callback) {
            var xurl = $w.GameApp.serverURL + '/hnm/refill';
            var request = $w.GameApp.http.post(xurl, {regionId: $this.RegionId});
            $w.GameApp.ionicLoading.show();
            request.success(function (data) {
                $this.Main.playerInfo = data.PlayerInfo;
                $this.Main.totalEnergy = data.MinigameData.totalEnergy;
                $this.Main.sessionId = data.MinigameData.sess;
                
                //-- countdown energy hnm
                $this.Main.startCountdown = Number(Date.parse(new Date(data.MinigameData.startCountdown)));
                if ($this.Main.totalEnergy === 5) {
                    $this.Main.startCountdown = 0;
                }

                if (typeof callback === 'function') {
                    callback(data);
                }
            });
            request.finally(function () {
                $w.GameApp.ionicLoading.hide();
            });
            request.error(function () {
                main.refillEnergy(callback);
            });
        };
        main.exchange = function (charId, callback) {
            var xurl = $w.GameApp.serverURL + '/hnm/exchange';
            var params = {regionId: $this.RegionId, cid: charId};
            var request = $w.GameApp.http.post(xurl, params);
            $w.GameApp.ionicLoading.show();
            request.success(function (data) {
                $w.hatchNmatch.Data.scores = data.ScoreData;

                if (typeof callback === 'function') {
                    callback(data);
                }
            });
            request.finally(function () {
                $w.GameApp.ionicLoading.hide();
            });
            request.error(function () {
                //main.exchange(callback);
            });
        };
        main.moving = function (notasiMove, callback) {
            var xurl = $w.GameApp.serverURL + '/hnm/use-move';
            var params = {regionId: $this.RegionId, notasi: JSON.stringify(notasiMove)};
            var request = $w.GameApp.http.post(xurl, params);

            //$w.GameApp.ionicLoading.show();
            request.success(function (data) {
                $this.Main.record = data.Record;

                if (typeof callback === 'function') {
                    callback();
                }
            });
            request.finally(function () {
                //$w.GameApp.ionicLoading.hide();
            });
            request.error(function () {
                main.moving(notasiMove, callback);
            });
        };
        main.matching = function (charId, arrayIdx, patternBonus, callback) {
            var xurl = $w.GameApp.serverURL + '/hnm/matching';
            var params = {
                regionId: $this.RegionId,
                cid: charId,
                idxs: arrayIdx,
                pbns: patternBonus
            };
            var request = $w.GameApp.http.post(xurl, params);

            //$w.GameApp.ionicLoading.show();
            request.success(function (data) {
                $this.Main.record = data.Record;
                $this.Main.playerInfo = data.PlayerInfo;

                $w.hatchNmatch.Data.scores = data.ScoreData;

                if (typeof callback === 'function') {
                    callback();
                }
            });
            request.finally(function () {
                //$w.GameApp.ionicLoading.hide();
            });
            request.error(function () {
                //main.exchange(callback);
            });
        };
        main.buyMove = function (callback) {
            var xurl = $w.GameApp.serverURL + '/hnm/buy-move';
            var params = {regionId: $this.RegionId};
            var request = $w.GameApp.http.post(xurl, params);

            $w.GameApp.ionicLoading.show();

            request.success(function (data) {
                $this.Main.playerInfo = data.PlayerInfo;
                $this.Main.record = data.Record;

                if (typeof callback === 'function') {
                    callback();
                }
            });
            request.finally(function () {
                $w.GameApp.ionicLoading.hide();
            });
            request.error(function () {
                main.buyMove(callback);
            });
        };
        main.goldenBonus = function (callback) {
            var xurl = $w.GameApp.serverURL + '/hnm/use-goldenhelper';
            var params = {regionId: $this.RegionId};
            var request = $w.GameApp.http.post(xurl, params);

            $w.GameApp.ionicLoading.show();
            request.success(function (data) {
                $this.Main.record = data.Record;

                if (typeof callback === 'function') {
                    callback();
                }
            });
            request.finally(function () {
                $w.GameApp.ionicLoading.hide();
            });
            request.error(function () {
                //main.goldenBonus(callback);
            });
        };

        return main;
    })();
    $this.Score = (function () {
        var score = {};

        score.fetchScore = function (callback, noLoader) {
            var xurl = $w.GameApp.serverURL + '/hnm/fetch-score';
            var params = {};
            var request = $w.GameApp.http.post(xurl, params);

            if (!noLoader) {
                $w.GameApp.ionicLoading.show();
            }
            request.success(function (data) {
                console.log(data);

                if (String(typeof callback) === 'function') {
                    callback();
                }
            });
            request.finally(function () {
                $w.GameApp.ionicLoading.hide();
            });
            request.error(function () {
                score.fetchServerData(callback);
            });
        };

        return score;
    })();

    $w.GameApp.Models = $this;
})(this);
(function (global) {
    'use strict';
    var account = {};
    var $w = global;

    account.data = '';
    account.init = function (callback) {
        global.game.setUp();

        if (!$w.game.isLoggedIn()) {
            $w.game.login();
        }

        //callback
        $w.game.onLoginSucceeded = function (result) {
            var playerDetail = result;
            var pref = global.izyObject('preference').get(1);
            
            pref.connectedAccountId = playerDetail['playerId'];
            $w.izyObject('preference').store(pref);
            $w.GameApp.preference = pref;
            if(typeof callback === 'function'){
                console.log($w.GameApp.preference);
                callback();
            }
            
            console.log('success login to game center', result);
            //alert('onLoginSucceeded: ' + playerDetail['playerId'] + ' ' + playerDetail['playerDisplayName']);
            //console.log(result);
        };

        $w.game.onLoginFailed = function () {
            console.log('failed login to game center');
            if(typeof callback === 'function'){
                callback();
            }
        };
    };

    global.GameApp.Account = account;
})(this);
(function (window) {
    'use strict';
    //window.GameApp.bgm = new Audio('asset/audio/Music_di_Environment_Pasir.mp3');
    //window.GameApp.bgm.play();
    //window.GameApp.bgm.loop = true;
    var $ = window.jQuery;

    var sbgm = null;
    var bgm = {
        android: {
            play: function (bgmId) {
                var bgmUrl = '';
                if (window.plugins && window.plugins.NativeAudio) {
                    if (bgmId === 'main') {
                        bgmUrl = 'asset/audio/Monkey-Island-Band_Looping.mp3';
                        window.plugins.NativeAudio.stop('island');
                        window.plugins.NativeAudio.unload('island');
                    } else {
                        bgmUrl = 'asset/audio/199_loop4_jolly-polly_0018.mp3';
                        window.plugins.NativeAudio.stop('main');
                        window.plugins.NativeAudio.unload('main');
                    }


                    window.plugins.NativeAudio.loop(bgmId, function () {
                        console.log('success loop');
                    }, function onerror() {
                        console.log('am i here ?');
                        //-- jika error maka load bgm music nya
                        window.plugins.NativeAudio.preloadComplex(bgmId, bgmUrl, 1, 1, 0, function (msg) {
                            //-- jika sukses mainkan lah
                            window.plugins.NativeAudio.loop(bgmId);

                        }, function (msg) {
                            console.log('error: ' + msg);
                        });

                    });

                    console.log('playing sound');
                }
            },
            stop: function () {
                if (window.plugins && window.plugins.NativeAudio) {
                    window.plugins.NativeAudio.stop('main');
                    window.plugins.NativeAudio.unload('main');
                }
                console.log('stopBGM');
            }
        },
        ios: {
            play: function (bgmId) {
                var bgmUrl = '';
                if (bgmId === 'main') {
                    bgmUrl = 'asset/audio/Monkey-Island-Band_Looping.mp3';
                } else {
                    bgmUrl = 'asset/audio/199_loop4_jolly-polly_0018.mp3';
                }

                sbgm = new Audio(bgmUrl);
                sbgm.loop = true;
                sbgm.play();
            },
            stop: function () {
                sbgm.pause();
            }
        }
    };

    function loadSound(bgmId) {
        //-- sound bunyi ketika berada di function run / runIsland
        var pref = window.izyObject('preference').get(1);
        if (pref.music === 'on') {
            if (window.device) {
                if (String(window.device.platform).toLowerCase() === 'android') {
                    bgm.android.play(bgmId);
                } else {
                    bgm.ios.play(bgmId);
                }
            }
        }

    }

    window.GameApp.stopBGM = function () {
        if (window.device) {
            if (String(window.device.platform).toLowerCase() === 'android') {
                bgm.android.stop();
            } else {
                bgm.ios.stop();
            }
        }
    };
    window.GameApp.loadSound = loadSound;

    

})(this);

(function (global) {
    'use strict';
    var $w = global;
    var _oneblock = {w: 108, h: 128};
    var isWalking = true;
    var _routes = [{
            stageId: 1,
            path: {
                A: [
                    {x: 2, y: 5, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 6, y: 5, clockwiseDirection: 'down', reverseDirection: 'left'},
                    {x: 6, y: 7, clockwiseDirection: 'left', reverseDirection: 'up'},
                    {x: 2, y: 7, clockwiseDirection: 'up', reverseDirection: 'right'},
                    {x: 2, y: 6, clockwiseDirection: 'down', reverseDirection: 'down'}
                ],
                B: [
                    {x: 2, y: 6, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 4, y: 6, clockwiseDirection: 'right', reverseDirection: 'left'},
                    {x: 7, y: 6, clockwiseDirection: 'left', reverseDirection: 'left'}
                ],
                C: [
                    {x: 4, y: 8, clockwiseDirection: 'down', reverseDirection: 'down'},
                    {x: 4, y: 10, clockwiseDirection: 'right', reverseDirection: 'up'},
                    {x: 7.5, y: 10, clockwiseDirection: 'left', reverseDirection: 'left'}
                ],
                D: [
                    {x: 2.5, y: 10, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 7.5, y: 10, clockwiseDirection: 'left', reverseDirection: 'left'}
                ],
                E: [
                    {x: 4, y: 8, clockwiseDirection: 'down', reverseDirection: 'down'},
                    {x: 4, y: 9, clockwiseDirection: 'down', reverseDirection: 'up'},
                    {x: 4, y: 10, clockwiseDirection: 'left', reverseDirection: 'up'},
                    {x: 2.5, y: 10, clockwiseDirection: 'right', reverseDirection: 'right'}
                ],
                F: [
                    {x: 4, y: 8, clockwiseDirection: 'down', reverseDirection: 'down'},
                    {x: 4, y: 10, clockwiseDirection: 'left', reverseDirection: 'up'},
                    {x: 3, y: 10, clockwiseDirection: 'down', reverseDirection: 'right'},
                    {x: 3, y: 11, clockwiseDirection: 'up', reverseDirection: 'up'}
                ]
                        /*A: [
                         {x: 7, y: 11, clockwiseDirection: 'left', reverseDirection: 'left'},
                         {x: 4, y: 11, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 4, y: 9, clockwiseDirection: 'left', reverseDirection: 'down'},
                         {x: 1, y: 9, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 1, y: 7, clockwiseDirection: 'right', reverseDirection: 'down'},
                         {x: 2, y: 7, clockwiseDirection: 'up', reverseDirection: 'left'},
                         {x: 2, y: 5, clockwiseDirection: 'right', reverseDirection: 'down'},
                         {x: 8, y: 5, clockwiseDirection: 'left', reverseDirection: 'left'}
                         ],
                         B: [
                         {x: 3, y: 5, clockwiseDirection: 'up', reverseDirection: 'up'},
                         {x: 3, y: 4, clockwiseDirection: 'right', reverseDirection: 'down'},
                         {x: 7, y: 4, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 7, y: 6, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 3, y: 6, clockwiseDirection: 'down', reverseDirection: 'right'},
                         {x: 3, y: 8, clockwiseDirection: 'right', reverseDirection: 'up'},
                         {x: 6, y: 8, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 6, y: 10, clockwiseDirection: 'right', reverseDirection: 'up'},
                         {x: 8, y: 10, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 8, y: 13, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 3, y: 13, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 3, y: 10, clockwiseDirection: 'right', reverseDirection: 'down'},
                         {x: 5, y: 10, clockwiseDirection: 'left', reverseDirection: 'left'}
                         ]*/
            }
        }, {
            stageId: 2,
            path: {
                A: [
                    {x: 2.5, y: 11, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 6, y: 11, clockwiseDirection: 'down', reverseDirection: 'left'},
                    {x: 6, y: 13, clockwiseDirection: 'up', reverseDirection: 'up'}
                ],
                B: [
                    {x: 8, y: 11, clockwiseDirection: 'left', reverseDirection: 'left'},
                    {x: 6, y: 11, clockwiseDirection: 'down', reverseDirection: 'right'},
                    {x: 6, y: 13, clockwiseDirection: 'up', reverseDirection: 'up'}
                ],
                C: [
                    {x: 3.5, y: 3, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 7, y: 3, clockwiseDirection: 'down', reverseDirection: 'left'},
                    {x: 7, y: 5, clockwiseDirection: 'left', reverseDirection: 'up'},
                    {x: 3.5, y: 5, clockwiseDirection: 'right', reverseDirection: 'right'}
                ],
                D: [
                    {x: 5.5, y: 8, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 8, y: 8, clockwiseDirection: 'left', reverseDirection: 'left'}
                ],
                E: [
                    {x: 2.5, y: 10, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 4.5, y: 10, clockwiseDirection: 'down', reverseDirection: 'left'},
                    {x: 4.5, y: 11, clockwiseDirection: 'left', reverseDirection: 'up'},
                    {x: 2.5, y: 11, clockwiseDirection: 'right', reverseDirection: 'right'}
                ],
                F: [
                    {x: 2, y: 4, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 3.5, y: 4, clockwiseDirection: 'down', reverseDirection: 'left'},
                    {x: 3.5, y: 5.5, clockwiseDirection: 'right', reverseDirection: 'up'},
                    {x: 4.5, y: 5.5, clockwiseDirection: 'down', reverseDirection: 'left'},
                    {x: 4.5, y: 6, clockwiseDirection: 'right', reverseDirection: 'up'},
                    {x: 5.5, y: 6, clockwiseDirection: 'left', reverseDirection: 'left'}
                ],
                G: [
                    {x: 2, y: 4, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 3.5, y: 4, clockwiseDirection: 'up', reverseDirection: 'left'},
                    {x: 3.5, y: 3, clockwiseDirection: 'right', reverseDirection: 'down'},
                    {x: 7, y: 3, clockwiseDirection: 'left', reverseDirection: 'left'}
                ]
                        /*A: [
                         {x: 4, y: 4, clockwiseDirection: 'up', reverseDirection: 'up'},
                         {x: 4, y: 3, clockwiseDirection: 'right', reverseDirection: 'down'},
                         {x: 7, y: 3, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 7, y: 5, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 3, y: 5, clockwiseDirection: 'down', reverseDirection: 'right'},
                         {x: 3, y: 8, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 1, y: 8, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 1, y: 6, clockwiseDirection: 'right', reverseDirection: 'down'},
                         {x: 2, y: 6, clockwiseDirection: 'left', reverseDirection: 'left'}
                         ],
                         B: [
                         {x: 2, y: 4, clockwiseDirection: 'right', reverseDirection: 'right'},
                         {x: 4, y: 4, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 4, y: 6, clockwiseDirection: 'right', reverseDirection: 'up'},
                         {x: 6, y: 6, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 6, y: 8, clockwiseDirection: 'right', reverseDirection: 'up'},
                         {x: 8, y: 8, clockwiseDirection: 'left', reverseDirection: 'left'}
                         ],
                         C: [
                         {x: 8, y: 8, clockwiseDirection: 'left', reverseDirection: 'left'},
                         {x: 5, y: 8, clockwiseDirection: 'down', reverseDirection: 'right'},
                         {x: 5, y: 12, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 2, y: 12, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 2, y: 10, clockwiseDirection: 'right', reverseDirection: 'down'},
                         {x: 4, y: 10, clockwiseDirection: 'left', reverseDirection: 'left'}
                         ],
                         D: [
                         {x: 1, y: 11, clockwiseDirection: 'right', reverseDirection: 'right'},
                         {x: 8, y: 11, clockwiseDirection: 'left', reverseDirection: 'left'},
                         {x: 6, y: 11, clockwiseDirection: 'down', reverseDirection: 'right'},
                         {x: 6, y: 13, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 3, y: 13, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 3, y: 11, clockwiseDirection: 'left', reverseDirection: 'down'},
                         {x: 1, y: 11, clockwiseDirection: 'right', reverseDirection: 'right'}
                         ]*/
            }

        }, {
            stageId: 3,
            path: {
                A: [
                    {x: 5, y: 6, clockwiseDirection: 'down', reverseDirection: 'down'},
                    {x: 5, y: 12, clockwiseDirection: 'right', reverseDirection: 'up'},
                    {x: 8, y: 12, clockwiseDirection: 'up', reverseDirection: 'left'},
                    {x: 8, y: 11, clockwiseDirection: 'left', reverseDirection: 'down'},
                    {x: 6, y: 11, clockwiseDirection: 'right', reverseDirection: 'right'}
                ],
                B: [
                    {x: 5, y: 6, clockwiseDirection: 'down', reverseDirection: 'down'},
                    {x: 5, y: 12.5, clockwiseDirection: 'left', reverseDirection: 'up'},
                    {x: 4, y: 12.5, clockwiseDirection: 'down', reverseDirection: 'right'},
                    {x: 4, y: 13.5, clockwiseDirection: 'left', reverseDirection: 'up'},
                    {x: 3, y: 13.5, clockwiseDirection: 'right', reverseDirection: 'right'}
                ],
                C: [
                    {x: 5, y: 6, clockwiseDirection: 'down', reverseDirection: 'down'},
                    {x: 5, y: 9.75, clockwiseDirection: 'left', reverseDirection: 'up'},
                    {x: 2.5, y: 9.75, clockwiseDirection: 'right', reverseDirection: 'right'}
                ],
                D: [
                    {x: 2.75, y: 6.75, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 5.75, y: 6.75, clockwiseDirection: 'left', reverseDirection: 'left'}
                ]
                        /*A: [
                         {x: 3, y: 3, clockwiseDirection: 'right', reverseDirection: 'right'},
                         {x: 7, y: 3, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 7, y: 5, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 3, y: 5, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 3, y: 4, clockwiseDirection: 'down', reverseDirection: 'down'}
                         ],
                         B: [
                         {x: 4, y: 9, clockwiseDirection: 'left', reverseDirection: 'left'},
                         {x: 2, y: 9, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 2, y: 6, clockwiseDirection: 'right', reverseDirection: 'down'},
                         {x: 5, y: 6, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 5, y: 11, clockwiseDirection: 'right', reverseDirection: 'up'},
                         {x: 8, y: 11, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 8, y: 13, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 5, y: 13, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 5, y: 12, clockwiseDirection: 'down', reverseDirection: 'down'}
                         ],
                         C: [
                         {x: 1, y: 8, clockwiseDirection: 'right', reverseDirection: 'right'},
                         {x: 4, y: 8, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 4, y: 10, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 1, y: 10, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 1, y: 9, clockwiseDirection: 'down', reverseDirection: 'down'}
                         ],
                         D: [
                         {x: 2, y: 12, clockwiseDirection: 'right', reverseDirection: 'right'},
                         {x: 8, y: 12, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 8, y: 13, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 2, y: 13, clockwiseDirection: 'right', reverseDirection: 'right'}
                         ]*/
            }
        }, {
            stageId: 4,
            path: {
                A: [
                    {x: 2, y: 12, clockwiseDirection: 'up', reverseDirection: 'up'},
                    {x: 2, y: 9, clockwiseDirection: 'right', reverseDirection: 'down'},
                    {x: 5, y: 9, clockwiseDirection: 'up', reverseDirection: 'left'},
                    {x: 5, y: 5, clockwiseDirection: 'right', reverseDirection: 'down'},
                    {x: 8, y: 5, clockwiseDirection: 'left', reverseDirection: 'left'}
                ],
                B: [
                    {x: 3, y: 9, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 5.5, y: 9, clockwiseDirection: 'down', reverseDirection: 'left'},
                    {x: 5.5, y: 12, clockwiseDirection: 'left', reverseDirection: 'up'},
                    {x: 3, y: 12, clockwiseDirection: 'up', reverseDirection: 'right'},
                    {x: 3, y: 10, clockwiseDirection: 'down', reverseDirection: 'down'}
                ],
                C: [
                    {x: 3, y: 8.5, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 6, y: 8.5, clockwiseDirection: 'left', reverseDirection: 'left'}
                ],
                D: [
                    {x: 3, y: 9, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 6, y: 9, clockwiseDirection: 'down', reverseDirection: 'left'},
                    {x: 6, y: 11, clockwiseDirection: 'right', reverseDirection: 'up'},
                    {x: 7, y: 11, clockwiseDirection: 'left', reverseDirection: 'left'}
                ],
                E: [
                    {x: 3, y: 5, clockwiseDirection: 'right', reverseDirection: 'right'},
                    {x: 5, y: 5, clockwiseDirection: 'down', reverseDirection: 'left'},
                    {x: 5, y: 9, clockwiseDirection: 'up', reverseDirection: 'up'}
                ]
                        /*A: [
                         {x: 1, y: 3, clockwiseDirection: 'right', reverseDirection: 'right'},
                         {x: 5, y: 3, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 5, y: 4, clockwiseDirection: 'right', reverseDirection: 'up'},
                         {x: 8, y: 4, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 8, y: 6, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 3, y: 6, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 3, y: 5, clockwiseDirection: 'left', reverseDirection: 'down'},
                         {x: 1, y: 5, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 1, y: 4, clockwiseDirection: 'down', reverseDirection: 'down'}
                         ],
                         B: [
                         {x: 5, y: 6, clockwiseDirection: 'up', reverseDirection: 'up'},
                         {x: 5, y: 5, clockwiseDirection: 'right', reverseDirection: 'down'},
                         {x: 8, y: 5, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 8, y: 7, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 5, y: 7, clockwiseDirection: 'down', reverseDirection: 'right'},
                         {x: 5, y: 9, clockwiseDirection: 'right', reverseDirection: 'up'},
                         {x: 6, y: 9, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 6, y: 12, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 5, y: 12, clockwiseDirection: 'down', reverseDirection: 'right'},
                         {x: 5, y: 13, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 2, y: 13, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 2, y: 9, clockwiseDirection: 'right', reverseDirection: 'down'},
                         {x: 4, y: 9, clockwiseDirection: 'left', reverseDirection: 'left'}
                         ],
                         C: [
                         {x: 3, y: 8, clockwiseDirection: 'right', reverseDirection: 'right'},
                         {x: 6, y: 8, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 6, y: 10, clockwiseDirection: 'right', reverseDirection: 'up'},
                         {x: 7, y: 10, clockwiseDirection: 'down', reverseDirection: 'left'},
                         {x: 7, y: 12, clockwiseDirection: 'left', reverseDirection: 'up'},
                         {x: 3, y: 12, clockwiseDirection: 'up', reverseDirection: 'right'},
                         {x: 3, y: 9, clockwiseDirection: 'down', reverseDirection: 'down'}
                         ]*/
            }
        }];
    var $w = global;
    var $ = $w.jQuery;

    /*var moveDirection2 = [
     {x: 0, y: 3, direction: 'right', destination: {x: 3, y: 3}},
     {x: 3, y: 3, direction: 'down', destination: {x: 3, y: 4}},
     {x: 3, y: 4, direction: 'right', destination: {x: 4, y: 4}},
     {x: 4, y: 4, direction: 'down', destination: {x: 4, y: 7}},
     {x: 4, y: 7, direction: 'right', destination: {x: 8, y: 7}},
     {x: 8, y: 7, direction: 'down', destination: {x: 8, y: 13}},
     {x: 8, y: 13, direction: 'left', destination: {x: 4, y: 13}},
     {x: 4, y: 13, direction: 'up', destination: {x: 4, y: 9}},
     {x: 4, y: 9, direction: 'left', destination: {x: 0, y: 9}},
     {x: 0, y: 9, direction: 'up', destination: {x: 0, y: 3}}
     ];
     var startPosition2 = {x: 0, y: 3, direction: 'left'};
     var currentMove2 = {x: 0, y: 3, direction: 'left'};*/

    var queue = [];
    function setup(charCage, activeWorld, indexCharInWorld) {
        var _setup = this;

        function setRouteDirection() {
            var routeInWorld = {};
            for (var i = 0; i < _routes.length; i++) {
                if (Number(activeWorld.id) === Number(_routes[i].stageId)) {
                    routeInWorld = _routes[i];
                    break;
                }
            }
            ;
            var jumlahRute = Object.keys(routeInWorld.path).length;
            var maxRandom = $w.randomInt(0, jumlahRute - 1);
            var randomIndexRute = $w.randomInt(0, jumlahRute - 1);

            var randomRute = Object.keys(routeInWorld.path)[randomIndexRute];
            var cwd = Boolean($w.randomInt(0, 1));

            _setup.moveDirection = routeInWorld.path[randomRute];
            _setup._isClockWiseDirection = cwd;
            setStartDirection(0);


            //switch (indexCharInWorld) {
            //    case 0:
            //        if (routeInWorld.stageId === 1) {
            //            _setup.moveDirection = routeInWorld.path.A;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(0);
            //        } else if (routeInWorld.stageId === 2) {
            //            _setup.moveDirection = routeInWorld.path.A;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(0);
            //        } else if (routeInWorld.stageId === 3) {
            //            _setup.moveDirection = routeInWorld.path.A;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(0);
            //        } else {
            //            _setup.moveDirection = routeInWorld.path.A;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(0);
            //        }
            //        break;
            //    case 1:
            //        if (routeInWorld.stageId === 1) {
            //            _setup.moveDirection = routeInWorld.path.B;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(0);
            //        } else if (routeInWorld.stageId === 2) {
            //            _setup.moveDirection = routeInWorld.path.B;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(1);
            //        } else if (routeInWorld.stageId === 3) {
            //            _setup.moveDirection = routeInWorld.path.B;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(3);
            //        } else {
            //            _setup.moveDirection = routeInWorld.path.B;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(2);
            //        }
            //        break;
            //    case 2:
            //        if (routeInWorld.stageId === 1) {
            //            _setup.moveDirection = routeInWorld.path.C;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(1);
            //        } else if (routeInWorld.stageId === 2) {
            //            _setup.moveDirection = routeInWorld.path.C;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(1);
            //        } else if (routeInWorld.stageId === 3) {
            //            _setup.moveDirection = routeInWorld.path.C;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(1);
            //        } else {
            //            _setup.moveDirection = routeInWorld.path.C;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(0);
            //        }
            //        break;
            //    case 3:
            //        if (routeInWorld.stageId === 1) {
            //            _setup.moveDirection = routeInWorld.path.D;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(0);
            //        } else if (routeInWorld.stageId === 2) {
            //            _setup.moveDirection = routeInWorld.path.D;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(0);
            //        } else if (routeInWorld.stageId === 3) {
            //            _setup.moveDirection = routeInWorld.path.D;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(0);
            //        } else {
            //            _setup.moveDirection = routeInWorld.path.D;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(2);
            //        }
            //        break;
            //    case 4:
            //        if (routeInWorld.stageId === 1) {
            //            _setup.moveDirection = routeInWorld.path.E;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(1);
            //        } else if (routeInWorld.stageId === 2) {
            //            _setup.moveDirection = routeInWorld.path.E;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(2);
            //        } else if (routeInWorld.stageId === 3) {
            //            _setup.moveDirection = routeInWorld.path.A;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(4);
            //        } else {
            //            _setup.moveDirection = routeInWorld.path.E;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(0);
            //        }
            //        break;
            //    case 5:
            //        if (routeInWorld.stageId === 1) {
            //            _setup.moveDirection = routeInWorld.path.F;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(0);
            //        } else if (routeInWorld.stageId === 2) {
            //            _setup.moveDirection = routeInWorld.path.F;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(5);
            //        } else if (routeInWorld.stageId === 3) {
            //            _setup.moveDirection = routeInWorld.path.B;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(4);
            //        } else {
            //            _setup.moveDirection = routeInWorld.path.A;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(4);
            //        }
            //        break;
            //    case 6:
            //        if (routeInWorld.stageId === 1) {
            //            _setup.moveDirection = routeInWorld.path.A;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(2);
            //        } else if (routeInWorld.stageId === 2) {
            //            _setup.moveDirection = routeInWorld.path.G;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(0);
            //        } else if (routeInWorld.stageId === 3) {
            //            _setup.moveDirection = routeInWorld.path.C;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(2);
            //        } else {
            //            _setup.moveDirection = routeInWorld.path.B;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(4);
            //        }
            //        break;
            //    case 7:
            //        if (routeInWorld.stageId === 1) {
            //            _setup.moveDirection = routeInWorld.path.C;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(2);
            //        } else if (routeInWorld.stageId === 2) {
            //            _setup.moveDirection = routeInWorld.path.A;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(2);
            //        } else if (routeInWorld.stageId === 3) {
            //            _setup.moveDirection = routeInWorld.path.A;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(1);
            //        } else {
            //            _setup.moveDirection = routeInWorld.path.D;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(3);
            //        }
            //        break;
            //    case 8:
            //        if (routeInWorld.stageId === 1) {
            //            _setup.moveDirection = routeInWorld.path.E;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(2);
            //        } else if (routeInWorld.stageId === 2) {
            //            _setup.moveDirection = routeInWorld.path.C;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(3);
            //        } else if (routeInWorld.stageId === 3) {
            //            _setup.moveDirection = routeInWorld.path.B;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(2);
            //        } else {
            //            _setup.moveDirection = routeInWorld.path.E;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(1);
            //        }
            //        break;
            //    case 9:
            //        if (routeInWorld.stageId === 1) {
            //            _setup.moveDirection = routeInWorld.path.F;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(3);
            //        } else if (routeInWorld.stageId === 2) {
            //            _setup.moveDirection = routeInWorld.path.F;
            //            _setup._isClockWiseDirection = false;
            //            setStartDirection(1);
            //        } else if (routeInWorld.stageId === 3) {
            //            _setup.moveDirection = routeInWorld.path.A;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(2);
            //        } else {
            //            _setup.moveDirection = routeInWorld.path.A;
            //            _setup._isClockWiseDirection = true;
            //            setStartDirection(2);
            //        }
            //        break;
            //};
        }
        

        function setStartDirection(number) {
            var tempPos = [],
                    randomNumber = 0;
            number = Math.floor(Math.random() * _setup.moveDirection.length);

            /*randomNumber = Math.floor(Math.random() * _setup.moveDirection.length);
             console.log(randomNumber);
             if (randomNumber === 0) {
             ++randomNumber;
             }
             if (randomNumber === _setup.moveDirection.length - 1) {
             --randomNumber;
             }*/
            //console.log(randomNumber, _setup.moveDirection.length);
            //tempPos = _setup.moveDirection[randomNumber];
            tempPos = _setup.moveDirection[number];
            //console.log(number);
            //console.log(_setup.moveDirection);
            //console.log(charCage.charName, tempPos);
            /*var searching = true;
             var counter = 1;
             do {
             var isExist = false;
             for (var i = 0; i < global.GameApp.reservedArea.length; i++) {
             if (global.GameApp.reservedArea[i].x == tempPos.x && global.GameApp.reservedArea[i].y == tempPos.y) {
             isExist = true;
             }
             }
             
             if (isExist) {
             number = i + counter;
             if (number >= _setup.moveDirection.length) {
             number = 0;
             counter++;
             }
             tempPos = _setup.moveDirection[number];
             } else {
             searching = false;
             }
             } while (searching);*/

            _setup._currentMove = tempPos;
            _setup._startPosition = tempPos;
            _setup._moveIndex = number;

            //console.log(charCage.charName, tempPos, _setup.moveDirection.length);

            _setup._char.position.x = _oneblock.w * _setup._startPosition.x;
            _setup._char.position.y = _oneblock.h * _setup._startPosition.y;

            global.GameApp.reservedArea.push(tempPos);

            _setup._char.moveDirection = _setup.moveDirection;
            _setup._char.startPosition = _setup._startPosition;
            _setup._char.moveIndex = number;
        }
        ;


        this.moveDirection = [];
        this.moveTicker = {};
        this._direction = '';
        this._currentMove = {};
        this._moveIndex = 0;
        this._char = charCage;
        this._activeWorld = activeWorld;
        this._index = indexCharInWorld;
        this._spineChar = this._char.getChildAt(0);
        this._startPosition = {};
        this._isClockWiseDirection = true;

        this.receivedEvent = false;
        this.bindEvent = function () {
            if (_setup.receivedEvent) {
                return;
            }
            var onWalkingCharClicked = function () {
                $w.GameApp.ionicLoading.show();
                if ($w.GameApp.isOpeningCharDetail) {
                    return;
                }
                $w.GameApp.isOpeningCharDetail = true;
                //$w.GameApp.IslandEnviAnim.showDetailActiveChar(this.char.pcid);
                console.log(this);
                $w.GameApp.ionicLoading.hide();
                $w.GameApp.isOpeningCharDetail = false;
            };
            var spineChar = _setup._char.children[0];
            spineChar.interactive = true;
            spineChar.mousedown = onWalkingCharClicked;
            spineChar.touchstart = onWalkingCharClicked;

            //spineChar.on('mousedown', onWalkingCharClicked);
            //spineChar.on('touchstart', ç);
            _setup.receivedEvent = true;
        };


        //this._spineChar.autoUpdate = false;
        this.move = function () {
            var activeAnimName = '';
            function changeDirection() {
                //global.clearInterval(_setup.moveTicker);
                $w.cancelAnimationFrame(_setup.moveTicker);

                function gotoDirection() {
                    var direction = (_setup._isClockWiseDirection) ? _setup._currentMove.clockwiseDirection : _setup._currentMove.reverseDirection;
                    //var localRect = _setup._spineChar.getLocalBounds();
                    var animName = 'Idle';
                    $w.cancelAnimationFrame(_setup.moveTicker);

                    //_setup._spineChar.skeleton.setToSetupPose();
                    //_setup._spineChar.update(0.01666666666667);
                    //_setup._spineChar.position.set(-localRect.x, -localRect.y);

                    var isUpDown = false;
                    switch (direction) {
                        case 'right':
                            //console.log(_setup._char.charObj.name + ' ' + direction, ' right');
                            //_setup._spineChar.state.setAnimation(0, 'Move_Right', false);
                            animName = 'Move_Right';
                            break;
                        case 'left':
                            // _setup._spineChar.state.setAnimation(0, 'Move_Left', false);
                            //console.log(_setup._char.charObj.name + ' ' + direction, ' right');
                            animName = 'Move_Left';
                            break;
                        case 'up':
                            //_setup._spineChar.state.setAnimation(0, 'Move_Left', true);
                            isUpDown = true;
                            break;
                        case 'down':
                            //_setup._spineChar.state.setAnimation(0, 'Move_Right', true);
                            isUpDown = true;
                            break;
                    }
                    

                    //-- jika jalan ke bawah atau keatas maka pilih muka char hadap kiri atau kanan
                    if (isUpDown) {
                        var pos1 = _setup._char.position.x;
                        var central = 1080 / 2;
                        if (pos1 > central) {
                            //_setup._spineChar.state.setAnimation(0, 'Move_Left', true);
                            // console.log(_setup._char.charObj.name + ' ' + direction, ' left');
                            animName = 'Move_Left';
                        } else {
                            //_setup._spineChar.state.setAnimation(0, 'Move_Right', true);
                            // console.log(_setup._char.charObj.name + ' ' + direction, ' right');
                            animName = 'Move_Left';
                        }

                        //if ((_setup._char.position.x + _setup._char.width) > (5 * _setup._char.width)) {
                        //    //_setup._spineChar.state.addAnimation(0, 'Move_Right', true, 0);
                        //    _setup._spineChar.state.setAnimation(0, 'Move_Right', true);
                        //} else {
                        //    // _setup._spineChar.state.addAnimation(0, 'Move_Left', true, 0);
                        //    _setup._spineChar.state.setAnimation(0, 'Move_Left', true);
                        //}
                    }


                    //-- cegah biar jangan berulang kali setup inisiasi animasinya
                    if (animName !== activeAnimName) {
                        _setup._spineChar.skeleton.setToSetupPose();
                        _setup._spineChar.state.setAnimation(0, animName, true);
                        activeAnimName = animName;
                    }


                    _setup._direction = direction;

                    //_setup.moveTicker = global.setInterval(moveToDirection, 200);
                    _setup.moveTicker = requestAnimationFrame(moveToDirection);
                }
                

                //-- play idle

                _setup._spineChar.skeleton.setToSetupPose();
                //_setup._spineChar.update(0.01666666666667);
                //var localRect = _setup._spineChar.getLocalBounds();
                // _setup._spineChar.position.set(-localRect.x, -localRect.y);

                //var a = new PIXI.spine.Spine(data);
                if (activeAnimName !== 'Idle') {
                    _setup._spineChar.state.setAnimation(0, 'Idle', false);
                    activeAnimName = 'Idle';
                    var onAnimComplete = function (entry) {
                        //console.log(_setup._char.charObj.name + ' continue walk after idle');
                        $w.cancelAnimationFrame(_setup.moveTicker);
                        gotoDirection();
                        //isWalking = true;
                    };
                    _setup._spineChar.state.addListener({complete: onAnimComplete});
                }



            }
            

            function moveToDirection() {
                var destination = _setup._currentMove;
                var nextIndex = 0;

                var velocity = Math.random();

                //-- stop running walking process
                if (!isWalking) {
                    //return global.clearInterval(_setup.moveTicker);
                    return cancelAnimationFrame(_setup.moveTicker);
                }
                _setup.moveTicker = requestAnimationFrame(moveToDirection);
                queue.push(_setup.moveTicker);
                //console.log('running walking process');

                switch (_setup._direction) {
                    case 'right':
                        _setup._char.position.x += velocity;
                        break;
                    case 'left':
                        _setup._char.position.x -= velocity;
                        break;
                    case 'up':
                        _setup._char.position.y -= velocity;
                        break;
                    case 'down':
                        _setup._char.position.y += velocity;
                        break;
                }
                

                //-- setelah pergerakan posisi char cek tabrakan gak sama decor
                collisionDetection(_setup._char);

                if (_setup._isClockWiseDirection) {
                    nextIndex = _setup._moveIndex + 1;
                    if (nextIndex > _setup.moveDirection.length - 1) {
                        nextIndex--;
                    }
                } else {
                    nextIndex = _setup._moveIndex - 1;
                    if (nextIndex < 0) {
                        nextIndex++;
                    }
                }
                destination = _setup.moveDirection[nextIndex];

                var destinationX = destination.x * _oneblock.w,
                        destinationY = destination.y * _oneblock.h;

                function nextDirection() {
                    _setup._currentMove = destination;
                    _setup._moveIndex = nextIndex;
                    //cancelAnimationFrame(_setup.moveTicker);
                    if (_setup._moveIndex === _setup.moveDirection.length - 1) {
                        if (_setup._isClockWiseDirection === true) {
                            _setup._isClockWiseDirection = false;
                        } else {
                            _setup._isClockWiseDirection = true;
                        }
                    }
                    if (_setup._moveIndex === 0) {
                        if (_setup._isClockWiseDirection === true) {
                            _setup._isClockWiseDirection = false;
                        } else {
                            _setup._isClockWiseDirection = true;
                        }
                    }

                    //isWalking = false;
                    return changeDirection();
                }
                

                //-- if moving char already at destination
                if (destinationX === _setup._char.position.x && destinationY === _setup._char.position.y) {
                    return nextDirection();
                }

                if (_setup._direction === 'right'
                        && (_setup._char.position.x + _setup._char.width) > (destinationX + _oneblock.w)) {
                    //console.log(_setup._char.charObj.name + ' lost at right');
                    //cancelAnimationFrame(_setup.moveTicker);
                    return nextDirection();
                }
                
                if (_setup._direction === 'left'
                        && _setup._char.position.x < (destinationX + _oneblock.w)) {
                    //console.log(_setup._char.charObj.name + ' lost at left');
                    //cancelAnimationFrame(_setup.moveTicker);
                    return nextDirection();
                }
                
                if (_setup._direction === 'down'
                        && (_setup._char.position.y + _setup._char.height) > (destinationY + _oneblock.h)) {
                    //console.log(_setup._char.charObj.name + ' lost at down');
                    //cancelAnimationFrame(_setup.moveTicker);
                    return nextDirection();
                }
                
                if (_setup._direction === 'up'
                        && (_setup._char.position.y) < (destinationY)) {
                    //console.log(_setup._char.charObj.name + ' lost at up');
                    //cancelAnimationFrame(_setup.moveTicker);
                    return nextDirection();
                }
                

                // _setup.bindEvent();
            }
            

            function collisionDetection(monster) {
                // obj.displayGroup = window.GameApp.GameStage.displayOrder.frontLayer;
                var decorcon = $w.GameApp.GameStage.decorContainer;
                //monster.displayGroup = window.GameApp.GameStage.displayOrder.middleLayer;
                for (var i = 0; i < decorcon.children.length; i++) {
                    var decor = decorcon.getChildAt(i);
                    var isCollision = $w.GameApp.isCollision(monster, decor);

                    if (isCollision) {
                        var posdecor = (decor.position.x + decor.height);
                        var posmonster = (monster.position.x + monster.height);

                        // console.log(posdecor, posmonster);
                        if (posdecor < posmonster) {
                            decor.displayGroup = $w.GameApp.GameStage.displayOrder.frontLayer;
                        }

                    }
                }


            }
            ;

            changeDirection();
        };

        //console.log(window.GameApp.GameStage.backgroundContainer.width);
        setRouteDirection();
        isWalking = true;
        // this.move();
    }
    

    global.GameApp.isCollision = function (r1, r2) {
        //Define the variables we'll need to calculate
        var hit, combinedHalfWidths, combinedHalfHeights, vx, vy;

        //hit will determine whether there's a collision
        hit = false;

        //Find the center points of each sprite
        r1.centerX = r1.x + r1.width / 2;
        r1.centerY = r1.y + r1.height / 2;
        r2.centerX = r2.x + r2.width / 2;
        r2.centerY = r2.y + r2.height / 2;

        //Find the half-widths and half-heights of each sprite
        r1.halfWidth = r1.width / 2;
        r1.halfHeight = r1.height / 2;
        r2.halfWidth = r2.width / 2;
        r2.halfHeight = r2.height / 2;

        //Calculate the distance vector between the sprites
        vx = r1.centerX - r2.centerX;
        vy = r1.centerY - r2.centerY;

        //Figure out the combined half-widths and half-heights
        combinedHalfWidths = r1.halfWidth + r2.halfWidth;
        combinedHalfHeights = r1.halfHeight + r2.halfHeight;

        //Check for a collision on the x axis
        if (Math.abs(vx) < combinedHalfWidths) {

            //A collision might be occuring. Check for a collision on the y axis
            if (Math.abs(vy) < combinedHalfHeights) {

                //There's definitely a collision happening
                hit = true;
            } else {

                //There's no collision on the y axis
                hit = false;
            }
        } else {

            //There's no collision on the x axis
            hit = false;
        }

        //`hit` will be either `true` or `false`
        return hit;

    };
    global.GameApp.StopWalkingProcess = function () {
        isWalking = false;
        global.GameApp.currentWalking = null;

        $.each(queue, function (k, v) {
            cancelAnimationFrame(v);

            if (k + 1 === queue.length) {
                queue = [];
            }
        });
    };
    global.GameApp.ContinueWalking = isWalking;
    global.GameApp.Walking = setup;
    global.GameApp.reservedArea = []; //-- must be reset every open new envi/world
})(this);
'use strict';
(function ($w) {
    var ng = $w.angular;
    var $ = $w.jQuery;
    var io = $w.io;


    function ChatCtrl(scope, $ionicPopup, EggService) {
        scope.chat = (function () {
            var self = {};
            self.history = [];
            self.eggcodeFilter = function (ctext) {
                var output = ctext;
                var text = String(ctext);
                var arr = text.split(' ');
                for (var j = 0; j < arr.length; j++) {
                    var chars = arr[j];
                    if (chars.toString().substring(0, 1) === '#') {
                        var eggcode = chars.toString().substring(1);
                        if (eggcode.length === 8) {
                            var result = '<span class="eggcode energized" ng-click="checkCode(\'' + eggcode + '\')">' + eggcode + '</span>';
                            output = String(ctext).replace(arr[j], result);
                        }
                    }
                }
                return output;
            };
            self.transformEggcode = function () {
                for (var i = 0; i < scope.chat.history.length; i++) {
                    var chat = scope.chat.history[i];

                    chat.ctext = self.eggcodeFilter(chat.ctext);
                }
                $('span.eggcode').click(function () {
                    var $this = $(this);
                    alert($this.html());
                });
            };
            self.isHaveNewMessage = true;
            return self;
        })();

        scope.form = {};
        scope.rtc = (function () {
            var rtc = {};

            rtc.pid = 0;
            rtc.socket = {};
            rtc.init = function () {
                if (!io) {
                    //return rtc.init();
                    return false;
                }
                var uri = (function () {
                    var s = 'http://207.46.234.140:8080';
                    /*if (!$w.cordova) {
                        s = 'http://localhost:8080';
                    }*/
                    return s;
                })();
                var pid = $w.GameApp.sessid.toString().split('-')[0];
                var tquery = 'pid=' + pid + '&cuser=' + $w.GameApp.rootScope.playerInfo.playerId;

                rtc.socket = io.connect(uri, {query: tquery});
                rtc.socket.on('message', function (msg) {
                    var chat = Object(msg);
                    chat.ctext = scope.chat.eggcodeFilter(chat.ctext);
                    scope.chat.history.unshift(chat);

                    if (!scope.sliding.isShow) {
                        scope.chat.isHaveNewMessage = true;
                    }
                });
                rtc.socket.on('history', function (data) {
                    if (scope.chat.history.length === 0) {
                        scope.chat.history = data;

                        scope.chat.transformEggcode();
                    }

                });

                rtc.pid = pid;

                $w.dispatchEvent(new CustomEvent('rtcready', {bubble: true, cancelable: true}));
            };

            return rtc;
        })();
        scope.sliding = (function () {
            var sliding = {};
            sliding.isShow = false;
            sliding.show = function () {
                $('#side-chat').css({'left': '0'});
                $('#menu-backdrop').addClass('active');
                sliding.isShow = true;
                scope.chat.isHaveNewMessage = false;
            };
            sliding.hide = function () {
                var lebar = $('#chat-wrapper').width();
                $('#side-chat').css({'left': '-' + lebar + 'px'});
                $('#menu-backdrop').removeClass('active');
                sliding.isShow = false;
            };
            sliding.toggle = function () {
                if (sliding.isShow) {
                    sliding.hide();
                } else {
                    sliding.show();
                }
            };
            return sliding;
        })();
        scope.submitChat = function () {
            if (!scope.form.text) {
                return;
            }
            var chat = {
                pid: scope.rtc.pid,
                cuser: $w.GameApp.rootScope.playerInfo.playerId,
                ctext: scope.form.text
            };
            scope.form.text = null;
            scope.rtc.socket.emit('message', chat);
        };
        scope.checkCode = function (code) {
            var onSuccess = function () {
                var nextUrl = 'app.html?eggcode=' + code;
                $w.GameApp.ionicLoading.hide();
                $ionicPopup.confirm({
                    title: 'Confirmation',
                    template: 'Are you sure want to use ' + code + ' ?'
                }).then(function (res) {
                    if (res) {
                        $w.location = nextUrl;
                    }
                });
            };
            var onFail = function () {

            };
            scope.sliding.hide();
            EggService.validateCodeOnServer(code, onSuccess, onFail);
        };

        $w.addEventListener('layoutrendered', function () {
            scope.rtc.init();
            scope.sliding.hide();
            $('#menu-backdrop').click(scope.sliding.hide);
            $w.setTimeout(function () {
                $('#side-chat').css({'opacity': 1, 'height': $w.innerHeight + 'px'});

                var sisa = Number($w.innerHeight) - Number($('#chat-form').height());

                $('#chat-history').css({'height': (sisa - 10) + 'px'});

            }, 2000);
        });

        $w.GameApp.RTC = scope.rtc;
    }

    ng.module('gamesapp').directive('compile', ['$compile', function ($compile) {
            return function (scope, element, attrs) {
                scope.$watch(
                        function (scope) {
                            // watch the 'compile' expression for changes
                            return scope.$eval(attrs.compile);
                        },
                        function (value) {
                            // when the 'compile' expression changes
                            // assign it into the current DOM
                            element.html(value);

                            // compile the new DOM and link it to the current
                            // scope.
                            // NOTE: we only compile .childNodes so that
                            // we don't get into infinite loop compiling ourselves
                            $compile(element.contents())(scope);
                        }
                );
            };
        }]);
    ng.module('gamesapp').controller('ChatCtrl', ['$scope', '$ionicPopup', 'EggService', ChatCtrl]);
})(this);



/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

(function ($w) {
    var mp = {};
    var locationInMap = function (regionId) {
        var loc = [];

        //-- atea
        loc[0] = {x: 667, y: 723, scale: 0.6};

        //-- oidur
        loc[1] = {x: 389, y: 616, scale: 0.6};

        //-- frusht
        loc[2] = {x: 573, y: 1316, scale: 0.6};

        //-- routh
        loc[3] = {x: 471, y: 839, scale: 0.6};

        return loc[regionId - 1];
    };
    var actionInfo = (function () {
        var action = {};
        action.isCanBuild = true;
        action.isCanClaim = false;
        action.phase = 'Masterpiece <i class="ion-ios-star"></i> <i class="ion-ios-star-outline"></i> <i class="ion-ios-star-outline"></i>';
        action.infoText = 'Build 0/10 done in 00:00:00';
        action.buildActionName = 'Build';
        action.availableAction = 'build';
        return action;
    })();
    var ionicPopup = {};

    mp.init = function () {
        var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
        var playerInfo = $w.izyObject('PlayerInfo').getOne();
        if (Number(playerInfo.currentEnvirontment) >= Number(mpdata.id)) {
            mp.loadAsset();
        }
    };
    mp.loadAsset = function () {
        var res = $w.PIXI.loader.resources;
        var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
        var assets = [{name: 'borderProgress', url: 'asset/img/bar-border.png'},
            {name: 'outerbar', url: 'asset/img/bar-outer.png'},
            {name: 'outerbarborder', url: 'asset/img/bar-border.png'},
            {name: 'innerbar', url: 'asset/img/bar-inner.png'},
            {name: 'fnicon', url: 'asset/img/icons/FinishNow.png'},
            {name: 'starFill', url: 'masterpiece/icon-star-filled.png'},
            {name: 'starOutline', url: 'masterpiece/icon-star-empty.png'}
        ];
        var assetsToLoad = [];

        //-- asset tapak
        assets.push(mp.getMasterpiceName(Number(mpdata.lvm)));

        for (var i = 0; i < assets.length; i++) {
            if (!res[assets[i].name] || !res[assets[i].name].texture) {
                delete res[assets[i].name];
                assetsToLoad.push(assets[i]);
            }
        }

        //-- asset char
        for (var i = 0; i < mpdata.pcids.length; i++) {
            var pchar = $w.GameApp.CharServices.getPlayerCharById(mpdata.pcids[i]);
            var char = $w.GameApp.CharServices.getChar(pchar.charId);
            var obj = {
                name: 'char_' + char.id,
                url: 'animation/characters/' + (String(char.name).toLowerCase()) + '/skeleton.json'
            };

            if (!res[obj.name]) {
                assetsToLoad.push(obj);
            }

        }

        if (assetsToLoad.length > 0) {
            $w.PIXI.loader.add(assetsToLoad).load(mp.render);
        } else {
            mp.render($w.PIXI.loader, $w.PIXI.loader.resources);
        }
    };
    mp.render = function (loader, res) {
        var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
        var pos = locationInMap(mpdata.id);
        var mainContainer = new $w.PIXI.Container();
        var txMasterName = (function () {
            var o = mp.getMasterpiceName(Number(mpdata.lvm));

            return o.name;
        })();
        var sprTapak = (function () {
            var spr = new $w.PIXI.Sprite(res[txMasterName].texture);
            spr.scale.set(pos.scale, pos.scale);
            return spr;
        })();
        var charContainer = (function (parentCon) {
            var con = new $w.PIXI.Container();
            var createSpineObj = function (_charID) {
                var spineCharCage = new $w.PIXI.Container();
                var spineData = res['char_' + _charID].spineData;
                var spineChar = new $w.PIXI.spine.Spine(spineData);
                var scale = mp.getSpineCharScale(_charID) - 0.15;
                spineChar.skeleton.setToSetupPose();
                spineChar.update(Math.random());
                spineChar.autoUpdate = true;
                spineCharCage.addChild(spineChar);
                spineCharCage.scale.set(scale, scale);

                // once position and scaled, set the animation to play
                spineChar.state.setAnimation(0, 'Action', true);

                return spineCharCage;
            };
            var lastposxchar = 0;
            for (var i = 0; i < mpdata.pcids.length; i++) {
                var pchar = $w.GameApp.CharServices.getPlayerCharById(mpdata.pcids[i]);
                var spineCharObj = createSpineObj(pchar.charId);
                spineCharObj.position.x = lastposxchar;
                con.addChild(spineCharObj);
                lastposxchar = spineCharObj.position.x + spineCharObj.width;
            }

            con.position.x = (con.position.x + parentCon.width - con.width) / 2;
            con.position.y = parentCon.position.y + parentCon.height - 30;

            return con;
        })(sprTapak);
        var infoBar = (function (parentCon) {
            var conInfo = new $w.PIXI.Container();
            var bintang = (function () {
                var bcon = new $w.PIXI.Container();
                var lvphase = mp.getMasterpiecePhase(Number(mpdata.lvm));
                var starOutline = 3 - lvphase;
                var starFill = lvphase;
                var lastxpos = 0;
                var padding = 2;
                for (var i = 0; i < starFill; i++) {
                    var spr = new $w.PIXI.Sprite(res.starFill.texture);
                    spr.position.x = (spr.width * i) + padding;
                    bcon.addChild(spr);
                    lastxpos = spr.position.x + spr.width;
                }
                for (var j = 0; j < starOutline; j++) {
                    var spr = new $w.PIXI.Sprite(res.starOutline.texture);
                    spr.position.x = lastxpos + padding + (spr.width * j);
                    bcon.addChild(spr);
                }

                bcon.scale.set(0.5, 0.5);
                return bcon;
            })();
            var text1 = (function (sibling) {
                var tlv = mp.getLevelGauge(mpdata.lvm);
                var tobj = new $w.PIXI.Text(tlv, {
                    fontFamily: 'Quicksand-Bold', fontSize: '30px', fill: '#000', align: 'center', fontWeight: 'normal'
                });
                tobj.position.x = sibling.position.x + sibling.width + 2;
                tobj.position.y = (sibling.position.y + sibling.height - tobj.height) / 2;
                return tobj;
            })(bintang);
            conInfo.addChild(bintang);
            conInfo.addChild(text1);

            conInfo.position.x = (parentCon.position.x + parentCon.width - conInfo.width) / 2;
            return conInfo;
        })(sprTapak);
        var progressBar = (function (sibling) {
            var progressBarContainer = new $w.PIXI.Container();
            var ibm = Number(mpdata.ibm);

            if (ibm === 0) {
                return progressBarContainer;
            }

            var fullbar = 150;
            var barWidth = 160;
            var barHeight = 38;
            var percent = 50;
            var output = fullbar * percent / 100;
            var container = new $w.PIXI.Container();
            var outerbar, innerbar;

            //-- inject text, make it center vertical-horizontal
            var durationText = String(mpdata.bdm).toUpperCase();
            var basicText = new $w.PIXI.Text(durationText);

            basicText.x = (barWidth - basicText.width) / 2;
            basicText.y = (barHeight - basicText.height) / 2;

            //-- hitung percentase progress bar
            function hitungProgressBar() {
                var a = Date.parse(mpdata.sbm);
                var b = Date.parse(mpdata.fbm);
                var c = $w.GameApp.dateDiff(a, b);
                var d = $w.GameApp.getTimeRemaining(b);
                var totalfull = c.total;
                var totalcurrent = d.total;

                percent = (totalfull - totalcurrent) / totalfull * 100;
                output = (fullbar - 2) * percent / 100;

                innerbar.width = output;
                innerbar.visible = true;

                //-- jika udah selesai kerja, maka otomatis cek data server lagi
                if (d.total < 0) {
                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        $w.GameApp.IslandBusiness.fetchRegionData(mpdata.id, function () {
                            $w.GameApp.GameStage.reloadChar();
                            mp.scope.closeMenu();
                            mp.init();
                        });
                    });
                }
            }

            var onThisAssetLoaded = function (loader, resources) {
                outerbar = new $w.PIXI.Sprite(resources.outerbar.texture);
                innerbar = new $w.PIXI.Sprite(resources.innerbar.texture);

                outerbar.height = barHeight;
                outerbar.width = barWidth;

                innerbar.width = fullbar;
                innerbar.height = 22;

                var outerborderbar = new $w.PIXI.Sprite(resources.outerbarborder.texture);

                var posx = (outerbar.width - innerbar.width) / 2;
                innerbar.position.y = (outerbar.height - innerbar.height) / 2;
                innerbar.position.x = posx;
                innerbar.visible = false;

                var borderbar = new $w.PIXI.Sprite(resources.borderProgress.texture);
                borderbar.height = barHeight;

                //-- create tombol finish now
                var texture = $w.PIXI.Texture.fromImage('asset/img/icons/FinishNow.png');
                var fnBtn = new $w.PIXI.Sprite(texture);
                fnBtn.interactive = true;

                //-- posisi di tengah vertical = middle dari progress bar
                fnBtn.height = 60;
                fnBtn.width = 60;
                fnBtn.position.x = barWidth + 10;
                fnBtn.position.y = (barHeight - fnBtn.height) / 2;

                var onFnBtnClicked = function () {
                    mp.services.finishnow();
                };
                fnBtn.on('mousedown', onFnBtnClicked);
                fnBtn.on('touchstart', onFnBtnClicked);

                container.addChild(outerbar);
                container.addChild(innerbar);
                container.addChild(borderbar);
                container.addChild(basicText);
                container.addChild(outerborderbar);

                container.displayGroup = $w.GameApp.GameStage.displayOrder.frontLayer;
                container.addChild(fnBtn);

                //container.scale.set(1.2, 1.2);

                //-- setelan bar di atas char
                //container.position.x = (pointedChar.position.x) + ((pointedChar.width - barWidth) / 2);
                //container.position.y = (pointedChar.position.y - container.height);

                progressBarContainer.addChild(container);

                progressBarContainer.position.x = sibling.position.x + ((sibling.width - progressBarContainer.width) / 2);
                progressBarContainer.position.y = sibling.position.y + sibling.height + 10;

                $w.addEventListener('serverdatetick', hitungProgressBar);
                $w.GameApp.GameStage.progressbarEvent.push(hitungProgressBar);
            };

            onThisAssetLoaded($w.PIXI.loader, $w.PIXI.loader.resources);
            return progressBarContainer;
        })(infoBar);

        mainContainer.addChild(sprTapak);
        mainContainer.addChild(charContainer);
        mainContainer.addChild(infoBar);
        mainContainer.addChild(progressBar);
        mainContainer.position.set(pos.x, pos.y);
        mainContainer.name = 'masterpiece';

        var parentContainer = $w.GameApp.GameStage.backgroundContainer;
        for (var i = 0; i < parentContainer.children.length; i++) {
            var cont = parentContainer.children[i];
            if (cont.name === 'masterpiece') {
                parentContainer.removeChild(cont);
                if (cont && cont.destroy) {
                    cont.destroy();
                }
            }
        }
        //-- sebelum di render hapus dulu yang sebelunya
        parentContainer.addChild(mainContainer);
    };
    mp.getMasterpiceName = function (lvm) {
        var obj = {name: 'masterpiece', url: ''};

        if (lvm === 0) {
            obj.name = 'masterpiece_0';
            obj.url = 'masterpiece/n.png';
        }

        if (lvm > 0 && lvm <= 4) {
            obj.name = 'masterpiece_a1';
            obj.url = 'masterpiece/a-1.png';
        }

        if (lvm > 4 && lvm <= 9) {
            obj.name = 'masterpiece_a2';
            obj.url = 'masterpiece/a-2.png';
        }

        if (lvm === 10) {
            obj.name = 'masterpiece_a3';
            obj.url = 'masterpiece/a-3.png';
        }

        if (lvm > 10 && lvm <= 14) {
            obj.name = 'masterpiece_b1';
            obj.url = 'masterpiece/b-1.png';
        }

        if (lvm > 14 && lvm <= 19) {
            obj.name = 'masterpiece_b2';
            obj.url = 'masterpiece/b-2.png';
        }

        if (lvm === 20) {
            obj.name = 'masterpiece_b3';
            obj.url = 'masterpiece/b-3.png';
        }

        if (lvm > 20 && lvm <= 24) {
            obj.name = 'masterpiece_c1';
            obj.url = 'masterpiece/c-1.png';
        }

        if (lvm > 24 && lvm <= 29) {
            obj.name = 'masterpiece_b2';
            obj.url = 'masterpiece/b-2.png';
        }
        if (lvm === 30) {
            obj.name = 'masterpiece_b3';
            obj.url = 'masterpiece/b-3.png';
        }

        return obj;
    };
    mp.getSpineCharScale = function (_charID) {
        var scale = 1;
        /**-- inject scaling **/
        switch (Number(_charID)) {
            case 2:
                scale = 0.45;
                break;
            case 3:
                scale = 0.45;
                break;
            case 4:
                scale = 0.4;
                break;
            case 6:
                scale = 0.45;
                break;
            case 8:
                scale = 1;
                break;
            case 10:
                scale = 0.5;
                break;
            case 11:
                scale = 0.4;
                break;
            case 13:
                scale = 0.35;
                break;
            case 14:
                scale = 0.4;
                break;
            case 17:
                scale = 0.4;
                break;
            case 18:
                scale = 0.4;
                break;
            default:
                scale = 0.5;
        }
        return scale;
    };
    mp.getMasterpiecePhase = function (level) {
        var lv = Number(level);
        if (lv >= 0 && lv <= 10) {
            return 1;
        }
        if (lv > 10 && lv <= 20) {
            return 2;
        }
        if (lv > 20 && lv <= 30) {
            return 3;
        }
        return 3;
    };
    mp.getLevelGauge = function (lv) {
        var level = Number(lv);
        if (level >= 10) {
            if (level % 10 === 0) {
                return '10/10';
            } else {
                return (level % 10) + '/10';
            }
        } else {
            return (level % 10) + '/10';
        }
    };
    mp.services = (function () {
        var serv = {};
        serv.build = function () {
            var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
            var cRi = Number(mpdata.id);
            var charInSelectedEnvi = $w.GameApp.CharServices.getEnviPlayerChar(cRi);
            var requiredChar = (function () {
                var rchar = 1;
                if (mpdata.lvm >= 10) {
                    rchar = 2;
                }
                if (mpdata.lvm >= 20) {
                    rchar = 3;
                }
                return rchar;
            })();
            var scopeEnvi = mp.scope;
            var selectedChars = [];
            var createCountdownLifespan = function () {
                var cData = scopeEnvi.enableToInject;

                for (var i = 0; i < cData.length; i++) {
                    var countdown = $w.GameApp.getTimeRemaining(cData[i].lifeEnd);
                    var countdownText = '';

                    if (!cData[i].lifeEnd) {
                        continue;
                    }
                    countdownText = ('0' + countdown.days).slice(-2) + ' days ' + ('0' + countdown.hours).slice(-2) + ':' + ('0' + countdown.minutes).slice(-2) + ':' + ('0' + countdown.seconds).slice(-2);
                    cData[i].lifespanCountdownText = countdownText;
                }
            };
            var bindingData = function () {
                var cdata = charInSelectedEnvi;
                var workingChars = (function () {
                    var regionData = $w.GameApp.IslandBusiness.getRegionData();
                    var chars = [];
                    for (var tname in regionData) {
                        var fms = Number(regionData[tname].farmingStatus);
                        if (fms === 2 || fms === 4) {
                            var tpcid = Number(regionData[tname].workingPlayerCharId);
                            chars.push(tpcid);
                        }
                    }
                    return chars;
                })();
                scopeEnvi.enableToInject = [];

                for (var i = 0; i < cdata.length; i++) {
                    var char = cdata[i];
                    var strduration = (function () {
                        var str = '2 hours';
                        if (mpdata.lvm >= 10) {
                            str = '4 hours';
                        }
                        if (mpdata.lvm >= 20) {
                            str = '6 hours';
                        }
                        return str;
                    })();
                    var isCharCanWork = $w.GameApp.IslandEnviAnim.validateIsLifespanCharCanWorking(char.id, strduration);
                    var iscanChoose = (selectedChars.indexOf(Number(char.id)) < 0) ? true : false;
                    var ischarfreeWorking = (workingChars.indexOf(Number(char.id)) < 0) ? true : false;
                    if (isCharCanWork && iscanChoose && ischarfreeWorking) {
                        scopeEnvi.enableToInject.push(char);
                    }

                }

                $w.removeEventListener('serverdatetick', createCountdownLifespan);
                $w.addEventListener('serverdatetick', createCountdownLifespan);
            };

            var execBuild = function (chars) {
                var xurl = $w.GameApp.serverURL + '/masterpiece/build';
                var params = {
                    regionId: Number(mpdata.id),
                    pcids: chars
                };
                var request = $w.GameApp.http.post(xurl, params);

                $w.GameApp.ionicLoading.show();
                request.success(function (data) {
                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        $w.GameApp.GameStage.reloadChar();
                        $w.GameApp.IslandBusiness.fetchRegionData(mpdata.id, function () {
                            mp.init();
                        });
                    });
                });
                request.finally(function () {
                    $w.GameApp.ionicLoading.hide();
                });
                request.error(function () {
                    $w.GameApp.ionicLoading.hide();
                });

            };

            scopeEnvi.changeIsland = function () {
                return false;
            };
            scopeEnvi.selectedIsland = $w.GameApp.IslandServices.getIsland(cRi);
            scopeEnvi.chooseChar = function (char) {
                if (!char.id || selectedChars.indexOf(Number(char.id)) >= 0) {
                    return false;
                }

                selectedChars.push(Number(char.id));

                var execute = function () {
                    var temp = [];
                    for (var i = 0; i < selectedChars.length; i++) {
                        temp.push(selectedChars[i]);
                        if (temp.length === requiredChar) {
                            break;
                        }
                    }
                    selectedChars = temp;
                    var strnames = (function () {
                        var names = [];
                        for (var i = 0; i < selectedChars.length; i++) {
                            var ch = $w.GameApp.CharServices.getPlayerCharById(selectedChars[i]);
                            names.push(ch.nickname);
                        }
                        return names.join(', ');
                    })();
                    var tconf = 'Are you sure use ' + strnames + ' to build masterpiece ?';

                    ionicPopup.confirm({
                        title: 'Confirmation ',
                        template: tconf
                    }).then(function (res) {
                        if (res) {
                            execBuild(selectedChars);
                        }
                        $w.removeEventListener('serverdatetick', createCountdownLifespan);
                        scopeEnvi.closeItPopup();
                    });
                };

                if (selectedChars.length === requiredChar) {
                    execute();
                } else {
                    bindingData();
                }
            };
            scopeEnvi.openItPopup = ionicPopup.show({
                title: 'Choose character',
                templateUrl: 'templates/popup-char-injection.html',
                scope: scopeEnvi
            });
            scopeEnvi.closeItPopup = function () {
                scopeEnvi.openItPopup.close();
            };

            bindingData();
            mp.scope.closeMenu();
        };
        serv.finishnow = function () {
            var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();

            //-- validasi itu diamond cukup gak
            var endtime = Date.parse(mpdata.fbm);
            var countdown = $w.GameApp.getTimeRemaining(endtime);
            var remainingDiamond = Math.ceil(countdown.total / 60 / 60 / 1000);
            var playerInfo = new $w.izyObject('PlayerInfo').getOne();
            if (playerInfo.diamondBalance < remainingDiamond) {
                ionicPopup.alert({
                    title: 'Alert',
                    template: 'You dont have enough diamond.'
                });
                return;
            }

            //-- munculkan popup konfirmasi berisi info berapa diamond lagi yg harus dibayar
            if (Number(remainingDiamond) <= 0) {
                return;
            }

            var execFn = function () {
                var xurl = $w.GameApp.serverURL + '/masterpiece/finishnow';
                var params = {
                    regionId: Number(mpdata.id)
                };
                var request = $w.GameApp.http.post(xurl, params);

                $w.GameApp.ionicLoading.show();
                request.success(function () {
                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        $w.GameApp.IslandBusiness.fetchRegionData(mpdata.id, function () {
                            $w.GameApp.GameStage.reloadChar();
                            mp.scope.closeMenu();
                            mp.init();
                        });
                    });
                });
                request.finally(function () {
                    $w.GameApp.ionicLoading.hide();

                });
                request.error(function () {

                });

            };

            ionicPopup.confirm({
                title: 'Confirmation ',
                template: 'Are you sure to Finish Now with ' + remainingDiamond + ' diamonds ?'
            }).then(function (res) {
                if (res) {
                    execFn();
                }
            });

        };
        serv.claim = function () {
            var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
            var execFn = function () {
                var xurl = $w.GameApp.serverURL + '/masterpiece/claim';
                var params = {
                    regionId: Number(mpdata.id)
                };
                var request = $w.GameApp.http.post(xurl, params);

                $w.GameApp.ionicLoading.show();
                request.success(function (data) {
                    var message = data.Message;
                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        $w.GameApp.IslandBusiness.fetchRegionData(mpdata.id, function () {
                            $w.GameApp.GameStage.reloadChar();

                            $w.enviLoading.show({
                                template: message,
                                duration: 3500
                            });
                            mp.init();
                        });
                    });
                });
                request.finally(function () {
                    $w.GameApp.ionicLoading.hide();

                });
                request.error(function () {

                });

            };

            mp.scope.closeMenu();

            ionicPopup.confirm({
                title: 'Confirmation ',
                template: 'Are you sure to claim the reward ?'
            }).then(function (res) {
                if (res) {
                    execFn();
                }
            });
        };
        return serv;
    })();

    mp.scope = {};
    mp.setup = function (scope, $popup) {
        ionicPopup = $popup;
        mp.scope = scope;
        // mp.scope.mpdetail = mp.action;
        mp.scope.mpaction = function (fname) {
            if (fname === 'build') {
                mp.services.build();
            }
            if (fname === 'finishnow') {
                mp.services.finishnow();
            }
            if (fname === 'claim') {
                mp.services.claim();
            }
        };
        return scope;
    };
    mp.loadInfo = function () {
        var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
        var lvm = Number(mpdata.lvm);

        actionInfo.isCanBuild = (function () {
            var chardienvi = $w.GameApp.CharServices.getEnviPlayerChar(mpdata.id);
            var countChar = 0;
            var requiredChar = 1;
            var workingChars = (function () {
                var regionData = $w.GameApp.IslandBusiness.getRegionData();
                var chars = [];
                for (var tname in regionData) {
                    var fms = Number(regionData[tname].farmingStatus);
                    if (fms === 2 || fms === 4) {
                        var tpcid = Number(regionData[tname].workingPlayerCharId);
                        chars.push(tpcid);
                    }
                }
                return chars;
            })();

            if (mpdata.lvm >= 10) {
                requiredChar = 2;
            }
            if (mpdata.lvm >= 20) {
                requiredChar = 3;
            }

            //-- inject kalo masterpiece sudah mentok
            if (Number(mpdata.lvm) === 30) {
                return false;
            }

            for (var i = 0; i < chardienvi.length; i++) {
                var char = chardienvi[i];
                var strduration = (function () {
                    var str = '2 hours';
                    if (mpdata.lvm >= 10) {
                        str = '4 hours';
                    }
                    if (mpdata.lvm >= 20) {
                        str = '6 hours';
                    }
                    return str;
                })();
                var isCharCanWork = $w.GameApp.IslandEnviAnim.validateIsLifespanCharCanWorking(char.id, strduration);
                var ischarfreeWorking = (workingChars.indexOf(Number(char.id)) < 0) ? true : false;
                if (isCharCanWork && ischarfreeWorking) {
                    countChar++;
                }
            }
            if (countChar >= requiredChar) {
                return true;
            } else {
                return false;
            }

        })();
        actionInfo.isCanClaim = (function () {
            var iscan = false;
            if (mpdata.lvm === 10 || mpdata.lvm === 20 || mpdata.lvm === 30) {
                iscan = true;
            }

            if (Number(mpdata.ibm) === 1) {
                iscan = false;
            }

            return iscan;
        })();

        if (Number(mpdata.ibm) === 1) {
            lvm = (Number(mpdata.lvm) % 10) + 1;
            //-- hitung countdown char kerja dan remaining diamond
            var endtimeJob = Date.parse(mpdata.fbm);
            var countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
            var jobCountdown = ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2);
            var remainingDiamond = Math.ceil(countdownJob.total / 60 / 60 / 1000);

            var thisTicker = function () {
                endtimeJob = Date.parse(mpdata.fbm);
                countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
                jobCountdown = ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2);
                remainingDiamond = Math.ceil(countdownJob.total / 60 / 60 / 1000);

                actionInfo.infoText = 'Build ' + lvm + '/10 done in ' + jobCountdown;
                actionInfo.buildActionName = 'Finish Now ' + remainingDiamond + ' <i class="icon-diamond"></i>';
                if (countdownJob.total <= 0) {
                    $w.removeEventListener('serverdatetick', thisTicker);
                    mp.scope.closeMenu();
                }
            };
            $w.addEventListener('serverdatetick', thisTicker);
            $w.GameApp.IslandBusiness.tickerEvent.push(thisTicker);
            thisTicker();
        } else {
            actionInfo.infoText = mp.getLevelGauge(mpdata.lvm);
            actionInfo.buildActionName = 'Build';
        }

        actionInfo.availableAction = (Number(mpdata.ibm) === 1) ? 'finishnow' : 'build';
        actionInfo.phase = (function () {
            var text = 'Masterpiece ';
            var lvphase = mp.getMasterpiecePhase(Number(mpdata.lvm));
            var starOutline = 3 - lvphase;
            var starFill = lvphase;

            for (var i = 0; i < starFill; i++) {
                text += ' <i class="ion-ios-star"></i> ';
            }
            for (var j = 0; j < starOutline; j++) {
                text += ' <i class="ion-ios-star-outline"></i>';
            }
            return text;
        })();

        mp.scope.mpdetail = actionInfo;

        return actionInfo;
    };

    //$w.GameApp.IslandBusiness.tickerEvent.push(thisTicker);

    $w.addEventListener('layoutrendered', mp.init);

    $w.GameApp.GameStage.Masterpiece = mp;
})(this);
/**
 * Global Function
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {
    function clickable(onClick) {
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

            if ($w.GameSound) {
                $w.GameSound('click');
            }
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
    }

    $w.PIXI.Sprite.prototype.callback = function () { };

    /**
     * Untuk membuat sprite menjadi button
     * @param {function} onClick
     */
    $w.PIXI.Sprite.prototype.clickable = clickable;

    $w.PIXI.Container.prototype.clickable = clickable;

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

    /**
     * Untuk mengubah posisi index di dalam array
     * @param {type} old_index
     * @param {type} new_index
     * @returns {Array.prototype}
     */
    Array.prototype.move = function (old_index, new_index) {
        if (new_index >= this.length) {
            var k = new_index - this.length;
            while ((k--) + 1) {
                this.push(undefined);
            }
        }
        this.splice(new_index, 0, this.splice(old_index, 1)[0]);
        return this; // for testing purposes
    };

    /**
     * Array Equals
     * @returns {undefined}
     */
    (function () {
        // Warn if overriding existing method
        if (Array.prototype.equals)
            $w.console.warn("Overriding existing Array.prototype.equals. Possible causes: New API defines the method, there's a framework conflict or you've got double inclusions in your code.");
        // attach the .equals method to Array's prototype to call it on any array
        Array.prototype.equals = function (array) {
            // if the other array is a falsy value, return
            if (!array)
                return false;

            // compare lengths - can save a lot of time 
            if (this.length !== array.length)
                return false;

            for (var i = 0, l = this.length; i < l; i++) {
                // Check if we have nested arrays
                if (this[i] instanceof Array && array[i] instanceof Array) {
                    // recurse into the nested arrays
                    if (!this[i].equals(array[i]))
                        return false;
                } else if (this[i] !== array[i]) {
                    // Warning - two different object instances will never be equal: {x:20} != {x:20}
                    return false;
                }
            }
            return true;
        };
        // Hide method from for-in loops
        Object.defineProperty(Array.prototype, "equals", {enumerable: false});
    })();

    /**
     * Array IndexOf
     * @returns {undefined}
     */
    (function () {
        // Production steps of ECMA-262, Edition 5, 15.4.4.14
        // Reference: http://es5.github.io/#x15.4.4.14
        if (!Array.prototype.indexOf) {
            Array.prototype.indexOf = function (searchElement, fromIndex) {

                var k;

                // 1. Let o be the result of calling ToObject passing
                //    the this value as the argument.
                if (this === null) {
                    throw new TypeError('"this" is null or not defined');
                }

                var o = Object(this);

                // 2. Let lenValue be the result of calling the Get
                //    internal method of o with the argument "length".
                // 3. Let len be ToUint32(lenValue).
                var len = o.length >>> 0;

                // 4. If len is 0, return -1.
                if (len === 0) {
                    return -1;
                }

                // 5. If argument fromIndex was passed let n be
                //    ToInteger(fromIndex); else let n be 0.
                var n = fromIndex | 0;

                // 6. If n >= len, return -1.
                if (n >= len) {
                    return -1;
                }

                // 7. If n >= 0, then Let k be n.
                // 8. Else, n<0, Let k be len - abs(n).
                //    If k is less than 0, then let k be 0.
                k = Math.max(n >= 0 ? n : len - Math.abs(n), 0);

                // 9. Repeat, while k < len
                while (k < len) {
                    // a. Let Pk be ToString(k).
                    //   This is implicit for LHS operands of the in operator
                    // b. Let kPresent be the result of calling the
                    //    HasProperty internal method of o with argument Pk.
                    //   This step can be combined with c
                    // c. If kPresent is true, then
                    //    i.  Let elementK be the result of calling the Get
                    //        internal method of o with the argument ToString(k).
                    //   ii.  Let same be the result of applying the
                    //        Strict Equality Comparison Algorithm to
                    //        searchElement and elementK.
                    //  iii.  If same is true, return k.
                    if (k in o && o[k] === searchElement) {
                        return k;
                    }
                    k++;
                }
                return -1;
            };
        }
    })();
})(this);

(function ($w) {
    'use strict';
    function AttackService() {
        var self = {};

        self.agdata = {};
        self.getAttackGuardData = function () {
            return self.agdata;
        };

        self.charBoxView = function (gchar, callback) {
            var res = $w.PIXI.loader.resources;
            var fontName = "Quicksand-Bold";
            var gcont = new $w.PIXI.Container();
            var gtexture = res['gchar_' + Number(gchar.charId)].texture;
            var sprChar = new $w.PIXI.Sprite(gtexture);
            var info_speed = (function () {
                var cont = new $w.PIXI.Container();
                var spr = new $w.PIXI.Sprite(res.gicon_speed.texture);
                var txt = new $w.PIXI.Text(gchar.speed,
                        {font: '25px ' + fontName, fill: '#fff', align: 'center'});

                cont.addChild(spr);
                cont.addChild(txt);

                txt.position.x = spr.position.x + spr.width + 5;
                spr.position.y = (txt.height - spr.height) / 2;

                cont.position.x = 15;
                cont.position.y = 5;

                return cont;
            })();
            var info_hp = (function () {
                var cont = new $w.PIXI.Container();
                var spr = new $w.PIXI.Sprite(res.gicon_hp.texture);
                var txt = new $w.PIXI.Text(gchar.attack.hp,
                        {font: '30px ' + fontName, fill: '#fff', align: 'center'});

                cont.addChild(spr);
                cont.addChild(txt);

                txt.position.x = spr.position.x + spr.width + 5;
                spr.position.y = (txt.height - spr.height) / 2;

                cont.position.x = 20;
                cont.position.y = 300;

                return cont;
            })();
            var info_damage = (function () {
                var cont = new $w.PIXI.Container();
                var spr = new $w.PIXI.Sprite(res.gicon_hp.texture);
                var txt = new $w.PIXI.Text(gchar.attack.damage,
                        {font: '30px ' + fontName, fill: '#fff', align: 'center'});

                cont.addChild(spr);
                cont.addChild(txt);

                txt.position.x = spr.position.x + spr.width + 5;
                spr.position.y = (txt.height - spr.height) / 2;

                cont.position.x = 145;
                cont.position.y = 300;

                return cont;
            })();
            var nickname = (function () {

                var txt = new $w.PIXI.Text(gchar.nickname.toUpperCase(),
                        {font: '20px ' + fontName, fill: '#000', align: 'center'});

                txt.position.x = 20;
                txt.position.y = 45;

                return txt;
            })();
            var level = (function () {
                var spr = new $w.PIXI.Sprite(res.boxlevel_left.texture);
                var txt = new $w.PIXI.Text('1',
                        {font: '25px ' + fontName, fill: '#fff', align: 'center'});

                spr.position.x = 13;
                spr.position.y = 256;

                txt.position.x = 37;
                txt.position.y = 3;

                spr.addChild(txt);

                return spr;
            })();

            gcont.addChild(sprChar);
            gcont.addChild(info_speed);
            gcont.addChild(info_hp);
            gcont.addChild(info_damage);
            gcont.addChild(nickname);
            gcont.addChild(level);

            gcont.pcid = Number(gchar.id);
            gcont.cid = Number(gchar.charId);
            gcont.class = 'gchar';

            gcont.width = gtexture.width;
            gcont.height = gtexture.height;

            if (typeof callback === 'function') {
                gcont.clickable(callback);
            }

            return gcont;
        };

        self.canceler = null;
        self.fetchAttackGuard = function (callback) {
            if (self.canceler && self.canceler.resolve) {
                self.canceler.resolve();
            }
            self.canceler = $w.GameApp.rootScope.$q.defer();

            var params = {};
            var config = {timeout: self.canceler.promise};
            var url = $w.GameApp.serverURL + '/ag/fetchdata';

            var countError = 0;
            function sendRequest() {
                var req = $w.GameApp.http.post(url, params, config);
                req.success(function (data) {
                    self.agdata = data.AttackGuard;

                    if (typeof callback === 'function') {
                        callback(data);
                    }
                });
                req.error(function () {
                    countError++;
                    if (countError < 50) {
                        sendRequest();
                    }
                });
            }
            sendRequest();
        };
        self.updateGuards = function (gchars, callback) {
            if (self.canceler && self.canceler.resolve) {
                self.canceler.resolve();
            }

            self.canceler = $w.GameApp.rootScope.$q.defer();

            var params = {gids: gchars, regionId: 4};
            var config = {timeout: self.canceler.promise};
            var url = $w.GameApp.serverURL + '/ag/setguard';

            var countError = 0;
            function sendRequest() {
                var req = $w.GameApp.http.post(url, params, config);
                req.success(function (data) {
                    if (typeof callback === 'function') {
                        callback(data);
                    }
                });
                req.error(function () {
                    countError++;
                    if (countError < 50) {
                        sendRequest();
                    }
                });
            }
            sendRequest();
        };
        self.getAGPlayer = function (playerId, callback) {
            if (self.canceler && self.canceler.resolve) {
                self.canceler.resolve();
            }
            self.canceler = $w.GameApp.rootScope.$q.defer();

            var params = {pid: playerId};
            var config = {timeout: self.canceler.promise};
            var url = $w.GameApp.serverURL + '/ag/fetchdata';

            var countError = 0;
            function sendRequest() {
                var req = $w.GameApp.http.post(url, params, config);
                req.success(function (data) {
                    if (typeof callback === 'function') {
                        callback(data);
                    }
                });
                req.error(function () {
                    countError++;
                    if (countError < 50) {
                        sendRequest();
                    }
                });
            }
            sendRequest();
        };
        self.getDecorPlayer = function (playerId, regionId, callback) {
            if (self.canceler && self.canceler.resolve) {
                self.canceler.resolve();
            }
            self.canceler = $w.GameApp.rootScope.$q.defer();

            var params = {pid: playerId, rid: regionId};
            var config = {timeout: self.canceler.promise};
            var url = $w.GameApp.serverURL + '/island/fetch-specific-player-decoration';

            var countError = 0;
            function sendRequest() {
                var req = $w.GameApp.http.post(url, params, config);
                req.success(function (data) {
                    if (typeof callback === 'function') {
                        callback(data);
                    }
                });
                req.error(function () {
                    countError++;
                    if (countError < 50) {
                        sendRequest();
                    }
                });
            }
            sendRequest();
        };
        return self;
    }

    $w.AttackServices = AttackService;
})(this);
(function ($w) {
    'use strict';

    var attack = {};
    var $ = $w.jQuery;
    var services = new $w.AttackServices();

    function AttackPage() {
        var res = $w.PIXI.loader.resources;
        var scene = (function () {
            var spr = new $w.PIXI.Sprite(res.bgopacity.texture);
            //spr.clickable(closeScene);
            return spr;
        })();
        var fontName = "Quicksand-Bold";

        var agdata = services.getAttackGuardData();
        var selectedGuard = (function (agdata) {
            var guards = [];
            for (var prop in agdata.guards) {
                if (agdata.guards[prop] && agdata.guards[prop].pcid) {
                    guards.push(Number(agdata.guards[prop].pcid));
                }
            }
            return guards;
        })(agdata);
        var envichars = (function () {
            var res = $w.GameApp.CharServices.getEnviPlayerChar(agdata.rid);
            res.sort(function (a, b) {
                if (Number(a.charId) < Number(b.charId)) {
                    return -1;
                }
                if (Number(a.charId) > Number(b.charId)) {
                    return 1;
                }
            });
            return res;
        })();
        var charBoxView = services.charBoxView;

        var closeBtn = (function () {
            var spr = new $w.PIXI.Sprite(res.attackCloseBtn.texture);

            spr.position.y = 35;
            spr.position.x = 40;

            spr.clickable(closeScene);

            return spr;
        })();
        var attackBtn = (function () {
            var spr = new $w.PIXI.Sprite(res.attackBtn.texture);

            spr.position.y = 230;
            spr.position.x = (scene.width - spr.width) / 2;

            return spr;
        })();
        var energy = (function () {

            var ae_v = Number(agdata.ae_v);
            if (ae_v > 5 || ae_v < 0) {
                ae_v = 0;
            }
            ae_v = 4;
            var spr = new $w.PIXI.Sprite(res['ea' + ae_v].texture);

            (function (parent) {
                var btnbuy = new $w.PIXI.Sprite(res.btnbuyenergy.texture);
                var txt = new $w.PIXI.Text('01:59:40',
                        {font: '20px ' + fontName, fill: '#fff', align: 'center'});

                parent.addChild(btnbuy);
                parent.addChild(txt);

                txt.position.x = 405;
                txt.position.y = 140;

                btnbuy.position.x = 685;
                btnbuy.position.y = 60;
                btnbuy.clickable(function () {
                    console.log('buy energi');
                });
            })(spr);

            spr.position.x = (scene.width - spr.width) / 2;
            spr.position.y = 387;

            return spr;
        })();
        var pembatasPage = (function () {
            var spr = new $w.PIXI.Sprite(res.dividerpage.texture);

            spr.position.x = (scene.width - spr.width) / 2;
            spr.position.y = 583;
            return spr;
        })();
        var roleInfo = (function () {
            var spr = new $w.PIXI.Sprite(res.fightsimbol.texture);
            spr.position.x = 33;
            spr.position.y = 606;
            return spr;
        })();
        var titleWrapper = (function () {
            var spr = new $w.PIXI.Sprite(res.bgjudul.texture);
            var titleText = (function (parent) {
                var text = new $w.PIXI.Text("GUARD",
                        {font: 'bold 45px ' + fontName, fill: '#fff', align: 'center'});
                text.position.x = (parent.width - text.width) / 2;
                text.position.y = (parent.height - text.height) / 2;

                return text;
            })(spr);
            spr.addChild(titleText);
            spr.position.x = (scene.width - spr.width) / 2;
            ;
            spr.position.y = 632;
            return spr;
        })();
        var subtitle = (function () {
            var text = new $w.PIXI.Text("Choose available charactes above :",
                    {font: 'bold 35px ' + fontName, fill: '#fff', align: 'center'}
            );
            text.position.x = (scene.width - text.width) / 2;
            text.position.y = 1110;

            return text;
        })();

        var lrpadding = 16;
        var tbpadding = 35;
        var csprWidth = 250;
        var timer;
        var editModeStatus = false;

        var selectedSlot;

        var iconedit = (function (sibling) {
            var spr = new $w.PIXI.Sprite(res.iconedit.texture);
            spr.position.x = sibling.position.x + sibling.width + 10;
            spr.position.y = sibling.position.y;

            spr.clickable(function () {
                if (envichars.length < 4) {
                    return;
                }

                if (editModeStatus) {
                    editModeOff();

                } else {
                    editModeOn();

                }
            });
            return spr;
        })(titleWrapper);

        var rowSelChars = (function () {
            var cn = new $w.PIXI.Container();

            //-- 3 box char guard
            var idx = 0;
            for (var i = 0; i < 3; i++) {
                var gchar = $w.GameApp.CharServices.getPlayerCharById(selectedGuard[i]);
                        
                if (selectedGuard.indexOf(Number(gchar.id)) > -1) {
                    var gcont = new charBoxView(gchar);
                    gcont.position.x = (idx * gcont.width) + (idx * lrpadding);
                    gcont.idx = idx;
                    cn.addChild(gcont);

                } else {
                    var nochar = new notAvailableSlot();
                    nochar.position.x =  (idx * gcont.width) + (idx * lrpadding);
                    cn.addChild(nochar);
                }
                idx++;
            }

            cn.position.x = (scene.width - ((csprWidth * 3) + (2 * lrpadding))) / 2;
            cn.position.y = 730;

            return cn;
        })();
        var rowProperLayer = (function () {
            var cn = new $w.PIXI.Container();

            //-- proper layer atas
            for (var i = 0; i < 3; i++) {
                var tspr = new $w.PIXI.Sprite(res.properlayer.texture);

                var txt = new $w.PIXI.Text('Tap \n to change',
                        {font: '30px ' + fontName, fill: '#fff', align: 'center'});

                txt.position.x = (tspr.width - txt.width) / 2;
                txt.position.y = (tspr.height - txt.height) / 2;

                tspr.addChild(txt);
                tspr.position.x = (i * tspr.width) + (i * lrpadding);
                tspr.idx = i;
                tspr.class = 'properlayer';

                tspr.clickable(editSelectedSlotGuard);

                cn.addChild(tspr);
            }

            cn.position.x = (scene.width - ((csprWidth * 3) + (2 * lrpadding))) / 2;
            cn.position.y = 730;
            return cn;
        })();
        var rowAvlChars = (function () {
            var cntr = new $w.PIXI.Container();
            var row = 0, col = 0, tcolumn = 4;

            var idx = 0;
            for (var i = 0; i < envichars.length; i++) {

                if (selectedGuard.indexOf(Number(envichars[i].id)) > -1) {
                    continue;
                }
                var gchar = envichars[i];
                var gcont = new charBoxView(gchar, hireAsGuard);

                if (idx % tcolumn === 0 && idx !== 0) {
                    row++;
                }
                col = idx % tcolumn;

                gcont.position.x = (col * gcont.width) + (col * lrpadding);
                gcont.position.y = (row * gcont.height) + (row * tbpadding);

                cntr.addChild(gcont);
                idx++;
            }

            cntr.position.x = lrpadding;
            cntr.position.y = 1180;

            cntr.visible = false;
            return cntr;
        })();

        scene.addChild(iconedit);
        scene.addChild(closeBtn);
        scene.addChild(attackBtn);
        scene.addChild(energy);
        scene.addChild(pembatasPage);
        scene.addChild(roleInfo);
        scene.addChild(titleWrapper);
        scene.addChild(subtitle);
        scene.addChild(rowSelChars);
        scene.addChild(rowAvlChars);
        scene.addChild(rowProperLayer);

        scene.visible = false;
        scene.interactive = true;

        attackBtn.clickable(function () {
            $w.location = 'attack.html';
        });

        function editSelectedSlotGuard() {
            var self = this;

            for (var i = 0; i < rowProperLayer.children.length; i++) {
                var childElm = rowProperLayer.children[i];
                if (childElm.idx === self.idx) {
                    childElm.visible = false;
                } else {
                    childElm.visible = true;
                }
            }

            selectedSlot = self;
            rowAvlChars.visible = true;
            subtitle.visible = true;
        }
        function editModeOn() {
            //-- hide proper layer guard char
            for (var i = 0; i < rowProperLayer.children.length; i++) {
                rowProperLayer.children[i].visible = true;
            }

            //-- petunjuk 
            subtitle.visible = false;

            editModeStatus = true;
        }
        function editModeOff() {
            //-- hide proper layer guard char
            for (var i = 0; i < rowProperLayer.children.length; i++) {
                rowProperLayer.children[i].visible = false;
            }

            //-- petunjuk 
            subtitle.visible = false;
            rowAvlChars.visible = false;

            editModeStatus = false;
        }
        function hireAsGuard() {
            var self = this;

            if (selectedGuard.indexOf(Number(self.pcid)) > -1) {
                return;
            }
            var oCharInListing = self;
            var oCharInSlot = (function () {
                var c = {};

                for (var i = 0; i < rowSelChars.children.length; i++) {

                    if (rowSelChars.children[i].pcid === selectedGuard[selectedSlot.idx]) {
                        c = rowSelChars.children[i];
                        break;
                    }
                }
                return c;
            })();

            var nCharInSlot = (function () {
                var gchar = $w.GameApp.CharServices.getPlayerCharById(oCharInListing.pcid);
                var gcont = new charBoxView(gchar);

                gcont.idx = selectedSlot.idx;
                gcont.position.x = selectedSlot.position.x;
                gcont.position.y = selectedSlot.position.y;

                return gcont;
            })();
            var nCharInListing = (function () {
                var gchar = $w.GameApp.CharServices.getPlayerCharById(oCharInSlot.pcid);
                var gcont = new charBoxView(gchar, hireAsGuard);

                gcont.position.x = oCharInListing.position.x;
                gcont.position.y = oCharInListing.position.y;

                return gcont;
            })();

            //-- swap place
            rowAvlChars.addChild(nCharInListing);
            rowAvlChars.removeChild(oCharInListing);
            rowSelChars.addChild(nCharInSlot);
            rowSelChars.removeChild(oCharInSlot);

            if (oCharInSlot && oCharInSlot.destroy) {
                oCharInSlot.destroy();
            }

            if (oCharInListing && oCharInListing.destroy) {
                oCharInSlot.destroy();
            }
            selectedGuard[selectedSlot.idx] = nCharInSlot.pcid;

            $w.clearTimeout(timer);
            timer = $w.setTimeout(function () {
                //$w.GameApp.IslandBusiness.updateGuards(selectedGuard, function () {});
                services.updateGuards(selectedGuard, function () {});
            }, 350);
        }

        function openScene() {
            scene.visible = true;
            $('#backtoHome').hide();
            $('#actionMenu').hide();
            $('#EnvidiamondBalance').hide();
            $('#EnvicoinBalance').hide();
            $('#EnviPoint1').hide();
            $('#chatButton').hide();
            $('#bottonMenu').hide();
        }
        function closeScene() {
            scene.visible = false;
            $('#backtoHome').show();
            $('#actionMenu').show();
            $('#EnvidiamondBalance').show();
            $('#EnvicoinBalance').show();
            $('#EnviPoint1').show();
            $('#chatButton').show();
            $('#bottonMenu').show();
        }
        function noMonsterMode() {
            var warning = (function () {
                var text = new $w.PIXI.Text("You don't have any monster to guard your island",
                        {font: 'bold 35px ' + fontName, fill: '#ff0000', align: 'center'}
                );
                text.position.x = (scene.width - text.width) / 2;
                text.position.y = 700;

                return text;
            })();
            scene.addChild(warning);

        }
        function notAvailableSlot() {
            var cont = new $w.PIXI.Container();
            var tspr = new $w.PIXI.Sprite(res.properlayer.texture);
            var txt = new $w.PIXI.Text('Not Available',
                    {font: '30px ' + fontName, fill: '#fff', align: 'center'});
            txt.position.x = (tspr.width - txt.width) / 2;
            txt.position.y = (tspr.height - txt.height) / 2;

            cont.addChild(tspr);
            cont.addChild(txt);

            return cont;
        }

        if (envichars.length > 3) {
            editModeOn();
        } else {
            editModeOff();

            if (selectedGuard.length === 0) {
                noMonsterMode();
            }

        }

        this.scene = scene;
        this.open = openScene;
        this.close = closeScene;
    }

    attack.init = function () {
        var playerInfo = $w.izyObject('PlayerInfo').getOne();
        var activeWorld = $w.GameApp.GameStage.getActiveWorld();

        if (Number(playerInfo.currentEnvirontment) !== Number(activeWorld.id)) {
            return;
        }

        services.fetchAttackGuard(attack.loadAsset);
        // attack.loadAsset();
    };
    attack.loadAsset = function () {
        var res = $w.PIXI.loader.resources;
        //var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
        var assets = [
            {name: 'boxlevel_left', url: 'attack/level-box-char.png'},
            {name: 'boxlevel_right', url: 'attack/level-box-jajargenjang-char.png'},
            {name: 'attackBtn', url: 'attack/btn_attck.png'},
            {name: 'attackCloseBtn', url: 'attack/btn-close.png'},
            {name: 'bgjudul', url: 'attack/bg_judulguard.png'},
            {name: 'bgopacity', url: 'attack/bg_opacity.png'},
            {name: 'btnbuyenergy', url: 'attack/btn_energy.png'},
            {name: 'shortcuticon', url: 'attack/btn_icon_island.png'},
            {name: 'fightsimbol', url: 'attack/fight.png'},
            {name: 'selectedguard', url: 'attack/icon_select.png'},
            {name: 'dividerpage', url: 'attack/retangle_bg.png'},
            {name: 'properlayer', url: 'attack/bg-box-char-transparant.png'},
            {name: 'iconedit', url: 'attack/iconedit.png'},
            {name: 'gicon_damage', url: 'attack/icon_damage.png'},
            {name: 'gicon_hp', url: 'attack/icon_hitpoints.png'},
            {name: 'gicon_lifespan', url: 'attack/icon_lifespan.png'},
            {name: 'gicon_speed', url: 'attack/icon_speed.png'},
            {name: 'ea0', url: 'attack/ea-0.png'},
            {name: 'ea1', url: 'attack/ea-1.png'},
            {name: 'ea2', url: 'attack/ea-2.png'},
            {name: 'ea3', url: 'attack/ea-3.png'},
            {name: 'ea4', url: 'attack/ea-4.png'},
            {name: 'ea5', url: 'attack/ea-5.png'},
            {name: 'cnone', url: 'attack/cnone.png'}
        ];
        var assetsToLoad = [];

        for (var i = 0; i < assets.length; i++) {
            if (!res[assets[i].name] || !res[assets[i].name].texture) {
                delete res[assets[i].name];
                assetsToLoad.push(assets[i]);
            }
        }

        //-- asset char
        for (var i = 1; i <= 20; i++) {
            var obj = {
                name: 'gchar_' + i,
                url: 'attack/gc-' + i + '.png'
            };

            if (!res[obj.name]) {
                assetsToLoad.push(obj);
            }
        }

        if (assetsToLoad.length > 0) {
            $w.PIXI.loader.add(assetsToLoad).load(attack.render);
        } else {
            attack.render($w.PIXI.loader, $w.PIXI.loader.resources);
        }
    };
    attack.render = function (loader, res) {
        // var bg = $w.GameApp.GameStage.backgroundContainer;
        var layout = new $w.PIXI.Container();
        var attackModal = new AttackPage();
        var shortcutbtn = (function () {
            var spr = new $w.PIXI.Sprite(res.shortcuticon.texture);

            spr.position.x = 879;
            spr.position.y = 271;

            spr.clickable(function () {
                console.log('show attack page');
                attackModal.open();
            });

            return spr;
        })();

        layout.addChild(shortcutbtn);
        layout.addChild(attackModal.scene);

        layout.displayGroup = $w.GameApp.GameStage.displayOrder.highestLayer;
        $w.GameApp.GameStage.backgroundContainer.addChild(layout);

        $w.dispatchEvent(new CustomEvent('guardrendered', {bubble: true, cancelable: true}));
    };

    $w.addEventListener('guardrendered', function () {
        console.log('yes guard');
    });
    $w.addEventListener('rtcready', attack.init);
    //$w.GameApp.GameStage.Attack = attack;
})(this);

