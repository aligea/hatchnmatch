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

