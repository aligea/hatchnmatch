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