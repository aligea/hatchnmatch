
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
