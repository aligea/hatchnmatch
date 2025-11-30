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