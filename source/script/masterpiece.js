/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

(function ($w) {
    var mp = {};
    var locationInMap = function (regionId) {
        var loc = [];

        //-- atea
        loc[0] = {x: 667, y: 723, scale: 0.6};

        //-- oidur
        loc[1] = {x: 389, y: 616, scale: 0.6};

        //-- frusht
        loc[2] = {x: 573, y: 1316, scale: 0.6};

        //-- routh
        loc[3] = {x: 471, y: 839, scale: 0.6};

        return loc[regionId - 1];
    };
    var actionInfo = (function () {
        var action = {};
        action.isCanBuild = true;
        action.isCanClaim = false;
        action.phase = 'Masterpiece <i class="ion-ios-star"></i> <i class="ion-ios-star-outline"></i> <i class="ion-ios-star-outline"></i>';
        action.infoText = 'Build 0/10 done in 00:00:00';
        action.buildActionName = 'Build';
        action.availableAction = 'build';
        return action;
    })();
    var ionicPopup = {};

    mp.init = function () {
        var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
        var playerInfo = $w.izyObject('PlayerInfo').getOne();
        if (Number(playerInfo.currentEnvirontment) >= Number(mpdata.id)) {
            mp.loadAsset();
        }
    };
    mp.loadAsset = function () {
        var res = $w.PIXI.loader.resources;
        var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
        var assets = [{name: 'borderProgress', url: 'asset/img/bar-border.png'},
            {name: 'outerbar', url: 'asset/img/bar-outer.png'},
            {name: 'outerbarborder', url: 'asset/img/bar-border.png'},
            {name: 'innerbar', url: 'asset/img/bar-inner.png'},
            {name: 'fnicon', url: 'asset/img/icons/FinishNow.png'},
            {name: 'starFill', url: 'masterpiece/icon-star-filled.png'},
            {name: 'starOutline', url: 'masterpiece/icon-star-empty.png'}
        ];
        var assetsToLoad = [];

        //-- asset tapak
        assets.push(mp.getMasterpiceName(Number(mpdata.lvm)));

        for (var i = 0; i < assets.length; i++) {
            if (!res[assets[i].name] || !res[assets[i].name].texture) {
                delete res[assets[i].name];
                assetsToLoad.push(assets[i]);
            }
        }

        //-- asset char
        for (var i = 0; i < mpdata.pcids.length; i++) {
            var pchar = $w.GameApp.CharServices.getPlayerCharById(mpdata.pcids[i]);
            var char = $w.GameApp.CharServices.getChar(pchar.charId);
            var obj = {
                name: 'char_' + char.id,
                url: 'animation/characters/' + (String(char.name).toLowerCase()) + '/skeleton.json'
            };

            if (!res[obj.name]) {
                assetsToLoad.push(obj);
            }

        }

        if (assetsToLoad.length > 0) {
            $w.PIXI.loader.add(assetsToLoad).load(mp.render);
        } else {
            mp.render($w.PIXI.loader, $w.PIXI.loader.resources);
        }
    };
    mp.render = function (loader, res) {
        var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
        var pos = locationInMap(mpdata.id);
        var mainContainer = new $w.PIXI.Container();
        var txMasterName = (function () {
            var o = mp.getMasterpiceName(Number(mpdata.lvm));

            return o.name;
        })();
        var sprTapak = (function () {
            var spr = new $w.PIXI.Sprite(res[txMasterName].texture);
            spr.scale.set(pos.scale, pos.scale);
            return spr;
        })();
        var charContainer = (function (parentCon) {
            var con = new $w.PIXI.Container();
            var createSpineObj = function (_charID) {
                var spineCharCage = new $w.PIXI.Container();
                var spineData = res['char_' + _charID].spineData;
                var spineChar = new $w.PIXI.spine.Spine(spineData);
                var scale = mp.getSpineCharScale(_charID) - 0.15;
                spineChar.skeleton.setToSetupPose();
                spineChar.update(Math.random());
                spineChar.autoUpdate = true;
                spineCharCage.addChild(spineChar);
                spineCharCage.scale.set(scale, scale);

                // once position and scaled, set the animation to play
                spineChar.state.setAnimation(0, 'Action', true);

                return spineCharCage;
            };
            var lastposxchar = 0;
            for (var i = 0; i < mpdata.pcids.length; i++) {
                var pchar = $w.GameApp.CharServices.getPlayerCharById(mpdata.pcids[i]);
                var spineCharObj = createSpineObj(pchar.charId);
                spineCharObj.position.x = lastposxchar;
                con.addChild(spineCharObj);
                lastposxchar = spineCharObj.position.x + spineCharObj.width;
            }

            con.position.x = (con.position.x + parentCon.width - con.width) / 2;
            con.position.y = parentCon.position.y + parentCon.height - 30;

            return con;
        })(sprTapak);
        var infoBar = (function (parentCon) {
            var conInfo = new $w.PIXI.Container();
            var bintang = (function () {
                var bcon = new $w.PIXI.Container();
                var lvphase = mp.getMasterpiecePhase(Number(mpdata.lvm));
                var starOutline = 3 - lvphase;
                var starFill = lvphase;
                var lastxpos = 0;
                var padding = 2;
                for (var i = 0; i < starFill; i++) {
                    var spr = new $w.PIXI.Sprite(res.starFill.texture);
                    spr.position.x = (spr.width * i) + padding;
                    bcon.addChild(spr);
                    lastxpos = spr.position.x + spr.width;
                }
                for (var j = 0; j < starOutline; j++) {
                    var spr = new $w.PIXI.Sprite(res.starOutline.texture);
                    spr.position.x = lastxpos + padding + (spr.width * j);
                    bcon.addChild(spr);
                }

                bcon.scale.set(0.5, 0.5);
                return bcon;
            })();
            var text1 = (function (sibling) {
                var tlv = mp.getLevelGauge(mpdata.lvm);
                var tobj = new $w.PIXI.Text(tlv, {
                    fontFamily: 'Quicksand-Bold', fontSize: '30px', fill: '#000', align: 'center', fontWeight: 'normal'
                });
                tobj.position.x = sibling.position.x + sibling.width + 2;
                tobj.position.y = (sibling.position.y + sibling.height - tobj.height) / 2;
                return tobj;
            })(bintang);
            conInfo.addChild(bintang);
            conInfo.addChild(text1);

            conInfo.position.x = (parentCon.position.x + parentCon.width - conInfo.width) / 2;
            return conInfo;
        })(sprTapak);
        var progressBar = (function (sibling) {
            var progressBarContainer = new $w.PIXI.Container();
            var ibm = Number(mpdata.ibm);

            if (ibm === 0) {
                return progressBarContainer;
            }

            var fullbar = 150;
            var barWidth = 160;
            var barHeight = 38;
            var percent = 50;
            var output = fullbar * percent / 100;
            var container = new $w.PIXI.Container();
            var outerbar, innerbar;

            //-- inject text, make it center vertical-horizontal
            var durationText = String(mpdata.bdm).toUpperCase();
            var basicText = new $w.PIXI.Text(durationText);

            basicText.x = (barWidth - basicText.width) / 2;
            basicText.y = (barHeight - basicText.height) / 2;

            //-- hitung percentase progress bar
            function hitungProgressBar() {
                var a = Date.parse(mpdata.sbm);
                var b = Date.parse(mpdata.fbm);
                var c = $w.GameApp.dateDiff(a, b);
                var d = $w.GameApp.getTimeRemaining(b);
                var totalfull = c.total;
                var totalcurrent = d.total;

                percent = (totalfull - totalcurrent) / totalfull * 100;
                output = (fullbar - 2) * percent / 100;

                innerbar.width = output;
                innerbar.visible = true;

                //-- jika udah selesai kerja, maka otomatis cek data server lagi
                if (d.total < 0) {
                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        $w.GameApp.IslandBusiness.fetchRegionData(mpdata.id, function () {
                            $w.GameApp.GameStage.reloadChar();
                            mp.scope.closeMenu();
                            mp.init();
                        });
                    });
                }
            }

            var onThisAssetLoaded = function (loader, resources) {
                outerbar = new $w.PIXI.Sprite(resources.outerbar.texture);
                innerbar = new $w.PIXI.Sprite(resources.innerbar.texture);

                outerbar.height = barHeight;
                outerbar.width = barWidth;

                innerbar.width = fullbar;
                innerbar.height = 22;

                var outerborderbar = new $w.PIXI.Sprite(resources.outerbarborder.texture);

                var posx = (outerbar.width - innerbar.width) / 2;
                innerbar.position.y = (outerbar.height - innerbar.height) / 2;
                innerbar.position.x = posx;
                innerbar.visible = false;

                var borderbar = new $w.PIXI.Sprite(resources.borderProgress.texture);
                borderbar.height = barHeight;

                //-- create tombol finish now
                var texture = $w.PIXI.Texture.fromImage('asset/img/icons/FinishNow.png');
                var fnBtn = new $w.PIXI.Sprite(texture);
                fnBtn.interactive = true;

                //-- posisi di tengah vertical = middle dari progress bar
                fnBtn.height = 60;
                fnBtn.width = 60;
                fnBtn.position.x = barWidth + 10;
                fnBtn.position.y = (barHeight - fnBtn.height) / 2;

                var onFnBtnClicked = function () {
                    mp.services.finishnow();
                };
                fnBtn.on('mousedown', onFnBtnClicked);
                fnBtn.on('touchstart', onFnBtnClicked);

                container.addChild(outerbar);
                container.addChild(innerbar);
                container.addChild(borderbar);
                container.addChild(basicText);
                container.addChild(outerborderbar);

                container.displayGroup = $w.GameApp.GameStage.displayOrder.frontLayer;
                container.addChild(fnBtn);

                //container.scale.set(1.2, 1.2);

                //-- setelan bar di atas char
                //container.position.x = (pointedChar.position.x) + ((pointedChar.width - barWidth) / 2);
                //container.position.y = (pointedChar.position.y - container.height);

                progressBarContainer.addChild(container);

                progressBarContainer.position.x = sibling.position.x + ((sibling.width - progressBarContainer.width) / 2);
                progressBarContainer.position.y = sibling.position.y + sibling.height + 10;

                $w.addEventListener('serverdatetick', hitungProgressBar);
                $w.GameApp.GameStage.progressbarEvent.push(hitungProgressBar);
            };

            onThisAssetLoaded($w.PIXI.loader, $w.PIXI.loader.resources);
            return progressBarContainer;
        })(infoBar);

        mainContainer.addChild(sprTapak);
        mainContainer.addChild(charContainer);
        mainContainer.addChild(infoBar);
        mainContainer.addChild(progressBar);
        mainContainer.position.set(pos.x, pos.y);
        mainContainer.name = 'masterpiece';

        var parentContainer = $w.GameApp.GameStage.backgroundContainer;
        for (var i = 0; i < parentContainer.children.length; i++) {
            var cont = parentContainer.children[i];
            if (cont.name === 'masterpiece') {
                parentContainer.removeChild(cont);
                if (cont && cont.destroy) {
                    cont.destroy();
                }
            }
        }
        //-- sebelum di render hapus dulu yang sebelunya
        parentContainer.addChild(mainContainer);
    };
    mp.getMasterpiceName = function (lvm) {
        var obj = {name: 'masterpiece', url: ''};

        if (lvm === 0) {
            obj.name = 'masterpiece_0';
            obj.url = 'masterpiece/n.png';
        }

        if (lvm > 0 && lvm <= 4) {
            obj.name = 'masterpiece_a1';
            obj.url = 'masterpiece/a-1.png';
        }

        if (lvm > 4 && lvm <= 9) {
            obj.name = 'masterpiece_a2';
            obj.url = 'masterpiece/a-2.png';
        }

        if (lvm === 10) {
            obj.name = 'masterpiece_a3';
            obj.url = 'masterpiece/a-3.png';
        }

        if (lvm > 10 && lvm <= 14) {
            obj.name = 'masterpiece_b1';
            obj.url = 'masterpiece/b-1.png';
        }

        if (lvm > 14 && lvm <= 19) {
            obj.name = 'masterpiece_b2';
            obj.url = 'masterpiece/b-2.png';
        }

        if (lvm === 20) {
            obj.name = 'masterpiece_b3';
            obj.url = 'masterpiece/b-3.png';
        }

        if (lvm > 20 && lvm <= 24) {
            obj.name = 'masterpiece_c1';
            obj.url = 'masterpiece/c-1.png';
        }

        if (lvm > 24 && lvm <= 29) {
            obj.name = 'masterpiece_b2';
            obj.url = 'masterpiece/b-2.png';
        }
        if (lvm === 30) {
            obj.name = 'masterpiece_b3';
            obj.url = 'masterpiece/b-3.png';
        }

        return obj;
    };
    mp.getSpineCharScale = function (_charID) {
        var scale = 1;
        /**-- inject scaling **/
        switch (Number(_charID)) {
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
                scale = 0.4;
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
        return scale;
    };
    mp.getMasterpiecePhase = function (level) {
        var lv = Number(level);
        if (lv >= 0 && lv <= 10) {
            return 1;
        }
        if (lv > 10 && lv <= 20) {
            return 2;
        }
        if (lv > 20 && lv <= 30) {
            return 3;
        }
        return 3;
    };
    mp.getLevelGauge = function (lv) {
        var level = Number(lv);
        if (level >= 10) {
            if (level % 10 === 0) {
                return '10/10';
            } else {
                return (level % 10) + '/10';
            }
        } else {
            return (level % 10) + '/10';
        }
    };
    mp.services = (function () {
        var serv = {};
        serv.build = function () {
            var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
            var cRi = Number(mpdata.id);
            var charInSelectedEnvi = $w.GameApp.CharServices.getEnviPlayerChar(cRi);
            var requiredChar = (function () {
                var rchar = 1;
                if (mpdata.lvm >= 10) {
                    rchar = 2;
                }
                if (mpdata.lvm >= 20) {
                    rchar = 3;
                }
                return rchar;
            })();
            var scopeEnvi = mp.scope;
            var selectedChars = [];
            var createCountdownLifespan = function () {
                var cData = scopeEnvi.enableToInject;

                for (var i = 0; i < cData.length; i++) {
                    var countdown = $w.GameApp.getTimeRemaining(cData[i].lifeEnd);
                    var countdownText = '';

                    if (!cData[i].lifeEnd) {
                        continue;
                    }
                    countdownText = ('0' + countdown.days).slice(-2) + ' days ' + ('0' + countdown.hours).slice(-2) + ':' + ('0' + countdown.minutes).slice(-2) + ':' + ('0' + countdown.seconds).slice(-2);
                    cData[i].lifespanCountdownText = countdownText;
                }
            };
            var bindingData = function () {
                var cdata = charInSelectedEnvi;
                var workingChars = (function () {
                    var regionData = $w.GameApp.IslandBusiness.getRegionData();
                    var chars = [];
                    for (var tname in regionData) {
                        var fms = Number(regionData[tname].farmingStatus);
                        if (fms === 2 || fms === 4) {
                            var tpcid = Number(regionData[tname].workingPlayerCharId);
                            chars.push(tpcid);
                        }
                    }
                    return chars;
                })();
                scopeEnvi.enableToInject = [];

                for (var i = 0; i < cdata.length; i++) {
                    var char = cdata[i];
                    var strduration = (function () {
                        var str = '2 hours';
                        if (mpdata.lvm >= 10) {
                            str = '4 hours';
                        }
                        if (mpdata.lvm >= 20) {
                            str = '6 hours';
                        }
                        return str;
                    })();
                    var isCharCanWork = $w.GameApp.IslandEnviAnim.validateIsLifespanCharCanWorking(char.id, strduration);
                    var iscanChoose = (selectedChars.indexOf(Number(char.id)) < 0) ? true : false;
                    var ischarfreeWorking = (workingChars.indexOf(Number(char.id)) < 0) ? true : false;
                    if (isCharCanWork && iscanChoose && ischarfreeWorking) {
                        scopeEnvi.enableToInject.push(char);
                    }

                }

                $w.removeEventListener('serverdatetick', createCountdownLifespan);
                $w.addEventListener('serverdatetick', createCountdownLifespan);
            };

            var execBuild = function (chars) {
                var xurl = $w.GameApp.serverURL + '/masterpiece/build';
                var params = {
                    regionId: Number(mpdata.id),
                    pcids: chars
                };
                var request = $w.GameApp.http.post(xurl, params);

                $w.GameApp.ionicLoading.show();
                request.success(function (data) {
                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        $w.GameApp.GameStage.reloadChar();
                        $w.GameApp.IslandBusiness.fetchRegionData(mpdata.id, function () {
                            mp.init();
                        });
                    });
                });
                request.finally(function () {
                    $w.GameApp.ionicLoading.hide();
                });
                request.error(function () {
                    $w.GameApp.ionicLoading.hide();
                });

            };

            scopeEnvi.changeIsland = function () {
                return false;
            };
            scopeEnvi.selectedIsland = $w.GameApp.IslandServices.getIsland(cRi);
            scopeEnvi.chooseChar = function (char) {
                if (!char.id || selectedChars.indexOf(Number(char.id)) >= 0) {
                    return false;
                }

                selectedChars.push(Number(char.id));

                var execute = function () {
                    var temp = [];
                    for (var i = 0; i < selectedChars.length; i++) {
                        temp.push(selectedChars[i]);
                        if (temp.length === requiredChar) {
                            break;
                        }
                    }
                    selectedChars = temp;
                    var strnames = (function () {
                        var names = [];
                        for (var i = 0; i < selectedChars.length; i++) {
                            var ch = $w.GameApp.CharServices.getPlayerCharById(selectedChars[i]);
                            names.push(ch.nickname);
                        }
                        return names.join(', ');
                    })();
                    var tconf = 'Are you sure use ' + strnames + ' to build masterpiece ?';

                    ionicPopup.confirm({
                        title: 'Confirmation ',
                        template: tconf
                    }).then(function (res) {
                        if (res) {
                            execBuild(selectedChars);
                        }
                        $w.removeEventListener('serverdatetick', createCountdownLifespan);
                        scopeEnvi.closeItPopup();
                    });
                };

                if (selectedChars.length === requiredChar) {
                    execute();
                } else {
                    bindingData();
                }
            };
            scopeEnvi.openItPopup = ionicPopup.show({
                title: 'Choose character',
                templateUrl: 'templates/popup-char-injection.html',
                scope: scopeEnvi
            });
            scopeEnvi.closeItPopup = function () {
                scopeEnvi.openItPopup.close();
            };

            bindingData();
            mp.scope.closeMenu();
        };
        serv.finishnow = function () {
            var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();

            //-- validasi itu diamond cukup gak
            var endtime = Date.parse(mpdata.fbm);
            var countdown = $w.GameApp.getTimeRemaining(endtime);
            var remainingDiamond = Math.ceil(countdown.total / 60 / 60 / 1000);
            var playerInfo = new $w.izyObject('PlayerInfo').getOne();
            if (playerInfo.diamondBalance < remainingDiamond) {
                ionicPopup.alert({
                    title: 'Alert',
                    template: 'You dont have enough diamond.'
                });
                return;
            }

            //-- munculkan popup konfirmasi berisi info berapa diamond lagi yg harus dibayar
            if (Number(remainingDiamond) <= 0) {
                return;
            }

            var execFn = function () {
                var xurl = $w.GameApp.serverURL + '/masterpiece/finishnow';
                var params = {
                    regionId: Number(mpdata.id)
                };
                var request = $w.GameApp.http.post(xurl, params);

                $w.GameApp.ionicLoading.show();
                request.success(function () {
                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        $w.GameApp.IslandBusiness.fetchRegionData(mpdata.id, function () {
                            $w.GameApp.GameStage.reloadChar();
                            mp.scope.closeMenu();
                            mp.init();
                        });
                    });
                });
                request.finally(function () {
                    $w.GameApp.ionicLoading.hide();

                });
                request.error(function () {

                });

            };

            ionicPopup.confirm({
                title: 'Confirmation ',
                template: 'Are you sure to Finish Now with ' + remainingDiamond + ' diamonds ?'
            }).then(function (res) {
                if (res) {
                    execFn();
                }
            });

        };
        serv.claim = function () {
            var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
            var execFn = function () {
                var xurl = $w.GameApp.serverURL + '/masterpiece/claim';
                var params = {
                    regionId: Number(mpdata.id)
                };
                var request = $w.GameApp.http.post(xurl, params);

                $w.GameApp.ionicLoading.show();
                request.success(function (data) {
                    var message = data.Message;
                    $w.GameApp.rootScope.reloadPlayerData(function () {
                        $w.GameApp.IslandBusiness.fetchRegionData(mpdata.id, function () {
                            $w.GameApp.GameStage.reloadChar();

                            $w.enviLoading.show({
                                template: message,
                                duration: 3500
                            });
                            mp.init();
                        });
                    });
                });
                request.finally(function () {
                    $w.GameApp.ionicLoading.hide();

                });
                request.error(function () {

                });

            };

            mp.scope.closeMenu();

            ionicPopup.confirm({
                title: 'Confirmation ',
                template: 'Are you sure to claim the reward ?'
            }).then(function (res) {
                if (res) {
                    execFn();
                }
            });
        };
        return serv;
    })();

    mp.scope = {};
    mp.setup = function (scope, $popup) {
        ionicPopup = $popup;
        mp.scope = scope;
        // mp.scope.mpdetail = mp.action;
        mp.scope.mpaction = function (fname) {
            if (fname === 'build') {
                mp.services.build();
            }
            if (fname === 'finishnow') {
                mp.services.finishnow();
            }
            if (fname === 'claim') {
                mp.services.claim();
            }
        };
        return scope;
    };
    mp.loadInfo = function () {
        var mpdata = $w.GameApp.IslandBusiness.getMasterpieceData();
        var lvm = Number(mpdata.lvm);

        actionInfo.isCanBuild = (function () {
            var chardienvi = $w.GameApp.CharServices.getEnviPlayerChar(mpdata.id);
            var countChar = 0;
            var requiredChar = 1;
            var workingChars = (function () {
                var regionData = $w.GameApp.IslandBusiness.getRegionData();
                var chars = [];
                for (var tname in regionData) {
                    var fms = Number(regionData[tname].farmingStatus);
                    if (fms === 2 || fms === 4) {
                        var tpcid = Number(regionData[tname].workingPlayerCharId);
                        chars.push(tpcid);
                    }
                }
                return chars;
            })();

            if (mpdata.lvm >= 10) {
                requiredChar = 2;
            }
            if (mpdata.lvm >= 20) {
                requiredChar = 3;
            }

            //-- inject kalo masterpiece sudah mentok
            if (Number(mpdata.lvm) === 30) {
                return false;
            }

            for (var i = 0; i < chardienvi.length; i++) {
                var char = chardienvi[i];
                var strduration = (function () {
                    var str = '2 hours';
                    if (mpdata.lvm >= 10) {
                        str = '4 hours';
                    }
                    if (mpdata.lvm >= 20) {
                        str = '6 hours';
                    }
                    return str;
                })();
                var isCharCanWork = $w.GameApp.IslandEnviAnim.validateIsLifespanCharCanWorking(char.id, strduration);
                var ischarfreeWorking = (workingChars.indexOf(Number(char.id)) < 0) ? true : false;
                if (isCharCanWork && ischarfreeWorking) {
                    countChar++;
                }
            }
            if (countChar >= requiredChar) {
                return true;
            } else {
                return false;
            }

        })();
        actionInfo.isCanClaim = (function () {
            var iscan = false;
            if (mpdata.lvm === 10 || mpdata.lvm === 20 || mpdata.lvm === 30) {
                iscan = true;
            }

            if (Number(mpdata.ibm) === 1) {
                iscan = false;
            }

            return iscan;
        })();

        if (Number(mpdata.ibm) === 1) {
            lvm = (Number(mpdata.lvm) % 10) + 1;
            //-- hitung countdown char kerja dan remaining diamond
            var endtimeJob = Date.parse(mpdata.fbm);
            var countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
            var jobCountdown = ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2);
            var remainingDiamond = Math.ceil(countdownJob.total / 60 / 60 / 1000);

            var thisTicker = function () {
                endtimeJob = Date.parse(mpdata.fbm);
                countdownJob = $w.GameApp.getTimeRemaining(endtimeJob);
                jobCountdown = ('0' + countdownJob.hours).slice(-2) + ':' + ('0' + countdownJob.minutes).slice(-2) + ':' + ('0' + countdownJob.seconds).slice(-2);
                remainingDiamond = Math.ceil(countdownJob.total / 60 / 60 / 1000);

                actionInfo.infoText = 'Build ' + lvm + '/10 done in ' + jobCountdown;
                actionInfo.buildActionName = 'Finish Now ' + remainingDiamond + ' <i class="icon-diamond"></i>';
                if (countdownJob.total <= 0) {
                    $w.removeEventListener('serverdatetick', thisTicker);
                    mp.scope.closeMenu();
                }
            };
            $w.addEventListener('serverdatetick', thisTicker);
            $w.GameApp.IslandBusiness.tickerEvent.push(thisTicker);
            thisTicker();
        } else {
            actionInfo.infoText = mp.getLevelGauge(mpdata.lvm);
            actionInfo.buildActionName = 'Build';
        }

        actionInfo.availableAction = (Number(mpdata.ibm) === 1) ? 'finishnow' : 'build';
        actionInfo.phase = (function () {
            var text = 'Masterpiece ';
            var lvphase = mp.getMasterpiecePhase(Number(mpdata.lvm));
            var starOutline = 3 - lvphase;
            var starFill = lvphase;

            for (var i = 0; i < starFill; i++) {
                text += ' <i class="ion-ios-star"></i> ';
            }
            for (var j = 0; j < starOutline; j++) {
                text += ' <i class="ion-ios-star-outline"></i>';
            }
            return text;
        })();

        mp.scope.mpdetail = actionInfo;

        return actionInfo;
    };

    //$w.GameApp.IslandBusiness.tickerEvent.push(thisTicker);

    $w.addEventListener('layoutrendered', mp.init);

    $w.GameApp.GameStage.Masterpiece = mp;
})(this);