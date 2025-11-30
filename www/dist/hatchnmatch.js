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
    var serverURL = 'http://207.46.234.140/API-test/index.php';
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

    function InitializeModule(ionicPlatform, $rootScope, $http, $ionicLoading) {
        $ionicPlatform = ionicPlatform;
        $w.GameApp.http = $http;
        $w.GameApp.ionicLoading = $ionicLoading;
        $w.GameApp.rootScope = $rootScope;

        $w.GameApp.rootScope.reloadPlayerData = function () { };
        $ionicPlatform.ready(function () {
            onIonicReady();
            $w.setupLoader($w.runGame);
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

    $w.angular.module('gamesapp', ['ionic']).run(['$ionicPlatform', '$rootScope', '$http', '$ionicLoading', InitializeModule]);
    $w.angular.module('gamesapp').config(['$httpProvider', ConfigurationModule]);
})(this);

(function ($w) {
    'use strict';
    var scale = $w.devicePixelRatio;
    var $renderer, $scene;
    var isReady = false;
    var callbackAfter;

    function initRenderer(callback) {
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

        $renderer = new $w.PIXI.autoDetectRenderer(tWidth, tHeight, $w.GameApp.rendererOptions, true);
        //window.GameApp.renderer = new $w.PIXI.WebGLRenderer(tWidth, tHeight, $w.GameApp.rendererOptions);
        $renderer.view.style.margin = 'auto';
        //window.GameApp.renderer.view.style.border = '1px solid red';
        //window.GameApp.renderer.view.style.postion = 'relative';
        // window.GameApp.renderer.plugins.interaction.destroy();

        scale = Math.min(($renderer.width) / 1080, ($renderer.height) / 1920);
        scale = scale / $w.devicePixelRatio;
        $('#loadertrans').html($renderer.view);

        $renderer.tWidth = tWidth;
        $renderer.tHeight = tHeight;

        if (typeof callback === 'function') {
            callback();
        }
    }
    function cleanup() {
        $scene.destroy();
    }
    function renderingAnim() {
        if (isReady) {
            return cleanup();
        }
        $w.requestAnimationFrame(renderingAnim);
        $renderer.render($scene);
    }
    function setupWelcomeAnim() {
        var res = $w.PIXI.loader.resources;
        var aname = 'anim_welcome';
        var spineData = res[aname].spineData;
        var pcont = new $w.PIXI.Container();

        var spineContainer = (function () {
            var cont = new $w.PIXI.Container();

            return cont;
        })();
        var spineObj = (function () {
            var spineChar = new $w.PIXI.spine.Spine(spineData);
            spineChar.skeleton.setToSetupPose();
            spineChar.update(0);
            spineChar.autoUpdate = true;

            var localRect = spineChar.getLocalBounds();
            spineChar.position.set(-localRect.x, -localRect.y);
            spineChar.state.setAnimation(0, spineData.animations[0].name, true);
            spineChar.skeleton.setToSetupPose();
            return spineChar;
        })();

        spineObj.state.addListener({
            start: function () {
                // spineContainer.visible = true;
            },
            complete: function () {
                // spineContainer.visible = false;
            }
        });

        spineContainer.addChild(spineObj);
        //spineContainer.position.set(pos);
        spineContainer.position.x = ((spineObj.width - 1080) / 2) - (10 / 100 * $renderer.tWidth);
        spineContainer.position.y = ((1920 - spineObj.height) / 2) + (40 / 100 * $renderer.tHeight);

        pcont.addChild(spineContainer);


        $scene = new $w.PIXI.Container();
        $scene.addChild(pcont);
        //$scene.addChild(text);
        $scene.scale.set(0.2, 0.2);

        renderingAnim();
        callbackAfter();
    }

    $w.addEventListener('hnmready', function () {
        isReady = true;
        $('#loadertrans').fadeOut();
    });

    $w.setupLoader = function (callback) {
        callbackAfter = callback;
        initRenderer(function () {
            $w.PIXI.loader.add({name: "anim_welcome", url: 'hatchnmatch/animations/welcome/skeleton.json'}).load(setupWelcomeAnim);
        });
    };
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
                    connectedAccountId: 'g08858101572161780651',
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
            var regionId = $w.getQueryVariable('regionId');
            $w.initHnM(regionId);
        }

        /*
         $w.addEventListener('hnmready', function () {
         $('#loadertrans').fadeOut();
         });
         */
        $w.GameApp.initializePreference(checkVersion);
        console.log('begin run');
    }

    $w.GameApp = $w.GameApp || {};
    $w.GameApp.serverURL = serverURL;
    $w.GameApp.rendererOptions = rendererOptions;

    $w.runGame = initGame;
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
(function ($w) {
    var timer;
    var $this = {};

    $this.RegionId = 0;
    $this.Exit = function () {
        $w.location = 'app.html?page=recruit';
        return;
        /*
         var regionId = Number($this.RegionId);
         if ($w.navigator.notification && $w.navigator.notification.confirm) {
         $w.navigator.notification.confirm('Quit the game then back to island ?', function (confirm) {
         if (Number(confirm) === 1) {
         $w.location = 'island.html?regionId=' + regionId;
         }
         }, 'Confirmation', ['Back to island', 'Cancel']);
         } else {
         var konfirm = $w.confirm('Quit the game then back to island ?');
         if (konfirm) {
         $w.location = 'island.html?regionId=' + regionId;
         }
         }
         */
    };
    $this.imdone = function () {
        var ctext = 'Are you sure to end this session ?';
        if ($w.navigator.notification && $w.navigator.notification.confirm) {
            $w.navigator.notification.confirm(ctext, function (confirm) {
                if (Number(confirm) === 1) {
                    $w.hatchNmatch.popup.openPopupWelcome();
                }
            }, 'Confirmation', ["Yes, I'm done.", 'Cancel']);
        } else {
            var konfirm = $w.confirm(ctext);
            if (konfirm) {
                $w.hatchNmatch.popup.openPopupWelcome();
            }
        }
    };
    $this.onPlay = function () {
        var bgRubik = $w.hatchNmatch.containerList.rubik.parent;
        var cubicArray = $w.hatchNmatch.cubicArray;

        function callbackServer() {
            //-- acak/inisiasi awal rubik dulu
            cubicArray.data = cubicArray.randomize();
            cubicArray.renderRubik();

            //-- munculkan rubik
            bgRubik.visible = true;

            $this.RenderSaldo();

            $w.hatchNmatch.move.bind();
            $w.hatchNmatch.move.render();
            $w.hatchNmatch.helper.renderGoldenBonus();
            $w.GameApp.renderer3d.showOff();
        }

        $w.GameApp.Models.Main.consumeEnergy(callbackServer);
        $this.resetHelperHistory();
    };
    $this.RenderSaldo = function () {
        var playerInfo = $w.GameApp.Models.Main.playerInfo;
        var res = $w.PIXI.loader.resources;

        /**
         * Countdown auto render
         */
        (function () {
            var autoFetch = function () {
                $w.GameApp.Models.Main.fetchServerData(function () {
                    $this.RenderSaldo();
                }, true);
            };
            $w.clearTimeout(timer);
            timer = $w.setTimeout(autoFetch, 60 * 1000);
        })();

        /**
         * Diamond
         */
        (function () {
            var container = $w.hatchNmatch.containerList.saldo.diamond;
            var i = container.children.length;
            var txtSaldo = new $w.PIXI.Text(playerInfo.diamondBalance,
                    {font: 'bold 30px ' + $w.hatchNmatch.fontName, fill: '#663009', align: 'center'});
            txtSaldo.position.x = 30 + ((108 - txtSaldo.width) / 2);
            txtSaldo.position.y = (container.height - txtSaldo.height) / 2;
            while (i--) {
                var old = container.children[i];
                container.removeChild(old);
                if (old && old.destroy) {
                    old.destroy();
                }
            }
            container.addChild(txtSaldo);
        })();

        /**
         * Coin
         */
        (function () {
            var container = $w.hatchNmatch.containerList.saldo.coin;
            var i = container.children.length;
            var txtSaldo = new $w.PIXI.Text(playerInfo.coinBalance,
                    {font: 'bold 30px ' + $w.hatchNmatch.fontName, fill: '#663009', align: 'center'});
            txtSaldo.position.x = 30 + ((108 - txtSaldo.width) / 2);
            txtSaldo.position.y = (container.height - txtSaldo.height) / 2;
            while (i--) {
                var old = container.children[i];
                container.removeChild(old);
                if (old && old.destroy) {
                    old.destroy();
                }
            }
            container.addChild(txtSaldo);
        })();

        /**
         * Energy
         */
        (function () {
            var container = $w.hatchNmatch.containerList.saldo.energy;
            var i = container.children.length;
            var totalEnergy = Number($w.GameApp.Models.Main.totalEnergy);

            var timestamp = new Date().getTime();
            for (var i = 0; i < 5; i++) {
                var texture = (i < totalEnergy) ? res.energy_fill.texture : res.energy_empty.texture;
                var spr = new $w.PIXI.Sprite(texture);
                spr.position.x = i * (spr.width + 10);
                spr.timestamp = timestamp;
                container.addChild(spr);
            }

            //== hapus yang lama
            var i = container.children.length;
            while (i--) {
                var child = container.children[i];
                if (child.timestamp && child.timestamp === timestamp) {
                    continue;
                }

                container.removeChild(child);
                if (child && child.destroy) {
                    child.destroy();
                }
            }


        })();


    };
    $this.RefillEnergy = function (callback) {
        var playerInfo = $w.GameApp.Models.Main.playerInfo;
        var ctext = 'Are you sure want to refill energy with 5 diamonds ?';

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
    $this.purchaseHelper = function (id, callback) {
        var playerInfo = $w.GameApp.Models.Main.playerInfo;
        var helper = $w.GameApp.Models.Helper.getById(id);
        var ctext = 'Purchase helper item  (' + String(helper.name).toLocaleUpperCase() + ') with ' + helper.price + ' diamonds ?';
        var callbackSuccess = function () {
            $w.hatchNmatch.helper.renderBadge();
            $w.GameApp.Controller.RenderSaldo();

            if (typeof callback === 'function') {
                callback();
            }
        };

        //-- validasi
        if (Number(playerInfo.diamondBalance) < Number(helper.price)) {
            return $w.showAlert("You don't have enough diamonds.");
        }

        if ($w.navigator.notification && $w.navigator.notification.confirm) {
            $w.navigator.notification.confirm(ctext, function (confirm) {
                if (Number(confirm) === 1) {
                    $w.GameApp.Models.Helper.buyHelper(id, callbackSuccess);
                }
            }, 'Confirmation', ['Yes', 'Later']);
        } else {
            var konfirm = $w.confirm(ctext);
            if (konfirm) {
                $w.GameApp.Models.Helper.buyHelper(id, callbackSuccess);
            }
        }


    };
    $this.resetHelperHistory = function () {
        var switchableIcons = $w.hatchNmatch.containerList.switchableIcons;

        switchableIcons.doublescore.visible = false;
        switchableIcons.eliminatechar.visible = false;

        $w.hatchNmatch.scoring.isDoubleScore = false;
        $w.hatchNmatch.helper.highlight = 0;
        $w.hatchNmatch.helper.callback = null;
        $w.hatchNmatch.helper.showHelper();
        
        //-- inject container list
        // containerList.switchableIcons.doublescore
    };
    $this.RecruitChar = function (charId, callback) {
        var ctext = "Are you sure want to recruit that char ?";
        var callbackSuccess = function (message) {
            $w.showAlert(message);
            callback();
        };

        if ($w.navigator.notification && $w.navigator.notification.confirm) {
            $w.navigator.notification.confirm(ctext, function (confirm) {
                if (Number(confirm) === 1) {
                    $w.GameApp.Models.Main.exchange(charId, callbackSuccess);
                }
            }, 'Confirmation', ['Yes', 'Later']);
        } else {
            var konfirm = $w.confirm(ctext);
            if (konfirm) {
                $w.GameApp.Models.Main.exchange(charId, callbackSuccess);
            }
        }
    };
    $this.purchaseMove = function (callback) {
        var playerInfo = $w.GameApp.Models.Main.playerInfo;
        var helper = $w.GameApp.Models.Helper.getById(7);
        var ctext = 'Purchase ' + helper.name + ' with ' + helper.price + ' diamonds ?';
        var callbackSuccess = function () {
            $w.GameApp.Controller.RenderSaldo();
            $w.hatchNmatch.move.bind();
            $w.hatchNmatch.move.render();
            if (typeof callback === 'function') {
                callback();
            }
        };

        //-- validasi
        if (Number(playerInfo.diamondBalance) < Number(helper.price)) {
            return $w.showAlert("You don't have enough diamonds.");
        }

        if ($w.navigator.notification && $w.navigator.notification.confirm) {
            $w.navigator.notification.confirm(ctext, function (confirm) {
                if (Number(confirm) === 1) {
                    $w.GameApp.Models.Main.buyMove(callbackSuccess);
                }
            }, 'Confirmation', ['Yes', 'Later']);
        } else {
            var konfirm = $w.confirm(ctext);
            if (konfirm) {
                $w.GameApp.Models.Main.buyMove(callbackSuccess);
            }
        }


    };

    $w.GameApp.Controller = $this;
})(this);
/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

(function ($w) {

    function popup(hnm, containerList) {
        var $this = {};
        //var hnm = $w.hatchNmatch;
        var controller = $w.GameApp.Controller;

        $this.container;
        $this.closePopup = function () {
            $this.container.visible = false;
            var i = $this.container.children.length;
            while (i--) {
                var box = $this.container.children[i];
                $this.container.removeChild(box);
                if (box && box.destroy) {
                    box.destroy();
                }
            }

        };
        $this.openPopupWelcome = function () {
            var res = $w.PIXI.loader.resources;
            var bg = $this.container;
            var box = (function (bg) {
                var container = new $w.PIXI.Container();
                var wrapper = (function () {
                    var spr = new $w.PIXI.Sprite(res.popup_box.texture);
                    spr.scale.set(0.8, 0.8);
                    return spr;
                })();
                var judul = (function (parent) {
                    var text = new $w.PIXI.Text("Hatch 'n Match",
                            {font: 'bold 45px ' + hnm.fontName, fill: '#4d4d4d', align: 'center'});
                    text.position.x = (parent.width - text.width) / 2;
                    text.position.y = 30;
                    return text;
                })(wrapper);
                var playBtn = (function (parent) {
                    var res = $w.PIXI.loader.resources;
                    var wcon = new $w.PIXI.Container();
                    var spr = new $w.PIXI.Sprite(res.popup_btn.texture);
                    var text1 = (function (parent) {
                        var text = new $w.PIXI.Text('Play',
                                {font: 'bold 32px ' + hnm.fontName, fill: '#ececec', align: 'center'});
                        text.position.x = (parent.width - text.width) / 2;
                        text.position.y = ((parent.height - text.height) / 2) - 8;
                        return text;
                    })(spr);

                    wcon.addChild(spr);
                    wcon.addChild(text1);

                    wcon.clickable(function () {
                        controller.onPlay();
                        $this.closePopup();
                    });
                    wcon.position.x = (parent.width - wcon.width) / 2;
                    wcon.position.y = 170;

                    return wcon;
                })(wrapper);
                /*
                var exchangeBtn = (function (sibling) {
                    var res = $w.PIXI.loader.resources;
                    var wcon = new $w.PIXI.Container();
                    var spr = new $w.PIXI.Sprite(res.popup_btn.texture);
                    var text1 = (function (parent) {
                        var text = new $w.PIXI.Text('Exchange',
                                {font: 'bold 32px ' + hnm.fontName, fill: '#ececec', align: 'center'});
                        text.position.x = (parent.width - text.width) / 2;
                        text.position.y = ((parent.height - text.height) / 2) - 8;
                        return text;
                    })(spr);

                    wcon.addChild(spr);
                    wcon.addChild(text1);

                    wcon.clickable(function () {
                        $this.closePopup();
                        $this.openPopupExchange($this.openPopupWelcome);
                    });

                    wcon.position.x = sibling.position.x;
                    wcon.position.y = sibling.position.y + sibling.height + 30;

                    return wcon;
                })(playBtn);
                var closebtn = (function (parent) {
                    var res = $w.PIXI.loader.resources;
                    var wcon = new $w.PIXI.Container();
                    var spr = new $w.PIXI.Sprite(res.popup_btn.texture);
                    var text1 = (function (parent) {
                        var text = new $w.PIXI.Text('Back to Island',
                                {font: 'bold 32px ' + hnm.fontName, fill: '#6ab6bb', align: 'center'});
                        text.position.x = (parent.width - text.width) / 2;
                        text.position.y = ((parent.height - text.height) / 2) - 8;
                        return text;
                    })(spr);

                    wcon.addChild(spr);
                    wcon.addChild(text1);

                    wcon.position.x = (parent.width - wcon.width) / 2;
                    wcon.position.y = 400;
                    wcon.clickable(controller.Exit);

                    return wcon;
                })(wrapper);
                */
                var buyEnergyBtn = (function (parent) {
                    var res = $w.PIXI.loader.resources;
                    var wcon = new $w.PIXI.Container();
                    var spr = new $w.PIXI.Sprite(res.popup_btn_disable.texture);

                    spr.scale.set(1.3, 1.3);
                    var text1 = (function (parent) {
                        var text = new $w.PIXI.Text('Refill Energy',
                                {font: 'bold 32px ' + hnm.fontName, fill: '#4d4d4d', align: 'center'});
                        text.position.x = (parent.width - text.width) / 2;
                        text.position.y = ((parent.height - text.height) / 2) - 8;
                        return text;
                    })(spr);

                    wcon.addChild(spr);
                    wcon.addChild(text1);

                    wcon.clickable(function () {
                        var onSuccess = function () {
                            $this.closePopup();
                            $this.openPopupWelcome();
                            $w.GameApp.Controller.RenderSaldo();
                        };
                        $w.GameApp.Controller.RefillEnergy(onSuccess);
                    });
                    wcon.position.x = (parent.width - wcon.width) / 2;
                    wcon.position.y = playBtn.position.y;

                    playBtn.visible = false;

                    return wcon;
                })(wrapper);
                var textEnergy = (function (parent) {
                    var text = new $w.PIXI.Text("You're out of energy.",
                            {font: 'normal 30px ' + hnm.fontName, fill: '#ff0000', align: 'center'});

                    text.position.x = (parent.width - text.width) / 2;
                    text.position.y = buyEnergyBtn.position.y - (text.height + 10);

                    return text;
                })(wrapper);
                var exitBtn = (function (sibling) {
                    var res = $w.PIXI.loader.resources;
                    var wcon = new $w.PIXI.Container();
                    var spr = new $w.PIXI.Sprite(res.popup_btn.texture);
                    var text1 = (function (parent) {
                        var text = new $w.PIXI.Text('Exit',
                                {font: 'bold 32px ' + hnm.fontName, fill: '#ececec', align: 'center'});
                        text.position.x = (parent.width - text.width) / 2;
                        text.position.y = ((parent.height - text.height) / 2) - 8;
                        return text;
                    })(spr);

                    wcon.addChild(spr);
                    wcon.addChild(text1);

                    wcon.clickable(controller.Exit);

                    wcon.position.x = sibling.position.x;
                    wcon.position.y = sibling.position.y + sibling.height + 30;

                    return wcon;
                })(playBtn);

                var totalEnergy = Number($w.GameApp.Models.Main.totalEnergy);
                if (totalEnergy <= 0) {
                    playBtn.visible = false;
                    textEnergy.visible = true;
                    buyEnergyBtn.visible = true;
                } else {
                    playBtn.visible = true;
                    textEnergy.visible = false;
                    buyEnergyBtn.visible = false;
                }

                container.addChild(wrapper);
                container.addChild(judul);
                container.addChild(playBtn);
                container.addChild(exitBtn);
                container.addChild(buyEnergyBtn);
                container.addChild(textEnergy);

                container.position.x = (bg.width - container.width) / 2;
                container.position.y = (bg.height - container.height) / 2;

                return container;
            })(bg);

            bg.addChild(box);
            bg.visible = true;
            $w.hatchNmatch.containerList.rubik.parent.visible = false;
        };
        $this.openPopupHelper = function (helperId) {
            var helper = $w.GameApp.Models.Helper.getById(Number(helperId));
            var res = $w.PIXI.loader.resources;
            var bg = $this.container;
            var box = (function (bg) {
                var container = new $w.PIXI.Container();
                var wrapper = (function () {
                    var spr = new $w.PIXI.Sprite(res.popup_box.texture);
                    spr.scale.set(0.9, 0.9);
                    return spr;
                })();
                var judul = (function (parent) {
                    var text = new $w.PIXI.Text(String(helper.name).toUpperCase(),
                            {font: 'bold 40px ' + hnm.fontName, fill: '#4d4d4d', align: 'center'});
                    text.position.x = (parent.width - text.width) / 2;
                    text.position.y = 30;
                    return text;
                })(wrapper);
                var icon = (function (parent, sibling) {
                    var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                    spr.clickable(function () {

                    });
                    spr.position.x = (parent.width - spr.width) / 2;
                    spr.position.y = sibling.position.y + sibling.height + 50;
                    return spr;
                })(wrapper, judul);
                var isi = (function (parent, sibling) {
                    var text = new $w.PIXI.Text(String(helper.description),
                            {font: 'bold 30px ' + hnm.fontName, fill: '#4d4d4d', align: 'center'});
                    text.position.x = (parent.width - text.width) / 2;
                    text.position.y = sibling.position.y + sibling.height + 40;
                    return text;
                })(wrapper, icon);
                var rowBtns = (function () {
                    var row = new $w.PIXI.Container();
                    var okbtn = (function () {
                        var res = $w.PIXI.loader.resources;
                        var wcon = new $w.PIXI.Container();
                        var spr = new $w.PIXI.Sprite(res.popup_btn.texture);
                        var text1 = (function (parent) {
                            var text = new $w.PIXI.Text('USE IT',
                                    {font: 'bold 32px ' + hnm.fontName, fill: '#ececec', align: 'center'});
                            text.position.x = (parent.width - text.width) / 2;
                            text.position.y = ((parent.height - text.height) / 2) - 8;
                            return text;
                        })(spr);

                        wcon.addChild(spr);
                        wcon.addChild(text1);

                        wcon.clickable(function () {
                            hnm.helper.run(helper.id);
                            $this.closePopup();
                        });
                        wcon.position.x = 80;
                        //wcon.position.y = 385;
                        return wcon;
                    })();
                    var closebtn = (function (sibling) {
                        var res = $w.PIXI.loader.resources;
                        var wcon = new $w.PIXI.Container();
                        var spr = new $w.PIXI.Sprite(res.popup_btn.texture);
                        var text1 = (function (parent) {
                            var text = new $w.PIXI.Text('TRY LATER',
                                    {font: 'bold 32px ' + hnm.fontName, fill: '#6ab6bb', align: 'center'});
                            text.position.x = (parent.width - text.width) / 2;
                            text.position.y = ((parent.height - text.height) / 2) - 8;
                            return text;
                        })(spr);

                        spr.alpha = 0;
                        wcon.addChild(spr);
                        wcon.addChild(text1);

                        wcon.position.x = (sibling.position.x + sibling.width);
                        //wcon.position.y = sibling.position.y;

                        wcon.clickable($this.closePopup);

                        return wcon;
                    })(okbtn);
                    var buybtn = (function (parent) {
                        var res = $w.PIXI.loader.resources;
                        var wcon = new $w.PIXI.Container();
                        var spr = new $w.PIXI.Sprite(res.popup_btn_disable.texture);
                        var text1 = (function (parent) {
                            var text = new $w.PIXI.Text('Purchase',
                                    {font: 'bold 32px ' + hnm.fontName, fill: '#4d4d4d', align: 'center'});
                            text.position.x = (parent.width - text.width) / 2;
                            text.position.y = ((parent.height - text.height) / 2) - 8;
                            return text;
                        })(spr);

                        wcon.addChild(spr);
                        wcon.addChild(text1);

                        wcon.clickable(function () {
                            var onSuccess = function () {
                                $this.closePopup();
                                $this.openPopupHelper(helperId);
                            };
                            $w.GameApp.Controller.purchaseHelper(helperId, onSuccess);
                        });
                        wcon.position.x = okbtn.position.x;
                        wcon.position.y = okbtn.position.y;

                        return wcon;
                    })(wrapper);
                    var saldo = $w.GameApp.Models.Helper.getSaldo(helperId);

                    if (saldo > 0) {
                        buybtn.visible = false;
                        okbtn.visible = true;
                    } else {
                        buybtn.visible = true;
                        okbtn.visible = false;
                    }

                    row.addChild(okbtn);
                    row.addChild(closebtn);
                    row.addChild(buybtn);
                    //row.width = okbtn.width + closebtn.width;
                    //row.position.x = (bg.width - row.width) / 2;
                    row.position.y = 480;

                    return row;
                })();

                container.addChild(wrapper);
                container.addChild(judul);
                container.addChild(icon);
                container.addChild(isi);
                container.addChild(rowBtns);

                container.position.x = (bg.width - container.width) / 2;
                container.position.y = (bg.height - container.height) / 2;

                return container;
            })(bg);

            bg.addChild(box);
            bg.visible = true;
        };
        
        /**
         * Popup menampilkan modul exchange char
         * @param {function} callback jika tombol close ditekan
         */
        $this.openPopupExchange = function (callback) {
            return false;
            var res = $w.PIXI.loader.resources;
            var bg = $this.container;
            var box = (function (bg) {
                var container = new $w.PIXI.Container();
                var wrapper = (function () {
                    var spr = new $w.PIXI.Sprite(res.popup_box.texture);
                    spr.scale.set(1.1, 1.1);
                    return spr;
                })();
                var judul = (function (parent) {
                    var text = new $w.PIXI.Text('EXCHANGE',
                            {font: 'bold 50px ' + hnm.fontName, fill: '#4d4d4d', align: 'center'});
                    text.position.x = (parent.width - text.width) / 2;
                    text.position.y = 30;
                    return text;
                })(wrapper);
                var closebtn = (function (parent) {
                    var res = $w.PIXI.loader.resources;
                    var wcon = new $w.PIXI.Container();
                    var spr = new $w.PIXI.Sprite(res.popup_btn.texture);
                    var text1 = (function (parent) {
                        var text = new $w.PIXI.Text('Exchange Later',
                                {font: 'bold 32px ' + hnm.fontName, fill: '#6ab6bb', align: 'center'});
                        text.position.x = (parent.width - text.width) / 2;
                        text.position.y = ((parent.height - text.height) / 2) - 8;
                        return text;
                    })(spr);

                    spr.alpha = 0;
                    wcon.addChild(spr);
                    wcon.addChild(text1);

                    wcon.position.x = (parent.width - wcon.width) / 2;
                    wcon.position.y = 630;
                    wcon.clickable(function () {
                        $this.closePopup();
                        if (typeof callback === 'function') {
                            callback();
                        }
                    });

                    return wcon;
                })(wrapper);
                var xwidth = res.popup_btn.texture.width;
                var xheight = 0;
                var idx = 0;
                var table = new $w.PIXI.Container();

                for (var baris = 0; baris < 2; baris++) {
                    var row = new $w.PIXI.Container();

                    for (var kolom = 0; kolom < 3; kolom++) {
                        var cscore = $w.hatchNmatch.Data.scores[idx];
                        var minRecruit = Number(cscore.exch);
                        var col = new $w.PIXI.Container();
                        var icon = (function () {
                            var cid = cscore.cid;
                            var spr = new $w.PIXI.Sprite(res['sc_' + cid].texture);

                            spr.position.x = (xwidth - spr.width) / 2;

                            return spr;
                        })();
                        var score = (function () {
                            var text = new $w.PIXI.Text(cscore.total,
                                    {font: 'bold 40px ' + hnm.fontName, fill: '#4d4d4d', align: 'center'});
                            text.position.x = (xwidth - text.width) / 2;
                            text.position.y = icon.position.y + icon.height + 15;
                            return text;
                        })();
                        var btn = (function () {
                            var res = $w.PIXI.loader.resources;
                            var btncon = new $w.PIXI.Container();
                            var spr = new $w.PIXI.Sprite(res.popup_btn_disable.texture);
                            var warnaFont = '#4d4d4d';

                            if (Number(cscore.total) >= minRecruit) {
                                spr = new $w.PIXI.Sprite(res.popup_btn.texture);
                                btncon.cid = cscore.cid;
                                btncon.clickable(function () {
                                    $w.GameApp.Controller.RecruitChar(this.cid, function(){
                                        $this.closePopup();
                                        $this.openPopupExchange(callback);
                                    });
                                });
                                warnaFont = '#ececec';
                            } else {
                                btncon.clickable(function () {
                                    $w.showAlert('Need ' + minRecruit + ' to recruit this char.');
                                });
                                warnaFont = '#4d4d4d';
                            }

                            var text1 = (function (parent) {
                                var text = new $w.PIXI.Text('Recruit',
                                        {font: 'bold 32px ' + hnm.fontName, fill: warnaFont, align: 'center'});
                                text.position.x = (parent.width - text.width) / 2;
                                text.position.y = ((parent.height - text.height) / 2) - 8;
                                return text;
                            })(spr);

                            btncon.addChild(spr);
                            btncon.addChild(text1);

                            btncon.position.y = score.position.y + score.height + 15;
                            return btncon;
                        })();

                        col.addChild(icon);
                        col.addChild(score);
                        col.addChild(btn);

                        col.position.x = xwidth * kolom;

                        row.addChild(col);
                        idx++;
                    }

                    row.position.y = (judul.position.y + judul.height + 30) + ((xheight + 30) * baris);
                    row.position.x = (wrapper.width - row.width) / 2;
                    table.addChild(row);
                    xheight = table.children[baris].height;
                }

                container.addChild(wrapper);
                container.addChild(judul);
                container.addChild(closebtn);
                container.addChild(judul);
                container.addChild(table);

                container.position.x = (bg.width - container.width) / 2;
                container.position.y = (bg.height - container.height) / 2;

                return container;
            })(bg);

            bg.addChild(box);
            bg.visible = true;
        };
        $this.createContainer = function (callback) {
            var res = $w.PIXI.loader.resources;
            var bg = new $w.PIXI.Sprite(res.popup_bg.texture);

            bg.interactive = true;
            bg.visible = false;

            //-- inject container list
            containerList.popup = bg;
            $this.container = bg;

            if (typeof callback === 'function') {
                callback();
            }

            return bg;
        };

        return $this;
    }

    $w.GameApp.myPopup = popup;
})(this);


/**
 * Init all about game
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {

    var hnm = {};
    var regionId = 0;

    /**
     * Init game hatch n match
     * @param {int} _regionId
     * @returns {undefined}
     */
    var setup = function (_regionId) {
        hnm.regionId = $w.GameApp.Controller.RegionId = $w.GameApp.Models.RegionId = regionId = 0;
        hnm.initRenderer();
        hnm.initializeAssets();
    };
    var pixiCharm = new $w.Charm($w.PIXI);
    var controller = $w.GameApp.Controller;
    var blockEnum = {
        TOP: 2,
        LEFT: 0,
        FRONT: 4,
        RIGHT: 1,
        BOTTOM: 3,
        BACK: 5
    };
    var containerList = {
        rubik: new $w.PIXI.Container(),
        moveLeft: new $w.PIXI.Container(),
        score: new $w.PIXI.Container(),
        popup: new $w.PIXI.Container(),
        helperList: [],
        helperBadge: [],
        saldo: {
            diamond: new $w.PIXI.Container(),
            coin: new $w.PIXI.Container(),
            energy: new $w.PIXI.Container()
        },
        switchableIcons: {
            doublescore: {},
            eliminatechar: {},
            golden: {}
        },
        actionPanel: {},
        imdone: {},
        goldenhelper: {},
        properText: {},
        layerAnim: {}
    };
    var scoring = (function () {
        var self = {};

        self.isDoubleScore = false;
        self.renderScore = function () {
            var scoreContainer = containerList.score;
            var icons = (function () {
                var acontainer = containerList.score;
                var result = [];
                for (var i = 0; i < acontainer.children.length; i++) {
                    var icon = acontainer.children[i];
                    if (icon.class && icon.class === 'iconchar') {
                        result.push(icon);
                    }
                }
                return result;
            })();
            var oldScores = (function () {
                var result = [];
                for (var i = 0; i < scoreContainer.children.length; i++) {
                    var spr = scoreContainer.children[i];
                    if (spr.class && spr.class === 'scorechar') {
                        result.push(spr);
                    }
                }
                return result;
            })();
            var newScores = (function () {
                var result = [];
                for (var i = 0; i < icons.length; i++) {
                    var sprite = icons[i];
                    var cid = sprite.cid;
                    var score = String(self.getScore(cid));
                    var textscore = (function (sibling) {
                        var text = new $w.PIXI.Text(score,
                                {font: 'bold 40px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = sibling.position.x + ((sibling.width - text.width) / 2);
                        text.position.y = sibling.position.y + sibling.height;

                        text.name = cid;
                        text.class = 'scorechar';
                        return text;
                    })(sprite);

                    result.push(textscore);
                }
                return result;
            })();

            //-- hapus old score
            for (var i = 0; i < oldScores.length; i++) {
                scoreContainer.removeChild(oldScores[i]);
                if (oldScores[i] && oldScores[i].destroy) {
                    oldScores[i].destroy();
                }
            }

            //-- add new score
            for (var i = 0; i < newScores.length; i++) {
                scoreContainer.addChild(newScores[i]);
            }

        };

        /**
         * Untuk menambah Score char sekaligus perhitungan bonus
         * @param {int} cid
         * @param {array} matchBlocks berisi object {cid, idx}
         * @returns {undefined}
         */
        self.increaseScore = function (cid, matchBlocks) {
            var id = Number(cid);
            var doubleScoreBonus = 0;
            var patternBonus = self.getBonus(matchBlocks);

            if (self.isDoubleScore === true) {
                doubleScoreBonus = matchBlocks.length;
            }

            var totalscore = matchBlocks.length + patternBonus + doubleScoreBonus;
            for (var i = 0; i < hnm.Data.scores.length; i++) {
                if (id === hnm.Data.scores[i].cid) {
                    hnm.Data.scores[i].total = Number(hnm.Data.scores[i].total) + totalscore;
                    self.showScore(matchBlocks.length, matchBlocks[0]);
                    break;
                }
            }

        };
        self.getScore = function (cid) {
            var id = Number(cid);
            for (var i = 0; i < hnm.Data.scores.length; i++) {
                if (id === hnm.Data.scores[i].cid) {
                    return Number(hnm.Data.scores[i].total);
                }
            }
            return 0;
        };
        self.getBonus = function (blockPattern) {
            var selectedBlock = (function () {
                var result = [];
                for (var i = 0; i < blockPattern.length; i++) {
                    result.push(blockPattern[i].idx);
                }
                return result;
            })();
            var bonus = 0;

            //-- inject requirement
            if (selectedBlock.length < 8) {
                //return bonus = 0;
            }

            /**
             * x2score
             */
            /*            
             (function () {
             //-- inject requirement
             if (selectedBlock.length !== 8) {
             return;
             }
             var pattern = [];
             pattern[0] = hnm.cubicArray.getColElements(1);
             pattern[1] = $w.clone(pattern[0]).reverse();
             pattern[2] = hnm.cubicArray.getColElements(8);
             pattern[3] = $w.clone(pattern[2]).reverse();
             
             pattern[4] = hnm.cubicArray.getRowElements(1);
             pattern[5] = $w.clone(pattern[4]).reverse();
             pattern[6] = hnm.cubicArray.getRowElements(8);
             pattern[7] = $w.clone(pattern[6]).reverse();
             
             for (var i = 0; i < pattern.length; i++) {
             var isMatch = pattern[i].equals(selectedBlock);
             if (isMatch) {
             bonus = 8;
             break;
             }
             }
             })();
             */

            /**
             * x3score
             */
            /*            
             (function () {
             //-- inject requirement
             if (selectedBlock.length !== 15) {
             return;
             }
             var pattern = [];
             pattern[0] = (function () {
             var arr1 = hnm.cubicArray.getColElements(1);
             var arr2 = hnm.cubicArray.getRowElements(8);
             
             arr2.splice(0, 1);
             
             return arr1.concat(arr2);
             })();
             pattern[1] = $w.clone(pattern[0]).reverse();
             pattern[2] = (function () {
             var arr1 = hnm.cubicArray.getRowElements(8);
             var arr2 = hnm.cubicArray.getColElements(8).reverse();
             
             arr2.splice(0, 1);
             
             return arr1.concat(arr2);
             })();
             pattern[3] = $w.clone(pattern[2]).reverse();
             
             pattern[4] = (function () {
             var arr1 = hnm.cubicArray.getColElements(8).reverse();
             var arr2 = hnm.cubicArray.getRowElements(1).reverse();
             
             arr2.splice(0, 1);
             
             return arr1.concat(arr2);
             })();
             pattern[5] = $w.clone(pattern[4]).reverse();
             pattern[6] = (function () {
             var arr1 = hnm.cubicArray.getRowElements(1).reverse();
             var arr2 = hnm.cubicArray.getColElements(1);
             
             arr2.splice(0, 1);
             
             return arr1.concat(arr2);
             })();
             pattern[7] = $w.clone(pattern[6]).reverse();
             
             for (var i = 0; i < pattern.length; i++) {
             var isMatch = pattern[i].equals(selectedBlock);
             if (isMatch) {
             bonus = 30;
             break;
             }
             }
             })();
             */

            /**
             * x4score
             */
            (function () {
                //-- inject requirement
                if (selectedBlock.length !== 22) {
                    return;
                }
                var pattern = [];
                pattern[0] = (function () {
                    var arr1 = hnm.cubicArray.getRowElements(1).reverse();
                    var arr2 = hnm.cubicArray.getColElements(1);
                    var arr3 = hnm.cubicArray.getRowElements(8);

                    arr2.splice(0, 1);
                    arr3.splice(0, 1);

                    var merge = arr1.concat(arr2);

                    return merge.concat(arr3);
                })();
                pattern[1] = $w.clone(pattern[0]).reverse();
                pattern[2] = (function () {
                    var arr1 = hnm.cubicArray.getColElements(1);
                    var arr2 = hnm.cubicArray.getRowElements(8);
                    var arr3 = hnm.cubicArray.getColElements(8).reverse();

                    arr2.splice(0, 1);
                    arr3.splice(0, 1);

                    var merge = arr1.concat(arr2);

                    return merge.concat(arr3);
                })();
                pattern[3] = $w.clone(pattern[2]).reverse();

                pattern[4] = (function () {
                    var arr1 = hnm.cubicArray.getRowElements(1);
                    var arr2 = hnm.cubicArray.getColElements(8);
                    var arr3 = hnm.cubicArray.getRowElements(8).reverse();

                    arr2.splice(0, 1);
                    arr3.splice(0, 1);

                    var merge = arr1.concat(arr2);

                    return merge.concat(arr3);
                })();
                pattern[5] = $w.clone(pattern[4]).reverse();
                pattern[6] = (function () {
                    var arr1 = hnm.cubicArray.getColElements(1).reverse();
                    var arr2 = hnm.cubicArray.getRowElements(1);
                    var arr3 = hnm.cubicArray.getColElements(8);

                    arr2.splice(0, 1);
                    arr3.splice(0, 1);

                    var merge = arr1.concat(arr2);

                    return merge.concat(arr3);
                })();
                pattern[7] = $w.clone(pattern[6]).reverse();

                for (var i = 0; i < pattern.length; i++) {
                    var isMatch = pattern[i].equals(selectedBlock);
                    if (isMatch) {
                        bonus = 66;
                        break;
                    }
                }
            })();

            /**
             * x5score
             */
            (function () {
                //-- inject requirement
                if (selectedBlock.length !== 28) {
                    return;
                }
                /*
                 var pattern = [];
                 pattern[0] = (function () {
                 var arr1 = hnm.cubicArray.getColElements(1);
                 var arr2 = hnm.cubicArray.getRowElements(8);
                 var arr3 = hnm.cubicArray.getColElements(8).reverse();
                 var arr4 = hnm.cubicArray.getRowElements(1).reverse();
                 
                 arr2.splice(0, 1);
                 arr3.splice(0, 1);
                 arr4.splice(0, 1);
                 arr4.splice(arr4.length - 1, 1);
                 
                 var merge1 = arr1.concat(arr2);
                 var merge2 = merge1.concat(arr3);
                 
                 return merge2.concat(arr4);
                 })();
                 pattern[1] = (function () {
                 var arr1 = hnm.cubicArray.getRowElements(8);
                 var arr2 = hnm.cubicArray.getColElements(8).reverse();
                 var arr3 = hnm.cubicArray.getRowElements(1).reverse();
                 var arr4 = hnm.cubicArray.getColElements(1);
                 
                 arr2.splice(0, 1);
                 arr3.splice(0, 1);
                 arr4.splice(0, 1);
                 arr4.splice(arr4.length - 1, 1);
                 
                 var merge1 = arr1.concat(arr2);
                 var merge2 = merge1.concat(arr3);
                 
                 return merge2.concat(arr4);
                 })();
                 pattern[2] = (function () {
                 var arr1 = hnm.cubicArray.getColElements(8).reverse();
                 var arr2 = hnm.cubicArray.getRowElements(1).reverse();
                 var arr3 = hnm.cubicArray.getColElements(1);
                 var arr4 = hnm.cubicArray.getRowElements(8);
                 
                 arr2.splice(0, 1);
                 arr3.splice(0, 1);
                 arr4.splice(0, 1);
                 arr4.splice(arr4.length - 1, 1);
                 
                 var merge1 = arr1.concat(arr2);
                 var merge2 = merge1.concat(arr3);
                 
                 return merge2.concat(arr4);
                 })();
                 pattern[3] = (function () {
                 var arr1 = hnm.cubicArray.getRowElements(1).reverse();
                 var arr2 = hnm.cubicArray.getColElements(1);
                 var arr3 = hnm.cubicArray.getRowElements(8);
                 var arr4 = hnm.cubicArray.getColElements(8).reverse();
                 
                 arr2.splice(0, 1);
                 arr3.splice(0, 1);
                 arr4.splice(0, 1);
                 arr4.splice(arr4.length - 1, 1);
                 
                 var merge1 = arr1.concat(arr2);
                 var merge2 = merge1.concat(arr3);
                 
                 return merge2.concat(arr4);
                 })();
                 */

                var pattern = (function () {
                    var arr1 = hnm.cubicArray.getColElements(1);
                    var arr2 = hnm.cubicArray.getRowElements(8);
                    var arr3 = hnm.cubicArray.getColElements(8).reverse();
                    var arr4 = hnm.cubicArray.getRowElements(1).reverse();

                    arr2.splice(0, 1);
                    arr3.splice(0, 1);
                    arr4.splice(0, 1);
                    arr4.splice(arr4.length - 1, 1);

                    var merge1 = arr1.concat(arr2);
                    var merge2 = merge1.concat(arr3);

                    return merge2.concat(arr4);
                })().sort(function (a, b) {
                    return a - b;
                });

                var blocks = $w.clone(selectedBlock).sort(function (a, b) {
                    return a - b;
                });

                var isMatch = true;
                for (var i = 0; i < pattern.length; i++) {
                    if (blocks[i] !== pattern[i]) {
                        isMatch = false;
                        break;
                    }
                }

                if (isMatch) {
                    bonus = 28 * 4;
                }

            })();

            /** 
             * x10score
             */
            if (selectedBlock.length === 64) {
                bonus = 64 * 9;
            }



            return bonus;
        };
        self.showScore = function (angka, block, patternBonus) {
            var string = (function () {
                var result = '+' + angka;

                if (scoring.isDoubleScore === true) {
                    result += ' (2x)';
                }
                if (patternBonus === 66) {
                    result += ' (4x)';
                }
                if (angka === 64) {
                    result += ' (x10) (100 coin)';
                }

                return result;
            })();
            var text = new $w.PIXI.Text(string,
                    {font: 'bold 50px ' + hnm.fontName, fill: '#00000', align: 'center'});
            text.position.x = (112 * (block.col - 1)) + 20;
            text.position.y = (112 * (block.row - 1)) + (112 / 2);

            var maxY = text.position.y - 200;

            containerList.properText.addChild(text);

            function animating() {
                if (text.position.y <= maxY) {
                    return cleanup();
                }
                $w.requestAnimationFrame(animating);
                text.position.y -= 5;
            }

            function cleanup() {
                containerList.properText.removeChild(text);
            }
            animating();
        };

        return self;
    })();
    var PopupModul = new $w.GameApp.myPopup(hnm, containerList);
    var mynoty = (function () {
        var notif = {};
        var noty = null;

        notif.show = function (string) {
            if (noty !== null) {
                return;
            }
            var text = new $w.PIXI.Text(string,
                    {font: 'normal 30px ' + hnm.fontName, fill: '#ff0000', align: 'center'});
            text.position.x = (1080 - text.width) / 2;
            text.position.y = 420;

            hnm.root.addChild(text);

            noty = text;
        };
        notif.close = function () {
            if (noty) {
                hnm.root.removeChild(noty);
            }

            if (noty && noty.destroy) {
                noty.destroy();
                noty = null;
            }
        };
        return notif;
    })();

    /**
     * Untuk urusan swipe block
     * @param {type} hnm
     * @returns {undefined}
     */
    (function (hnm) {
        var boxsize = 112;
        function rubikInteraction(sprite) {
            var self = sprite;
            var matchInteraction = (function () {
                var interac = {};
                interac.noop = function (evt) {
                    self.isHolding = true;
                    self.lastTimestamp = evt.data.originalEvent.timeStamp;
                    self.countdown = $w.setTimeout(function () {
                        self.isHolding = false;
                        //console.log('holding disapear');
                    }, 300);
                };
                interac.move = function (evt) {
                    var bg = $w.hatchNmatch.containerList.rubik.parent;
                    if (!bg.visible) {
                        return;
                    }
                    if (!self.isHolding && self.selectedCid) {
                        return;
                    }
                    var wrubik = containerList.rubik.children[0];
                    var coord = evt.data.getLocalPosition(wrubik);
                    var max = 112 * 8;

                    //-- cek coordinat gak boleh kurang dari nol 
                    if (coord.x < 0 ||
                            coord.y < 0 ||
                            coord.x > max ||
                            coord.y > max) {
                        return;
                    }

                    var block = matchInteraction.getBlockProp(coord);

                    var isSimilarBlockCid = (block.cid === self.selectedCid);
                    var isNotJumping = (function () {
                        var check = true;
                        if (self.matchBlocks.length === 0) {
                            return true;
                        }

                        var lastblock = self.matchBlocks[self.matchBlocks.length - 1];
                        var vertikal = Math.abs(lastblock.row - block.row);
                        var horizontal = Math.abs(lastblock.col - block.col);

                        if (vertikal > 1) {
                            return false;
                        }

                        if (horizontal > 1) {
                            return false;
                        }

                        //-- jika selisih vertikal dan horizontal itu sama berarti diagonal
                        if (horizontal === vertikal) {
                            return false;
                        }

                        return check;
                    })();


                    if (isSimilarBlockCid && isNotJumping && block.cid !== 0) {
                        interac.matchingBlock(block);
                    }

                };
                interac.getBlockProp = function (points) {
                    var blockLoc = {};

                    blockLoc.col = Math.ceil(points.x / boxsize);
                    blockLoc.row = Math.ceil(points.y / boxsize);
                    blockLoc.idx = hnm.cubicArray.getIndexArray(blockLoc.row, blockLoc.col);
                    blockLoc.cid = hnm.cubicArray.data[blockEnum.FRONT][blockLoc.idx];

                    return blockLoc;
                };
                interac.resetMatch = function () {
                    $w.clearTimeout(self.countdown);
                    self.isHolding = false;
                    self.matchBlocks = [];
                    self.selectedCid = null;

                    var layer = (function () {
                        var properlayer;
                        var parentCont = self.parent;

                        for (var i = 0; i < parentCont.children.length; i++) {
                            if (parentCont.children[i].name === 'layer') {
                                properlayer = parentCont.children[i];
                                break;
                            }
                        }
                        return properlayer;
                    })();
                    if (layer.children.length > 0) {
                        for (var i = 0; i < layer.children.length; i++) {
                            var old = layer.children[i];
                            if (old && old.destroy) {
                                layer.removeChild(old);
                                old.destroy();
                            }
                        }
                    }
                };
                interac.onstart = function (evt) {
                    if (!self.isHolding) {
                        return;
                    }

                    $w.clearTimeout(self.countdown);


                    var wrubik = containerList.rubik.children[0];
                    var coord = evt.data.getLocalPosition(wrubik);
                    var blockProp = matchInteraction.getBlockProp(coord);
                    var rubik = containerList.rubik.children[0];
                    var block = rubik.children[blockProp.idx];

                    self.selectedCid = blockProp.cid;

                    pixiCharm.fadeOut(block, 10).onComplete = function () {
                        pixiCharm.fadeIn(block, 10);
                    };

                };
                interac.onEndSelected = function (evt) {
                    //console.log('end selecting block');
                    var matchBlocks = $w.clone(self.matchBlocks);
                    var arrayIdx = (function (arrayBlock) {
                        var output = [];
                        for (var i = 0; i < arrayBlock.length; i++) {
                            output.push(arrayBlock[i].idx);
                        }
                        return output;
                    })(matchBlocks);
                    var callbackSuccess = function () {
                        var rubikdepan = hnm.cubicArray.data[blockEnum.FRONT];
                        for (var i = 0; i < matchBlocks.length; i++) {
                            var idx = matchBlocks[i].idx;
                            rubikdepan[idx] = 0;
                        }

                        scoring.increaseScore(self.selectedCid, matchBlocks);
                        scoring.renderScore();
                        hnm.cubicArray.renderRubik();
                        interac.resetMatch();
                    };
                    var afterAnimate = function () {
                        $w.GameSound('match');

                        if (matchBlocks.length === 3) {
                            $w.hatchNmatch.animation.play('great');
                        }

                        if (matchBlocks.length >= 4 && matchBlocks.length <= 6) {
                            $w.hatchNmatch.animation.play('awesome');
                        }

                        if (matchBlocks.length >= 7 && matchBlocks.length < 10) {
                            $w.hatchNmatch.animation.play('fantastic');
                        }

                        if (matchBlocks.length >= 10) {
                            $w.hatchNmatch.animation.play('spectacular');
                        }
                    };

                    //-- validasi dulu sebelum di kirim ke server
                    if (matchBlocks.length < 3) {
                        return interac.resetMatch();
                    }
                    var pbns = scoring.getBonus(matchBlocks);
                    //$w.GameApp.Models.Main.matching(self.selectedCid, arrayIdx, pbns, callbackSuccess);

                    $w.GameApp.Models.Main.matching(self.selectedCid, arrayIdx, pbns, function () {
                        scoring.renderScore();
                    });
                    callbackSuccess();

                    $w.hatchNmatch.animation.matchingBlocks(matchBlocks);
                    $w.setTimeout(afterAnimate, 350);
                };
                interac.matchingBlock = function (blockProp) {
                    //var rubik = containerList.rubik.children[0];
                    var res = $w.PIXI.loader.resources;

                    //-- inject validasi

                    function renderConnectedBlock() {
                        var nBlock = self.matchBlocks.length;
                        var newContainer = new $w.PIXI.Container();
                        var layer = (function () {
                            var properlayer;
                            var parentCont = self.parent;

                            for (var i = 0; i < parentCont.children.length; i++) {
                                if (parentCont.children[i].name === 'layer') {
                                    properlayer = parentCont.children[i];
                                    break;
                                }
                            }
                            return properlayer;
                        })();
                        var initBubbleBlock = function () {
                            //-- create connected
                            for (var i = 0; i < nBlock; i++) {
                                var current = self.matchBlocks[i];
                                var prev = self.matchBlocks[i - 1];
                                var next = self.matchBlocks[i + 1];
                                var spr;
                                if (i === 0) {
                                    //-- one way
                                    //console.log('kepala');

                                    //-- cek arah kepala
                                    if (current.row === next.row) {
                                        if (current.col > next.col) {
                                            //console.log('kepala hadap kiri');
                                            spr = new $w.PIXI.Sprite(res['con_left_' + self.selectedCid].texture);
                                        } else {
                                            //console.log('kepala hadap kanan');
                                            spr = new $w.PIXI.Sprite(res['con_right_' + self.selectedCid].texture);
                                        }
                                    } else {
                                        if (current.row > next.row) {
                                            //console.log('kepala hadap atas');
                                            spr = new $w.PIXI.Sprite(res['con_up_' + self.selectedCid].texture);
                                        } else {
                                            //console.log('kepala hadap bawah');
                                            spr = new $w.PIXI.Sprite(res['con_down_' + self.selectedCid].texture);
                                        }
                                    }

                                }

                                if (i === (nBlock - 1)) {
                                    //-- cek arah ekor
                                    if (current.row === prev.row) {
                                        if (current.col > prev.col) {
                                            //console.log('ekor hadap kiri');
                                            spr = new $w.PIXI.Sprite(res['con_left_' + self.selectedCid].texture);
                                        } else {
                                            //console.log('ekor hadap kanan');
                                            spr = new $w.PIXI.Sprite(res['con_right_' + self.selectedCid].texture);
                                        }
                                    } else {
                                        if (current.row > prev.row) {
                                            //console.log('ekor hadap atas');
                                            spr = new $w.PIXI.Sprite(res['con_up_' + self.selectedCid].texture);
                                        } else {
                                            //console.log('ekor hadap bawah');
                                            spr = new $w.PIXI.Sprite(res['con_down_' + self.selectedCid].texture);
                                        }
                                    }
                                }

                                //-- badan 2 arah
                                if (i !== 0 && i !== nBlock - 1) {
                                    //-- atas / bawah
                                    var prevWay = 'right';
                                    var nextWay = 'up';

                                    if (current.row === prev.row) {
                                        if (current.col > prev.col) {
                                            //console.log('arah 1 block ke ' + (i + 1) + ' hadap kiri');
                                            prevWay = 'left';
                                        } else {
                                            //console.log('arah 1 block ke ' + (i + 1) + ' hadap kanan');
                                            prevWay = 'right';
                                        }
                                    } else {
                                        if (current.row > prev.row) {
                                            //console.log('arah 1 block ke ' + (i + 1) + ' hadap atas');
                                            prevWay = 'up';
                                        } else {
                                            //console.log('arah 1 block ke ' + (i + 1) + ' hadap bawah');
                                            prevWay = 'down';
                                        }
                                    }

                                    if (current.row === next.row) {
                                        if (current.col > next.col) {
                                            //console.log('arah 2 block ke ' + (i + 1) + ' hadap kiri');
                                            nextWay = 'left';
                                        } else {
                                            //console.log('arah 2 block ke ' + (i + 1) + ' hadap kanan');
                                            nextWay = 'right';
                                        }
                                    } else {
                                        if (current.row > next.row) {
                                            //console.log('arah 2 block ke ' + (i + 1) + ' hadap atas');
                                            nextWay = 'up';
                                        } else {
                                            //console.log('arah 2 block ke ' + (i + 1) + ' hadap bawah');
                                            nextWay = 'down';
                                        }
                                    }
                                    var textName = 'con_' + prevWay + '_' + nextWay + '_' + self.selectedCid;
                                    if (!res[textName] || !res[textName].texture) {
                                        textName = 'con_' + nextWay + '_' + prevWay + '_' + self.selectedCid;
                                    }
                                    //console.log(textName);
                                    if (!res[textName] || !res[textName].texture) {
                                        return interac.resetMatch();
                                    }

                                    spr = new $w.PIXI.Sprite(res[textName].texture);
                                }

                                spr.position.x = 112 * (current.col - 1);
                                spr.position.y = 112 * (current.row - 1);

                                newContainer.addChild(spr);
                                // console.log(spr)
                            }
                        };
                        var render = function () {
                            var i = layer.children.length;
                            while (i--) {
                                var old = layer.children[i];
                                if (old && old.destroy) {
                                    layer.removeChild(old);
                                    old.destroy();
                                }
                            }
                            /*
                             if (layer.children.length > 0) {
                             for (var i = 0; i < layer.children.length; i++) {
                             var old = layer.children[i];
                             if (old && old.destroy) {
                             layer.removeChild(old);
                             old.destroy();
                             }
                             }
                             }
                             */
                            layer.addChild(newContainer);
                        };

                        if (nBlock <= 1) {
                            return render();
                        }

                        initBubbleBlock();
                        render();

                    }

                    function addBlock() {
                        self.matchBlocks.push(blockProp);
                        renderConnectedBlock();
                    }

                    function removeBlock() {
                        var temp = [];
                        for (var i = 0; i < self.matchBlocks.length; i++) {
                            var block = self.matchBlocks[i];
                            temp.push(block);

                            if (block.idx === blockProp.idx) {
                                self.matchBlocks = temp;
                                renderConnectedBlock();
                                break
                            }
                        }
                    }

                    function checkIfExist(blockProperties) {
                        var isExist = false;

                        for (var i = 0; i < self.matchBlocks.length; i++) {
                            var block = self.matchBlocks[i];
                            if (block.idx === blockProperties.idx) {
                                isExist = true;
                                break
                            }
                        }
                        return isExist;
                    }

                    if (self.matchBlocks.length === 0) {
                        addBlock();
                    } else {
                        var lastBlock = self.matchBlocks[self.matchBlocks.length - 1];
                        if (lastBlock.idx !== blockProp.idx) {
                            var isExist = checkIfExist(blockProp);
                            if (isExist) {
                                removeBlock();
                            } else {
                                addBlock();
                            }
                        }
                    }

                };
                return interac;
            })();
            var pulse;
            var moveblockInteraction = (function () {
                var interac = {};
                var swipeMode = (function () {
                    var swipe = {};
                    swipe.down = function (idx) {
                        var col = hnm.cubicArray.getColNum(idx);
                        var rowElms = hnm.cubicArray.getRowElements(col);
                        var temp = $w.clone(hnm.cubicArray.data);
                        var data = hnm.cubicArray.data;

                        //-- front
                        (function () {
                            var block = data[blockEnum.FRONT];
                            block[rowElms[0]] = temp[blockEnum.TOP][rowElms[7]];
                            block[rowElms[1]] = temp[blockEnum.FRONT][rowElms[0]];
                            block[rowElms[2]] = temp[blockEnum.FRONT][rowElms[1]];
                            block[rowElms[3]] = temp[blockEnum.FRONT][rowElms[2]];
                            block[rowElms[4]] = temp[blockEnum.FRONT][rowElms[3]];
                            block[rowElms[5]] = temp[blockEnum.FRONT][rowElms[4]];
                            block[rowElms[6]] = temp[blockEnum.FRONT][rowElms[5]];
                            block[rowElms[7]] = temp[blockEnum.FRONT][rowElms[6]];
                        })();

                        //-- bottom
                        (function () {
                            var block = data[blockEnum.BOTTOM];
                            block[rowElms[0]] = temp[blockEnum.FRONT][rowElms[7]];
                            block[rowElms[1]] = temp[blockEnum.BOTTOM][rowElms[0]];
                            block[rowElms[2]] = temp[blockEnum.BOTTOM][rowElms[1]];
                            block[rowElms[3]] = temp[blockEnum.BOTTOM][rowElms[2]];
                            block[rowElms[4]] = temp[blockEnum.BOTTOM][rowElms[3]];
                            block[rowElms[5]] = temp[blockEnum.BOTTOM][rowElms[4]];
                            block[rowElms[6]] = temp[blockEnum.BOTTOM][rowElms[5]];
                            block[rowElms[7]] = temp[blockEnum.BOTTOM][rowElms[6]];
                        })();

                        //-- back
                        (function () {
                            //-- dibalik jika inisiator col = 7 maka rowElms start = 0
                            var block = data[blockEnum.BACK];
                            var colReverse = hnm.cubicArray.getBackSideIndex(col);
                            var rowElmsReverse = hnm.cubicArray.getRowElements(colReverse);

                            block[rowElmsReverse[7]] = temp[blockEnum.BOTTOM][rowElms[7]];
                            block[rowElmsReverse[6]] = temp[blockEnum.BACK][rowElmsReverse[7]];
                            block[rowElmsReverse[5]] = temp[blockEnum.BACK][rowElmsReverse[6]];
                            block[rowElmsReverse[4]] = temp[blockEnum.BACK][rowElmsReverse[5]];
                            block[rowElmsReverse[3]] = temp[blockEnum.BACK][rowElmsReverse[4]];
                            block[rowElmsReverse[2]] = temp[blockEnum.BACK][rowElmsReverse[3]];
                            block[rowElmsReverse[1]] = temp[blockEnum.BACK][rowElmsReverse[2]];
                            block[rowElmsReverse[0]] = temp[blockEnum.BACK][rowElmsReverse[1]];
                        })();

                        //-- top
                        (function () {
                            var block = data[blockEnum.TOP];
                            var colReverse = hnm.cubicArray.getBackSideIndex(col);
                            var rowElmsReverse = hnm.cubicArray.getRowElements(colReverse);
                            //console.log(rowElmsReverse);
                            block[rowElms[0]] = temp[blockEnum.BACK][rowElmsReverse[0]];
                            block[rowElms[1]] = temp[blockEnum.TOP][rowElms[0]];
                            block[rowElms[2]] = temp[blockEnum.TOP][rowElms[1]];
                            block[rowElms[3]] = temp[blockEnum.TOP][rowElms[2]];
                            block[rowElms[4]] = temp[blockEnum.TOP][rowElms[3]];
                            block[rowElms[5]] = temp[blockEnum.TOP][rowElms[4]];
                            block[rowElms[6]] = temp[blockEnum.TOP][rowElms[5]];
                            block[rowElms[7]] = temp[blockEnum.TOP][rowElms[6]];
                        })();

                        hnm.cubicArray.renderRubik();
                        hnm.move.increase('down', col);

                    };
                    swipe.up = function (idx) {
                        var col = hnm.cubicArray.getColNum(idx);
                        var rowElms = hnm.cubicArray.getRowElements(col);
                        var temp = $w.clone(hnm.cubicArray.data);
                        var data = hnm.cubicArray.data;

                        //-- front
                        (function () {
                            var block = data[blockEnum.FRONT];
                            block[rowElms[0]] = temp[blockEnum.FRONT][rowElms[1]];
                            block[rowElms[1]] = temp[blockEnum.FRONT][rowElms[2]];
                            block[rowElms[2]] = temp[blockEnum.FRONT][rowElms[3]];
                            block[rowElms[3]] = temp[blockEnum.FRONT][rowElms[4]];
                            block[rowElms[4]] = temp[blockEnum.FRONT][rowElms[5]];
                            block[rowElms[5]] = temp[blockEnum.FRONT][rowElms[6]];
                            block[rowElms[6]] = temp[blockEnum.FRONT][rowElms[7]];
                            block[rowElms[7]] = temp[blockEnum.BOTTOM][rowElms[0]];
                        })();

                        //-- bottom
                        (function () {
                            var block = data[blockEnum.BOTTOM];
                            var colReverse = hnm.cubicArray.getBackSideIndex(col);
                            var rowElmsReverse = hnm.cubicArray.getRowElements(colReverse);

                            //console.log(rowElms[7], rowElmsReverse[7]);

                            block[rowElms[0]] = temp[blockEnum.BOTTOM][rowElms[1]];
                            block[rowElms[1]] = temp[blockEnum.BOTTOM][rowElms[2]];
                            block[rowElms[2]] = temp[blockEnum.BOTTOM][rowElms[3]];
                            block[rowElms[3]] = temp[blockEnum.BOTTOM][rowElms[4]];
                            block[rowElms[4]] = temp[blockEnum.BOTTOM][rowElms[5]];
                            block[rowElms[5]] = temp[blockEnum.BOTTOM][rowElms[6]];
                            block[rowElms[6]] = temp[blockEnum.BOTTOM][rowElms[7]];
                            block[rowElms[7]] = temp[blockEnum.BACK][rowElmsReverse[7]];
                        })();

                        //-- back
                        (function () {
                            var block = data[blockEnum.BACK];
                            var colReverse = hnm.cubicArray.getBackSideIndex(col);
                            var rowElmsReverse = hnm.cubicArray.getRowElements(colReverse);

                            //console.log(colReverse, rowElmsReverse, rowElms[0]);

                            block[rowElmsReverse[0]] = temp[blockEnum.TOP][rowElms[0]];
                            block[rowElmsReverse[1]] = temp[blockEnum.BACK][rowElmsReverse[0]];
                            block[rowElmsReverse[2]] = temp[blockEnum.BACK][rowElmsReverse[1]];
                            block[rowElmsReverse[3]] = temp[blockEnum.BACK][rowElmsReverse[2]];
                            block[rowElmsReverse[4]] = temp[blockEnum.BACK][rowElmsReverse[3]];
                            block[rowElmsReverse[5]] = temp[blockEnum.BACK][rowElmsReverse[4]];
                            block[rowElmsReverse[6]] = temp[blockEnum.BACK][rowElmsReverse[5]];
                            block[rowElmsReverse[7]] = temp[blockEnum.BACK][rowElmsReverse[6]];
                        })();

                        //-- top
                        (function () {
                            var block = data[blockEnum.TOP];
                            block[rowElms[0]] = temp[blockEnum.TOP][rowElms[1]];
                            block[rowElms[1]] = temp[blockEnum.TOP][rowElms[2]];
                            block[rowElms[2]] = temp[blockEnum.TOP][rowElms[3]];
                            block[rowElms[3]] = temp[blockEnum.TOP][rowElms[4]];
                            block[rowElms[4]] = temp[blockEnum.TOP][rowElms[5]];
                            block[rowElms[5]] = temp[blockEnum.TOP][rowElms[6]];
                            block[rowElms[6]] = temp[blockEnum.TOP][rowElms[7]];
                            block[rowElms[7]] = temp[blockEnum.FRONT][rowElms[0]];
                        })();

                        hnm.cubicArray.renderRubik();
                        hnm.move.increase('up', col);
                    };
                    swipe.right = function (idx) {
                        var row = hnm.cubicArray.getRowNum(idx);
                        var colElms = hnm.cubicArray.getColElements(row);
                        var temp = $w.clone(hnm.cubicArray.data);
                        var data = hnm.cubicArray.data;

                        //-- front
                        (function () {
                            var block = data[blockEnum.FRONT];

                            block[colElms[0]] = temp[blockEnum.LEFT][colElms[7]];
                            block[colElms[1]] = temp[blockEnum.FRONT][colElms[0]];
                            block[colElms[2]] = temp[blockEnum.FRONT][colElms[1]];
                            block[colElms[3]] = temp[blockEnum.FRONT][colElms[2]];
                            block[colElms[4]] = temp[blockEnum.FRONT][colElms[3]];
                            block[colElms[5]] = temp[blockEnum.FRONT][colElms[4]];
                            block[colElms[6]] = temp[blockEnum.FRONT][colElms[5]];
                            block[colElms[7]] = temp[blockEnum.FRONT][colElms[6]];
                        })();

                        //-- RIGHT
                        (function () {
                            var block = data[blockEnum.RIGHT];
                            block[colElms[0]] = temp[blockEnum.FRONT][colElms[7]];
                            block[colElms[1]] = temp[blockEnum.RIGHT][colElms[0]];
                            block[colElms[2]] = temp[blockEnum.RIGHT][colElms[1]];
                            block[colElms[3]] = temp[blockEnum.RIGHT][colElms[2]];
                            block[colElms[4]] = temp[blockEnum.RIGHT][colElms[3]];
                            block[colElms[5]] = temp[blockEnum.RIGHT][colElms[4]];
                            block[colElms[6]] = temp[blockEnum.RIGHT][colElms[5]];
                            block[colElms[7]] = temp[blockEnum.RIGHT][colElms[6]];
                        })();

                        //-- BACK
                        (function () {
                            var block = data[blockEnum.BACK];
                            //console.log(colElms[0], colElms[7]);  
                            block[colElms[0]] = temp[blockEnum.RIGHT][colElms[7]];
                            block[colElms[1]] = temp[blockEnum.BACK][colElms[0]];
                            block[colElms[2]] = temp[blockEnum.BACK][colElms[1]];
                            block[colElms[3]] = temp[blockEnum.BACK][colElms[2]];
                            block[colElms[4]] = temp[blockEnum.BACK][colElms[3]];
                            block[colElms[5]] = temp[blockEnum.BACK][colElms[4]];
                            block[colElms[6]] = temp[blockEnum.BACK][colElms[5]];
                            block[colElms[7]] = temp[blockEnum.BACK][colElms[6]];
                        })();

                        //-- LEFT
                        (function () {
                            var block = data[blockEnum.LEFT];

                            block[colElms[0]] = temp[blockEnum.BACK][colElms[7]];
                            block[colElms[1]] = temp[blockEnum.LEFT][colElms[0]];
                            block[colElms[2]] = temp[blockEnum.LEFT][colElms[1]];
                            block[colElms[3]] = temp[blockEnum.LEFT][colElms[2]];
                            block[colElms[4]] = temp[blockEnum.LEFT][colElms[3]];
                            block[colElms[5]] = temp[blockEnum.LEFT][colElms[4]];
                            block[colElms[6]] = temp[blockEnum.LEFT][colElms[5]];
                            block[colElms[7]] = temp[blockEnum.LEFT][colElms[6]];
                        })();

                        hnm.cubicArray.renderRubik();
                        hnm.move.increase('right', row);
                    };
                    swipe.left = function (idx) {
                        var row = hnm.cubicArray.getRowNum(idx);
                        var colElms = hnm.cubicArray.getColElements(row);
                        var temp = $w.clone(hnm.cubicArray.data);
                        var data = hnm.cubicArray.data;

                        //-- front
                        (function () {
                            var block = data[blockEnum.FRONT];
                            block[colElms[0]] = temp[blockEnum.FRONT][colElms[1]];
                            block[colElms[1]] = temp[blockEnum.FRONT][colElms[2]];
                            block[colElms[2]] = temp[blockEnum.FRONT][colElms[3]];
                            block[colElms[3]] = temp[blockEnum.FRONT][colElms[4]];
                            block[colElms[4]] = temp[blockEnum.FRONT][colElms[5]];
                            block[colElms[5]] = temp[blockEnum.FRONT][colElms[6]];
                            block[colElms[6]] = temp[blockEnum.FRONT][colElms[7]];
                            block[colElms[7]] = temp[blockEnum.RIGHT][colElms[0]];
                        })();

                        //-- RIGHT
                        (function () {
                            var block = data[blockEnum.RIGHT];
                            block[colElms[0]] = temp[blockEnum.RIGHT][colElms[1]];
                            block[colElms[1]] = temp[blockEnum.RIGHT][colElms[2]];
                            block[colElms[2]] = temp[blockEnum.RIGHT][colElms[3]];
                            block[colElms[3]] = temp[blockEnum.RIGHT][colElms[4]];
                            block[colElms[4]] = temp[blockEnum.RIGHT][colElms[5]];
                            block[colElms[5]] = temp[blockEnum.RIGHT][colElms[6]];
                            block[colElms[6]] = temp[blockEnum.RIGHT][colElms[7]];
                            block[colElms[7]] = temp[blockEnum.BACK][colElms[0]];
                        })();

                        //-- BACK
                        (function () {
                            var block = data[blockEnum.BACK];
                            block[colElms[0]] = temp[blockEnum.BACK][colElms[1]];
                            block[colElms[1]] = temp[blockEnum.BACK][colElms[2]];
                            block[colElms[2]] = temp[blockEnum.BACK][colElms[3]];
                            block[colElms[3]] = temp[blockEnum.BACK][colElms[4]];
                            block[colElms[4]] = temp[blockEnum.BACK][colElms[5]];
                            block[colElms[5]] = temp[blockEnum.BACK][colElms[6]];
                            block[colElms[6]] = temp[blockEnum.BACK][colElms[7]];
                            block[colElms[7]] = temp[blockEnum.LEFT][colElms[0]];
                        })();

                        //-- LEFT
                        (function () {
                            var block = data[blockEnum.LEFT];
                            block[colElms[0]] = temp[blockEnum.LEFT][colElms[1]];
                            block[colElms[1]] = temp[blockEnum.LEFT][colElms[2]];
                            block[colElms[2]] = temp[blockEnum.LEFT][colElms[3]];
                            block[colElms[3]] = temp[blockEnum.LEFT][colElms[4]];
                            block[colElms[4]] = temp[blockEnum.LEFT][colElms[5]];
                            block[colElms[5]] = temp[blockEnum.LEFT][colElms[6]];
                            block[colElms[6]] = temp[blockEnum.LEFT][colElms[7]];
                            block[colElms[7]] = temp[blockEnum.FRONT][colElms[0]];
                        })();

                        hnm.cubicArray.renderRubik();
                        hnm.move.increase('left', row);
                    };
                    return swipe;
                })();

                interac.onTouchStart = function (interactionData) {
                    if (!hnm.move.icm) {
                        return;
                    }
                    self.initialPoint = interactionData.data.getLocalPosition(self.parent);
                };
                interac.onTouchEnd = function (interactionData) {

                    if (!hnm.move.icm || hnm.move.value <= 0) {

                        mynoty.show("No move left, to end this session click I'm Done");
                        //pulse = pixiCharm.pulse(containerList.imdone, 40, 0.6);
                        $w.setTimeout(function () {
                            //pulse.playing = false;
                            //containerList.imdone.alpha = 1;
                            mynoty.close();
                        }, 4000);
                        return;
                    }
                    if (!hnm.move.icm) {
                        return;
                    }

                    self.finalPoint = interactionData.data.getLocalPosition(self.parent);

                    if (!self.finalPoint || !self.initialPoint) {
                        return;
                    }

                    var xAbs = Math.abs(self.initialPoint.x - self.finalPoint.x);
                    var yAbs = Math.abs(self.initialPoint.y - self.finalPoint.y);
                    var block = matchInteraction.getBlockProp(self.finalPoint);


                    if (xAbs > 112 || yAbs > 112) {
                        if (xAbs > yAbs) {
                            if (self.finalPoint.x < self.initialPoint.x) {
                                //console.info("swap left");
                                swipeMode.left(block.idx);
                            } else {
                                //console.info("swap right");
                                swipeMode.right(block.idx);
                            }
                        } else {
                            if (self.finalPoint.y < self.initialPoint.y) {
                                //console.info("swap up");
                                swipeMode.up(block.idx);
                            } else {
                                //console.info("swap down");
                                swipeMode.down(block.idx);
                            }
                        }
                        $w.GameSound('move');
                    }
                };

                return interac;
            })();

            self.interactive = true;
            self.tap = function (interaction) {

                if (hnm.helper.highlight > 0) {
                    var wrubik = containerList.rubik.children[0];
                    var coord = interaction.data.getLocalPosition(wrubik);
                    var blockProp = matchInteraction.getBlockProp(coord);
                    hnm.helper.callback(blockProp);
                } else {
                    matchInteraction.noop(interaction);
                }


            };
            //self.click = matchInteraction.noop;
            self.touchmove = function (interaction) {
                if (hnm.helper.highlight > 0) {

                } else {
                    matchInteraction.move(interaction);
                }

            };
            self.touchstart = function (interaction) {
                if (hnm.helper.highlight > 0) {

                } else {
                    if (self.isHolding || hnm.move.locked) {
                        matchInteraction.onstart(interaction);
                    } else {
                        moveblockInteraction.onTouchStart(interaction);
                    }
                }

            };
            self.touchendoutside = function () {
                if (hnm.helper.highlight > 0) {

                } else {
                    //console.log(self.matchBlocks);
                    matchInteraction.resetMatch();
                }
            };
            self.touchend = function (interaction) {

                if (hnm.helper.highlight > 0) {
                    return;
                }

                if (self.isHolding || hnm.move.locked) {
                    matchInteraction.onEndSelected(interaction);
                } else {
                    moveblockInteraction.onTouchEnd(interaction);
                    matchInteraction.resetMatch();
                }
            };

            self.selectedCid = null;
            self.doubletap_distance = 300;
            self.isHolding = false;
            self.matchBlocks = [];
            self.initialPoint = null;
            self.finalPoint = null;

            return self;
        }

        hnm.rubikInteraction = rubikInteraction;
    })(hnm);

    function MainScene() {
        var res = $w.PIXI.loader.resources;
        var container = (function () {
            var c = new $w.PIXI.Container();
            var bg = (function () {
                var spr = new $w.PIXI.Sprite(res.world.texture);

                return spr;
            })();
            c.addChild(bg);
            return c;
        })();
        var row1 = (function () {
            var cont = new $w.PIXI.Container();
            var imdone = (function () {
                var spr = new $w.PIXI.Sprite(res.btn_imdone.texture);
                spr.position.x = 35;
                spr.clickable(controller.imdone);
                return spr;
            })();
            var kolomSaldo = (function () {
                var conta = new $w.PIXI.Container();
                var diamond = (function () {
                    var spr = new $w.PIXI.Sprite(res.wrapper_diamond.texture);
                    var text = new $w.PIXI.Text(32,
                            {font: 'bold 30px ' + hnm.fontName, fill: '#663009', align: 'center'});
                    text.position.x = 30 + ((108 - text.width) / 2);
                    text.position.y = (spr.height - text.height) / 2;

                    spr.addChild(text);

                    //-- inject container list
                    containerList.saldo.diamond = spr;

                    return spr;
                })();
                var coin = (function (sibling) {
                    var spr = new $w.PIXI.Sprite(res.wrapper_coin.texture);
                    var text = new $w.PIXI.Text(70,
                            {font: 'bold 30px ' + hnm.fontName, fill: '#663009', align: 'center'});
                    text.position.x = 30 + ((108 - text.width) / 2);
                    text.position.y = (spr.height - text.height) / 2;
                    spr.position.x = sibling.position.x + sibling.width + 20;
                    spr.addChild(text);

                    //-- inject container list
                    containerList.saldo.coin = spr;

                    return spr;
                })(diamond);

                conta.addChild(diamond);
                conta.addChild(coin);

                conta.position.x = 1080 - (conta.width + 35);

                return conta;
            })();
            var energy = (function () {
                var contain = new $w.PIXI.Container();
                var tenergi = 3;
                for (var i = 0; i < 5; i++) {
                    var texture = (i < tenergi) ? res.energy_fill.texture : res.energy_empty.texture;
                    var spr = new $w.PIXI.Sprite(texture);
                    spr.position.x = i * (spr.width + 10);
                    contain.addChild(spr);
                }

                //-- inject container list
                containerList.saldo.energy = contain;

                var xx = imdone.position.x + imdone.width;
                contain.position.x = xx + 35;
                return contain;
            })();

            //-- inject container list
            containerList.imdone = imdone;

            cont.addChild(kolomSaldo);
            cont.addChild(energy);
            cont.addChild(imdone);
            cont.position.y = 40;

            controller.RenderSaldo();

            return cont;
        })();
        var row2 = (function () {
            var cont = new $w.PIXI.Container();
            var leftcol = (function () {
                var conta = new $w.PIXI.Container();
                var col1 = (function () {
                    var helper = $w.GameApp.Models.Helper.getById(1);
                    var cnt = new $w.PIXI.Container();
                    var icon = (function () {
                        var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                        spr.clickable(function () {
                            PopupModul.openPopupHelper(1);
                        });
                        spr.position.x = 43;
                        spr.position.y = 219;
                        return spr;
                    })();
                    var badge = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res.icon_badgehelp.texture);
                        var text = new $w.PIXI.Text(32,
                                {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = (spr.width - text.width) / 2;
                        text.position.y = (spr.height - text.height) / 2;

                        spr.position.x = parent.position.x - (spr.width / 2);
                        spr.position.y = parent.position.y - (spr.height / 2);

                        spr.addChild(text);
                        return spr;
                    })(icon);
                    var btnbuy = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.btn_buyhelp.texture);

                        spr.clickable(function () {
                            $w.GameApp.Controller.purchaseHelper(helper.id);
                        });
                        spr.position.x = sibling.position.x + ((sibling.width - spr.width) / 2);
                        spr.position.y = sibling.position.y + sibling.height + 25;

                        return spr;
                    })(icon);
                    var disableIcon = (function () {
                        var spr = new $w.PIXI.Sprite(res.icon_help_disable.texture);

                        spr.position.x = icon.position.x;
                        spr.position.y = icon.position.y;

                        spr.interactive = true;
                        spr.visible = false;

                        //-- inject container list
                        containerList.switchableIcons.doublescore = spr;

                        return spr;
                    })();

                    //-- inject container list
                    badge.helperId = Number(helper.id);
                    icon.helperId = Number(helper.id);
                    containerList.helperList.push(icon);
                    containerList.helperBadge.push(badge);

                    cnt.addChild(icon);
                    cnt.addChild(disableIcon);
                    cnt.addChild(badge);
                    cnt.addChild(btnbuy);
                    return cnt;
                })();
                var col2 = (function () {
                    var helper = $w.GameApp.Models.Helper.getById(2);
                    var cnt = new $w.PIXI.Container();
                    var icon = (function () {
                        var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                        spr.clickable(function () {
                            PopupModul.openPopupHelper(2);
                        });
                        spr.position.x = 170;
                        spr.position.y = 219;
                        return spr;
                    })();
                    var badge = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res.icon_badgehelp.texture);
                        var text = new $w.PIXI.Text(32,
                                {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = (spr.width - text.width) / 2;
                        text.position.y = (spr.height - text.height) / 2;

                        spr.position.x = parent.position.x - (spr.width / 2);
                        spr.position.y = parent.position.y - (spr.height / 2);

                        spr.addChild(text);
                        return spr;
                    })(icon);
                    var btnbuy = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.btn_buyhelp.texture);

                        spr.clickable(function () {
                            $w.GameApp.Controller.purchaseHelper(helper.id);
                        });
                        spr.position.x = sibling.position.x + ((sibling.width - spr.width) / 2);
                        spr.position.y = sibling.position.y + sibling.height + 25;

                        return spr;
                    })(icon);
                    var disableIcon = (function () {
                        var spr = new $w.PIXI.Sprite(res.icon_help_disable.texture);

                        spr.position.x = icon.position.x;
                        spr.position.y = icon.position.y;

                        spr.interactive = true;
                        spr.visible = false;

                        //-- inject container list
                        containerList.switchableIcons.eliminatechar = spr;

                        return spr;
                    })();

                    //-- inject container list
                    badge.helperId = Number(helper.id);
                    icon.helperId = Number(helper.id);
                    containerList.helperList.push(icon);
                    containerList.helperBadge.push(badge);

                    cnt.addChild(icon);
                    cnt.addChild(disableIcon);
                    cnt.addChild(badge);
                    cnt.addChild(btnbuy);
                    return cnt;
                })();
                var col3 = (function () {
                    var helper = $w.GameApp.Models.Helper.getById(3);
                    var cnt = new $w.PIXI.Container();
                    var icon = (function () {
                        var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                        spr.clickable(function () {
                            PopupModul.openPopupHelper(3);
                        });
                        spr.position.x = 295;
                        spr.position.y = 219;
                        return spr;
                    })();
                    var badge = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res.icon_badgehelp.texture);
                        var text = new $w.PIXI.Text(0,
                                {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = (spr.width - text.width) / 2;
                        text.position.y = (spr.height - text.height) / 2;

                        spr.position.x = parent.position.x - (spr.width / 2);
                        spr.position.y = parent.position.y - (spr.height / 2);

                        spr.addChild(text);
                        return spr;
                    })(icon);
                    var btnbuy = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.btn_buyhelp.texture);

                        spr.clickable(function () {
                            $w.GameApp.Controller.purchaseHelper(helper.id);
                        });
                        spr.position.x = sibling.position.x + ((sibling.width - spr.width) / 2);
                        spr.position.y = sibling.position.y + sibling.height + 25;

                        return spr;
                    })(icon);

                    //-- inject container list
                    badge.helperId = Number(helper.id);
                    icon.helperId = Number(helper.id);
                    containerList.helperList.push(icon);
                    containerList.helperBadge.push(badge);

                    cnt.addChild(icon);
                    cnt.addChild(badge);
                    cnt.addChild(btnbuy);
                    return cnt;
                })();

                conta.addChild(col1);
                conta.addChild(col2);
                conta.addChild(col3);

                return conta;
            })();
            var midcol = (function () {
                var conta = new $w.PIXI.Container();
                var bg = (function () {
                    var spr = new $w.PIXI.Sprite(res.wrapper_move.texture);
                    spr.position.x = 427;
                    spr.position.y = 183;
                    return spr;
                })();
                var bplus = (function () {
                    var spr = new $w.PIXI.Sprite(res.btn_buymove.texture);
                    spr.position.x = 507;
                    spr.position.y = 151;

                    spr.clickable(function () {
                        $w.GameApp.Controller.purchaseMove();
                    });
                    return spr;
                })();
                var textJumlah = (function (parent) {
                    var moveLeft = 30;
                    var text = new $w.PIXI.Text(moveLeft,
                            {font: 'bold 40px ' + hnm.fontName, fill: '#fff', align: 'center'});
                    text.position.x = (parent.width - text.width) / 2;
                    // text.position.y = 70;
                    //text.position.y = 110;
                    return text;
                })(bg);
                var textMove = (function (parent) {
                    var text = new $w.PIXI.Text('MOVES',
                            {font: 'bold 40px ' + hnm.fontName, fill: '#fff', align: 'center'});
                    text.position.y = 110;
                    text.position.x = (parent.width - text.width) / 2;
                    return text;
                })(bg);
                var moveWrapper = (function (child) {
                    var wrap = new $w.PIXI.Container();
                    wrap.position.y = 70;
                    wrap.addChild(child);
                    return wrap;
                })(textJumlah);
                var bgLock = (function () {
                    var spr = new $w.PIXI.Sprite(res.wrapper_move_locked.texture);
                    spr.position.x = 427;
                    spr.position.y = 183;

                    var text1 = (function (parent) {
                        var text = new $w.PIXI.Text('LOCKED\nMOVE',
                                {font: 'bold 40px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.y = 70;
                        text.position.x = (parent.width - text.width) / 2;
                        return text;
                    })(bg);

                    spr.addChild(text1);
                    spr.visible = false;

                    pixiCharm.pulse(spr, 40, 0.6);
                    return spr;
                })();
                var btngoldenhelper = (function () {
                    var spr = new $w.PIXI.Sprite(res.btn_ghelper.texture);

                    spr.position.x = 426;
                    spr.position.y = 335;

                    spr.visible = false;
                    spr.clickable(function () {
                        $w.GameApp.Models.Main.goldenBonus(function () {
                            hnm.helper.renderGoldenBonus();
                            hnm.move.bind();
                            hnm.move.render();
                        });
                    });
                    return spr;
                })();
                var btnMoveTerkunci = (function () {
                    var spr = new $w.PIXI.Sprite(res.move_terkunci.texture);

                    spr.position.x = 580;
                    spr.position.y = 335;

                    spr.visible = false;
                    
                    return spr;
                })();
                var btnMoveTerbuka = (function () {
                    var spr = new $w.PIXI.Sprite(res.move_terbuka.texture);

                    spr.position.x = 580;
                    spr.position.y = 335;

                    spr.visible = true;
                    
                    return spr;
                })();

                var timer;
                var bukaMove = function () {
                    bg.visible = true;
                    bgLock.visible = hnm.move.locked = false;
                    mynoty.close();
                    btnMoveTerkunci.visible = false;
                    btnMoveTerbuka.visible = true;
                };
                var kunciMove = function () {
                    bg.visible = false;
                    bgLock.visible = hnm.move.locked = true;
                    mynoty.show('Tap again to unlock move.');
                    timer = $w.setTimeout(function () {
                        mynoty.close();
                    }, 2000);
                    btnMoveTerkunci.visible = true;
                    btnMoveTerbuka.visible = false;
                };
                
                bg.clickable(kunciMove);
                bgLock.clickable(bukaMove);
                btnMoveTerbuka.clickable(kunciMove);
                btnMoveTerkunci.clickable(bukaMove);
                
                bg.addChild(moveWrapper);
                bg.addChild(textMove);

                conta.addChild(bg);
                conta.addChild(bgLock);
                conta.addChild(bplus);
                conta.addChild(btngoldenhelper);
                conta.addChild(btnMoveTerkunci);
                conta.addChild(btnMoveTerbuka);

                //conta.addChild(lockIcon);

                //-- inject containerlist
                containerList.moveLeft = moveWrapper;
                hnm.move.render();
                containerList.goldenhelper = btngoldenhelper;

                return conta;
            })();
            var rightcol = (function () {
                var conta = new $w.PIXI.Container();
                var col1 = (function () {
                    var helper = $w.GameApp.Models.Helper.getById(4);
                    var cnt = new $w.PIXI.Container();
                    var icon = (function () {
                        var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                        spr.clickable(function () {
                            PopupModul.openPopupHelper(4);
                        });
                        spr.position.x = 675;
                        spr.position.y = 219;
                        return spr;
                    })();
                    var badge = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res.icon_badgehelp.texture);
                        var text = new $w.PIXI.Text(32,
                                {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = (spr.width - text.width) / 2;
                        text.position.y = (spr.height - text.height) / 2;

                        spr.position.x = (parent.position.x + parent.width) - (spr.width / 2);
                        spr.position.y = parent.position.y - (spr.height / 2);

                        spr.addChild(text);
                        return spr;
                    })(icon);
                    var btnbuy = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.btn_buyhelp.texture);

                        spr.clickable(function () {
                            $w.GameApp.Controller.purchaseHelper(helper.id);
                        });
                        spr.position.x = sibling.position.x + ((sibling.width - spr.width) / 2);
                        spr.position.y = sibling.position.y + sibling.height + 25;

                        return spr;
                    })(icon);

                    //-- inject container list
                    badge.helperId = Number(helper.id);
                    icon.helperId = Number(helper.id);
                    containerList.helperList.push(icon);
                    containerList.helperBadge.push(badge);

                    cnt.addChild(icon);
                    cnt.addChild(badge);
                    cnt.addChild(btnbuy);
                    return cnt;
                })();
                var col2 = (function () {
                    var helper = $w.GameApp.Models.Helper.getById(5);
                    var cnt = new $w.PIXI.Container();
                    var icon = (function () {
                        var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                        spr.clickable(function () {
                            PopupModul.openPopupHelper(5);
                        });
                        spr.position.x = 800;
                        spr.position.y = 219;
                        return spr;
                    })();
                    var badge = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res.icon_badgehelp.texture);
                        var text = new $w.PIXI.Text(32,
                                {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = (spr.width - text.width) / 2;
                        text.position.y = (spr.height - text.height) / 2;

                        spr.position.x = (parent.position.x + parent.width) - (spr.width / 2);
                        spr.position.y = parent.position.y - (spr.height / 2);

                        spr.addChild(text);
                        return spr;
                    })(icon);
                    var btnbuy = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.btn_buyhelp.texture);

                        spr.clickable(function () {
                            $w.GameApp.Controller.purchaseHelper(helper.id);
                        });
                        spr.position.x = sibling.position.x + ((sibling.width - spr.width) / 2);
                        spr.position.y = sibling.position.y + sibling.height + 25;

                        return spr;
                    })(icon);

                    //-- inject container list
                    badge.helperId = Number(helper.id);
                    icon.helperId = Number(helper.id);
                    containerList.helperList.push(icon);
                    containerList.helperBadge.push(badge);

                    cnt.addChild(icon);
                    cnt.addChild(badge);
                    cnt.addChild(btnbuy);
                    return cnt;
                })();
                var col3 = (function () {
                    var helper = $w.GameApp.Models.Helper.getById(6);
                    var cnt = new $w.PIXI.Container();
                    var icon = (function () {
                        var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                        spr.clickable(function () {
                            PopupModul.openPopupHelper(6);
                        });
                        spr.position.x = 923;
                        spr.position.y = 219;
                        return spr;
                    })();
                    var badge = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res.icon_badgehelp.texture);
                        var text = new $w.PIXI.Text(32,
                                {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = (spr.width - text.width) / 2;
                        text.position.y = (spr.height - text.height) / 2;

                        spr.position.x = (parent.position.x + parent.width) - (spr.width / 2);
                        spr.position.y = parent.position.y - (spr.height / 2);

                        spr.addChild(text);
                        return spr;
                    })(icon);
                    var btnbuy = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.btn_buyhelp.texture);

                        spr.clickable(function () {
                            $w.GameApp.Controller.purchaseHelper(helper.id);
                        });
                        spr.position.x = sibling.position.x + ((sibling.width - spr.width) / 2);
                        spr.position.y = sibling.position.y + sibling.height + 25;

                        return spr;
                    })(icon);

                    //-- inject container list
                    badge.helperId = Number(helper.id);
                    icon.helperId = Number(helper.id);
                    containerList.helperList.push(icon);
                    containerList.helperBadge.push(badge);

                    cnt.addChild(icon);
                    cnt.addChild(badge);
                    cnt.addChild(btnbuy);
                    return cnt;
                })();

                conta.addChild(col1);
                conta.addChild(col2);
                conta.addChild(col3);
                return conta;
            })();

            cont.addChild(leftcol);
            cont.addChild(midcol);
            cont.addChild(rightcol);

            //-- inject containerlist
            containerList.actionPanel = cont;

            return cont;
        })();
        var cube = (function () {
            var bg = (function () {
                var spr = new $w.PIXI.Sprite(res.bgcube.texture);
                spr.position.y = 470;
                spr.position.x = (1080 - spr.width) / 2;
                return spr;
            })();
            var zcontainer = new $w.PIXI.Container();

            zcontainer.width = bg.width;
            zcontainer.height = bg.height;

            //zcontainer.position.y = 470;
            //zcontainer.position.x = (1080 - bg.width) / 2;

            bg.addChild(zcontainer);
            bg.visible = false;

            //-- inject containerList
            containerList.rubik = zcontainer;

            return bg;
        })();
        var wrapperCube = (function (sibling) {
            var spr = new $w.PIXI.Sprite(res.bgcube.texture);
            spr.width = 112 * 8;
            spr.height = 112 * 8;

            //spr.position.x = sibling.position.x + 7;
            //spr.position.y = sibling.position.y + 7;

            spr.alpha = 0;
            //spr.rubikInteraction();
            spr.name = 'touchpad';
            hnm.rubikInteraction(spr);

            var properlayer = new $w.PIXI.Container();
            properlayer.width = spr.width;
            properlayer.height = spr.height;
            properlayer.name = 'layer';

            var layerAnim = new $w.PIXI.Container();
            var cont = new $w.PIXI.Container();
            var properText = new $w.PIXI.Container();

            cont.addChild(spr);
            cont.addChild(properlayer);
            cont.addChild(layerAnim);
            cont.addChild(properText);

            containerList.layerAnim = layerAnim;
            containerList.properText = properText;

            cont.width = spr.width;
            cont.height = spr.height;
            cont.position.x = sibling.position.x + 7;
            cont.position.y = sibling.position.y + 7;

            return cont;
        })(cube);
        var rowScore = (function () {
            var row = new $w.PIXI.Container();
            var scorePositions = [
                {x: 50, y: 1707},
                {x: 236, y: 1674},
                {x: 415, y: 1657},
                {x: 600, y: 1657},
                {x: 765, y: 1674},
                {x: 943, y: 1707}
            ];

            for (var i = 0; i < scorePositions.length; i++) {
                var boxscore = (function () {
                    var cid = hnm.Data.scores[i].cid;
                    var spr = new $w.PIXI.Sprite(res['sc_' + cid].texture);

                    spr.position.x = scorePositions[i].x;
                    spr.position.y = scorePositions[i].y;

                    spr.cid = cid;
                    spr.class = 'iconchar';

                    return spr;
                })();

                row.addChild(boxscore);
            }

            //-- inject container list
            containerList.score = row;

            scoring.renderScore();

            return row;
        })();
        var btnScore = (function () {
            var cont1 = new $w.PIXI.Container();
            var graphics = new $w.PIXI.Graphics();
            var onclick = function () {
                PopupModul.openPopupExchange(function () {});
            };
            // set a fill and a line style again and draw a rectangle
            graphics.lineStyle(2, 0x0000FF, 1);
            graphics.beginFill(0xFF700B, 1);
            graphics.drawRect(0, 0, 185, 55);

            cont1.addChild(graphics);
            cont1.position.x = 445;
            cont1.position.y = 1860;
            cont1.alpha = 0;
            cont1.interactive = true;

            cont1.tap = onclick;
            cont1.click = onclick;

            return cont1;
        })();

        container.addChild(row1);
        container.addChild(cube);
        container.addChild(wrapperCube);
        container.addChild(row2);
        container.addChild(rowScore);
        container.addChild(btnScore);

        //hnm.cubicArray.renderRubik();
        hnm.helper.renderBadge();

        return container;
    }

    /**
     * scale - akhir dari background/renderer sesuai layar
     */
    hnm.scale = $w.devicePixelRatio;

    hnm.Data = {
        chars: {common: [3, 5, 7, 10, 12], special: 6},
        scores: [
            {cid: 3, total: 0, cname: "THOROD"}, {cid: 5, total: 0, cname: "EOS"}, {cid: 7, total: 0, cname: "STARKAD"},
            {cid: 10, total: 0, cname: "GNUPI"}, {cid: 12, total: 0, cname: "ORODOCUS"}, {cid: 6, total: 0, cname: "KAYERITH"}
        ]
    };
    hnm.stats = {moveLeft: 30};
    hnm.fontName = 'OpenSans';
    hnm.initRenderer = function () {
        var scale = hnm.scale;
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

        scale = Math.min(($w.GameApp.renderer.width) / 1080, ($w.GameApp.renderer.height) / 1920);
        scale = scale / $w.devicePixelRatio;
        $('#gameLayout').html($w.GameApp.renderer.view);

        hnm.scale = scale;
    };
    hnm.initializeAssets = function () {
        var assets = [];
        var initFont = function (callback) {
            $w.WebFontConfig = {
                custom: {
                    families: ['OpenSans'],
                    urls: ['hatchnmatch/assets/OpenSans/styles.css']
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
        var afterHelperLoaded = function () {
            bindAssset();
            initFont(function () {
                $w.PIXI.loader.add(assets).load(hnm.createGame);
            });
        };

        //-- binding asset karna data char nunggu setelah dari server
        function bindAssset() {

            var worldAssetUrl = 'hatchnmatch/assets/bg.jpg';

            assets = [
                {name: 'anim_awesome', url: 'hatchnmatch/animations/awesome/skeleton.json'},
                {name: 'anim_fantastic', url: 'hatchnmatch/animations/fantastic/skeleton.json'},
                {name: 'anim_great', url: 'hatchnmatch/animations/great/skeleton.json'},
                {name: 'anim_spectacular', url: 'hatchnmatch/animations/spectacular/skeleton.json'},
                {name: "anim_matching", url: 'hatchnmatch/animations/matching/skeleton.json'}
            ];
            assets.push({name: 'world', url: worldAssetUrl});
            assets.push({name: 'boxcube_empty', url: 'hatchnmatch/assets/box-cube-empty.png'});
            assets.push({name: 'bgcube', url: 'hatchnmatch/assets/bg-cube.jpg'});
            assets.push({name: 'btn_buyhelp', url: 'hatchnmatch/assets/btn-buyhelp.png'});
            assets.push({name: 'btn_buymove', url: 'hatchnmatch/assets/btn-buymove.png'});
            assets.push({name: 'btn_ghelper', url: 'hatchnmatch/assets/btn-goldenhelper.png'});
            assets.push({name: 'btn_imdone', url: 'hatchnmatch/assets/btn-imdone.png'});

            assets.push({name: 'energy_empty', url: 'hatchnmatch/assets/energy-empty.png'});
            assets.push({name: 'energy_fill', url: 'hatchnmatch/assets/energy-fill.png'});
            assets.push({name: 'move_terkunci', url: 'hatchnmatch/assets/btn-padlock.png'});
            assets.push({name: 'move_terbuka', url: 'hatchnmatch/assets/btn-unlock.png'});

            assets.push({name: 'icon_help_disable', url: 'hatchnmatch/assets/icon-help-disable.png'});
            assets.push({name: 'icon_badgehelp', url: 'hatchnmatch/assets/icon-badge-help.png'});
            assets.push({name: 'icon_help_1', url: 'hatchnmatch/assets/icon-help-2xscore.png'});
            assets.push({name: 'icon_help_6', url: 'hatchnmatch/assets/icon-help-clearonecolor.png'});
            assets.push({name: 'icon_help_4', url: 'hatchnmatch/assets/icon-help-dynamite.png'});

            assets.push({name: 'icon_help_2', url: 'hatchnmatch/assets/icon-help-eliminatestarkad.png'});
            assets.push({name: 'icon_help_3', url: 'hatchnmatch/assets/icon-help-reset.png'});
            assets.push({name: 'icon_help_5', url: 'hatchnmatch/assets/icon-help-swap.png'});
            assets.push({name: 'icon_lock', url: 'hatchnmatch/assets/icon-lock.png'});

            assets.push({name: 'wrapper_diamond', url: 'hatchnmatch/assets/wrapper-diamond.png'});
            assets.push({name: 'wrapper_coin', url: 'hatchnmatch/assets/wrapper-coin.png'});
            assets.push({name: 'wrapper_move', url: 'hatchnmatch/assets/wrapper-move.png'});
            assets.push({name: 'wrapper_move_locked', url: 'hatchnmatch/assets/wrapper-lock-move.png'});
            assets.push({name: 'swipearea', url: 'hatchnmatch/assets/swipearea.jpg'});

            assets.push({name: 'popup_box', url: 'hatchnmatch/assets/popup-box.png'});
            assets.push({name: 'popup_bg', url: 'hatchnmatch/assets/popup-bg.png'});
            assets.push({name: 'popup_btn', url: 'hatchnmatch/assets/popup-btn.png'});
            assets.push({name: 'popup_btn_disable', url: 'hatchnmatch/assets/popup-btn-disable.png'});

            //-- box cubic kosong
            assets.push({name: 'boxc_0', url: 'hatchnmatch/assets/box-cube-empty.png'});

            //-- asset tiap char
            for (var i = 0; i < hnm.Data.chars.common.length; i++) {
                var cid = hnm.Data.chars.common[i];

                //-- score char 
                assets.push({name: 'sc_' + cid, url: 'hatchnmatch/assets/sc-' + cid + '.png'});

                //-- box char di cubix
                assets.push({name: 'boxc_' + cid, url: 'hatchnmatch/assets/box-cube-c-' + cid + '.png'});

                //-- connector
                assets.push({name: 'con_down_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-down.png'});
                assets.push({name: 'con_down_left_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-down-left.png'});
                assets.push({name: 'con_down_right_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-down-right.png'});

                assets.push({name: 'con_left_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-left.png'});
                assets.push({name: 'con_left_right_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-left-right.png'});

                assets.push({name: 'con_right_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-right.png'});
                assets.push({name: 'con_up_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-up.png'});
                assets.push({name: 'con_up_down_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-up-down.png'});
                assets.push({name: 'con_up_left_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-up-left.png'});
                assets.push({name: 'con_up_right_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-up-right.png'});

            }

            //-- asset special char
            assets.push({name: 'sc_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/sc-' + hnm.Data.chars.special + '.png'});
            assets.push({name: 'boxc_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/box-cube-s-' + hnm.Data.chars.special + '.png'});

            //-- connector
            assets.push({name: 'con_down_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-down.png'});
            assets.push({name: 'con_down_left_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-down-left.png'});
            assets.push({name: 'con_down_right_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-down-right.png'});

            assets.push({name: 'con_left_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-left.png'});
            assets.push({name: 'con_left_right_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-left-right.png'});

            assets.push({name: 'con_right_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-right.png'});
            assets.push({name: 'con_up_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-up.png'});
            assets.push({name: 'con_up_down_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-up-down.png'});
            assets.push({name: 'con_up_left_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-up-left.png'});
            assets.push({name: 'con_up_right_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-up-right.png'});


        }

        $w.GameApp.Models.Main.fetchServerData(function () {
            $w.GameApp.Models.Helper.fetch(afterHelperLoaded);
        });
    };
    hnm.mainScene = new $w.PIXI.Container();
    hnm.createGame = function () {
        var scale = hnm.scale;
        var main = new MainScene();
        var swipearea = new $w.GameApp.SwipeAreaCubic();
        var popup = new PopupModul.createContainer();
        var animation = new $w.hatchNmatch.initAnimation();

        $w.hatchNmatch.animation.setupMatchAnim();
        //$w.hatchNmatch.animation.setupWelcomeAnim();

        hnm.root.addChild(main);
        hnm.root.addChild(swipearea);
        hnm.root.addChild(animation);
        hnm.root.addChild(popup);

        hnm.root.scale.set(scale, scale);
        hnm.gameLoop(0);

        $w.dispatchEvent(new CustomEvent('hnmready', {bubble: true, cancelable: true}));
        $w.dispatchEvent(new CustomEvent('gameappready', {bubble: true, cancelable: true}));
    };
    hnm.root = new $w.PIXI.Container();
    hnm.gameLoop = function () {
        $w.requestAnimationFrame(hnm.gameLoop);
        $w.GameApp.renderer.render(hnm.root);
        pixiCharm.update();
    };
    hnm.cubicArray = (function () {
        var self = {};

        function randomizeRubik() {
            var listchars = hnm.Data.scores;
            var formation = {
                block1: [10, 10, 11, 11, 11, 11],
                block2: [11, 11, 10, 10, 11, 11],
                block3: [11, 11, 11, 11, 10, 10],
                block4: [11, 11, 11, 11, 10, 10],
                block5: [11, 11, 10, 10, 11, 11],
                block6: [10, 10, 11, 11, 11, 11]
            };
            var result = [];

            //-- create block
            for (var prop in formation) {
                var formula = formation[prop];
                var block = [];
                for (var i = 0; i < formula.length; i++) {
                    for (var j = 0; j < formula[i]; j++) {
                        var char = listchars[i];
                        block.push(char.cid);

                        //-- inject testing
                        /*
                         if (j === 6) {
                         block.push(0);
                         } else {
                         block.push(char.cid);
                         }
                         */
                    }
                    block.shuffle();
                }
                result.push(block);
            }

            result.shuffle();

            self.firstdata = $w.clone(result);
            return result;
        }

        /**
         * Hasil randomize index array char 
         */
        self.data = randomizeRubik();
        self.firstdata = [];
        self.randomize = randomizeRubik;

        /**
         * Untuk mengetahui posisi baris di dalam array cubic
         * @param {int} index array
         * @returns {Number}
         */
        self.getRowNum = function (index) {
            var num = 0;

            //-- out of index number
            if (index < 0 || index > 64) {
                return 0;
            }

            num = (index + 1) / 8;
            num = Math.abs(num);
            num = Math.ceil(num);
            //num = num- 1;

            return num;
        };

        /**
         * Untuk mengetahui posisi oolom di dalam array cubic
         * @param {int} index array
         * @returns {Number}
         */
        self.getColNum = function (index) {
            var num = 0;

            //-- out of index number
            if (index < 0 || index > 64) {
                //return 0;
            }

            num = index % 8;
            num = Math.abs(num);
            num = Math.ceil(num);
            num = num + 1;

            return num;
        };

        /**
         * Untuk mengetahui ujung index array kolom
         * @param {type} index of array
         * @returns {Number|int} index of array
         */
        self.getIndexEdgeCol = function (index) {
            var col = self.getColNum(index);
            var boxIdx = col - 1;

            return boxIdx;
        };

        /**
         * Untuk mengetahui ujung index array baris
         * @param {type} index of array
         * @returns {Number|int} index of array
         */
        self.getIndexEdgeRow = function (index) {
            var row = self.getRowNum(index);
            var boxIdx = (row - 1) * 8;

            return boxIdx;
        };

        self.getColElements = function (rowNum) {
            var start = (rowNum - 1) * 8;
            var result = [];
            for (var no = 0; no < 8; no++) {
                result.push(start);
                start++;
            }
            return result;
        };
        self.getRowElements = function (colNum) {
            var start = colNum - 1;
            var result = [];
            for (var no = 0; no < 8; no++) {
                var idx = (no * 8) + start;
                result.push(idx);
            }
            return result;
        };

        /**
         * Untuk mendapatkan index col / row di sisi belakangnya
         * @param {int} num
         * @returns {Number| 1 to 8}
         */
        self.getBackSideIndex = function (num) {
            var idx = Number(num);
            var result = 8 - idx + 1;

            return result;
        };

        self.getIndexArray = function (row, col) {
            if (row <= 0 || col <= 0 || row > 8 || col > 8) {
                return -1;
            }
            return ((row - 1) * 8) + (col - 1);
        };

        self.renderRubik = function () {
            var res = $w.PIXI.loader.resources;
            var rubik = (function () {
                var zcontainer = new $w.PIXI.Container();
                var idx = 0;

                for (var row = 0; row < 8; row++) {
                    for (var col = 0; col < 8; col++) {
                        var cid = hnm.cubicArray.data[blockEnum.FRONT][idx];
                        var spr = new $w.PIXI.Sprite(res['boxc_' + cid].texture);

                        spr.position.x = col * (spr.width);
                        spr.position.y = row * (spr.height);

                        spr.idx = idx;
                        spr.cid = cid;

                        //spr.swipeable();

                        zcontainer.addChild(spr);
                        idx++;
                    }
                }

                zcontainer.position.set(7, 7);
                return zcontainer;
            })();

            var jlh = containerList.rubik.children.length;

            if (jlh > 0) {
                var old = containerList.rubik.children[0];
                containerList.rubik.removeChild(old);
                if (old && old.destroy) {
                    old.destroy();
                }
            }

            containerList.rubik.addChild(rubik);
            //rubik.rubikInteraction();

            //console.log(containerList.rubik);
            //console.log(containerList.rubik.children.length);
        };

        return self;
    })();
    hnm.move = (function () {
        var move = {};
        move.value = 0;
        move.render = function () {
            if (move.value < 0) {
                return;
            }
            var res = $w.PIXI.loader.resources;
            var wrapper = containerList.moveLeft;
            var textJumlah = (function () {
                var moveLeft = (function () {
                    var n = Number(move.value);
                    if (n <= 0) {
                        n = 0;
                    }
                    return String(n);
                })();
                var text = new $w.PIXI.Text(moveLeft,
                        {font: 'bold 40px ' + hnm.fontName, fill: '#fff', align: 'center'});
                text.position.x = (res.wrapper_move.texture.width - text.width) / 2;
                return text;
            })();

            var jlh = wrapper.children.length;
            if (jlh > 0) {
                var old = wrapper.children[0];
                wrapper.removeChild(old);
                if (old && old.destroy) {
                    old.destroy();
                }
            }

            wrapper.addChild(textJumlah);

            if (hnm.move.value <= 0) {
                hnm.move.icm = false;
                hnm.move.value = 0;
            } else {
                hnm.move.icm = true;
            }
        };
        move.bind = function () {
            hnm.move.value = 0;
            if ($w.GameApp.Models.Main.record && $w.GameApp.Models.Main.record.ml) {
                hnm.move.value = Number($w.GameApp.Models.Main.record.ml);
            }
        };

        /**
         * Untuk menghitung move
         * @param {string} direction up-down / left-right
         * @param {integet} position kolom-n atau row-n
         */
        move.increase = function (direction, position) {
            hnm.move.value -= 1;

            if (hnm.move.value <= 0) {
                hnm.move.icm = false;
            }
            hnm.move.render();

            var notasi = {
                way: direction, pos: position, cube: hnm.cubicArray.data
            };
            $w.GameApp.Models.Main.moving(notasi, function () {
                //hnm.move.bind();
                //hnm.move.render();
            });
            //hnm.move.render();
        };

        /**
         * move lock dari tombol move
         */
        move.locked = false;

        /**
         * is can move
         */
        move.icm = false;
        return move;
    })();
    hnm.helper = (function () {
        var helper = {};

        function reset() {
            hnm.cubicArray.data = $w.clone(hnm.cubicArray.firstdata);
            hnm.cubicArray.renderRubik();
            $w.GameApp.renderer3d.showOff();
        }

        function dynamite() {
            helper.callback = function (blockProp) {
                var clusterArray = (function () {
                    var sisi = [];
                    sisi[0] = hnm.cubicArray.getIndexArray(blockProp.row - 1, blockProp.col - 1);
                    sisi[1] = hnm.cubicArray.getIndexArray(blockProp.row - 1, blockProp.col);
                    sisi[2] = hnm.cubicArray.getIndexArray(blockProp.row - 1, blockProp.col + 1);

                    sisi[3] = hnm.cubicArray.getIndexArray(blockProp.row, blockProp.col - 1);
                    sisi[4] = hnm.cubicArray.getIndexArray(blockProp.row, blockProp.col);
                    sisi[5] = hnm.cubicArray.getIndexArray(blockProp.row, blockProp.col + 1);

                    sisi[6] = hnm.cubicArray.getIndexArray(blockProp.row + 1, blockProp.col - 1);
                    sisi[7] = hnm.cubicArray.getIndexArray(blockProp.row + 1, blockProp.col);
                    sisi[8] = hnm.cubicArray.getIndexArray(blockProp.row + 1, blockProp.col + 1);

                    var i = sisi.length;
                    while (i--) {
                        if (sisi[i] < 0 || sisi[i] > 63) {
                            sisi.splice(i, 1);
                        }
                    }
                    return sisi;
                })();
                var data = $w.clone(hnm.cubicArray.data[blockEnum.FRONT]);
                var matchBlocks = [];
                for (var idx = 0; idx < clusterArray.length; idx++) {
                    var cid = $w.clone(data[clusterArray[idx]]);
                    if (cid === 0) {
                        continue;
                    }
                    for (var i = 0; i < hnm.Data.scores.length; i++) {
                        if (cid === hnm.Data.scores[i].cid) {
                            hnm.Data.scores[i].total = Number(hnm.Data.scores[i].total) + 1;
                            if (scoring.isDoubleScore === true) {
                                hnm.Data.scores[i].total = hnm.Data.scores[i].total + 1;
                            }
                        }
                    }
                    hnm.cubicArray.data[blockEnum.FRONT][clusterArray[idx]] = 0;

                    $w.GameApp.Models.Main.matching(cid, [clusterArray[idx]], 0, function () {
                        //scoring.renderScore();
                    });

                    var block = {cid: cid, idx: clusterArray[idx]};
                    matchBlocks.push(block);
                    //scoring.showScore(1, block, 0);
                }

                $w.GameSound('dynamite');
                $w.hatchNmatch.animation.matchingBlocks(matchBlocks);
                scoring.showScore('@' + matchBlocks.length, blockProp, 0);

                hnm.cubicArray.renderRubik();
                scoring.renderScore();
                helper.highlight = 0;
                showHelper();
                hnm.move.icm = true;
            };
            helper.highlight = 4;
            hideHelper('Choose the char to use "Dynamite"');
            hnm.move.icm = false;
        }
        function eliminateChar() {
            hnm.helper.callback = function (blockProp) {
                if (blockProp.cid === 0) {
                    return;
                }
                var cid = blockProp.cid;
                var data = hnm.cubicArray.data;
                var subsChar = (function () {
                    var arr = [];
                    for (var i = 0; i < hnm.Data.scores.length; i++) {
                        var sc = hnm.Data.scores[i];
                        if (sc.cid !== cid) {
                            arr.push(sc.cid);
                        }
                    }

                    return arr;
                })();
                var subIdx = 0;

                var temp = [];
                for (var i = 0; i < data.length; i++) {
                    var blockSide = data[i];
                    var tempSide = [];
                    for (var idx = 0; idx < blockSide.length; idx++) {
                        var tcid = blockSide[idx];
                        if (blockSide[idx] === cid) {
                            //startkadPos.push(idx);
                            //blockSide[idx] = subsChar[subIdx];
                            tcid = subsChar[subIdx];
                            subIdx++;
                            if (subIdx === subsChar.length) {
                                subIdx = 0;
                            }
                        }
                        tempSide.push(tcid);
                    }
                    temp.push(tempSide);
                }
                hnm.cubicArray.data = temp;
                hnm.cubicArray.renderRubik();
                hnm.helper.highlight = 0;
                showHelper();
                hnm.move.icm = true;
            };
            hnm.helper.highlight = 2;
            containerList.switchableIcons.eliminatechar.visible = true;
            hideHelper('Choose a char you wish to eliminate');
            hnm.move.icm = false;
        }
        function clearChar() {
            hnm.helper.callback = function (blockProp) {
                if (blockProp.cid === 0) {
                    return;
                }
                var cid = blockProp.cid;
                var data = hnm.cubicArray.data[blockEnum.FRONT];
                var matchBlocks = [];
                var charIdxs = (function () {
                    var idxs = [];
                    var i = data.length;
                    while (i--) {
                        if (data[i] === cid) {
                            idxs.push(i);
                            matchBlocks.push({idx: i, cid: cid});
                        }
                    }
                    return idxs;
                })();

                var idx = charIdxs.length;
                while (idx--) {
                    hnm.cubicArray.data[blockEnum.FRONT][charIdxs[idx]] = 0;
                }

                for (var i = 0; i < hnm.Data.scores.length; i++) {
                    if (cid === hnm.Data.scores[i].cid) {
                        hnm.Data.scores[i].total = Number(hnm.Data.scores[i].total) + charIdxs.length;
                        if (scoring.isDoubleScore === true) {
                            hnm.Data.scores[i].total = hnm.Data.scores[i].total + charIdxs.length;
                        }
                        break;
                    }
                }
                $w.GameApp.Models.Main.matching(cid, charIdxs, 0, function () {
                    //scoring.renderScore();
                });

                $w.GameSound('clearchar');
                $w.hatchNmatch.animation.matchingBlocks(matchBlocks);
                scoring.showScore(matchBlocks.length, blockProp, 0);

                scoring.renderScore();
                hnm.cubicArray.renderRubik();
                hnm.helper.highlight = 0;
                showHelper();
                hnm.move.icm = true;
            };
            hnm.helper.highlight = 6;
            hideHelper('Choose a char you wish to destroy');
            hnm.move.icm = false;
        }
        function swapBlock() {
            var block1 = null;
            var block2 = null;
            var pulseItem;

            function pulseElm(blockProp) {
                var parentCont = containerList.rubik.children[0];
                for (var i = 0; i < parentCont.children.length; i++) {
                    var child = parentCont.children[i];
                    if (child && child.idx && child.idx === blockProp.idx) {
                        pulseItem = pixiCharm.pulse(child, 20, 0.5);
                        break;
                    }
                }
            }

            hnm.helper.callback = function (blockProp) {

                if (block1 === null) {
                    block1 = blockProp;
                    pulseElm(blockProp);
                    return;
                }

                if (block1 !== null && block2 === null) {
                    block2 = blockProp;
                }

                if (block1 !== null && block2 !== null && block1 === block2) {
                    block1 = block2 = null;
                    return;
                }

                hnm.cubicArray.data[blockEnum.FRONT][block1.idx] = block2.cid;
                hnm.cubicArray.data[blockEnum.FRONT][block2.idx] = block1.cid;
                hnm.cubicArray.renderRubik();

                hnm.helper.highlight = 0;
                showHelper();
                hnm.move.icm = true;
            };
            hnm.helper.highlight = 5;
            hideHelper('Choose 2 chars to  "Swap"');
            hnm.move.icm = false;
        }

        function showHelper() {
            mynoty.close();
            containerList.actionPanel.visible = true;
        }
        function hideHelper(message) {
            mynoty.show(message);
            containerList.actionPanel.visible = false;
        }

        helper.callback;
        helper.highlight = 0;
        helper.renderBadge = function () {
            var hlist = containerList.helperBadge;
            for (var i = 0; i < hlist.length; i++) {
                var badge = hlist[i];
                var sisaSaldo = $w.GameApp.Models.Helper.getSaldo(Number(badge.helperId)).toString();

                //-- hapus saldo sebelumnya
                if (badge.children.length > 0) {
                    for (var j = 0; j < badge.children.length; j++) {
                        var chd = badge.children[j];
                        badge.removeChild(chd);
                        if (chd && chd.destroy) {
                            chd.destroy();
                        }
                    }
                }

                var saldo = new $w.PIXI.Text(sisaSaldo,
                        {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});

                saldo.position.x = (badge.width - saldo.width) / 2;
                saldo.position.y = (badge.height - saldo.height) / 2;

                badge.addChild(saldo);
            }

        };
        helper.run = function (helperId) {

            switch (Number(helperId)) {
                case 1 :
                    scoring.isDoubleScore = true;
                    containerList.switchableIcons.doublescore.visible = true;
                    break;
                case 2 :
                    eliminateChar();
                    break;
                case 3 :
                    reset();
                    break;
                case 4 :
                    dynamite();
                    break;
                case 5:
                    swapBlock();
                    break;
                case 6 :
                    clearChar();
                    break;
            }

            //-- kirim ke server
            $w.GameApp.Models.Helper.useHelper(helperId, helper.renderBadge);
        };
        helper.renderGoldenBonus = function () {
            var record = $w.GameApp.Models.Main.record;
            if (Number(record.ihg) === 1 && Number(record.iug) === 0) {
                containerList.goldenhelper.visible = true;
            } else {
                containerList.goldenhelper.visible = false;
            }
        };
        helper.showHelper = showHelper;

        return helper;
    })();
    hnm.popup = PopupModul;
    hnm.containerList = containerList;
    hnm.scoring = scoring;

    $w.addEventListener('hnmready', function () {
        //$w.console.clear();
        //$w.GameApp.debugable = true;
        //$w.console['warn'] = function () { };

        //console.log($w.GameApp);

        if ($w.GameApp.Models.Main.totalEnergy > 0) {
            controller.onPlay();
        } else {
            PopupModul.openPopupWelcome();
        }
        //console.log($w.GameApp.Models.Main);
    });

    $w.initHnM = setup;
    $w.hatchNmatch = hnm;
})(this);

(function ($w) {
    'use strict';
    var anima = {
        awesome: {},
        fantastic: {},
        great: {},
        spectacular: {}
    };
    var spineWelcome;
    var welcomeContainer;
    var matchContainer;

    function createAnim(name) {
        var res = $w.PIXI.loader.resources;
        var aname = 'anim_' + name;
        var spineData = res[aname].spineData;
        var spineContainer = (function () {
            var cont = new $w.PIXI.Container();

            return cont;
        })();
        var spineObj = (function () {
            var spineChar = new $w.PIXI.spine.Spine(spineData);
            spineChar.skeleton.setToSetupPose();
            spineChar.update(1);
            spineChar.autoUpdate = false;

            var localRect = spineChar.getLocalBounds();
            spineChar.position.set(-localRect.x, -localRect.y);
            spineChar.state.setAnimation(0, spineData.animations[0].name, false);
            spineChar.state.addListener({
                complete: function () {
                    spineContainer.visible = false;
                    //console.log('complete');
                },
                start: function () {
                    spineContainer.visible = true;
                    //console.log('start');
                }
            });
            return spineChar;
        })();

        spineContainer.addChild(spineObj);

        // spineContainer.width = (40 / 100 * 1080);
        spineContainer.position.y = 500;
        spineContainer.position.x = (1080 - spineContainer.width) / 2;

        if (name === 'great') {
            spineContainer.scale.set(2, 2);
            spineContainer.position.y = 600;
            spineContainer.position.x = 450;
        }

        if (name === 'spectacular') {
            spineContainer.position.y = 100;
            spineContainer.position.x = 0;
        }

        if (name === 'awesome') {
            spineObj.state.timeScale = 1;
        }
        spineObj.state.timeScale = 1.5;

        return spineContainer;
    }
    function initialize() {

        //var scale = $w.hatchNmatch.scale;
        var container = new $w.PIXI.Container();

        for (var prop in anima) {
            anima[prop] = new createAnim(prop);
            anima[prop].visible = false;
            container.addChild(anima[prop]);
        }


        //container.addChild(anim.fantastic);

        return container;
    }
    function play(aname) {
        for (var prop in anima) {
            anima[prop].visible = false;
        }
        anima[aname].visible = true;
        $w.GameApp.renderer.render($w.hatchNmatch.root);

        //console.log(anima[aname]);
        var spineObj = anima[aname].children[0];
        var spineData = spineObj.spineData;

        spineObj.skeleton.setToSetupPose();
        spineObj.autoUpdate = true;

        spineObj.state.setAnimation(0, spineData.animations[0].name, false);
        //console.log(spineObj);
    }
    function playMatch(block) {
        var spineContainer = matchContainer.children[block.idx];
        var spineObj = spineContainer.children[0];
        var spineData = spineObj.spineData;
        var texture = $w.PIXI.loader.resources['boxc_' + block.cid].texture;
//console.log(spineObj);
        //spineContainer.visible = true;
        //spineObj.hackTextureBySlotName('objtexture', texture);
//spineContainer.visible = true;
        spineObj.skeleton.setToSetupPose();
        spineObj.update(1);
        spineObj.autoUpdate = true;
        spineObj.state.setAnimation(0, spineData.animations[0].name, false);
        //spineObj.state.addAnimation(0, spineData.animations[0].name, false);

        // spineContainer.visible = true;
    }
    function showMatchingAnim(matchBlocks) {
        for (var i = 0; i < matchBlocks.length; i++) {
            matchContainer.children[matchBlocks[i].idx].visible = true;
            $w.GameApp.renderer.render($w.hatchNmatch.root);
            $w.GameApp.renderer.render($w.hatchNmatch.root);
            playMatch(matchBlocks[i]);

        }
    }
    function setupMatchAnim() {
        var res = $w.PIXI.loader.resources;
        var aname = 'anim_matching';
        var spineData = res[aname].spineData;
        var boxSize = 112;
        var pcont = new $w.PIXI.Container();

        function createAnimBlock(pos) {
            var spineContainer = (function () {
                var cont = new $w.PIXI.Container();

                return cont;
            })();
            var spineObj = (function () {
                var spineChar = new $w.PIXI.spine.Spine(spineData);
                spineChar.skeleton.setToSetupPose();
                spineChar.update(1);
                spineChar.autoUpdate = false;

                var localRect = spineChar.getLocalBounds();
                spineChar.position.set(-localRect.x, -localRect.y);
                spineChar.state.setAnimation(0, spineData.animations[0].name, false);
                //spineChar.skeleton.setToSetupPose();
                return spineChar;
            })();

            spineContainer.addChild(spineObj);
            spineContainer.visible = false;

            spineObj.state.addListener({
                complete: function () {
                    spineContainer.visible = false;
                    //console.log('complete');
                },
                start: function () {
                    spineContainer.visible = true;
                    //console.log('start');
                }
            });
            spineObj.state.timeScale = 1.5;

            //spineContainer.position.set(pos);
            spineContainer.position.x = pos.x;
            spineContainer.position.y = pos.y;

            return spineContainer;
        }

        var idx = 0;
        for (var row = 0; row < 8; row++) {
            for (var col = 0; col < 8; col++) {
                var pos = {x: (col * boxSize), y: (row * boxSize)};
                var child = new createAnimBlock(pos);
                //child.visible = false;
                child.idx = idx;
                pcont.addChild(child);
                idx++;
            }
        }

        matchContainer = pcont;
        $w.hatchNmatch.containerList.layerAnim.addChild(pcont);
        return pcont;
    }
    function setupWelcomeAnim() {
        var res = $w.PIXI.loader.resources;
        var aname = 'anim_welcome';
        var spineData = res[aname].spineData;
        var boxSize = 112;
        var pcont = new $w.PIXI.Container();

        var spineContainer = (function () {
            var cont = new $w.PIXI.Container();

            return cont;
        })();
        var spineObj = (function () {
            var spineChar = new $w.PIXI.spine.Spine(spineData);
            spineChar.skeleton.setToSetupPose();
            spineChar.update(0);
            spineChar.autoUpdate = true;

            var localRect = spineChar.getLocalBounds();
            spineChar.position.set(-localRect.x, -localRect.y);
            spineChar.state.setAnimation(0, spineData.animations[0].name, true);
            //spineChar.skeleton.setToSetupPose();
            return spineChar;
        })();

        spineObj.state.addListener({complete: function () {
                spineContainer.visible = false;
                // console.log(spineContainer.idx);
            }});

        spineContainer.addChild(spineObj);
        //spineContainer.position.set(pos);
        spineContainer.position.x = boxSize * 3;
        spineContainer.position.y = boxSize * 0;
        spineContainer.visible = false;

        pcont.addChild(spineContainer);

        spineWelcome = spineObj;
        welcomeContainer = spineContainer;
        //spineContainer.visible = false;
        $w.hatchNmatch.containerList.welcomeAnim.addChild(pcont);
    }
    function playWelcome() {
        var spineObj = spineWelcome;
        var spineData = spineObj.spineData;

        welcomeContainer.visible = true;
        spineObj.skeleton.setToSetupPose();
        spineObj.autoUpdate = true;
        spineObj.state.setAnimation(0, spineData.animations[0].name, false);
    }

    $w.hatchNmatch.initAnimation = initialize;
    $w.hatchNmatch.animation = {
        play: function (aname) {
            play(aname);
            $w.GameSound(aname);
        },
        matchingBlocks: showMatchingAnim,
        setupMatchAnim: setupMatchAnim,
        setupWelcomeAnim: setupWelcomeAnim,
        playWelcome: playWelcome
    };
})(this);

(function ($w) {
    var assets = {
        awesome: 'hatchnmatch/sounds/AWESOME.mp3',
        fantastic: 'hatchnmatch/sounds/Fantastic.mp3',
        great: 'hatchnmatch/sounds/Great.mp3',
        spectacular: 'hatchnmatch/sounds/Spectacural.mp3',
        click: 'minigame/assets/sounds/Button_Sound.mp3',
        move: 'hatchnmatch/sounds/candy_land2_2.mp3',
        match: 'hatchnmatch/sounds/colour_bomb_created.mp3',
        dynamite: 'hatchnmatch/sounds/mulock_break_4.mp3',
        clearchar: 'hatchnmatch/sounds/ufo_lazer.mp3'
    };
    var cb = {success: function () { }, error: function () { }};

    function initialize() {
        var bgmId = 'hnm';
        var bgmUrl = 'hatchnmatch/sounds/GentleClosure.mp3';

        if ($w.plugins && $w.plugins.NativeAudio) {
            for (var prop in assets) {
                $w.plugins.NativeAudio.preloadSimple(prop, assets[prop], cb.success, cb.error);
            }


            $w.plugins.NativeAudio.preloadComplex(bgmId, bgmUrl, 1, 1, 0, function (msg) {
                //-- jika sukses mainkan lah
                $w.plugins.NativeAudio.loop(bgmId);

            }, function (msg) {
                console.log('error: ' + msg);
            });

            $w.plugins.NativeAudio.stop('island');
            $w.plugins.NativeAudio.unload('island');
            $w.plugins.NativeAudio.stop('main');
            $w.plugins.NativeAudio.unload('main');
        }
    }

    $w.document.addEventListener('deviceready', initialize);

    $w.GameSound = function (name) {

        try {
            $w.plugins.NativeAudio.play(name);
        } catch (e) {

        }
        //console.log('play ' + name);
    };
})(this);
/**
 * Render object 3d Cubic
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {
    var width = $w.innerWidth;
    var height = $w.innerHeight;
    var size = 10;
    var scale = 0.35;
    var renderer = (function () {
        var renderer = new $w.THREE.WebGLRenderer({antialias: true, alpha: true});
        renderer.setSize(width, height);
        renderer.setClearColor(0xffffff, 0);
        //renderer.setClearColor(0x000000, 1);
        renderer.setPixelRatio($w.devicePixelRatio);
        return renderer;
    })();
    var scene = new $w.THREE.Scene();
    var cube, cubeGeometry;
    var materials = [];
    var textures = [];
    var camera = (function () {
        var camera = new $w.THREE.PerspectiveCamera(45, tWidth / tHeight, 0.1, 10000);
        //camera.position.y = 80;
        //camera.position.x = -80;
        camera.position.z = size;
        //camera.lookAt(cube.position);

        return camera;
    })();
    var tWidth = 1080;
    var tHeight = 1920;
    var to_remove = [];
    var renderer3d = (function () {
        var renderer3d = {};
        renderer3d.view = renderer;
        //renderer3d.init = init;
        renderer3d.point = {x: 0, y: 0};
        renderer3d.showOff = function () {
            renderer3d.stopRendering = false;
            initRubic3d(true);
            console.log('show off rubic');
        };
        renderer3d.stopRendering = false;
        return renderer3d;
    })();

    /**
     * Scaling biar bisa masuk ke semua lebar device
     */
    (function () {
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
    })();

    function clearScene() {
        scene.remove(cube);
        scene.remove(camera);
        for (var i = materials.length - 1; i >= 0; i--) {
            materials[i].dispose();
            materials.slice(i, 1);
            delete materials[i];
        }
        materials = [];

        for (var i = textures.length - 1; i >= 0; i--) {
            textures[i].dispose();
            textures.slice(i, 1);
            delete textures[i];
        }
        textures = [];
        cubeGeometry.dispose();

        for (var i = to_remove.length - 1; i >= 0; i--) {
            if (to_remove[i].destroy) {
                to_remove[i].destroy();
                to_remove.slice(i, 1);
                delete to_remove[i];
            }
        }
        to_remove = [];

        $w.hatchNmatch.root.alpha = 1;
        //renderer3d.stopRendering = false;
    }

    function SwipeAreaCubic() {
        var res = $w.PIXI.loader.resources;
        var spr = new $w.PIXI.Sprite(res.swipearea.texture);
        var timerShow;

        function hideCubicRotateInteraction() {
            $w.clearTimeout(timerShow);
            if (!this.showing) {
                return;
            }
            $w.hatchNmatch.root.alpha = 1;
            renderer3d.stopRendering = true;

            clearScene();

            spr.showing = false;
        }

        function beginShowRubic3d(evt) {
            if (spr.showing) {
                return;
            }
            spr.initialPoint = evt.data.getLocalPosition(spr.parent);

            renderer3d.stopRendering = true;
            $w.hatchNmatch.root.alpha = 0;
            initRubic3d(false);
            spr.showing = true;
            //var hnm = $w.hatchNmatch;
            //var leftside = hnm.cubicArray.data[0];
            //console.log(leftside);
        }

        function rotatingRubic3d(evt) {
            // var popup = $w.hatchNmatch.containerList.popup.visible;
            if ($w.hatchNmatch.containerList.popup.visible || !this.showing) {
                return;
            }
            this.finalPoint = evt.data.getLocalPosition(this.parent);
            var distance = 0;
            var movedistance = 0;
            var maxRotation = Math.PI * 2;
            var speed = (5 / 100 * maxRotation);

            var lrAbs = Math.abs(this.finalPoint.x - this.initialPoint.x);
            var udAbs = Math.abs(this.finalPoint.y - this.initialPoint.y);

            if (lrAbs > udAbs) {
                //-- cek kiri kanan
                if (this.initialPoint.x < this.finalPoint.x) {
                    //-- kanan
                    distance = this.finalPoint.x - this.initialPoint.x;
                    movedistance = distance * 100 / 1080;
                    speed = (movedistance / 100 * maxRotation) * 2;
                    cube.rotation.y = cube.rotation.y + speed;

                    var maxAllow = maxRotation + (maxRotation / 2);
                    if (cube.rotation.y > maxAllow) {
                        cube.rotation.y = maxAllow;
                    }
                } else {
                    //-- kiri
                    distance = this.initialPoint.x - this.finalPoint.x;
                    movedistance = distance * 100 / 1080;
                    speed = (movedistance / 100 * maxRotation) * 2;
                    cube.rotation.y = cube.rotation.y - speed;

                    var maxAllow = maxRotation - (maxRotation / 2);
                    if (cube.rotation.y < maxAllow) {
                        cube.rotation.y = maxAllow;
                    }
                }
            } else {
                //-- cek atas bawah
                if (this.initialPoint.y < this.finalPoint.y) {
                    //-- bawah
                    distance = this.finalPoint.y - this.initialPoint.y;
                    movedistance = distance * 100 / 1080;
                    speed = (movedistance / 100 * maxRotation) * 2;
                    cube.rotation.x = cube.rotation.x + speed;

                    var maxAllow = maxRotation + (maxRotation / 2);
                    if (cube.rotation.x > maxAllow) {
                        cube.rotation.x = maxAllow;
                    }
                } else {
                    //-- atas
                    distance = this.initialPoint.y - this.finalPoint.y;
                    movedistance = distance * 100 / 1080;
                    speed = (movedistance / 100 * maxRotation) * 2;
                    cube.rotation.x = cube.rotation.x - speed;

                    var maxAllow = maxRotation - (maxRotation / 2);
                    if (cube.rotation.x < maxAllow) {
                        cube.rotation.x = maxAllow;
                    }
                }
            }

            renderer.render(scene, camera);
            this.initialPoint = $w.clone(this.finalPoint);
        }

        spr.height = 434;
        spr.position.y = 1410;
        spr.interactive = true;

        spr.touchstart = function(evt){
            timerShow = $w.setTimeout(function(){
                beginShowRubic3d(evt);
            }, 350);
        };
        spr.touchmove = rotatingRubic3d;
        spr.touchend = hideCubicRotateInteraction;
        spr.touchendoutside = hideCubicRotateInteraction;
        spr.alpha = 0;
        return spr;
    }

    function createImage(sideIdx) {
        var hnm = $w.hatchNmatch;
        var res = $w.PIXI.loader.resources;
        var rwidth = Math.floor(res.bgcube.texture.width * hnm.scale);
        var rheight = Math.floor(res.bgcube.texture.height * hnm.scale);
        var renderer = (function () {
            var renderer = new $w.PIXI.autoDetectRenderer(rwidth, rheight, $w.GameApp.rendererOptions, true);
            renderer.view.style.width = rwidth + 'px';
            renderer.view.style.height = rheight + 'px';

            //renderer.view.width = rwidth;
            //renderer.view.height = rheight;

            renderer.plugins.interaction.destroy();
            return renderer;
        })();

        var stage = new $w.PIXI.Container();
        var bg = (function () {
            var spr = new $w.PIXI.Sprite(res.bgcube.texture);
            return spr;
        })();
        var zcontainer = new $w.PIXI.Container();
        var idx = 0;

        for (var row = 0; row < 8; row++) {
            for (var col = 0; col < 8; col++) {
                var cid = hnm.cubicArray.data[sideIdx][idx];
                var spr = new $w.PIXI.Sprite(res['boxc_' + cid].texture);

                spr.position.x = col * (spr.width);
                spr.position.y = row * (spr.height);

                spr.idx = idx;
                spr.cid = cid;

                zcontainer.addChild(spr);
                idx++;
            }
        }

        bg.addChild(zcontainer);
        zcontainer.position.set(7, 7);
        stage.addChild(bg);
        //bg.width = rwidth;
        //bg.height = rheight;
        //bg.scale.set(hnm.scale, hnm.scale);
        //stage.width = rwidth;
        //stage.height = rheight;
        stage.scale.set(hnm.scale, hnm.scale);
        renderer.render(stage);

        to_remove.push(stage);

        return renderer.view;
    }

    function initRubic3d(isAnimating) {
        var maxRotation = Math.PI * 2;
        var speed = (5 / 100 * maxRotation);

        cube = (function () {
            materials = (function () {
                materials = [];
                for (var i = 0; i < 6; i++) {
                    var texture = new $w.THREE.CanvasTexture(createImage(i));
                    var mat = new $w.THREE.MeshBasicMaterial({color: 0xffffff, map: texture});
                    texture.minFilter = $w.THREE.LinearFilter;
                    materials.push(mat);
                    textures.push(texture);
                }
                materials.swap(0, 1);

                return materials;
            })();
            cubeGeometry = new $w.THREE.CubeGeometry(size, size, size);
            cube = new $w.THREE.Mesh(cubeGeometry, materials);
            //cube.rotation.y = Math.PI * 45 / 180;
            //cube.rotation.x = Math.PI * 45 / 180;

            cube.scale.set(scale, scale, scale);

            return cube;
        })();
        camera = (function () {
            var camera = new $w.THREE.PerspectiveCamera(45, tWidth / tHeight, 0.1, 10000);
            //camera.position.y = 80;
            //camera.position.x = -80;
            camera.position.z = size;
            //camera.lookAt(cube.position);

            return camera;
        })();
        scene.add(camera);
        scene.add(cube);

        camera.lookAt(cube.position);

        renderer3d.rendering = function () {
            if (renderer3d.stopRendering) {
                return;
            }
            var rotateCube = function () {

                if (cube.rotation.x !== maxRotation) {
                    cube.rotation.x = cube.rotation.x + (speed / 2);
                }

                if (cube.rotation.y !== maxRotation) {
                    cube.rotation.y = cube.rotation.y + (speed / 1);
                }
            };

            renderer.render(scene, camera);
            requestAnimationFrame(renderer3d.rendering);

            if (cube.rotation.y === maxRotation && cube.rotation.x === maxRotation) {
                $w.hatchNmatch.root.alpha = 1;
                renderer3d.stopRendering = true;
                clearScene();
            } else {
                rotateCube();
            }

        };

        if (!isAnimating) {
            cube.rotation.x = maxRotation;
            cube.rotation.y = maxRotation;
            renderer.render(scene, camera);
            renderer3d.stopRendering = true;
        } else {
            cube.rotation.x = 0;
            cube.rotation.y = 0;
            renderer3d.rendering();
        }

        $w.hatchNmatch.root.alpha = 0;

        /*
         function keypress(evt) {
         if (evt.key === 'a') {
         cube.rotation.y -= speed;
         }
         if (evt.key === 'd') {
         cube.rotation.y += speed;
         }
         if (evt.key === 'w') {
         cube.rotation.x -= speed;
         }
         if (evt.key === 's') {
         cube.rotation.x += speed;
         
         }
         renderer.render(scene, camera);
         //console.log(cube.rotation);
         }
         $w.addEventListener('keypress', keypress);
         */

    }

    function initializeRenderer() {
        var left = ($w.innerWidth - tWidth) / 2;

        renderer.setSize(tWidth, tHeight);

        var canvas3d = renderer.domElement;
        canvas3d.style.position = 'fixed';
        canvas3d.style.zIndex = '0';
        canvas3d.style.top = 0;
        canvas3d.style.left = left + 'px';
        //canvas3d.style.display = 'none';
        //var rheight = 70 / 100 * $w.innerHeight;
        //canvas3d.style.height = rheight + 'px';


        var canvas2d = $w.GameApp.renderer.view;
        canvas2d.style.position = 'fixed';
        canvas2d.style.top = 0;
        canvas2d.style.left = left + 'px';
        canvas2d.style.zIndex = '1';

        $w.jQuery('#gameLayout').append(renderer.domElement);
    }

    $w.addEventListener('hnmready', initializeRenderer);

    $w.GameApp.renderer3d = renderer3d;
    $w.GameApp.SwipeAreaCubic = SwipeAreaCubic;
})(this);