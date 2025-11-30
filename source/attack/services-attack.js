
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