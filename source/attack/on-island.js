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

