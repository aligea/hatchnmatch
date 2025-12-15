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
    var $ = $w.jQuery;
    //var app = $w.angular.module("gamesapp", []);



    var grup1 = [1, 2, 3];
    var grup2 = [1, 2, 3];
    //var grup2 = [5, 12, 8] [4, 10, 9];

    var incrementId = 1;


    var detik = 0;
    var timing = 0;
    var playerDecors = [];
    var mgoldHp = 0;
    var anyEscapeChar = false;

    var scope = {};
    var moduleAttack = {};

    function Monster(cobj, lv) {
        this.id = Number(cobj.id);
        this.level = (lv) ? Number(lv) : 1;
        this.charId = cobj.char_id;
        this.name = cobj.name;
        this.speed = String(cobj.speed).toLowerCase();
        this.initHp = Number(cobj.attack.hp);
        this.hp = (function (that) {
            var increasedHp = 0;

            if (that.level === 2) {
                increasedHp = 10 / 100 * that.initHp;
            }
            if (that.level === 3) {
                increasedHp = 20 / 100 * that.initHp;
            }

            return Math.floor(that.initHp + increasedHp);
        })(this);
        this.totalHp = this.hp;
        this.damage = (function (that) {
            var increasedDamage = 0;

            if (that.level === 2) {
                increasedDamage = 10 / 100 * cobj.attack.damage;
            }
            if (that.level === 3) {
                increasedDamage = 20 / 100 * cobj.attack.damage;
            }

            return Math.floor(cobj.attack.damage + increasedDamage);
        })(this);
        this.initDamage = this.damage;
        this.role = cobj.attack.peran;
        this.etarget = (function (that) {
            var result = '';
            if (that.role === 'batu') {
                result = 'gunting';
            }
            if (that.role === 'gunting') {
                result = 'kertas';
            }
            if (that.role === 'kertas') {
                result = 'batu';
            }
            return result;
        })(this);
        this.timing = (function (that) {
            if (that.speed === 'slow') {
                return 1000;
            }
            if (that.speed === 'medium') {
                return 750;
            }
            if (that.speed === 'rapid') {
                return 500;
            }
        })(this);
        this.doingHit = 0;
        this.escape = 0;

    }


    scope.Chars = $w.izyObject('json_characters').getOne();
    scope.grup1 = [];
    scope.grup2 = [];
    scope.form = {
        attacker: grup1,
        attackerLevel: [1, 1, 1],
        defender: grup2,
        defenderLevel: [1, 1, 1],
        totalDecor: 1,
        decorHp: 100,
        mgoldHp: 1000,
        duration: 30
    };
    scope.fight = function () {
        console.clear();
        grup1 = scope.form.attacker;
        grup2 = scope.form.defender;

        $w.clearInterval(scope.interval);
        $w.setTimeout(duel, 350);
    };

    scope.interval;
    scope.countdown = 0;
    scope.escapeAttack = escapeAttack;
    scope.attackSpecial = 10;

    function escapeAttack(posn) {
        var momon = {};
        for (var i = 0; i < scope.grup1.length; i++) {
            if (i === Number(posn)) {
                momon = scope.grup1[i];
                break;
            }
        }

        var text = momon.name + ' curi serangan di detik ke-' + detik;
        $w.document.getElementById('escape_text').innerHTML = text;

        var bonus = Number(scope.attackSpecial);

        momon.escape = 1;
        momon.damage = Math.ceil(momon.damage + (bonus / 100 * momon.damage));

        updateMonster(momon, 1);
        anyEscapeChar = true;
    }

    function showCountdown() {
        //$w.document.getElementById('countdown').innerHTML = scope.countdown;
        var event = new CustomEvent('countdowntick', {
            detail: scope.countdown,
            bubbles: true,
            cancelable: true
        });
        $w.dispatchEvent(event);
    }

    function initLiveResult() {
        return;
        //-- hp attacker
        for (var i = 0; i < 3; i++) {
            var aMomon = scope.grup1[i];
            var aDivName = $w.document.getElementById('a_' + i + '_name');
            var aDivHp = $w.document.getElementById('a_' + i + '_hp');
            if (aMomon) {
                aDivName.innerHTML = aMomon.name + '-' + aMomon.id;
                aDivHp.innerHTML = 100;
            } else {
                aDivName.innerHTML = '-';
                aDivHp.innerHTML = '-';
            }
        }

        //-- hp defender
        for (var i = 0; i < 3; i++) {
            var aMomon = scope.grup2[i];
            var aDivName = $w.document.getElementById('d_' + i + '_name');
            var aDivHp = $w.document.getElementById('d_' + i + '_hp');
            if (aMomon) {
                aDivName.innerHTML = aMomon.name + '-' + aMomon.id;
                aDivHp.innerHTML = 100;
            } else {
                aDivName.innerHTML = '-';
                aDivHp.innerHTML = '-';
            }
        }

        //-- hp decor
        for (var i = 0; i < 5; i++) {
            var ddiv = $w.document.getElementById('decor_' + i + '_hp');
            var decor = playerDecors[i];
            if (decor) {
                ddiv.innerHTML = 100;
            } else {
                ddiv.innerHTML = '-';
            }
        }

        //-- curi serangan
        $w.document.getElementById('escape_text').innerHTML = '';

        $w.document.getElementById('mgold_hp').innerHTML = 100;

    }

    function showLiveResult() {
        return;
        //-- attacker
        for (var i = 0; i < scope.grup1.length; i++) {
            var div = $w.document.getElementById('a_' + i + '_hp');
            var momon = scope.grup1[i];
            var hpLeft = Math.ceil(momon.hp / momon.totalHp * 100);

            div.innerHTML = hpLeft;
        }

        //--defender
        for (var i = 0; i < scope.grup2.length; i++) {
            var div = $w.document.getElementById('d_' + i + '_hp');
            var momon = scope.grup2[i];
            var hpLeft = Math.ceil(momon.hp / momon.totalHp * 100);

            div.innerHTML = hpLeft;
        }
    }

    function increaseCounter() {
        timing = timing + 250;
        detik = detik + 0.25;

        if ((timing % 1000) === 0) {
            scope.countdown = Number(scope.countdown) - 1;
            showCountdown();
        }
    }

    function isMonsterCanHitting(hero) {
        var result = false;
        //console.log(timing)
        switch (hero.speed) {
            case 'slow':
                if (timing >= 1000 && (timing % 1000) === 0) {
                    result = true;
                }
                break;
            case 'medium':
                if ((timing % 750) === 0) {
                    result = true;
                }
                break;
            case 'rapid':
                if ((timing % 500) === 0) {
                    result = true;
                }
                break;

        }
        return result;
    }

    function getChar(id) {
        var data = scope.Chars;
        var result = null;
        for (var i = 0; i < data.length; i++) {
            if (Number(id) === Number(data[i].id)) {
                result = data[i];
                break;
            }
        }
        return result;
    }
    function showResult(message) {
        //console.log('detik : ' + detik);
        console.log('result : ' + message);
        console.log(scope.grup1, scope.grup2);
    }

    function findEnemy(hero, grup) {
        //-- cek lawan sesuai peran
        //-- ambil lawan yang darahnya lebih banyak
        //-- ambil lawan yang sejenis perannya
        var result = null;
        var enemygrup = (grup === 1) ? scope.grup2 : scope.grup1;
        var matchEnemies = [];
        var enemyBySameRole = [];
        var lastEnemy = (function (pcid) {
            var result = null;
            for (var i = 0; i < enemygrup.length; i++) {
                if (pcid === enemygrup[i].id) {
                    result = enemygrup[i];
                }
            }
            return result;
        })(hero.doingHit);

        if (lastEnemy && lastEnemy.hp > 0 && lastEnemy.escape === 0) {
            //console.log(lastEnemy);
            return lastEnemy;
        }

        function searchByTarget() {
            var thebest = null;
            for (var i = 0; i < matchEnemies.length; i++) {
                if (matchEnemies[i].hp <= 0) {
                    continue;
                }
                if (thebest === null) {
                    thebest = matchEnemies[i];
                }
                if (matchEnemies[i].hp > thebest.hp) {
                    thebest = matchEnemies[i];
                }
            }
            return thebest;
        }
        function searchBySameRole() {
            var thebest = null;
            for (var i = 0; i < enemyBySameRole.length; i++) {
                if (enemyBySameRole[i].hp <= 0) {
                    continue;
                }
                if (thebest === null) {
                    thebest = enemyBySameRole[i];
                }
                if (enemyBySameRole[i].hp > thebest.hp) {
                    thebest = enemyBySameRole[i];
                }
            }
            return thebest;
        }
        function searchByHighestHp() {
            var thebest = null;
            for (var i = 0; i < enemygrup.length; i++) {
                if (enemygrup[i].escape === 1) {
                    continue;
                }
                if (enemygrup[i].hp <= 0) {
                    continue;
                }
                if (thebest === null) {
                    thebest = enemygrup[i];
                }
                if (enemygrup[i].hp > thebest.hp) {
                    thebest = enemygrup[i];
                }
            }
            return thebest;
        }

        for (var i = 0; i < enemygrup.length; i++) {
            if (hero.etarget === enemygrup[i].role && enemygrup[i].escape === 0) {
                matchEnemies.push(enemygrup[i]);
            }

            if (hero.role === enemygrup[i].role && enemygrup[i].escape === 0) {
                enemyBySameRole.push(enemygrup[i]);
            }
        }

        if (matchEnemies.length > 0) {
            result = searchByTarget();
            if (result === null) {
                result = searchBySameRole();
            }
        } else {
            result = searchBySameRole();
        }

        if (hero.role === 'none') {
            result = searchBySameRole();
            if (!result) {
                result = searchByHighestHp();
            }
        }


        return result;
    }

    function updateMonster(hero, grup) {
        var monsterGrup = (grup === 1) ? scope.grup1 : scope.grup2;

        if (hero.hp <= 0) {
            hero.hp = 0;
        }
        for (var i = 0; i < monsterGrup.length; i++) {
            if (hero.id === monsterGrup[i].id) {
                monsterGrup[i] = hero;
            }
        }

        if (grup === 1) {
            scope.grup1 = monsterGrup;
        } else {
            scope.grup2 = monsterGrup;
        }

        //  console.log(hero);
    }
    function updateDecor(decorObj) {
        if (decorObj.hp < 0) {
            decorObj = 0;
        }
        for (var i = 0; i < playerDecors.length; i++) {

            if (playerDecors[i].name === decorObj.name) {
                var ddiv = $w.document.getElementById('decor_' + i + '_hp');
                var hpLeft = Math.ceil(decorObj.hp / decorObj.totalHp * 100);
                playerDecors[i] = decorObj;
                //ddiv.innerHTML = hpLeft;
                break;
            }
        }

    }
    function updateMgold() {
        var totalHp = Number(scope.form.mgoldHp);
        var hpLeft = Math.ceil(mgoldHp / totalHp * 100);
        var mdiv = $w.document.getElementById('mgold_hp');

        mdiv.innerHTML = hpLeft;
    }
    function checkIfStillHaveAliveChar(whichGroup) {
        var charsInGrup = (whichGroup === 1) ? scope.grup1 : scope.grup2;
        var result = [];

        for (var i = 0; i < charsInGrup.length; i++) {
            if (charsInGrup[i].hp > 0) {
                //result = true;
                result.push(charsInGrup[i]);
                //break;
            }
        }
        return result;
    }
    function duel() {
        var fighting = true;
        var nDecor = Number(scope.form.totalDecor);
        var duration = Number(scope.form.duration);

        mgoldHp = Number(scope.form.mgoldHp);

        /*
         playerDecors = (function () {
         function Decoration(name) {
         this.hp = Number(scope.form.decorHp);
         this.totalHp = this.hp;
         this.name = name;
         }
         var data = [];
         for (var i = 0; i < nDecor; i++) {
         var decor = new Decoration('ItemDecor-' + (i + 1));
         data.push(decor);
         }
         return data;
         })();
         */

        var grup1vsgrup2 = function () {
            if (detik === 0) {
                return;
            }

            //-- grup1 serang grup2
            for (var i = 0; i < scope.grup1.length; i++) {
                var hero = scope.grup1[i];
                var enemy = findEnemy(hero, 1);
                var isCanHitting = isMonsterCanHitting(hero);

                if (enemy !== null && isCanHitting && hero.hp > 0 && hero.escape === 0) {
                    enemy.hp = enemy.hp - hero.damage;
                    hero.doingHit = enemy.id;
                    updateMonster(enemy, 2);
                    updateMonster(hero, 1);
                    var text = 'detik ke-' + detik + ' ' + hero.name + '(' + hero.id + ')[att] ' + hero.hp + ' hit ' + enemy.name + '(' + enemy.id + ') ' + enemy.hp;
                    console.log(text);
                }
            }
            showLiveResult();
        };
        var grup2vsgrup1 = function () {
            if (detik === 0) {
                return;
            }

            for (var i = 0; i < scope.grup2.length; i++) {
                var hero = scope.grup2[i];
                var enemy = findEnemy(hero, 2);
                var isCanHitting = isMonsterCanHitting(hero);
                if (enemy !== null && isCanHitting && hero.hp > 0) {
                    enemy.hp = enemy.hp - hero.damage;
                    hero.doingHit = enemy.id;
                    updateMonster(enemy, 1);
                    updateMonster(hero, 2);

                    var text = 'detik ke-' + detik + ' ' + hero.name + '(' + hero.id + ')[def] ' + hero.hp + ' hit ' + enemy.name + '(' + enemy.id + ') ' + enemy.hp;
                    console.log(text);
                }
            }
            showLiveResult();
        };

        var destroyMgold = function () {
            var aliveChars = (function () {
                var data = [];

                for (var i = 0; i < scope.grup1.length; i++) {
                    if (scope.grup1[i].hp > 0 && scope.grup1[i].escape === 0) {
                        data.push(scope.grup1[i]);
                    }
                }
                return data;
            })();
            for (var i = 0; i < aliveChars.length; i++) {
                var hero = aliveChars[i];
                var isCanHitting = isMonsterCanHitting(hero);

                if (mgoldHp > 0 && isCanHitting) {
                    mgoldHp = mgoldHp - hero.damage;
                    if (mgoldHp < 0) {
                        mgoldHp = 0;
                    }
                    console.log('detik ke-' + detik + ' ' + hero.name + '(' + hero.id + ') hit gunung emas ' + mgoldHp);
                }

                updateMgold();
            }
        };
        var destroyDecor = function () {
            var aliveChars = (function () {
                var data = [];

                for (var i = 0; i < scope.grup1.length; i++) {
                    if (scope.grup1[i].hp > 0 && scope.grup1[i].escape === 0) {
                        data.push(scope.grup1[i]);
                    }
                }
                return data;
            })();
            for (var i = 0; i < aliveChars.length; i++) {
                var hero = aliveChars[i];
                var decorTarget = (function findDecor() {
                    var decor = null;
                    for (var i = 0; i < playerDecors.length; i++) {
                        if (playerDecors[i].hp > 0) {
                            decor = playerDecors[i];
                            break;
                        }
                    }
                    return decor;
                })();
                var isCanHitting = isMonsterCanHitting(hero);

                if (decorTarget !== null && isCanHitting) {
                    decorTarget.hp = decorTarget.hp - hero.damage;
                    if (decorTarget.hp < 0) {
                        decorTarget.hp = 0;
                    }
                    updateDecor(decorTarget);
                    console.log('detik ke-' + detik + ' ' + hero.name + '(' + hero.id + ') hit ' + decorTarget.name + ' ' + decorTarget.hp);
                }
            }
        };

        var isAttackerVsDefenderDone = false;
        var isDestroyingDecorDone = (playerDecors.length > 0) ? false : true;
        //var isDestroyingMgoldDone = false;

        var escapeCharAttack = function () {
            var momon = null;
            for (var i = 0; i < scope.grup1.length; i++) {
                if (scope.grup1[i].escape === 1 && scope.grup1[i].hp > 0) {
                    momon = scope.grup1[i];
                    break;
                }
            }
            if (momon === null) {
                return;
            }

            var isAnyDecorToDestroy = false;
            for (var i = 0; i < playerDecors.length; i++) {
                if (playerDecors[i].hp > 0) {
                    isAnyDecorToDestroy = true;
                    //break;
                }
            }

            var isCanHitting = isMonsterCanHitting(momon);

            if (isAnyDecorToDestroy) {
                var decorTarget = (function findDecor() {
                    var decor = null;
                    for (var i = 0; i < playerDecors.length; i++) {
                        if (playerDecors[i].hp > 0) {
                            decor = playerDecors[i];
                            break;
                        }
                    }
                    return decor;
                })();

                if (decorTarget !== null && isCanHitting) {
                    decorTarget.hp = decorTarget.hp - momon.damage;
                    if (decorTarget.hp < 0) {
                        decorTarget.hp = 0;
                    }
                    updateDecor(decorTarget);
                    console.log('detik ke-' + detik + ' ' + momon.name + '(' + momon.id + ') hit ' + decorTarget.name + ' ' + decorTarget.hp);

                    return;
                }
            }

            if (!isAnyDecorToDestroy && mgoldHp > 0) {

                if (mgoldHp > 0 && isCanHitting) {
                    mgoldHp = mgoldHp - momon.damage;
                    if (mgoldHp < 0) {
                        mgoldHp = 0;
                    }
                    console.log('detik ke-' + detik + ' ' + momon.name + '(' + momon.id + ') hit gunung emas ' + mgoldHp);
                }

                updateMgold();
                return;
            }
        };

        var defenderVsEscapeChar = function () {
            for (var i = 0; i < scope.grup2.length; i++) {
                var hero = scope.grup2[i];
                var enemy = (function () {
                    var result = null;
                    for (var i = 0; i < scope.grup1.length; i++) {
                        if (scope.grup1[i].escape === 1 && scope.grup1[i].hp > 0) {
                            result = scope.grup1[i];
                            break;
                        }
                    }
                    return result;
                })();
                var isCanHitting = isMonsterCanHitting(hero);
                if (enemy !== null && isCanHitting && hero.hp > 0) {
                    enemy.hp = enemy.hp - hero.damage;
                    hero.doingHit = enemy.id;
                    updateMonster(enemy, 1);
                    updateMonster(hero, 2);
                    var text = 'detik ke-' + detik + ' ' + hero.name + '(' + hero.id + ')[def] ' + hero.hp + ' hit ' + enemy.name + '(' + enemy.id + ') ' + enemy.hp;
                    console.log(text);
                }
            }
        };

        //scope.grup1 = [];
        //scope.grup2 = [];

        detik = 0;
        timing = 0;
        anyEscapeChar = false;

        scope.countdown = duration;

        /*
         for (var i = 0; i < grup1.length; i++) {
         var char = getChar(grup1[i]);
         var level = (scope.form.attackerLevel[i] > 0) ? scope.form.attackerLevel[i] : 1;
         if (char) {
         var mons = new Monster(char, level);
         scope.grup1.push(mons);
         }
         }*/

        /*
         for (var i = 0; i < grup2.length; i++) {
         var char = getChar(grup2[i]);
         var level = (scope.form.defenderLevel[i] > 0) ? scope.form.defenderLevel[i] : 1;
         if (char) {
         var mons = new Monster(char, level);
         scope.grup2.push(mons);
         }
         }
         */

        function doFighting() {
            var isAttackerStillHaveChar = checkIfStillHaveAliveChar(1);
            var isDefenderStillHaveChar = checkIfStillHaveAliveChar(2);

            increaseCounter();

            if (mgoldHp <= 0) {
                showResult('attacker win');
                $w.clearInterval(scope.interval);
                return;
            }

            if (!isAttackerVsDefenderDone) {
                grup1vsgrup2();
                grup2vsgrup1();

                if (isAttackerStillHaveChar.length === 1 && anyEscapeChar) {
                    defenderVsEscapeChar();
                }

                if (isAttackerStillHaveChar.length <= 0) {
                    fighting = false;
                    showResult('attacker lose, defender win');
                    //break;
                    $w.clearInterval(scope.interval);
                    return;
                }

                if (isDefenderStillHaveChar.length <= 0) {
                    isAttackerVsDefenderDone = true;
                    increaseCounter();
                    //continue;
                    return;
                }

            }

            if (isAttackerVsDefenderDone && !isDestroyingDecorDone) {
                var isAnyDecorToDestroy = false;
                for (var i = 0; i < playerDecors.length; i++) {
                    if (playerDecors[i].hp > 0) {
                        isAnyDecorToDestroy = true;
                        //break;
                    }
                }

                if (isAnyDecorToDestroy) {
                    destroyDecor();
                } else {
                    isDestroyingDecorDone = true;
                }

            }

            if (isAttackerVsDefenderDone && isDestroyingDecorDone) {
                if (mgoldHp > 0) {
                    destroyMgold();
                } else {
                    fighting = false;
                    showResult('attacker win, defender lose');
                    //break;
                    $w.clearInterval(scope.interval);
                    return;
                }
            }

            if (anyEscapeChar) {
                escapeCharAttack();
            }

            if (detik === duration) {
                fighting = false;
                showResult('times up. attacker gagal.');
                // break;
                $w.clearInterval(scope.interval);
                return;
            }

        }

        showCountdown();
        initLiveResult();
        scope.interval = $w.setInterval(doFighting, 250);
    }


    function runAttackModule(attackerChars, defenderChars, defenderDecor) {
        //-- masukkan decor
        playerDecors = (function () {
            function Decoration(objdecor) {
                this.hp = Number(objdecor.hp);
                this.totalHp = this.hp;
                this.name = objdecor.name;
                this.idx = objdecor.idx;
            }
            var data = [];
            for (var i = 0; i < defenderDecor.length; i++) {
                if (defenderDecor[i].area === 'land') {
                    var decor = new Decoration(defenderDecor[i]);
                    data.push(decor);
                }
            }
            return data;
        })();

        //-- setup attacker
        //console.log(attackerChars);
        scope.grup1 = [];
        for (var i = 0; i < attackerChars.length; i++) {
            var char = attackerChars[i];
            var level = (function () {
                var val = 1;
                if (char.lv_v) {
                    val = Number(char.lv_v);
                }
                return val;
            })();
            if (char) {
                var mons = new Monster(char, level);
                scope.grup1.push(mons);
            }
        }


        //-- setup defender
        //console.log(defenderChars);
        scope.grup2 = [];
        for (var i = 0; i < defenderChars.length; i++) {
            var char = defenderChars[i];
            var level = (function () {
                var val = 1;
                if (char.lv_v) {
                    val = Number(char.lv_v);
                }
                return val;
            })();
            if (char) {
                var mons = new Monster(char, level);
                scope.grup2.push(mons);
            }
        }

        console.log(scope);
    }

    $w.moduleAttack = {};
    $w.moduleAttack.setup = runAttackModule;
    $w.moduleAttack.run = duel;
    //app.controller('Controller', ['$scope', '$http', Controller]);
})(this);

(function ($w) {
    'use strict';

    var self = {
        root: new $w.PIXI.Container(),
        scale: 1,
        fontName: "Quicksand-Bold",
        fontName2: "PineappleDemo",
        selectedchars: []
    };
    var services = new $w.AttackServices();
    var pixiCharm = new $w.Charm($w.PIXI);
    var randomRegionId = $w.randomInt(1, 4);

    var oppId = 19;
    var oppRid = 4;
    var oppAG = {};
    var oppDecor = [];
    var vpChars = [];
    var oppChars = [];
    var _decorContainer = new $w.PIXI.Container();
    var _charContainer = new $w.PIXI.Container();
    var fightPosition = [{y: 1200, x: -1}, {y: 1200, x: -1}, {y: 1200, x: -1}, {y: 1100, x: -1}];

    function initRenderer() {
        var scale = self.scale;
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

        self.scale = scale;
        initAssets();
    }
    function initAssets() {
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
            {name: 'ea0', url: 'attack/ea-0.png'},
            {name: 'ea1', url: 'attack/ea-1.png'},
            {name: 'ea2', url: 'attack/ea-2.png'},
            {name: 'ea3', url: 'attack/ea-3.png'},
            {name: 'ea4', url: 'attack/ea-4.png'},
            {name: 'ea5', url: 'attack/ea-5.png'},
            {name: 'bgversus', url: 'attack/bg2.png'},
            {name: 'bgwhite', url: 'attack/bgwhite.png'},
            {name: 'yourchar', url: 'attack/font_yourcharacters.png'},
            {name: 'youropp', url: 'attack/font_youropponent.png'},
            {name: 'iconvs', url: 'attack/vs.png'},
            {name: 'emptychar', url: 'attack/boxchar_empty.png'},
            {name: 'pickchar1', url: 'attack/pickchar_biru.png'},
            {name: 'pickchar2', url: 'attack/pickchar_hijau.png'},
            {name: 'pickchar3', url: 'attack/pickchar_kuning.png'},
            {name: 'pickchar4', url: 'attack/pickchar_merah.png'},
            {name: 'timer1', url: 'attack/timer_1.png'},
            {name: 'timer2', url: 'attack/timer_2.png'},
            {name: 'timer3', url: 'attack/timer_3.png'},
            {name: 'timer4', url: 'attack/timer_4.png'},
            {name: 'timer5', url: 'attack/timer_5.png'},
            {name: 'timer6', url: 'attack/timer_6.png'},
            {name: 'timer7', url: 'attack/timer_7.png'},
            {name: 'timer8', url: 'attack/timer_8.png'},
            {name: 'timer9', url: 'attack/timer_9.png'},
            {name: 'timer10', url: 'attack/timer_10.png'},
            {name: 'gicon_damage', url: 'attack/icon_damage.png'},
            {name: 'gicon_hp', url: 'attack/icon_hitpoints.png'},
            {name: 'gicon_lifespan', url: 'attack/icon_lifespan.png'},
            {name: 'gicon_speed', url: 'attack/icon_speed.png'},
            {name: 'iconedit', url: 'attack/iconedit.png'},
            {name: 'properlayer', url: 'attack/bg_transparant_box.png'}
        ];
        var assetsToLoad = [];

        //-- asset di page fight
        assets.push({name: 'papan', url: 'attack/papan.png'});
        assets.push({name: 'bgr1', url: 'animation/atea/skeleton.json'});
        assets.push({name: 'bgr2', url: 'animation/oidur/skeleton.json'});
        assets.push({name: 'bgr3', url: 'animation/frusht/skeleton.json'});
        assets.push({name: 'bgr4', url: 'animation/routh/skeleton.json'});
        assets.push({name: 'p_inner', url: 'attack/bg-hitpointbar.png'});
        assets.push({name: 'p_outer', url: 'attack/bar_hp.png'});
        assets.push({name: 'p_icon', url: 'attack/bar_iconhitpoint.png'});
        assets.push({name: 'a_damage', url: 'attack/icon_damage2.png'});
        assets.push({name: 'a_speed', url: 'attack/icon_speed2.png'});
        assets.push({name: 'bgpapan', url: 'attack/bgpapan.png'});
        assets.push({name: 'meriam', url: 'attack/btn_attack_meriam.png'});
        assets.push({name: 'pernakpernik', url: 'attack/pernakpernik.png'});
        assets.push({name: 'bglose', url: 'attack/bglose.png'});
        assets.push({name: 'bgwin', url: 'attack/bersinar.png'});
        assets.push({name: 'bvictory', url: 'attack/victory-banner.png'});
        assets.push({name: 'blose', url: 'attack/defeat-banner.png'});
        assets.push({name: 'fresult', url: 'attack/fresult.png'});
        assets.push({name: 'dresult', url: 'attack/dresult.png'});
        assets.push({name: 'triplestar', url: 'attack/triplestar.png'});
        assets.push({name: 'triplestar2', url: 'attack/triplestar2.png'});
        assets.push({name: 'btnok', url: 'attack/btn-imdone.png'});
        assets.push({name: 'btnreload', url: 'attack/btn-reload.png'});
        assets.push({name: 'btnlist', url: 'attack/btn-result.png'});

        assets.push({name: "targetGold", url: 'animation/targets/gold/skeleton.json'});

        //-- progress bar
        assets.push({name: 'outerbar', url: 'asset/img/bar-outer.png'});
        assets.push({name: 'innerbar', url: 'asset/img/bar-inner.png'});
        assets.push({name: 'fnicon', url: 'asset/img/icons/FinishNow.png'});
        assets.push({name: 'outerbarborder', url: 'asset/img/bar-border.png'});

        //-- inject asset countdown punya minigame
        assets.push({name: 'countdownText_1', url: 'minigame/assets/Countdown_1.png'});
        assets.push({name: 'countdownText_2', url: 'minigame/assets/Countdown_2.png'});
        assets.push({name: 'countdownText_3', url: 'minigame/assets/Countdown_3.png'});

        for (var i = 0; i < assets.length; i++) {
            if (!res[assets[i].name] || !res[assets[i].name].texture) {
                delete res[assets[i].name];
                assetsToLoad.push(assets[i]);
            }
        }

        //-- asset char
        for (var i = 1; i <= 20; i++) {
            var obj = {
                name: 'vchar_' + i,
                url: 'attack/vc-' + i + '.png'
            };

            if (!res[obj.name]) {
                assetsToLoad.push(obj);
            }


            var obj2 = {
                name: 'gchar_' + i,
                url: 'attack/gc-' + i + '.png'
            };

            if (!res[obj2.name]) {
                assetsToLoad.push(obj2);
            }

            var obj3 = {
                name: 'mchar_' + i,
                url: 'attack/mc-' + i + '.png'
            };

            if (!res[obj3.name]) {
                assetsToLoad.push(obj3);
            }

            var obj4 = {
                name: 'rchar_' + i,
                url: 'attack/rc-' + i + '.png'
            };

            if (!res[obj4.name]) {
                assetsToLoad.push(obj4);
            }

        }


        if (assetsToLoad.length > 0) {
            $w.PIXI.loader.add(assetsToLoad).load(rendering);
        } else {
            rendering($w.PIXI.loader, $w.PIXI.loader.resources);
        }
    }
    function Scene_Versus() {
        var res = $w.PIXI.loader.resources;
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

        var displayOrder = {
            backLayer: new $w.PIXI.DisplayGroup(1, true),
            middleLayer: new $w.PIXI.DisplayGroup(2, false),
            frontLayer: new $w.PIXI.DisplayGroup(3, true),
            topLayer: new $w.PIXI.DisplayGroup(4, true),
            highestLayer: new $w.PIXI.DisplayGroup(5, true)
        };
        var timeToChoose = 10;
        var ticker;

        var container = new $w.PIXI.Container();
        var bgspr = new $w.PIXI.Sprite(res.bgversus.texture);
        var countdown = (function () {
            var cont = new $w.PIXI.Container();

            for (var i = 10; i > 0; i--) {
                var timerspr = new $w.PIXI.Sprite(res['timer' + i].texture);
                timerspr.tid = i;
                if (i === 10) {
                    timerspr.visible = true;
                } else {
                    timerspr.visible = false;
                }
                cont.addChild(timerspr);
            }
            cont.position.x = 810;
            cont.position.y = 43;

            cont.clickable(function () {
                //$w.location = 'island.html?regionId=' + services.agdata.rid;
                $w.clearInterval(ticker);
                preparingToFight(rowPlayerChar);
            });

            return cont;
        })();
        var taptext = (function () {
            var text = new $w.PIXI.Text("Tap here to play",
                    {font: 'bold 30px ' + self.fontName, fill: '#fff', align: 'center'}
            );
            text.position.x = 810;
            text.position.y = 240;
            return text;
        })();
        var opptext = (function () {
            var spr = new $w.PIXI.Sprite(res.youropp.texture);
            spr.position.x = 47;
            //spr.position.y = 300;
            spr.position.y = 300;
            return spr;
        })();
        var yourchartext = (function () {
            var spr = new $w.PIXI.Sprite(res.yourchar.texture);
            spr.position.x = 475;
            //spr.position.y = 1150;
            spr.position.y = 1118;
            return spr;
        })();

        var block = 310;
        var editModeStatus = false;
        var rowOppChar = (function () {
            var con = new $w.PIXI.Container();
            con.height = res.emptychar.texture.height;
            con.width = res.bgversus.texture.width;

            //con.position.y = 395;
            con.position.y = 363;
            con.position.x = 0;
            //con.position.x = (bgspr.width - (3 * block) - 150) / 2;

            /*
             var tempchars = [
             {charId: $w.randomInt(1, 20)},
             {charId: $w.randomInt(1, 20)},
             {charId: $w.randomInt(1, 20)}
             ];
             */

            var oppguards = (function () {
                var res = [];

                for (var prop in oppAG.guards) {
                    if (oppAG.guards[prop] && oppAG.guards[prop].pcid) {
                        //-- ubah sesuaikan / merge dengan char master data 
                        var pchar = oppAG.guards[prop];
                        pchar.charId = pchar.cid;
                        pchar.char_id = pchar.cid;


                        var mChar = $w.clone($w.GameApp.CharServices.getChar(pchar.char_id));
                        delete mChar.id;

                        var nchar = $w.mergeObjects(pchar, mChar);

                        res.push(nchar);
                    }
                }


                return res;
            })();

            for (var i = 0; i < 3; i++) {
                var gchar = oppguards[i];
                var box = new boxVsChar(gchar);

                box.position.x = i * block;
                con.addChild(box);
            }

            return con;
        })();
        var rowPlayerChar = (function () {
            var con = new $w.PIXI.Container();
            con.height = res.emptychar.texture.height;
            con.width = res.bgversus.texture.width;

            //cont.position.y = 770;
            con.position.y = 738;
            con.position.x = 0;

            //cont.displayList = new $w.PIXI.DisplayList();

            for (var i = 0; i < 3; i++) {
                var gchar = $w.GameApp.CharServices.getPlayerCharById(selectedGuard[i]);

                if (selectedGuard.indexOf(Number(gchar.id)) > -1) {
                    var gchar = $w.GameApp.CharServices.getPlayerCharById(selectedGuard[i]);
                    var box = new boxVsChar(gchar);

                    box.position.x = i * block;
                    con.addChild(box);
                } else {
                    var box = new notAvailableSlot();
                    box.position.x = i * block;
                    con.addChild(box);
                }

            }

            return con;
        })();
        var iconvs = (function () {
            var spr = new $w.PIXI.Sprite(res.iconvs.texture);
            //spr.position.y = 630;
            spr.position.y = 598;
            spr.position.x = (bgspr.width - spr.width) / 2;
            return spr;
        })();

        var rowProperLayer = (function () {
            var cn = new $w.PIXI.Container();

            cn.position.y = 738;
            cn.displayList = new $w.PIXI.DisplayList();

            //-- proper layer atas
            for (var i = 0; i < 3; i++) {
                var pcont = new $w.PIXI.Container();
                var tspr = new $w.PIXI.Sprite(res.emptychar.texture);
                var txt = new $w.PIXI.Text('Tap \n to change',
                        {font: '30px ' + fontName, fill: '#fff', align: 'center'});

                pcont.width = tspr.width;
                pcont.height = tspr.height;
                pcont.position.x = i * block;

                tspr.alpha = 0.5;

                txt.position.x = (tspr.width - txt.width) / 2;
                txt.position.y = (tspr.height - txt.height) / 2;

                pcont.addChild(tspr);
                pcont.addChild(txt);

                //tspr.position.x = (i * tspr.width) + (i * lrpadding);

                pcont.idx = i;
                pcont.class = 'properlayer';
                pcont.clickable(editSelectedSlotGuard);

                if (i === 1) {
                    pcont.displayGroup = displayOrder.middleLayer;
                } else {
                    pcont.displayGroup = displayOrder.backLayer;
                }

                cn.addChild(pcont);
            }

            return cn;
        })();
        var iconedit = (function (sibling) {
            var spr = new $w.PIXI.Sprite(res.iconedit.texture);
            spr.position.x = sibling.position.x - spr.width;
            spr.position.y = sibling.position.y + 5;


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
        })(yourchartext);

        var selectedSlot;
        var lrpadding = 16;
        var tbpadding = 10;
        var timer;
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
            cntr.position.y = 1205;

            cntr.visible = false;
            return cntr;
        })();

        function boxVsChar(gchar, callback) {
            var res = $w.PIXI.loader.resources;
            var fontName = "Quicksand-Bold";
            var section = new $w.PIXI.Container();
            var tx = (gchar && Number(gchar.charId) > 0) ? res['vchar_' + gchar.charId].texture : res.emptychar.texture;
            var spr = new $w.PIXI.Sprite(tx);
            var level = (function () {
                var lv_v = (function () {
                    var val = 1;
                    if (gchar.lv_v) {
                        val = Number(lv_v);
                    }
                    return val;
                })();
                var spr = new $w.PIXI.Sprite(res.boxlevel_right.texture);
                var txt = new $w.PIXI.Text('Lv.' + lv_v,
                        {font: '25px ' + fontName, fill: '#fff', align: 'center'});

                spr.position.x = 330;
                spr.position.y = 340;

                txt.position.x = 38;
                txt.position.y = 3;

                spr.addChild(txt);

                return spr;
            })();

            section.width = spr.width;
            section.height = spr.height;
            section.pcid = Number(gchar.id);
            section.cid = Number(gchar.charId);
            section.class = 'gchar';

            section.addChild(spr);

            if (gchar && Number(gchar.charId) > 0) {
                section.addChild(level);
            }
            if (typeof callback === 'function') {
                section.clickable(callback);
            }

            return section;
        }
        function notAvailableSlot() {
            var pcont = new $w.PIXI.Container();
            var tspr = new $w.PIXI.Sprite(res.emptychar.texture);
            var txt = new $w.PIXI.Text('Not Available',
                    {font: '30px ' + fontName, fill: '#ffffff', align: 'center'});

            pcont.width = tspr.width;
            pcont.height = tspr.height;

            txt.position.x = (tspr.width - txt.width) / 2;
            txt.position.y = (tspr.height - txt.height) / 2;

            pcont.addChild(tspr);
            pcont.addChild(txt);

            return pcont;
        }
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
            //subtitle.visible = true;
        }
        function editModeOn() {
            //-- hide proper layer guard char
            for (var i = 0; i < rowProperLayer.children.length; i++) {
                rowProperLayer.children[i].visible = true;
            }

            //-- petunjuk 
            //subtitle.visible = false;

            editModeStatus = true;
        }
        function editModeOff() {
            //-- hide proper layer guard char
            for (var i = 0; i < rowProperLayer.children.length; i++) {
                rowProperLayer.children[i].visible = false;
            }

            //-- petunjuk 
            //subtitle.visible = false;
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

                for (var i = 0; i < rowPlayerChar.children.length; i++) {

                    if (rowPlayerChar.children[i].pcid === selectedGuard[selectedSlot.idx]) {
                        c = rowPlayerChar.children[i];
                        break;
                    }
                }
                return c;
            })();

            var nCharInSlot = (function () {
                var gchar = $w.GameApp.CharServices.getPlayerCharById(oCharInListing.pcid);
                var gcont = new boxVsChar(gchar);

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
            rowPlayerChar.addChild(nCharInSlot);
            rowPlayerChar.removeChild(oCharInSlot);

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
                // services.updateGuards(selectedGuard, function () {});
            }, 350);
        }

        function countdownTicking() {
            for (var i = 0; i < countdown.children.length; i++) {
                var child = countdown.children[i];
                if (Number(child.tid) === timeToChoose) {
                    child.visible = true;
                } else {
                    child.visible = false;
                }
            }

            if (timeToChoose === 0) {
                $w.clearInterval(ticker);
                preparingToFight(rowPlayerChar);
            }
            timeToChoose--;
        }

        container.addChild(bgspr);
        container.addChild(countdown);
        container.addChild(taptext);
        container.addChild(opptext);
        container.addChild(rowOppChar);
        container.addChild(rowPlayerChar);
        container.addChild(rowProperLayer);
        container.addChild(iconvs);
        container.addChild(iconedit);
        container.addChild(yourchartext);
        container.addChild(rowAvlChars);

        container.name = 'versus';

        if (envichars.length > 3) {
            editModeOn();
        } else {
            editModeOff();
        }

        $w.addEventListener('gameappready', function () {
            ticker = $w.setInterval(countdownTicking, 1000);
        });

        return container;
    }
    function setBackgroundAnimation(regionId) {
        var _resources = $w.PIXI.loader.resources;
        var _backgroundContainer = new $w.PIXI.Container();
        var spinebg = new $w.PIXI.spine.Spine(_resources['bgr' + regionId].spineData);
        spinebg.skeleton.setToSetupPose();
        spinebg.update(0);
        spinebg.autoUpdate = true;
        spinebg.state.setAnimation(0, _resources['bgr' + regionId].spineData.animations[0].name, true);

        var localRect = spinebg.getLocalBounds();
        spinebg.position.set(-localRect.x, -localRect.y);

        _backgroundContainer.addChild(spinebg);

        return _backgroundContainer;
    }
    function createMainColumnChar(opchar) {
        var res = $w.PIXI.loader.resources;
        var cont = new $w.PIXI.Sprite(res.papan.texture);
        var barHp;
        var barHpFull;
        var cmonst = (function (parent) {
            var spr = new $w.PIXI.Sprite(res['mchar_' + opchar.char_id].texture);
            spr.position.x = 18;
            spr.position.y = (parent.height - spr.height) / 2;
            return spr;
        })(cont);
        var hpMonster = (function () {
            var contHp = new $w.PIXI.Container();
            var sprInner = new $w.PIXI.Sprite(res.p_inner.texture);
            var sprOuter = new $w.PIXI.Sprite(res.p_outer.texture);
            var sprIcon = new $w.PIXI.Sprite(res.p_icon.texture);
            var vhp = (function (sibling) {
                var text = new $w.PIXI.Text(opchar.attack.hp.toString(),
                        {font: 'bold 30px ' + self.fontName, fill: '#ffffff', align: 'center', stroke: '#112750',
                            strokeThickness: 5}
                );
                text.position.x = (sibling.width - text.width) / 2;
                text.position.y = (sibling.height - text.height) / 2;
                return text;
            })(sprInner);
            var bhp = (function (sibling) {
                var bonuslv = (function () {
                    var val = 0;
                    if (opchar.lv_v && Number(opchar.lv_v) === 2) {
                        val = Math.floor(10 / 100 * opchar.attack.hp);
                    }
                    if (opchar.lv_v && Number(opchar.lv_v) === 3) {
                        val = Math.floor(20 / 100 * opchar.attack.hp);
                    }

                    return val;
                })();
                var text = new $w.PIXI.Text('+' + bonuslv.toString(),
                        {font: 'bold 30px ' + self.fontName, fill: '#fdf063', align: 'center', stroke: '#112750',
                            strokeThickness: 5}
                );
                text.position.x = sibling.position.x + sibling.width + 10;
                text.position.y = sibling.position.y;
                return text;
            })(vhp);

            sprIcon.position.y = (sprInner.height - sprIcon.height) / 2;

            sprOuter.name = 'outer';
            sprInner.name = 'inner';

            contHp.addChild(sprInner);
            contHp.addChild(sprOuter);
            contHp.addChild(sprIcon);
            contHp.addChild(vhp);
            contHp.addChild(bhp);

            contHp.position.set(8, 13);

            barHp = sprOuter;
            barHpFull = sprOuter.width;

            return contHp;
        })();
        var rowDamage = (function () {
            var c = new $w.PIXI.Container();
            var spr = new $w.PIXI.Sprite(res.a_damage.texture);
            var tdamage = (function (sibling) {
                var text = new $w.PIXI.Text('Damage',
                        {font: 'bold 25px ' + self.fontName, fill: '#ffffff', align: 'center', stroke: '#112750',
                            strokeThickness: 5}
                );

                text.position.x = sibling.width;
                return text;
            })(spr);
            var vdamage = (function (sibling) {
                var text = new $w.PIXI.Text(opchar.attack.damage,
                        {font: 'bold 30px ' + self.fontName, fill: '#ffffff', align: 'center', stroke: '#112750',
                            strokeThickness: 5}
                );
                text.position.x = sibling.position.x;
                text.position.y = sibling.position.y + sibling.height;
                return text;
            })(tdamage);
            var bdamage = (function (sibling) {
                var bonuslv = (function () {
                    var val = 0;
                    if (opchar.lv_v && Number(opchar.lv_v) === 2) {
                        val = Math.floor(10 / 100 * opchar.attack.damage);
                    }
                    if (opchar.lv_v && Number(opchar.lv_v) === 3) {
                        val = Math.floor(20 / 100 * opchar.attack.damage);
                    }

                    return val;
                })();
                var text = new $w.PIXI.Text('+' + bonuslv.toString(),
                        {font: 'bold 30px ' + self.fontName, fill: '#f6b922', align: 'center', stroke: '#112750',
                            strokeThickness: 5}
                );
                text.position.x = 130;
                text.position.y = sibling.position.y;
                return text;
            })(vdamage);

            c.addChild(spr);
            c.addChild(tdamage);
            c.addChild(vdamage);
            c.addChild(bdamage);

            c.position.set(140, 70);

            return c;
        })();
        var rowSpeed = (function () {
            var c = new $w.PIXI.Container();
            var spr = new $w.PIXI.Sprite(res.a_speed.texture);
            var tspeed = (function (sibling) {
                var text = new $w.PIXI.Text('Speed',
                        {font: 'bold 25px ' + self.fontName, fill: '#ffffff', align: 'center', stroke: '#112750',
                            strokeThickness: 5}
                );

                text.position.x = sibling.width;
                return text;
            })(spr);
            var vspeed = (function (sibling) {
                var text = new $w.PIXI.Text(opchar.speed,
                        {font: 'bold 25px ' + self.fontName, fill: '#ffffff', align: 'center', stroke: '#112750',
                            strokeThickness: 5}
                );
                text.position.x = sibling.position.x;
                text.position.y = sibling.position.y + sibling.height;
                return text;
            })(tspeed);

            c.addChild(spr);
            c.addChild(tspeed);
            c.addChild(vspeed);

            c.position.set(150, 150);

            return c;
        })();

        cont.hpFull = (function () {

            var bonuslv = (function () {
                var val = 0;
                if (opchar.lv_v && Number(opchar.lv_v) === 2) {
                    val = Math.floor(10 / 100 * opchar.attack.hp);
                }
                if (opchar.lv_v && Number(opchar.lv_v) === 3) {
                    val = Math.floor(20 / 100 * opchar.attack.hp);
                }

                return val;
            })();
            var val = opchar.attack.hp + bonuslv;



            return val;
        })();
        cont.hp = Number(cont.hpFull);

        //console.log(opchar);

        cont.pcid = (function () {
            var id = 0;
            if (opchar.id) {
                id = Number(opchar.id);
            }
            if (opchar.pcid) {
                id = Number(opchar.pcid);
            }
            return id;
        })();
        cont.addChild(cmonst);
        cont.addChild(hpMonster);
        cont.addChild(rowDamage);
        cont.addChild(rowSpeed);
        cont.hitungProgressHp = function (totalcurrent) {
            var totalfull = this.hpFull;
            // var totalcurrent = value;

            var percent = totalcurrent / totalfull * 100;
            var output = (barHpFull - 2) * percent / 100;

            //console.log(totalcurrent, totalfull, percent, output);

            barHp.width = output;
            //sprOuter.visible = true;
        };
        //cont.hitungProgressHp(100);

        return cont;
    }

    function createProgressBar(textValue) {
        var res = $w.PIXI.loader.resources;
        var fullbar = 150;
        var barWidth = 160;
        var barHeight = 38;
        var percent = 50;
        var output = fullbar * percent / 100;
        //var regionData = $w.GameApp.IslandBusiness.getRegionData();
        var container = new $w.PIXI.Container();
        // var outerbar, innerbar;

        //-- inject text, make it center vertical-horizontal
        var durationText = 'HP : ' + textValue;
        var basicText = (function () {
            var text = new $w.PIXI.Text(durationText);
            var text = new $w.PIXI.Text(durationText,
                    {font: '25px ' + self.fontName, fill: '#000000', align: 'center'}
            );
            text.x = (barWidth - text.width) / 2;
            text.y = (barHeight - text.height) / 2;

            return text;
        })();
        var outerbar = (function () {
            var spr = new $w.PIXI.Sprite(res.outerbar.texture);
            spr.height = barHeight;
            spr.width = barWidth;
            return spr;
        })();
        var innerbar = (function (outerbar) {
            var spr = new $w.PIXI.Sprite(res.innerbar.texture);
            spr.width = fullbar;
            spr.height = 22;

            var posx = (outerbar.width - spr.width) / 2;
            spr.position.y = (outerbar.height - spr.height) / 2;
            spr.position.x = posx;
            spr.visible = false;


            return spr;
        })(outerbar);
        var outerborderbar = new $w.PIXI.Sprite(res.outerbarborder.texture);

        container.addChild(outerbar);
        container.addChild(innerbar);
        container.addChild(basicText);
        container.addChild(outerborderbar);

        container.totalfull = Number(textValue);
        container.hitungProgressBar = function (totalcurrent) {
            var totalfull = this.totalfull;
            // var totalcurrent = value;

            percent = totalcurrent / totalfull * 100;
            output = (fullbar - 2) * percent / 100;

            //console.log(totalcurrent, totalfull, percent, output);

            innerbar.width = output;
            innerbar.visible = true;
        };
        container.hitungProgressBar(textValue);

        return container;
    }
    function createGoldMountain() {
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
        var stageName = (function () {
            var jsondata = $w.izyObject('json_island').getOne();
            for (var i = 0; i < jsondata.length; i++) {
                if (Number(jsondata[i].id) === oppRid) {
                    return jsondata[i].name;
                }
            }
        })();
        var _resources = $w.PIXI.loader.resources;
        var _spineData = _resources.targetGold.spineData;
        var _spineObj = new $w.PIXI.spine.Spine(_spineData);
        var _containerSpine = new $w.PIXI.Container();
        var localRect = _spineObj.getLocalBounds();
        var mountContainer = new $w.PIXI.Container();
        var hpbar = createProgressBar(1000);

        _spineObj.skeleton.setToSetupPose();
        _spineObj.update(0);
        _spineObj.autoUpdate = true;
        _spineObj.state.timeScale = 0.5;

        _containerSpine.addChild(_spineObj);
        _spineObj.position.set(-localRect.x, -localRect.y);
        _spineObj.state.setAnimation(0, stageName, true);

        hpbar.position.y = (_containerSpine.height - hpbar.height) / 2;
        hpbar.position.x = (_containerSpine.width - hpbar.width) / 2;
        mountContainer.addChild(_containerSpine);
        mountContainer.addChild(hpbar);
        mountContainer.position.set(mapTargets[stageName].gold.x, mapTargets[stageName].gold.y);

        return mountContainer;
    }

    function loadDefenderDecor(callback) {
        _decorContainer = new $w.PIXI.Container();
        //_decorContainer.displayGroup = $w.GameApp.GameStage.displayOrder.backLayer;
        //Environtments.Atea.decorationItems = IslandServices.fetchDecorationItems('Atea');
        var decorationItems = oppDecor;
        var createDecorSprite = function (value) {
            var resources = $w.PIXI.loader.resources;
            //var value = Object(decorationItems[i]);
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

            return decorSprite;
        };
        var renderingAssetDecoration = function (loader, resources) {
            //decorationItems = $w.GameApp.IslandBusiness.getDecorationData();
            for (var i = 0; i < decorationItems.length; i++) {
                var value = Object(decorationItems[i]);
                var decorSprite = createDecorSprite(value);
                var barhp = createProgressBar(value.hp);
                var wrapdecor = new $w.PIXI.Container();

                wrapdecor.addChild(decorSprite);
                wrapdecor.addChild(barhp);

                barhp.position.x = decorSprite.position.x + ((decorSprite.width - barhp.width) / 2);
                barhp.position.y = decorSprite.position.y - barhp.height;

                _decorContainer.addChild(wrapdecor);
                _decorContainer.addChild(barhp);

                if (value.area === 'air') {
                    barhp.visible = false;
                }
                //console.log(value);
            }

            callback();
        };
        var assettoload = [];
        var indexAsset = [];

        //-- cek texture apa saja yang belum ada
        for (var i = 0; i < decorationItems.length; i++) {
            var value = Object(decorationItems[i]);
            var decorItem = Object(value.decorItem);
            var imageUrl = decorItem.imageUrl[1];
            //-- sisip inject image url untuk enghild hold
            if (Number(oppRid) === 2 && Number(decorItem.id) === 9) {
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

    }

    function loadCharToIsland(callback) {
        var assets = (function () {
            var objs = [];
            var createAsset = function (thisChar) {
                var char = $w.GameApp.CharServices.getChar(thisChar.char_id);
                var iUrl = 'animation/characters/' + (String(char.name).toLowerCase()) + '/skeleton.json';
                var resName = 'ichar_' + char.id;

                return {name: resName, url: iUrl};
            };

            //-- char si attacker
            for (var i = 0; i < vpChars.length; i++) {
                var isPushed = false;
                var oasset = createAsset(vpChars[i]);
                for (var j = 0; j < objs.length; j++) {
                    if (oasset.name === objs[j].name) {
                        isPushed = true;
                        break;
                    }
                }
                if (isPushed === false) {
                    objs.push(oasset);
                }
            }

            //-- char si defender
            for (var i = 0; i < oppChars.length; i++) {
                var isPushed = false;
                var oasset = createAsset(oppChars[i]);
                for (var j = 0; j < objs.length; j++) {
                    //console.log(oppChars[i].name, objs[j].name);
                    if (oasset.name === objs[j].name) {
                        isPushed = true;
                        break;
                    }
                }
                if (isPushed === false) {
                    objs.push(oasset);
                }
            }

            return objs;
        })();
        var assettoload = [];
        var res = $w.PIXI.loader.resources;
        var renderAssets = function () {
            var res = $w.PIXI.loader.resources;
            var createSpineChar = function (char) {
                var spineData = res['ichar_' + char.charId].spineData;

                var spineChar = new $w.PIXI.spine.Spine(spineData);
                spineChar.skeleton.setToSetupPose();
                spineChar.update(Math.random());
                spineChar.autoUpdate = true;

                var spineCharCage = new $w.PIXI.Container();
                spineCharCage.addChild(spineChar);

                var localRect = spineChar.getLocalBounds();
                spineChar.position.set(-localRect.x, -localRect.y);

                /**-- inject scaling **/
                var scale = 1;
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
                spineChar.state.setAnimation(0, 'Action', true);

                spineChar.char = char;

                //  _charContainer.addChild(spineCharCage);
                return spineCharCage;
            };
            var rowDefender = (function () {
                var containr = new $w.PIXI.Container();
                var lastx = 0;
                for (var i = 0; i < oppChars.length; i++) {
                    var child = createSpineChar(oppChars[i]);
                    child.position.x = lastx;
                    containr.addChild(child);

                    lastx += child.width;
                }

                containr.position.y = fightPosition[oppRid - 1].y;
                containr.position.x = (1080 - containr.width) / 2;

                return containr;
            })();
            var rowAttacker = (function (sibling) {
                var containr = new $w.PIXI.Container();
                var lastx = 0;
                for (var i = 0; i < vpChars.length; i++) {
                    var child = createSpineChar(vpChars[i]);
                    child.position.x = lastx;
                    containr.addChild(child);

                    lastx += child.width;
                }

                containr.position.y = sibling.position.y + sibling.height + 20;
                containr.position.x = (1080 - containr.width) / 2;

                return containr;
            })(rowDefender);

            var charContainer = new $w.PIXI.Container();

            charContainer.width = 1080;
            charContainer.height = 1920;

            if (_charContainer && _charContainer.destroy) {
                _charContainer.destroy();
            }

            charContainer.addChild(rowAttacker);
            charContainer.addChild(rowDefender);

            _charContainer = charContainer;

            callback();
        };

        for (var i = 0; i < assets.length; i++) {
            //-- bikin asset to load uni
            if (!res[assets[i].name] || !res[assets[i].name].spineData) {
                assettoload.push(assets[i]);
            }
        }

        if (assettoload.length > 0) {
            $w.PIXI.loader.add(assettoload).load(renderAssets);
        } else {
            renderAssets();
        }

    }
    function Scene_Fight() {
        var res = $w.PIXI.loader.resources;
        var cbg = new setBackgroundAnimation(oppRid);
        var oppguards = [];
        var columnTop = (function () {
            var container = new $w.PIXI.Container();
            //var tempChar = $w.GameApp.CharServices.getEnviPlayerChar(services.agdata.rid);
            //console.log(tempChar);
            oppguards = (function () {
                var res = [];

                for (var prop in oppAG.guards) {
                    if (oppAG.guards[prop] && oppAG.guards[prop].pcid) {
                        //-- ubah sesuaikan / merge dengan char master data 
                        var pchar = oppAG.guards[prop];
                        pchar.charId = pchar.cid;
                        pchar.char_id = pchar.cid;
                        pchar.id = pchar.cid;

                        var mChar = $w.clone($w.GameApp.CharServices.getChar(pchar.char_id));
                        delete mChar.id;

                        var nchar = $w.mergeObjects(pchar, mChar);

                        res.push(nchar);
                    }
                }


                return res;
            })();

            for (var i = 0; i < oppguards.length; i++) {
                var opchar = oppguards[i];
                //console.log(tempChar);
                //var cid = $w.randomInt(1, 20); 
                var column = new createMainColumnChar(opchar);

                column.position.x = (i * column.width) + (i * 3);
                container.addChild(column);
            }

            //container.position.x = 3;
            container.position.set(3, 10);

            return container;
        })();
        var infoFight = (function () {
            var cont = new $w.PIXI.Container();
            var spr1 = new $w.PIXI.Sprite(res.bgpapan.texture);
            var spr2 = new $w.PIXI.Sprite(res.fightsimbol.texture);

            spr2.scale.set(0.8, 0.8);
            spr2.position.set(30, 30);

            //spr1.alpha = 0;

            cont.addChild(spr1);
            cont.addChild(spr2);
            cont.position.set(5, 260);

            return cont;
        })();
        var infoTime = (function () {
            var cont = new $w.PIXI.Container();
            var spr1 = new $w.PIXI.Sprite(res.bgpapan.texture);
            var tTitle = (function (sibling) {
                var text = new $w.PIXI.Text("Time Left",
                        {font: 'bold 45px ' + self.fontName2, fill: '#f6b922', align: 'center'}
                );
                text.position.x = (sibling.width - text.width) / 2;
                text.position.y = 10;

                return text;
            })(spr1);
            var tValue = (function (sibling) {
                var cont = new $w.PIXI.Container();
                var text = new $w.PIXI.Text("30",
                        {font: 'bold 70px ' + self.fontName2, fill: '#ffffff', align: 'center'}
                );
                cont.addChild(text);
                cont.position.x = (sibling.width - text.width) / 2;
                cont.position.y = 60;

                return cont;
            })(spr1);

            var tleft = 30;
            function ticking(e) {
                var ochild = tValue.children[0];
                var nchild = new $w.PIXI.Text(e.detail.toString(),
                        {font: 'bold 70px ' + self.fontName2, fill: '#ffffff', align: 'center', letterSpacing: 10}
                );
//console.log(e.detail);
                tValue.removeChild(ochild);
                if (ochild && ochild.destroy) {
                    ochild.destroy();
                }
                tValue.addChild(nchild);

                tleft--;
                if (tleft < 0) {
                    tleft = 30;
                }
            }

            //spr1.alpha = 0;

            cont.width = res.bgpapan.texture.width;
            cont.height = res.bgpapan.texture.height;

            cont.addChild(spr1);
            cont.addChild(tTitle);
            cont.addChild(tValue);
            cont.position.set(795, 260);

            $w.addEventListener('countdowntick', ticking);
            //$w.setInterval(ticking, 1000);

            return cont;
        })();
        var columnBottom = (function () {
            var container = new $w.PIXI.Container();
            //var tempChar = $w.GameApp.CharServices.getEnviPlayerChar(services.agdata.rid);
            //console.log(tempChar);

            for (var i = 0; i < vpChars.length; i++) {
                //  var ridx = $w.randomInt(0, tempChar.length - 1);
                var opchar = vpChars[i];
                //console.log(opchar);
                //console.log(tempChar);
                //var cid = $w.randomInt(1, 20); 
                var column = new createMainColumnChar(opchar);

                column.position.x = (i * column.width) + (i * 3);
                column.idx = i;
                column.pcid = opchar.id;

                container.addChild(column);
            }

            //container.position.x = 3;
            container.position.set(3, 1670);

            return container;
        })();
        var columnDirectAttack = (function (sibling) {
            var container = new $w.PIXI.Container();

            for (var i = 0; i < sibling.children.length; i++) {
                var sprmeriam = new $w.PIXI.Sprite(res.meriam.texture);
                var childSibling = sibling.children[i];

                //console.log(childSibling);
                sprmeriam.pcid = Number(childSibling.pcid);
                sprmeriam.position.x = childSibling.position.x + ((childSibling.width - sprmeriam.width) / 2);
                sprmeriam.clickable(function () {
                    var pcid = Number(this.pcid);
                    console.log('direct attack ' + pcid);
                });
                container.addChild(sprmeriam);
            }
            container.position.set(0, 1527);

            return container;
        })(columnBottom);
        var goldMountain = new createGoldMountain();

        cbg.addChild(_decorContainer);
        cbg.addChild(goldMountain);
        cbg.addChild(_charContainer);
        cbg.addChild(columnTop);
        cbg.addChild(infoFight);
        cbg.addChild(infoTime);
        cbg.addChild(columnBottom);
        cbg.addChild(columnDirectAttack);

        cbg.name = 'fight';

        $w.moduleAttack.setup(vpChars, oppguards, oppDecor);

        return cbg;
    }
    function Scene_Result_Win() {
        var res = $w.PIXI.loader.resources;
        var cbg = new setBackgroundAnimation(randomRegionId);
        var bginner = new $w.PIXI.Sprite(res.bgopacity.texture);
        var bgwin = new $w.PIXI.Sprite(res.bgwin.texture);
        var pernakpernik = new $w.PIXI.Sprite(res.pernakpernik.texture);
        var pernakpernik2 = new $w.PIXI.Sprite(res.pernakpernik.texture);
        var triplestar = (function () {
            var spr = new $w.PIXI.Sprite(res.triplestar.texture);
            spr.position.x = (bgwin.width - spr.width) / 2;
            spr.position.y = 110;

            return spr;
        })();
        var rowChar = (function () {
            var acon = new $w.PIXI.Container();
            var tempChar = $w.GameApp.CharServices.getEnviPlayerChar(services.agdata.rid);

            for (var i = 0; i < 3; i++) {
                var ridx = $w.randomInt(0, tempChar.length - 1);
                var opchar = tempChar[ridx];
                //console.log(opchar);
                var sprc = new $w.PIXI.Sprite(res['rchar_' + opchar.char_id].texture);

                sprc.position.x = i * 200;

                acon.addChild(sprc);
            }
            acon.position.y = 525;
            acon.position.x = (bgwin.width - acon.width) / 2;
            return acon;
        })();
        var bannerv = (function () {
            var spr = new $w.PIXI.Sprite(res.bvictory.texture);
            spr.position.x = (bgwin.width - spr.width) / 2;
            spr.position.y = 865;
            return spr;
        })();
        var fresult = (function () {
            var spr = new $w.PIXI.Sprite(res.fresult.texture);
            spr.position.x = (bgwin.width - spr.width) / 2;
            spr.position.y = 1265;
            return spr;
        })();
        var dresult = (function () {
            var spr = new $w.PIXI.Sprite(res.dresult.texture);
            spr.position.x = (bgwin.width - spr.width) / 2;
            spr.position.y = 1420;
            return spr;
        })();
        var rowActionBtn = (function () {
            var cont = new $w.PIXI.Container();
            var btnHistory = (function () {
                var spr = new $w.PIXI.Sprite(res.btnlist.texture);
                spr.clickable(function () {});
                return spr;
            })();
            var btnAttackAnother = (function (sibling) {
                var spr = new $w.PIXI.Sprite(res.btnreload.texture);
                spr.position.x = sibling.position.x + sibling.width + 95;
                spr.clickable(function () {});
                return spr;
            })(btnHistory);
            var btnDoneQuit = (function (sibling) {
                var spr = new $w.PIXI.Sprite(res.btnok.texture);
                spr.position.x = sibling.position.x + sibling.width + 95;

                spr.clickable(function () {});
                return spr;
            })(btnAttackAnother);

            cont.addChild(btnHistory);
            cont.addChild(btnAttackAnother);
            cont.addChild(btnDoneQuit);

            cont.position.x = (bgwin.width - cont.width) / 2;
            cont.position.y = 1610;

            return cont;
        })();

        pixiCharm.pulse(bgwin, 60, 0.5);
        //pixiCharm.pulse(triplestar, 60, 0.5);

        cbg.addChild(bginner);
        cbg.addChild(bgwin);
        cbg.addChild(triplestar);
        cbg.addChild(rowChar);
        cbg.addChild(bannerv);
        cbg.addChild(dresult);
        cbg.addChild(fresult);
        cbg.addChild(pernakpernik);
        cbg.addChild(pernakpernik2);
        cbg.addChild(rowActionBtn);

        cbg.name = 'result_win';

        return cbg;
    }
    function Scene_Result_Lose() {
        var res = $w.PIXI.loader.resources;
        var cbg = new setBackgroundAnimation(randomRegionId);
        var bginner = new $w.PIXI.Sprite(res.bgopacity.texture);
        var bgwin = new $w.PIXI.Sprite(res.bglose.texture);

        var triplestar = (function () {
            var spr = new $w.PIXI.Sprite(res.triplestar2.texture);
            spr.position.x = (bgwin.width - spr.width) / 2;
            spr.position.y = 287;

            return spr;
        })();

        var bannerv = (function () {
            var spr = new $w.PIXI.Sprite(res.blose.texture);
            spr.position.x = (bgwin.width - spr.width) / 2;
            spr.position.y = 475;
            return spr;
        })();
        var fresult = (function () {
            var spr = new $w.PIXI.Sprite(res.fresult.texture);
            spr.position.x = (bgwin.width - spr.width) / 2;
            spr.position.y = 903;
            return spr;
        })();
        var dresult = (function () {
            var spr = new $w.PIXI.Sprite(res.dresult.texture);
            spr.position.x = (bgwin.width - spr.width) / 2;
            spr.position.y = 1071;
            return spr;
        })();
        var rowActionBtn = (function () {
            var cont = new $w.PIXI.Container();
            var btnHistory = (function () {
                var spr = new $w.PIXI.Sprite(res.btnlist.texture);
                spr.clickable(function () {});
                return spr;
            })();
            var btnAttackAnother = (function (sibling) {
                var spr = new $w.PIXI.Sprite(res.btnreload.texture);
                spr.position.x = sibling.position.x + sibling.width + 95;
                spr.clickable(function () {});
                return spr;
            })(btnHistory);
            var btnDoneQuit = (function (sibling) {
                var spr = new $w.PIXI.Sprite(res.btnok.texture);
                spr.position.x = sibling.position.x + sibling.width + 95;

                spr.clickable(function () {});
                return spr;
            })(btnAttackAnother);

            cont.addChild(btnHistory);
            cont.addChild(btnAttackAnother);
            cont.addChild(btnDoneQuit);

            cont.position.x = (bgwin.width - cont.width) / 2;
            cont.position.y = 1307;

            return cont;
        })();

        cbg.addChild(bginner);
        cbg.addChild(bgwin);
        cbg.addChild(bannerv);
        cbg.addChild(triplestar);
        cbg.addChild(dresult);
        cbg.addChild(fresult);
        cbg.addChild(rowActionBtn);

        cbg.name = 'result_lose';

        return cbg;
    }
    function createCoundownContainer() {
        var res = $w.PIXI.loader.resources;
        var container = (function () {
            var size = {w: 1080, h: 1920};
            var wrapper = new $w.PIXI.Container();
            var text1 = (function (container) {
                var sprite = new $w.PIXI.Sprite(res.countdownText_1.texture);
                sprite.position.x = (size.w - sprite.width) / 2;
                sprite.position.y = (size.h - sprite.height) / 2;
                sprite.alpha = 0;
                return sprite;
            })(wrapper);
            var text2 = (function (container) {
                var sprite = new $w.PIXI.Sprite(res.countdownText_2.texture);
                sprite.position.x = (size.w - sprite.width) / 2;
                sprite.position.y = (size.h - sprite.height) / 2;
                sprite.alpha = 0;
                return sprite;
            })(wrapper);
            var text3 = (function (container) {
                var sprite = new $w.PIXI.Sprite(res.countdownText_3.texture);
                sprite.position.x = (size.w - sprite.width) / 2;
                sprite.position.y = (size.h - sprite.height) / 2;
                sprite.alpha = 0;
                return sprite;
            })(wrapper);

            wrapper.height = size.h;
            wrapper.width = size.w;
            wrapper.interactive = true;

            wrapper.addChild(text1);
            wrapper.addChild(text2);
            wrapper.addChild(text3);

            return wrapper;
        })();
        return container;
    }

    function preparingToFight(rowPlayerChar) {
        var res = $w.PIXI.loader.resources;
        var bgloading = (function () {
            var spr = new $w.PIXI.Sprite(res.bgopacity.texture);
            var text = new $w.PIXI.Text("Please Wait",
                    {font: 'bold 50px ' + self.fontName, fill: '#ffffff', align: 'center'}
            );
            text.position.x = (spr.width - text.width) / 2;
            text.position.y = (spr.height - text.height) / 2;

            spr.addChild(text);
            spr.name = 'proper';
            spr.interactive = true;

            return spr;
        })();
        var countdownContainer = (function () {
            var spr = new createCoundownContainer();
            spr.visible = false;
            return spr;
        })();
        var scenemain = new $w.PIXI.Container();
        var callback = function () {
            //-- mulai masuk ke interface battle nya

            countdownContainer.visible = false;
            self.root.removeChild(countdownContainer);
            if (countdownContainer && countdownContainer.destroy) {
                countdownContainer.destroy();
            }
            
            $w.moduleAttack.run();
        };

        function changeMainScene() {
            var oldscene = (function () {
                var maincon;
                for (var i = 0; i < self.root.children.length; i++) {
                    var child = self.root.children[i];
                    if (child.name === 'main') {
                        maincon = child;
                        break;
                    }
                }
                return maincon;
            })();

            self.root.removeChild(oldscene);

            if (oldscene && oldscene.destroy) {
                oldscene.destroy();
            }
            $w.setTimeout(showCoutdownTransition, 1000);
        }

        function showCoutdownTransition() {
            var order = 0;
            var showin = function () {
                var a = pixiCharm.fadeIn(countdownContainer.children[order], 20);
                a.onComplete = showout;
            };
            var showout = function () {
                var b = pixiCharm.fadeOut(countdownContainer.children[order], 20);
                b.onComplete = function () {
                    if (order === 2) {
                        callback();
                        //popupScene.visible = false;
                    } else {
                        order++;
                        showin();
                    }
                };
            };

            countdownContainer.visible = true;
            self.root.removeChild(bgloading);
            if (bgloading && bgloading.destroy) {
                bgloading.destroy();
            }

            showin();

        }

        self.root.addChild(scenemain);
        self.root.addChild(bgloading);
        self.root.addChild(countdownContainer);

        //-- kirim char yang terpilih ke server

        //-- load char yang di pilih tadi
        for (var i = 0; i < rowPlayerChar.children.length; i++) {
            var gchar = $w.GameApp.CharServices.getPlayerCharById(rowPlayerChar.children[i].pcid);
            vpChars.push(gchar);
        }

        //-- load char lawan si player
        for (var prop in oppAG.guards) {
            if (oppAG.guards[prop] && oppAG.guards[prop].pcid) {
                //-- ubah sesuaikan / merge dengan char master data 
                var pchar = oppAG.guards[prop];
                pchar.charId = pchar.cid;
                pchar.char_id = pchar.cid;


                var mChar = $w.clone($w.GameApp.CharServices.getChar(pchar.char_id));
                delete mChar.id;

                var nchar = $w.mergeObjects(pchar, mChar);

                oppChars.push(nchar);
            }
        }

        //-- ambil lalu normalisasikan data decornya
        services.getDecorPlayer(oppId, oppRid, function (resdata) {
            var callbackFunc = function () {
                var child = new Scene_Fight();
                //child.name = 'main';
                scenemain.addChild(child);
                changeMainScene();
            };
            var incrementindex = 1;
            oppDecor = [];

            for (var i = 0; i < resdata.DecorationData.length; i++) {
                var objdecor = resdata.DecorationData[i];

                objdecor.idx = incrementindex;
                objdecor.area = objdecor.path.area;
                objdecor.decorid = Number(objdecor.decorItem.id);
                objdecor.name = objdecor.decorItem.name;
                objdecor.hp = (function (decorname) {
                    var hasil = 0;
                    var masterdata = $w.izyObject('json_decoration').getOne();
                    for (var i = 0; i < masterdata.length; i++) {
                        if (masterdata[i].name === decorname && masterdata[i].area === 'land') {
                            hasil = Number(masterdata[i].HP);
                            break;
                        }
                    }
                    //console.log(decorid, hasil);
                    return hasil;
                })(objdecor.name);

                oppDecor.push(objdecor);
                incrementindex++;

            }


            //oppDecor = resdata.DecorationData;

            loadDefenderDecor(function () {
                loadCharToIsland(callbackFunc);
            });
        });
    }
    function rendering(loader, res) {
        var layout1 = (function () {
            var cn = new Scene_Versus();
            cn.name = 'main';
            return cn;
        })();

        self.root.addChild(layout1);

        self.root.scale.set(self.scale, self.scale);
        self.gameLoop($w.performance.now());

        $w.dispatchEvent(new CustomEvent('gameappready', {bubble: true, cancelable: true}));
        $('#loadertrans').fadeOut();
    }

    self.gameLoop = function (time) {
        $w.requestAnimationFrame(self.gameLoop);
        $w.GameApp.renderer.render(self.root);

        if (self.callbackRendering.length > 0) {
            for (var i = 0; i < self.callbackRendering.length; i++) {
                if (typeof self.callbackRendering[i] === 'function') {
                    self.callbackRendering[i]();
                }
            }
        }

        pixiCharm.update();
    };
    self.callbackRendering = [];
    self.addCallbackRendering = function (callbackFunc) {
        if (typeof callbackFunc === 'function') {
            self.callbackRendering.push(callbackFunc);
        }
    };
    self.removeCallbackRendering = function (callbackFunc) {
        for (var i = 0; i < self.callbackRendering.length; i++) {
            if (self.callbackRendering[i] === callbackFunc) {
                self.callbackRendering.splice(i, 1);
            }
        }
    };

    $w.initAttack = function () {
        services = new $w.AttackServices();
        services.fetchAttackGuard(function () {
            services.getAGPlayer(oppId, function (data) {
                oppAG = data.AttackGuard;
                oppRid = Number(oppAG.rid);
                //oppRid = 1;
                initRenderer();
            });
        });

    };
})(this);
