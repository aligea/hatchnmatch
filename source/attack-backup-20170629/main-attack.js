
(function ($w) {
    'use strict';
    var self = {
        root: new $w.PIXI.Container(),
        scale: 1,
        fontName: "Quicksand-Bold",
        selectedchars: []
    };
    var services = new $w.AttackServices();
    var pixiCharm = new $w.Charm($w.PIXI);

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
                $w.location = 'island.html?regionId=' + services.agdata.rid;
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

            var tempchars = [
                {charId: $w.randomInt(1, 20)},
                {charId: $w.randomInt(1, 20)},
                {charId: $w.randomInt(1, 20)}
            ];

            for (var i = 0; i < 3; i++) {
                var gchar = tempchars[i];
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

            var idx = 0;
            for (var i = 0; i < selectedGuard.length; i++) {
                if (selectedGuard.indexOf(Number(selectedGuard[i])) < 0) {
                    return;
                }
                var gchar = $w.GameApp.CharServices.getPlayerCharById(selectedGuard[i]);
                var box = new boxVsChar(gchar);

                box.position.x = i * block;
                con.addChild(box);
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
                if (editModeStatus) {
                    editModeOff();
                    editModeStatus = false;
                } else {
                    editModeOn();
                    editModeStatus = true;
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

            //cntr.visible = false;
            return cntr;
        })();

        function boxVsChar(gchar, callback) {
            var res = $w.PIXI.loader.resources;
            var fontName = "Quicksand-Bold";
            var section = new $w.PIXI.Container();
            var tx = (gchar && Number(gchar.charId) > 0) ? res['vchar_' + gchar.charId].texture : res.emptychar.texture;
            var spr = new $w.PIXI.Sprite(tx);
            var level = (function () {
                var spr = new $w.PIXI.Sprite(res.boxlevel_right.texture);
                var txt = new $w.PIXI.Text('Lv.1',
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
        }
        function editModeOff() {
            //-- hide proper layer guard char
            for (var i = 0; i < rowProperLayer.children.length; i++) {
                rowProperLayer.children[i].visible = false;
            }

            //-- petunjuk 
            //subtitle.visible = false;
            rowAvlChars.visible = false;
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

        editModeOff();

        return container;
    }

    function rendering(loader, res) {
        var layout1 = new Scene_Versus();

        self.root.addChild(layout1);

        self.root.scale.set(self.scale, self.scale);
        self.gameLoop(0);

        $w.dispatchEvent(new CustomEvent('gameappready', {bubble: true, cancelable: true}));
        $('#loadertrans').fadeOut();
    }

    self.gameLoop = function () {
        $w.requestAnimationFrame(self.gameLoop);
        $w.GameApp.renderer.render(self.root);
        pixiCharm.update();
    };

    $w.initAttack = function () {
        services = new $w.AttackServices();
        services.fetchAttackGuard(initRenderer);
    };
})(this);






