(function ($w) {
    'use strict';

    var attack = {};
    var $ = $w.jQuery;
    var services = (function () {
        var self = {};

        self.agdata = {};
        self.getAttackGuardData = function () {
            return self.agdata;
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
        
        return self;
    })();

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
                guards.push(Number(agdata.guards[prop].pcid));
            }
            return guards;
        })(agdata);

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
            var text = new $w.PIXI.Text("Pick 3 Characters to Guard Your Island",
                    {font: 'bold 35px ' + fontName, fill: '#fff', align: 'center'}
            );
            text.position.x = (scene.width - text.width) / 2;
            text.position.y = 740;

            return text;
        })();

        var lrpadding = 16;
        var tbpadding = 35;
        var guardlist = (function () {
            var cont = new $w.PIXI.Container();

            cont.width = res.wrapperguardlist.texture.width;
            cont.height = res.wrapperguardlist.texture.height;

            cont.position.y = 830;
            cont.position.x = lrpadding;

            return cont;
        })();
        var timer;

        function showSelectedGuard() {
            for (var i = 0; i < guardlist.children.length; i++) {
                var child = guardlist.children[i];
                if (child.class === 'checkbox') {
                    if (selectedGuard.indexOf(Number(child.pcid)) > -1) {
                        child.visible = true;
                    } else {
                        child.visible = false;
                    }
                }
            }
        }

        function createCheckbox(sibling) {
            var texture = res.selectedguard.texture;
            var scont = new $w.PIXI.Sprite(texture);

            scont.position.x = sibling.position.x - (texture.width / 4);
            scont.position.y = sibling.position.y - (texture.height / 4);

            scont.pcid = sibling.pcid;
            scont.class = 'checkbox';

            return scont;
        }

        function toggleSelected() {
            var gchar = this;
            var pcid = Number(gchar.pcid);
            //var isClickedCharInsideSelected = false;
            var temp = [];

            for (var i = 0; i < selectedGuard.length; i++) {
                if (Number(selectedGuard[i]) !== pcid) {
                    //selectedGuard.splice(i);
                    //isClickedCharInsideSelected = true;
                    temp.push(selectedGuard[i]);
                }
            }

            temp.push(pcid);

            while (temp.length > 3) {
                temp.shift();
            }
            selectedGuard = temp;
            showSelectedGuard();

            $w.clearTimeout(timer);
            timer = $w.setTimeout(function () {
                //$w.GameApp.IslandBusiness.updateGuards(selectedGuard, function () {});
                services.updateGuards(selectedGuard, function(){});
            }, 350);

        }

        (function () {
            var row = 0, col = 0, tcolumn = 4;
            var activeWorld = $w.GameApp.GameStage.getActiveWorld();
            var envichars = $w.GameApp.CharServices.getEnviPlayerChar(activeWorld.id);

            envichars.sort(function (a, b) {
                if (Number(a.charId) < Number(b.charId)) {
                    return -1;
                }
                if (Number(a.charId) > Number(b.charId)) {
                    return 1;
                }
            });

            for (var i = 0; i < envichars.length; i++) {
                var gchar = envichars[i];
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

                    cont.position.x = 30;
                    cont.position.y = 10;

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

                gcont.addChild(sprChar);
                gcont.addChild(info_speed);
                gcont.addChild(info_hp);
                gcont.addChild(info_damage);

                if (i % tcolumn === 0 && i !== 0) {
                    row++;
                }
                col = i % tcolumn;

                gcont.position.x = (col * gcont.width) + (col * lrpadding);
                gcont.position.y = (row * gcont.height) + (row * tbpadding);

                gcont.pcid = Number(gchar.id);
                gcont.cid = Number(gchar.charId);
                gcont.class = 'gchar';

                gcont.width = gtexture.width;
                gcont.height = gtexture.height;

                gcont.clickable(toggleSelected);
                guardlist.addChild(gcont);
                guardlist.addChild(new createCheckbox(gcont));
            }

            showSelectedGuard();

            //console.log(envichars);
        })();

        var closeBtn = (function () {
            var spr = new $w.PIXI.Sprite(res.attackCloseBtn.texture);

            spr.position.y = 35;
            spr.position.x = 40;

            spr.clickable(closeScene);

            return spr;
        })();

        scene.addChild(closeBtn);
        scene.addChild(attackBtn);
        scene.addChild(energy);
        scene.addChild(pembatasPage);
        scene.addChild(roleInfo);
        scene.addChild(titleWrapper);
        scene.addChild(subtitle);
        scene.addChild(guardlist);

        scene.visible = false;
        scene.interactive = true;

        //attackBtn.clickable(closeScene);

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
            {name: 'attackBtn', url: 'attack/btn_attck.png'},
            {name: 'attackCloseBtn', url: 'attack/btn-close.png'},
            {name: 'bgjudul', url: 'attack/bg_judulguard.png'},
            {name: 'bgopacity', url: 'attack/bg_opacity.png'},
            {name: 'btnbuyenergy', url: 'attack/btn_energy.png'},
            {name: 'shortcuticon', url: 'attack/btn_icon_island.png'},
            {name: 'fightsimbol', url: 'attack/fight.png'},
            {name: 'selectedguard', url: 'attack/icon_select.png'},
            {name: 'dividerpage', url: 'attack/retangle_bg.png'},
            {name: 'wrapperguardlist', url: 'attack/wrapper-char-guard.png'},
            {name: 'gicon_damage', url: 'attack/icon_damage.png'},
            {name: 'gicon_hp', url: 'attack/icon_hitpoints.png'},
            {name: 'gicon_lifespan', url: 'attack/icon_lifespan.png'},
            {name: 'gicon_speed', url: 'attack/icon_speed.png'},
            {name: 'ea0', url: 'attack/ea-0.png'},
            {name: 'ea1', url: 'attack/ea-1.png'},
            {name: 'ea2', url: 'attack/ea-2.png'},
            {name: 'ea3', url: 'attack/ea-3.png'},
            {name: 'ea4', url: 'attack/ea-4.png'},
            {name: 'ea5', url: 'attack/ea-5.png'}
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

