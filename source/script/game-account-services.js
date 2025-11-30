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