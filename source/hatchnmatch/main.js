/**
 * Init all about game
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {

    var hnm = {};
    var regionId = 0;

    /**
     * Init game hatch n match
     * @param {int} _regionId
     * @returns {undefined}
     */
    var setup = function (_regionId) {
        hnm.regionId = $w.GameApp.Controller.RegionId = $w.GameApp.Models.RegionId = regionId = 0;
        hnm.initRenderer();
        hnm.initializeAssets();
    };
    var pixiCharm = new $w.Charm($w.PIXI);
    var controller = $w.GameApp.Controller;
    var blockEnum = {
        TOP: 2,
        LEFT: 0,
        FRONT: 4,
        RIGHT: 1,
        BOTTOM: 3,
        BACK: 5
    };
    var containerList = {
        rubik: new $w.PIXI.Container(),
        moveLeft: new $w.PIXI.Container(),
        score: new $w.PIXI.Container(),
        popup: new $w.PIXI.Container(),
        helperList: [],
        helperBadge: [],
        saldo: {
            diamond: new $w.PIXI.Container(),
            coin: new $w.PIXI.Container(),
            energy: new $w.PIXI.Container()
        },
        switchableIcons: {
            doublescore: {},
            eliminatechar: {},
            golden: {}
        },
        actionPanel: {},
        imdone: {},
        goldenhelper: {},
        properText: {},
        layerAnim: {}
    };
    var scoring = (function () {
        var self = {};

        self.isDoubleScore = false;
        self.renderScore = function () {
            var scoreContainer = containerList.score;
            var icons = (function () {
                var acontainer = containerList.score;
                var result = [];
                for (var i = 0; i < acontainer.children.length; i++) {
                    var icon = acontainer.children[i];
                    if (icon.class && icon.class === 'iconchar') {
                        result.push(icon);
                    }
                }
                return result;
            })();
            var oldScores = (function () {
                var result = [];
                for (var i = 0; i < scoreContainer.children.length; i++) {
                    var spr = scoreContainer.children[i];
                    if (spr.class && spr.class === 'scorechar') {
                        result.push(spr);
                    }
                }
                return result;
            })();
            var newScores = (function () {
                var result = [];
                for (var i = 0; i < icons.length; i++) {
                    var sprite = icons[i];
                    var cid = sprite.cid;
                    var score = String(self.getScore(cid));
                    var textscore = (function (sibling) {
                        var text = new $w.PIXI.Text(score,
                                {font: 'bold 40px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = sibling.position.x + ((sibling.width - text.width) / 2);
                        text.position.y = sibling.position.y + sibling.height;

                        text.name = cid;
                        text.class = 'scorechar';
                        return text;
                    })(sprite);

                    result.push(textscore);
                }
                return result;
            })();

            //-- hapus old score
            for (var i = 0; i < oldScores.length; i++) {
                scoreContainer.removeChild(oldScores[i]);
                if (oldScores[i] && oldScores[i].destroy) {
                    oldScores[i].destroy();
                }
            }

            //-- add new score
            for (var i = 0; i < newScores.length; i++) {
                scoreContainer.addChild(newScores[i]);
            }

        };

        /**
         * Untuk menambah Score char sekaligus perhitungan bonus
         * @param {int} cid
         * @param {array} matchBlocks berisi object {cid, idx}
         * @returns {undefined}
         */
        self.increaseScore = function (cid, matchBlocks) {
            var id = Number(cid);
            var doubleScoreBonus = 0;
            var patternBonus = self.getBonus(matchBlocks);

            if (self.isDoubleScore === true) {
                doubleScoreBonus = matchBlocks.length;
            }

            var totalscore = matchBlocks.length + patternBonus + doubleScoreBonus;
            for (var i = 0; i < hnm.Data.scores.length; i++) {
                if (id === hnm.Data.scores[i].cid) {
                    hnm.Data.scores[i].total = Number(hnm.Data.scores[i].total) + totalscore;
                    self.showScore(matchBlocks.length, matchBlocks[0]);
                    break;
                }
            }

        };
        self.getScore = function (cid) {
            var id = Number(cid);
            for (var i = 0; i < hnm.Data.scores.length; i++) {
                if (id === hnm.Data.scores[i].cid) {
                    return Number(hnm.Data.scores[i].total);
                }
            }
            return 0;
        };
        self.getBonus = function (blockPattern) {
            var selectedBlock = (function () {
                var result = [];
                for (var i = 0; i < blockPattern.length; i++) {
                    result.push(blockPattern[i].idx);
                }
                return result;
            })();
            var bonus = 0;

            //-- inject requirement
            if (selectedBlock.length < 8) {
                //return bonus = 0;
            }

            /**
             * x2score
             */
            /*            
             (function () {
             //-- inject requirement
             if (selectedBlock.length !== 8) {
             return;
             }
             var pattern = [];
             pattern[0] = hnm.cubicArray.getColElements(1);
             pattern[1] = $w.clone(pattern[0]).reverse();
             pattern[2] = hnm.cubicArray.getColElements(8);
             pattern[3] = $w.clone(pattern[2]).reverse();
             
             pattern[4] = hnm.cubicArray.getRowElements(1);
             pattern[5] = $w.clone(pattern[4]).reverse();
             pattern[6] = hnm.cubicArray.getRowElements(8);
             pattern[7] = $w.clone(pattern[6]).reverse();
             
             for (var i = 0; i < pattern.length; i++) {
             var isMatch = pattern[i].equals(selectedBlock);
             if (isMatch) {
             bonus = 8;
             break;
             }
             }
             })();
             */

            /**
             * x3score
             */
            /*            
             (function () {
             //-- inject requirement
             if (selectedBlock.length !== 15) {
             return;
             }
             var pattern = [];
             pattern[0] = (function () {
             var arr1 = hnm.cubicArray.getColElements(1);
             var arr2 = hnm.cubicArray.getRowElements(8);
             
             arr2.splice(0, 1);
             
             return arr1.concat(arr2);
             })();
             pattern[1] = $w.clone(pattern[0]).reverse();
             pattern[2] = (function () {
             var arr1 = hnm.cubicArray.getRowElements(8);
             var arr2 = hnm.cubicArray.getColElements(8).reverse();
             
             arr2.splice(0, 1);
             
             return arr1.concat(arr2);
             })();
             pattern[3] = $w.clone(pattern[2]).reverse();
             
             pattern[4] = (function () {
             var arr1 = hnm.cubicArray.getColElements(8).reverse();
             var arr2 = hnm.cubicArray.getRowElements(1).reverse();
             
             arr2.splice(0, 1);
             
             return arr1.concat(arr2);
             })();
             pattern[5] = $w.clone(pattern[4]).reverse();
             pattern[6] = (function () {
             var arr1 = hnm.cubicArray.getRowElements(1).reverse();
             var arr2 = hnm.cubicArray.getColElements(1);
             
             arr2.splice(0, 1);
             
             return arr1.concat(arr2);
             })();
             pattern[7] = $w.clone(pattern[6]).reverse();
             
             for (var i = 0; i < pattern.length; i++) {
             var isMatch = pattern[i].equals(selectedBlock);
             if (isMatch) {
             bonus = 30;
             break;
             }
             }
             })();
             */

            /**
             * x4score
             */
            (function () {
                //-- inject requirement
                if (selectedBlock.length !== 22) {
                    return;
                }
                var pattern = [];
                pattern[0] = (function () {
                    var arr1 = hnm.cubicArray.getRowElements(1).reverse();
                    var arr2 = hnm.cubicArray.getColElements(1);
                    var arr3 = hnm.cubicArray.getRowElements(8);

                    arr2.splice(0, 1);
                    arr3.splice(0, 1);

                    var merge = arr1.concat(arr2);

                    return merge.concat(arr3);
                })();
                pattern[1] = $w.clone(pattern[0]).reverse();
                pattern[2] = (function () {
                    var arr1 = hnm.cubicArray.getColElements(1);
                    var arr2 = hnm.cubicArray.getRowElements(8);
                    var arr3 = hnm.cubicArray.getColElements(8).reverse();

                    arr2.splice(0, 1);
                    arr3.splice(0, 1);

                    var merge = arr1.concat(arr2);

                    return merge.concat(arr3);
                })();
                pattern[3] = $w.clone(pattern[2]).reverse();

                pattern[4] = (function () {
                    var arr1 = hnm.cubicArray.getRowElements(1);
                    var arr2 = hnm.cubicArray.getColElements(8);
                    var arr3 = hnm.cubicArray.getRowElements(8).reverse();

                    arr2.splice(0, 1);
                    arr3.splice(0, 1);

                    var merge = arr1.concat(arr2);

                    return merge.concat(arr3);
                })();
                pattern[5] = $w.clone(pattern[4]).reverse();
                pattern[6] = (function () {
                    var arr1 = hnm.cubicArray.getColElements(1).reverse();
                    var arr2 = hnm.cubicArray.getRowElements(1);
                    var arr3 = hnm.cubicArray.getColElements(8);

                    arr2.splice(0, 1);
                    arr3.splice(0, 1);

                    var merge = arr1.concat(arr2);

                    return merge.concat(arr3);
                })();
                pattern[7] = $w.clone(pattern[6]).reverse();

                for (var i = 0; i < pattern.length; i++) {
                    var isMatch = pattern[i].equals(selectedBlock);
                    if (isMatch) {
                        bonus = 66;
                        break;
                    }
                }
            })();

            /**
             * x5score
             */
            (function () {
                //-- inject requirement
                if (selectedBlock.length !== 28) {
                    return;
                }
                /*
                 var pattern = [];
                 pattern[0] = (function () {
                 var arr1 = hnm.cubicArray.getColElements(1);
                 var arr2 = hnm.cubicArray.getRowElements(8);
                 var arr3 = hnm.cubicArray.getColElements(8).reverse();
                 var arr4 = hnm.cubicArray.getRowElements(1).reverse();
                 
                 arr2.splice(0, 1);
                 arr3.splice(0, 1);
                 arr4.splice(0, 1);
                 arr4.splice(arr4.length - 1, 1);
                 
                 var merge1 = arr1.concat(arr2);
                 var merge2 = merge1.concat(arr3);
                 
                 return merge2.concat(arr4);
                 })();
                 pattern[1] = (function () {
                 var arr1 = hnm.cubicArray.getRowElements(8);
                 var arr2 = hnm.cubicArray.getColElements(8).reverse();
                 var arr3 = hnm.cubicArray.getRowElements(1).reverse();
                 var arr4 = hnm.cubicArray.getColElements(1);
                 
                 arr2.splice(0, 1);
                 arr3.splice(0, 1);
                 arr4.splice(0, 1);
                 arr4.splice(arr4.length - 1, 1);
                 
                 var merge1 = arr1.concat(arr2);
                 var merge2 = merge1.concat(arr3);
                 
                 return merge2.concat(arr4);
                 })();
                 pattern[2] = (function () {
                 var arr1 = hnm.cubicArray.getColElements(8).reverse();
                 var arr2 = hnm.cubicArray.getRowElements(1).reverse();
                 var arr3 = hnm.cubicArray.getColElements(1);
                 var arr4 = hnm.cubicArray.getRowElements(8);
                 
                 arr2.splice(0, 1);
                 arr3.splice(0, 1);
                 arr4.splice(0, 1);
                 arr4.splice(arr4.length - 1, 1);
                 
                 var merge1 = arr1.concat(arr2);
                 var merge2 = merge1.concat(arr3);
                 
                 return merge2.concat(arr4);
                 })();
                 pattern[3] = (function () {
                 var arr1 = hnm.cubicArray.getRowElements(1).reverse();
                 var arr2 = hnm.cubicArray.getColElements(1);
                 var arr3 = hnm.cubicArray.getRowElements(8);
                 var arr4 = hnm.cubicArray.getColElements(8).reverse();
                 
                 arr2.splice(0, 1);
                 arr3.splice(0, 1);
                 arr4.splice(0, 1);
                 arr4.splice(arr4.length - 1, 1);
                 
                 var merge1 = arr1.concat(arr2);
                 var merge2 = merge1.concat(arr3);
                 
                 return merge2.concat(arr4);
                 })();
                 */

                var pattern = (function () {
                    var arr1 = hnm.cubicArray.getColElements(1);
                    var arr2 = hnm.cubicArray.getRowElements(8);
                    var arr3 = hnm.cubicArray.getColElements(8).reverse();
                    var arr4 = hnm.cubicArray.getRowElements(1).reverse();

                    arr2.splice(0, 1);
                    arr3.splice(0, 1);
                    arr4.splice(0, 1);
                    arr4.splice(arr4.length - 1, 1);

                    var merge1 = arr1.concat(arr2);
                    var merge2 = merge1.concat(arr3);

                    return merge2.concat(arr4);
                })().sort(function (a, b) {
                    return a - b;
                });

                var blocks = $w.clone(selectedBlock).sort(function (a, b) {
                    return a - b;
                });

                var isMatch = true;
                for (var i = 0; i < pattern.length; i++) {
                    if (blocks[i] !== pattern[i]) {
                        isMatch = false;
                        break;
                    }
                }

                if (isMatch) {
                    bonus = 28 * 4;
                }

            })();

            /** 
             * x10score
             */
            if (selectedBlock.length === 64) {
                bonus = 64 * 9;
            }



            return bonus;
        };
        self.showScore = function (angka, block, patternBonus) {
            var string = (function () {
                var result = '+' + angka;

                if (scoring.isDoubleScore === true) {
                    result += ' (2x)';
                }
                if (patternBonus === 66) {
                    result += ' (4x)';
                }
                if (angka === 64) {
                    result += ' (x10) (100 coin)';
                }

                return result;
            })();
            var text = new $w.PIXI.Text(string,
                    {font: 'bold 50px ' + hnm.fontName, fill: '#00000', align: 'center'});
            text.position.x = (112 * (block.col - 1)) + 20;
            text.position.y = (112 * (block.row - 1)) + (112 / 2);

            var maxY = text.position.y - 200;

            containerList.properText.addChild(text);

            function animating() {
                if (text.position.y <= maxY) {
                    return cleanup();
                }
                $w.requestAnimationFrame(animating);
                text.position.y -= 5;
            }

            function cleanup() {
                containerList.properText.removeChild(text);
            }
            animating();
        };

        return self;
    })();
    var PopupModul = new $w.GameApp.myPopup(hnm, containerList);
    var mynoty = (function () {
        var notif = {};
        var noty = null;

        notif.show = function (string) {
            if (noty !== null) {
                return;
            }
            var text = new $w.PIXI.Text(string,
                    {font: 'normal 30px ' + hnm.fontName, fill: '#ff0000', align: 'center'});
            text.position.x = (1080 - text.width) / 2;
            text.position.y = 420;

            hnm.root.addChild(text);

            noty = text;
        };
        notif.close = function () {
            if (noty) {
                hnm.root.removeChild(noty);
            }

            if (noty && noty.destroy) {
                noty.destroy();
                noty = null;
            }
        };
        return notif;
    })();

    /**
     * Untuk urusan swipe block
     * @param {type} hnm
     * @returns {undefined}
     */
    (function (hnm) {
        var boxsize = 112;
        function rubikInteraction(sprite) {
            var self = sprite;
            var matchInteraction = (function () {
                var interac = {};
                interac.noop = function (evt) {
                    self.isHolding = true;
                    self.lastTimestamp = evt.data.originalEvent.timeStamp;
                    self.countdown = $w.setTimeout(function () {
                        self.isHolding = false;
                        //console.log('holding disapear');
                    }, 300);
                };
                interac.move = function (evt) {
                    var bg = $w.hatchNmatch.containerList.rubik.parent;
                    if (!bg.visible) {
                        return;
                    }
                    if (!self.isHolding && self.selectedCid) {
                        return;
                    }
                    var wrubik = containerList.rubik.children[0];
                    var coord = evt.data.getLocalPosition(wrubik);
                    var max = 112 * 8;

                    //-- cek coordinat gak boleh kurang dari nol 
                    if (coord.x < 0 ||
                            coord.y < 0 ||
                            coord.x > max ||
                            coord.y > max) {
                        return;
                    }

                    var block = matchInteraction.getBlockProp(coord);

                    var isSimilarBlockCid = (block.cid === self.selectedCid);
                    var isNotJumping = (function () {
                        var check = true;
                        if (self.matchBlocks.length === 0) {
                            return true;
                        }

                        var lastblock = self.matchBlocks[self.matchBlocks.length - 1];
                        var vertikal = Math.abs(lastblock.row - block.row);
                        var horizontal = Math.abs(lastblock.col - block.col);

                        if (vertikal > 1) {
                            return false;
                        }

                        if (horizontal > 1) {
                            return false;
                        }

                        //-- jika selisih vertikal dan horizontal itu sama berarti diagonal
                        if (horizontal === vertikal) {
                            return false;
                        }

                        return check;
                    })();


                    if (isSimilarBlockCid && isNotJumping && block.cid !== 0) {
                        interac.matchingBlock(block);
                    }

                };
                interac.getBlockProp = function (points) {
                    var blockLoc = {};

                    blockLoc.col = Math.ceil(points.x / boxsize);
                    blockLoc.row = Math.ceil(points.y / boxsize);
                    blockLoc.idx = hnm.cubicArray.getIndexArray(blockLoc.row, blockLoc.col);
                    blockLoc.cid = hnm.cubicArray.data[blockEnum.FRONT][blockLoc.idx];

                    return blockLoc;
                };
                interac.resetMatch = function () {
                    $w.clearTimeout(self.countdown);
                    self.isHolding = false;
                    self.matchBlocks = [];
                    self.selectedCid = null;

                    var layer = (function () {
                        var properlayer;
                        var parentCont = self.parent;

                        for (var i = 0; i < parentCont.children.length; i++) {
                            if (parentCont.children[i].name === 'layer') {
                                properlayer = parentCont.children[i];
                                break;
                            }
                        }
                        return properlayer;
                    })();
                    if (layer.children.length > 0) {
                        for (var i = 0; i < layer.children.length; i++) {
                            var old = layer.children[i];
                            if (old && old.destroy) {
                                layer.removeChild(old);
                                old.destroy();
                            }
                        }
                    }
                };
                interac.onstart = function (evt) {
                    if (!self.isHolding) {
                        return;
                    }

                    $w.clearTimeout(self.countdown);


                    var wrubik = containerList.rubik.children[0];
                    var coord = evt.data.getLocalPosition(wrubik);
                    var blockProp = matchInteraction.getBlockProp(coord);
                    var rubik = containerList.rubik.children[0];
                    var block = rubik.children[blockProp.idx];

                    self.selectedCid = blockProp.cid;

                    pixiCharm.fadeOut(block, 10).onComplete = function () {
                        pixiCharm.fadeIn(block, 10);
                    };

                };
                interac.onEndSelected = function (evt) {
                    //console.log('end selecting block');
                    var matchBlocks = $w.clone(self.matchBlocks);
                    var arrayIdx = (function (arrayBlock) {
                        var output = [];
                        for (var i = 0; i < arrayBlock.length; i++) {
                            output.push(arrayBlock[i].idx);
                        }
                        return output;
                    })(matchBlocks);
                    var callbackSuccess = function () {
                        var rubikdepan = hnm.cubicArray.data[blockEnum.FRONT];
                        for (var i = 0; i < matchBlocks.length; i++) {
                            var idx = matchBlocks[i].idx;
                            rubikdepan[idx] = 0;
                        }

                        scoring.increaseScore(self.selectedCid, matchBlocks);
                        scoring.renderScore();
                        hnm.cubicArray.renderRubik();
                        interac.resetMatch();
                    };
                    var afterAnimate = function () {
                        $w.GameSound('match');

                        if (matchBlocks.length === 3) {
                            $w.hatchNmatch.animation.play('great');
                        }

                        if (matchBlocks.length >= 4 && matchBlocks.length <= 6) {
                            $w.hatchNmatch.animation.play('awesome');
                        }

                        if (matchBlocks.length >= 7 && matchBlocks.length < 10) {
                            $w.hatchNmatch.animation.play('fantastic');
                        }

                        if (matchBlocks.length >= 10) {
                            $w.hatchNmatch.animation.play('spectacular');
                        }
                    };

                    //-- validasi dulu sebelum di kirim ke server
                    if (matchBlocks.length < 3) {
                        return interac.resetMatch();
                    }
                    var pbns = scoring.getBonus(matchBlocks);
                    //$w.GameApp.Models.Main.matching(self.selectedCid, arrayIdx, pbns, callbackSuccess);

                    $w.GameApp.Models.Main.matching(self.selectedCid, arrayIdx, pbns, function () {
                        scoring.renderScore();
                    });
                    callbackSuccess();

                    $w.hatchNmatch.animation.matchingBlocks(matchBlocks);
                    $w.setTimeout(afterAnimate, 350);
                };
                interac.matchingBlock = function (blockProp) {
                    //var rubik = containerList.rubik.children[0];
                    var res = $w.PIXI.loader.resources;

                    //-- inject validasi

                    function renderConnectedBlock() {
                        var nBlock = self.matchBlocks.length;
                        var newContainer = new $w.PIXI.Container();
                        var layer = (function () {
                            var properlayer;
                            var parentCont = self.parent;

                            for (var i = 0; i < parentCont.children.length; i++) {
                                if (parentCont.children[i].name === 'layer') {
                                    properlayer = parentCont.children[i];
                                    break;
                                }
                            }
                            return properlayer;
                        })();
                        var initBubbleBlock = function () {
                            //-- create connected
                            for (var i = 0; i < nBlock; i++) {
                                var current = self.matchBlocks[i];
                                var prev = self.matchBlocks[i - 1];
                                var next = self.matchBlocks[i + 1];
                                var spr;
                                if (i === 0) {
                                    //-- one way
                                    //console.log('kepala');

                                    //-- cek arah kepala
                                    if (current.row === next.row) {
                                        if (current.col > next.col) {
                                            //console.log('kepala hadap kiri');
                                            spr = new $w.PIXI.Sprite(res['con_left_' + self.selectedCid].texture);
                                        } else {
                                            //console.log('kepala hadap kanan');
                                            spr = new $w.PIXI.Sprite(res['con_right_' + self.selectedCid].texture);
                                        }
                                    } else {
                                        if (current.row > next.row) {
                                            //console.log('kepala hadap atas');
                                            spr = new $w.PIXI.Sprite(res['con_up_' + self.selectedCid].texture);
                                        } else {
                                            //console.log('kepala hadap bawah');
                                            spr = new $w.PIXI.Sprite(res['con_down_' + self.selectedCid].texture);
                                        }
                                    }

                                }

                                if (i === (nBlock - 1)) {
                                    //-- cek arah ekor
                                    if (current.row === prev.row) {
                                        if (current.col > prev.col) {
                                            //console.log('ekor hadap kiri');
                                            spr = new $w.PIXI.Sprite(res['con_left_' + self.selectedCid].texture);
                                        } else {
                                            //console.log('ekor hadap kanan');
                                            spr = new $w.PIXI.Sprite(res['con_right_' + self.selectedCid].texture);
                                        }
                                    } else {
                                        if (current.row > prev.row) {
                                            //console.log('ekor hadap atas');
                                            spr = new $w.PIXI.Sprite(res['con_up_' + self.selectedCid].texture);
                                        } else {
                                            //console.log('ekor hadap bawah');
                                            spr = new $w.PIXI.Sprite(res['con_down_' + self.selectedCid].texture);
                                        }
                                    }
                                }

                                //-- badan 2 arah
                                if (i !== 0 && i !== nBlock - 1) {
                                    //-- atas / bawah
                                    var prevWay = 'right';
                                    var nextWay = 'up';

                                    if (current.row === prev.row) {
                                        if (current.col > prev.col) {
                                            //console.log('arah 1 block ke ' + (i + 1) + ' hadap kiri');
                                            prevWay = 'left';
                                        } else {
                                            //console.log('arah 1 block ke ' + (i + 1) + ' hadap kanan');
                                            prevWay = 'right';
                                        }
                                    } else {
                                        if (current.row > prev.row) {
                                            //console.log('arah 1 block ke ' + (i + 1) + ' hadap atas');
                                            prevWay = 'up';
                                        } else {
                                            //console.log('arah 1 block ke ' + (i + 1) + ' hadap bawah');
                                            prevWay = 'down';
                                        }
                                    }

                                    if (current.row === next.row) {
                                        if (current.col > next.col) {
                                            //console.log('arah 2 block ke ' + (i + 1) + ' hadap kiri');
                                            nextWay = 'left';
                                        } else {
                                            //console.log('arah 2 block ke ' + (i + 1) + ' hadap kanan');
                                            nextWay = 'right';
                                        }
                                    } else {
                                        if (current.row > next.row) {
                                            //console.log('arah 2 block ke ' + (i + 1) + ' hadap atas');
                                            nextWay = 'up';
                                        } else {
                                            //console.log('arah 2 block ke ' + (i + 1) + ' hadap bawah');
                                            nextWay = 'down';
                                        }
                                    }
                                    var textName = 'con_' + prevWay + '_' + nextWay + '_' + self.selectedCid;
                                    if (!res[textName] || !res[textName].texture) {
                                        textName = 'con_' + nextWay + '_' + prevWay + '_' + self.selectedCid;
                                    }
                                    //console.log(textName);
                                    if (!res[textName] || !res[textName].texture) {
                                        return interac.resetMatch();
                                    }

                                    spr = new $w.PIXI.Sprite(res[textName].texture);
                                }

                                spr.position.x = 112 * (current.col - 1);
                                spr.position.y = 112 * (current.row - 1);

                                newContainer.addChild(spr);
                                // console.log(spr)
                            }
                        };
                        var render = function () {
                            var i = layer.children.length;
                            while (i--) {
                                var old = layer.children[i];
                                if (old && old.destroy) {
                                    layer.removeChild(old);
                                    old.destroy();
                                }
                            }
                            /*
                             if (layer.children.length > 0) {
                             for (var i = 0; i < layer.children.length; i++) {
                             var old = layer.children[i];
                             if (old && old.destroy) {
                             layer.removeChild(old);
                             old.destroy();
                             }
                             }
                             }
                             */
                            layer.addChild(newContainer);
                        };

                        if (nBlock <= 1) {
                            return render();
                        }

                        initBubbleBlock();
                        render();

                    }

                    function addBlock() {
                        self.matchBlocks.push(blockProp);
                        renderConnectedBlock();
                    }

                    function removeBlock() {
                        var temp = [];
                        for (var i = 0; i < self.matchBlocks.length; i++) {
                            var block = self.matchBlocks[i];
                            temp.push(block);

                            if (block.idx === blockProp.idx) {
                                self.matchBlocks = temp;
                                renderConnectedBlock();
                                break
                            }
                        }
                    }

                    function checkIfExist(blockProperties) {
                        var isExist = false;

                        for (var i = 0; i < self.matchBlocks.length; i++) {
                            var block = self.matchBlocks[i];
                            if (block.idx === blockProperties.idx) {
                                isExist = true;
                                break
                            }
                        }
                        return isExist;
                    }

                    if (self.matchBlocks.length === 0) {
                        addBlock();
                    } else {
                        var lastBlock = self.matchBlocks[self.matchBlocks.length - 1];
                        if (lastBlock.idx !== blockProp.idx) {
                            var isExist = checkIfExist(blockProp);
                            if (isExist) {
                                removeBlock();
                            } else {
                                addBlock();
                            }
                        }
                    }

                };
                return interac;
            })();
            var pulse;
            var moveblockInteraction = (function () {
                var interac = {};
                var swipeMode = (function () {
                    var swipe = {};
                    swipe.down = function (idx) {
                        var col = hnm.cubicArray.getColNum(idx);
                        var rowElms = hnm.cubicArray.getRowElements(col);
                        var temp = $w.clone(hnm.cubicArray.data);
                        var data = hnm.cubicArray.data;

                        //-- front
                        (function () {
                            var block = data[blockEnum.FRONT];
                            block[rowElms[0]] = temp[blockEnum.TOP][rowElms[7]];
                            block[rowElms[1]] = temp[blockEnum.FRONT][rowElms[0]];
                            block[rowElms[2]] = temp[blockEnum.FRONT][rowElms[1]];
                            block[rowElms[3]] = temp[blockEnum.FRONT][rowElms[2]];
                            block[rowElms[4]] = temp[blockEnum.FRONT][rowElms[3]];
                            block[rowElms[5]] = temp[blockEnum.FRONT][rowElms[4]];
                            block[rowElms[6]] = temp[blockEnum.FRONT][rowElms[5]];
                            block[rowElms[7]] = temp[blockEnum.FRONT][rowElms[6]];
                        })();

                        //-- bottom
                        (function () {
                            var block = data[blockEnum.BOTTOM];
                            block[rowElms[0]] = temp[blockEnum.FRONT][rowElms[7]];
                            block[rowElms[1]] = temp[blockEnum.BOTTOM][rowElms[0]];
                            block[rowElms[2]] = temp[blockEnum.BOTTOM][rowElms[1]];
                            block[rowElms[3]] = temp[blockEnum.BOTTOM][rowElms[2]];
                            block[rowElms[4]] = temp[blockEnum.BOTTOM][rowElms[3]];
                            block[rowElms[5]] = temp[blockEnum.BOTTOM][rowElms[4]];
                            block[rowElms[6]] = temp[blockEnum.BOTTOM][rowElms[5]];
                            block[rowElms[7]] = temp[blockEnum.BOTTOM][rowElms[6]];
                        })();

                        //-- back
                        (function () {
                            //-- dibalik jika inisiator col = 7 maka rowElms start = 0
                            var block = data[blockEnum.BACK];
                            var colReverse = hnm.cubicArray.getBackSideIndex(col);
                            var rowElmsReverse = hnm.cubicArray.getRowElements(colReverse);

                            block[rowElmsReverse[7]] = temp[blockEnum.BOTTOM][rowElms[7]];
                            block[rowElmsReverse[6]] = temp[blockEnum.BACK][rowElmsReverse[7]];
                            block[rowElmsReverse[5]] = temp[blockEnum.BACK][rowElmsReverse[6]];
                            block[rowElmsReverse[4]] = temp[blockEnum.BACK][rowElmsReverse[5]];
                            block[rowElmsReverse[3]] = temp[blockEnum.BACK][rowElmsReverse[4]];
                            block[rowElmsReverse[2]] = temp[blockEnum.BACK][rowElmsReverse[3]];
                            block[rowElmsReverse[1]] = temp[blockEnum.BACK][rowElmsReverse[2]];
                            block[rowElmsReverse[0]] = temp[blockEnum.BACK][rowElmsReverse[1]];
                        })();

                        //-- top
                        (function () {
                            var block = data[blockEnum.TOP];
                            var colReverse = hnm.cubicArray.getBackSideIndex(col);
                            var rowElmsReverse = hnm.cubicArray.getRowElements(colReverse);
                            //console.log(rowElmsReverse);
                            block[rowElms[0]] = temp[blockEnum.BACK][rowElmsReverse[0]];
                            block[rowElms[1]] = temp[blockEnum.TOP][rowElms[0]];
                            block[rowElms[2]] = temp[blockEnum.TOP][rowElms[1]];
                            block[rowElms[3]] = temp[blockEnum.TOP][rowElms[2]];
                            block[rowElms[4]] = temp[blockEnum.TOP][rowElms[3]];
                            block[rowElms[5]] = temp[blockEnum.TOP][rowElms[4]];
                            block[rowElms[6]] = temp[blockEnum.TOP][rowElms[5]];
                            block[rowElms[7]] = temp[blockEnum.TOP][rowElms[6]];
                        })();

                        hnm.cubicArray.renderRubik();
                        hnm.move.increase('down', col);

                    };
                    swipe.up = function (idx) {
                        var col = hnm.cubicArray.getColNum(idx);
                        var rowElms = hnm.cubicArray.getRowElements(col);
                        var temp = $w.clone(hnm.cubicArray.data);
                        var data = hnm.cubicArray.data;

                        //-- front
                        (function () {
                            var block = data[blockEnum.FRONT];
                            block[rowElms[0]] = temp[blockEnum.FRONT][rowElms[1]];
                            block[rowElms[1]] = temp[blockEnum.FRONT][rowElms[2]];
                            block[rowElms[2]] = temp[blockEnum.FRONT][rowElms[3]];
                            block[rowElms[3]] = temp[blockEnum.FRONT][rowElms[4]];
                            block[rowElms[4]] = temp[blockEnum.FRONT][rowElms[5]];
                            block[rowElms[5]] = temp[blockEnum.FRONT][rowElms[6]];
                            block[rowElms[6]] = temp[blockEnum.FRONT][rowElms[7]];
                            block[rowElms[7]] = temp[blockEnum.BOTTOM][rowElms[0]];
                        })();

                        //-- bottom
                        (function () {
                            var block = data[blockEnum.BOTTOM];
                            var colReverse = hnm.cubicArray.getBackSideIndex(col);
                            var rowElmsReverse = hnm.cubicArray.getRowElements(colReverse);

                            //console.log(rowElms[7], rowElmsReverse[7]);

                            block[rowElms[0]] = temp[blockEnum.BOTTOM][rowElms[1]];
                            block[rowElms[1]] = temp[blockEnum.BOTTOM][rowElms[2]];
                            block[rowElms[2]] = temp[blockEnum.BOTTOM][rowElms[3]];
                            block[rowElms[3]] = temp[blockEnum.BOTTOM][rowElms[4]];
                            block[rowElms[4]] = temp[blockEnum.BOTTOM][rowElms[5]];
                            block[rowElms[5]] = temp[blockEnum.BOTTOM][rowElms[6]];
                            block[rowElms[6]] = temp[blockEnum.BOTTOM][rowElms[7]];
                            block[rowElms[7]] = temp[blockEnum.BACK][rowElmsReverse[7]];
                        })();

                        //-- back
                        (function () {
                            var block = data[blockEnum.BACK];
                            var colReverse = hnm.cubicArray.getBackSideIndex(col);
                            var rowElmsReverse = hnm.cubicArray.getRowElements(colReverse);

                            //console.log(colReverse, rowElmsReverse, rowElms[0]);

                            block[rowElmsReverse[0]] = temp[blockEnum.TOP][rowElms[0]];
                            block[rowElmsReverse[1]] = temp[blockEnum.BACK][rowElmsReverse[0]];
                            block[rowElmsReverse[2]] = temp[blockEnum.BACK][rowElmsReverse[1]];
                            block[rowElmsReverse[3]] = temp[blockEnum.BACK][rowElmsReverse[2]];
                            block[rowElmsReverse[4]] = temp[blockEnum.BACK][rowElmsReverse[3]];
                            block[rowElmsReverse[5]] = temp[blockEnum.BACK][rowElmsReverse[4]];
                            block[rowElmsReverse[6]] = temp[blockEnum.BACK][rowElmsReverse[5]];
                            block[rowElmsReverse[7]] = temp[blockEnum.BACK][rowElmsReverse[6]];
                        })();

                        //-- top
                        (function () {
                            var block = data[blockEnum.TOP];
                            block[rowElms[0]] = temp[blockEnum.TOP][rowElms[1]];
                            block[rowElms[1]] = temp[blockEnum.TOP][rowElms[2]];
                            block[rowElms[2]] = temp[blockEnum.TOP][rowElms[3]];
                            block[rowElms[3]] = temp[blockEnum.TOP][rowElms[4]];
                            block[rowElms[4]] = temp[blockEnum.TOP][rowElms[5]];
                            block[rowElms[5]] = temp[blockEnum.TOP][rowElms[6]];
                            block[rowElms[6]] = temp[blockEnum.TOP][rowElms[7]];
                            block[rowElms[7]] = temp[blockEnum.FRONT][rowElms[0]];
                        })();

                        hnm.cubicArray.renderRubik();
                        hnm.move.increase('up', col);
                    };
                    swipe.right = function (idx) {
                        var row = hnm.cubicArray.getRowNum(idx);
                        var colElms = hnm.cubicArray.getColElements(row);
                        var temp = $w.clone(hnm.cubicArray.data);
                        var data = hnm.cubicArray.data;

                        //-- front
                        (function () {
                            var block = data[blockEnum.FRONT];

                            block[colElms[0]] = temp[blockEnum.LEFT][colElms[7]];
                            block[colElms[1]] = temp[blockEnum.FRONT][colElms[0]];
                            block[colElms[2]] = temp[blockEnum.FRONT][colElms[1]];
                            block[colElms[3]] = temp[blockEnum.FRONT][colElms[2]];
                            block[colElms[4]] = temp[blockEnum.FRONT][colElms[3]];
                            block[colElms[5]] = temp[blockEnum.FRONT][colElms[4]];
                            block[colElms[6]] = temp[blockEnum.FRONT][colElms[5]];
                            block[colElms[7]] = temp[blockEnum.FRONT][colElms[6]];
                        })();

                        //-- RIGHT
                        (function () {
                            var block = data[blockEnum.RIGHT];
                            block[colElms[0]] = temp[blockEnum.FRONT][colElms[7]];
                            block[colElms[1]] = temp[blockEnum.RIGHT][colElms[0]];
                            block[colElms[2]] = temp[blockEnum.RIGHT][colElms[1]];
                            block[colElms[3]] = temp[blockEnum.RIGHT][colElms[2]];
                            block[colElms[4]] = temp[blockEnum.RIGHT][colElms[3]];
                            block[colElms[5]] = temp[blockEnum.RIGHT][colElms[4]];
                            block[colElms[6]] = temp[blockEnum.RIGHT][colElms[5]];
                            block[colElms[7]] = temp[blockEnum.RIGHT][colElms[6]];
                        })();

                        //-- BACK
                        (function () {
                            var block = data[blockEnum.BACK];
                            //console.log(colElms[0], colElms[7]);  
                            block[colElms[0]] = temp[blockEnum.RIGHT][colElms[7]];
                            block[colElms[1]] = temp[blockEnum.BACK][colElms[0]];
                            block[colElms[2]] = temp[blockEnum.BACK][colElms[1]];
                            block[colElms[3]] = temp[blockEnum.BACK][colElms[2]];
                            block[colElms[4]] = temp[blockEnum.BACK][colElms[3]];
                            block[colElms[5]] = temp[blockEnum.BACK][colElms[4]];
                            block[colElms[6]] = temp[blockEnum.BACK][colElms[5]];
                            block[colElms[7]] = temp[blockEnum.BACK][colElms[6]];
                        })();

                        //-- LEFT
                        (function () {
                            var block = data[blockEnum.LEFT];

                            block[colElms[0]] = temp[blockEnum.BACK][colElms[7]];
                            block[colElms[1]] = temp[blockEnum.LEFT][colElms[0]];
                            block[colElms[2]] = temp[blockEnum.LEFT][colElms[1]];
                            block[colElms[3]] = temp[blockEnum.LEFT][colElms[2]];
                            block[colElms[4]] = temp[blockEnum.LEFT][colElms[3]];
                            block[colElms[5]] = temp[blockEnum.LEFT][colElms[4]];
                            block[colElms[6]] = temp[blockEnum.LEFT][colElms[5]];
                            block[colElms[7]] = temp[blockEnum.LEFT][colElms[6]];
                        })();

                        hnm.cubicArray.renderRubik();
                        hnm.move.increase('right', row);
                    };
                    swipe.left = function (idx) {
                        var row = hnm.cubicArray.getRowNum(idx);
                        var colElms = hnm.cubicArray.getColElements(row);
                        var temp = $w.clone(hnm.cubicArray.data);
                        var data = hnm.cubicArray.data;

                        //-- front
                        (function () {
                            var block = data[blockEnum.FRONT];
                            block[colElms[0]] = temp[blockEnum.FRONT][colElms[1]];
                            block[colElms[1]] = temp[blockEnum.FRONT][colElms[2]];
                            block[colElms[2]] = temp[blockEnum.FRONT][colElms[3]];
                            block[colElms[3]] = temp[blockEnum.FRONT][colElms[4]];
                            block[colElms[4]] = temp[blockEnum.FRONT][colElms[5]];
                            block[colElms[5]] = temp[blockEnum.FRONT][colElms[6]];
                            block[colElms[6]] = temp[blockEnum.FRONT][colElms[7]];
                            block[colElms[7]] = temp[blockEnum.RIGHT][colElms[0]];
                        })();

                        //-- RIGHT
                        (function () {
                            var block = data[blockEnum.RIGHT];
                            block[colElms[0]] = temp[blockEnum.RIGHT][colElms[1]];
                            block[colElms[1]] = temp[blockEnum.RIGHT][colElms[2]];
                            block[colElms[2]] = temp[blockEnum.RIGHT][colElms[3]];
                            block[colElms[3]] = temp[blockEnum.RIGHT][colElms[4]];
                            block[colElms[4]] = temp[blockEnum.RIGHT][colElms[5]];
                            block[colElms[5]] = temp[blockEnum.RIGHT][colElms[6]];
                            block[colElms[6]] = temp[blockEnum.RIGHT][colElms[7]];
                            block[colElms[7]] = temp[blockEnum.BACK][colElms[0]];
                        })();

                        //-- BACK
                        (function () {
                            var block = data[blockEnum.BACK];
                            block[colElms[0]] = temp[blockEnum.BACK][colElms[1]];
                            block[colElms[1]] = temp[blockEnum.BACK][colElms[2]];
                            block[colElms[2]] = temp[blockEnum.BACK][colElms[3]];
                            block[colElms[3]] = temp[blockEnum.BACK][colElms[4]];
                            block[colElms[4]] = temp[blockEnum.BACK][colElms[5]];
                            block[colElms[5]] = temp[blockEnum.BACK][colElms[6]];
                            block[colElms[6]] = temp[blockEnum.BACK][colElms[7]];
                            block[colElms[7]] = temp[blockEnum.LEFT][colElms[0]];
                        })();

                        //-- LEFT
                        (function () {
                            var block = data[blockEnum.LEFT];
                            block[colElms[0]] = temp[blockEnum.LEFT][colElms[1]];
                            block[colElms[1]] = temp[blockEnum.LEFT][colElms[2]];
                            block[colElms[2]] = temp[blockEnum.LEFT][colElms[3]];
                            block[colElms[3]] = temp[blockEnum.LEFT][colElms[4]];
                            block[colElms[4]] = temp[blockEnum.LEFT][colElms[5]];
                            block[colElms[5]] = temp[blockEnum.LEFT][colElms[6]];
                            block[colElms[6]] = temp[blockEnum.LEFT][colElms[7]];
                            block[colElms[7]] = temp[blockEnum.FRONT][colElms[0]];
                        })();

                        hnm.cubicArray.renderRubik();
                        hnm.move.increase('left', row);
                    };
                    return swipe;
                })();

                interac.onTouchStart = function (interactionData) {
                    if (!hnm.move.icm) {
                        return;
                    }
                    self.initialPoint = interactionData.data.getLocalPosition(self.parent);
                };
                interac.onTouchEnd = function (interactionData) {

                    if (!hnm.move.icm || hnm.move.value <= 0) {

                        mynoty.show("No move left, to end this session click I'm Done");
                        //pulse = pixiCharm.pulse(containerList.imdone, 40, 0.6);
                        $w.setTimeout(function () {
                            //pulse.playing = false;
                            //containerList.imdone.alpha = 1;
                            mynoty.close();
                        }, 4000);
                        return;
                    }
                    if (!hnm.move.icm) {
                        return;
                    }

                    self.finalPoint = interactionData.data.getLocalPosition(self.parent);

                    if (!self.finalPoint || !self.initialPoint) {
                        return;
                    }

                    var xAbs = Math.abs(self.initialPoint.x - self.finalPoint.x);
                    var yAbs = Math.abs(self.initialPoint.y - self.finalPoint.y);
                    var block = matchInteraction.getBlockProp(self.finalPoint);


                    if (xAbs > 112 || yAbs > 112) {
                        if (xAbs > yAbs) {
                            if (self.finalPoint.x < self.initialPoint.x) {
                                //console.info("swap left");
                                swipeMode.left(block.idx);
                            } else {
                                //console.info("swap right");
                                swipeMode.right(block.idx);
                            }
                        } else {
                            if (self.finalPoint.y < self.initialPoint.y) {
                                //console.info("swap up");
                                swipeMode.up(block.idx);
                            } else {
                                //console.info("swap down");
                                swipeMode.down(block.idx);
                            }
                        }
                        $w.GameSound('move');
                    }
                };

                return interac;
            })();

            self.interactive = true;
            self.tap = function (interaction) {

                if (hnm.helper.highlight > 0) {
                    var wrubik = containerList.rubik.children[0];
                    var coord = interaction.data.getLocalPosition(wrubik);
                    var blockProp = matchInteraction.getBlockProp(coord);
                    hnm.helper.callback(blockProp);
                } else {
                    matchInteraction.noop(interaction);
                }


            };
            //self.click = matchInteraction.noop;
            self.touchmove = function (interaction) {
                if (hnm.helper.highlight > 0) {

                } else {
                    matchInteraction.move(interaction);
                }

            };
            self.touchstart = function (interaction) {
                if (hnm.helper.highlight > 0) {

                } else {
                    if (self.isHolding || hnm.move.locked) {
                        matchInteraction.onstart(interaction);
                    } else {
                        moveblockInteraction.onTouchStart(interaction);
                    }
                }

            };
            self.touchendoutside = function () {
                if (hnm.helper.highlight > 0) {

                } else {
                    //console.log(self.matchBlocks);
                    matchInteraction.resetMatch();
                }
            };
            self.touchend = function (interaction) {

                if (hnm.helper.highlight > 0) {
                    return;
                }

                if (self.isHolding || hnm.move.locked) {
                    matchInteraction.onEndSelected(interaction);
                } else {
                    moveblockInteraction.onTouchEnd(interaction);
                    matchInteraction.resetMatch();
                }
            };

            self.selectedCid = null;
            self.doubletap_distance = 300;
            self.isHolding = false;
            self.matchBlocks = [];
            self.initialPoint = null;
            self.finalPoint = null;

            return self;
        }

        hnm.rubikInteraction = rubikInteraction;
    })(hnm);

    function MainScene() {
        var res = $w.PIXI.loader.resources;
        var container = (function () {
            var c = new $w.PIXI.Container();
            var bg = (function () {
                var spr = new $w.PIXI.Sprite(res.world.texture);

                return spr;
            })();
            c.addChild(bg);
            return c;
        })();
        var row1 = (function () {
            var cont = new $w.PIXI.Container();
            var imdone = (function () {
                var spr = new $w.PIXI.Sprite(res.btn_imdone.texture);
                spr.position.x = 35;
                spr.clickable(controller.imdone);
                return spr;
            })();
            var kolomSaldo = (function () {
                var conta = new $w.PIXI.Container();
                var diamond = (function () {
                    var spr = new $w.PIXI.Sprite(res.wrapper_diamond.texture);
                    var text = new $w.PIXI.Text(32,
                            {font: 'bold 30px ' + hnm.fontName, fill: '#663009', align: 'center'});
                    text.position.x = 30 + ((108 - text.width) / 2);
                    text.position.y = (spr.height - text.height) / 2;

                    spr.addChild(text);

                    //-- inject container list
                    containerList.saldo.diamond = spr;

                    return spr;
                })();
                var coin = (function (sibling) {
                    var spr = new $w.PIXI.Sprite(res.wrapper_coin.texture);
                    var text = new $w.PIXI.Text(70,
                            {font: 'bold 30px ' + hnm.fontName, fill: '#663009', align: 'center'});
                    text.position.x = 30 + ((108 - text.width) / 2);
                    text.position.y = (spr.height - text.height) / 2;
                    spr.position.x = sibling.position.x + sibling.width + 20;
                    spr.addChild(text);

                    //-- inject container list
                    containerList.saldo.coin = spr;

                    return spr;
                })(diamond);

                conta.addChild(diamond);
                conta.addChild(coin);

                conta.position.x = 1080 - (conta.width + 35);

                return conta;
            })();
            var energy = (function () {
                var contain = new $w.PIXI.Container();
                var tenergi = 3;
                for (var i = 0; i < 5; i++) {
                    var texture = (i < tenergi) ? res.energy_fill.texture : res.energy_empty.texture;
                    var spr = new $w.PIXI.Sprite(texture);
                    spr.position.x = i * (spr.width + 10);
                    contain.addChild(spr);
                }

                //-- inject container list
                containerList.saldo.energy = contain;

                var xx = imdone.position.x + imdone.width;
                contain.position.x = xx + 35;
                return contain;
            })();

            //-- inject container list
            containerList.imdone = imdone;

            cont.addChild(kolomSaldo);
            cont.addChild(energy);
            cont.addChild(imdone);
            cont.position.y = 40;

            controller.RenderSaldo();

            return cont;
        })();
        var row2 = (function () {
            var cont = new $w.PIXI.Container();
            var leftcol = (function () {
                var conta = new $w.PIXI.Container();
                var col1 = (function () {
                    var helper = $w.GameApp.Models.Helper.getById(1);
                    var cnt = new $w.PIXI.Container();
                    var icon = (function () {
                        var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                        spr.clickable(function () {
                            PopupModul.openPopupHelper(1);
                        });
                        spr.position.x = 43;
                        spr.position.y = 219;
                        return spr;
                    })();
                    var badge = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res.icon_badgehelp.texture);
                        var text = new $w.PIXI.Text(32,
                                {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = (spr.width - text.width) / 2;
                        text.position.y = (spr.height - text.height) / 2;

                        spr.position.x = parent.position.x - (spr.width / 2);
                        spr.position.y = parent.position.y - (spr.height / 2);

                        spr.addChild(text);
                        return spr;
                    })(icon);
                    var btnbuy = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.btn_buyhelp.texture);

                        spr.clickable(function () {
                            $w.GameApp.Controller.purchaseHelper(helper.id);
                        });
                        spr.position.x = sibling.position.x + ((sibling.width - spr.width) / 2);
                        spr.position.y = sibling.position.y + sibling.height + 25;

                        return spr;
                    })(icon);
                    var disableIcon = (function () {
                        var spr = new $w.PIXI.Sprite(res.icon_help_disable.texture);

                        spr.position.x = icon.position.x;
                        spr.position.y = icon.position.y;

                        spr.interactive = true;
                        spr.visible = false;

                        //-- inject container list
                        containerList.switchableIcons.doublescore = spr;

                        return spr;
                    })();

                    //-- inject container list
                    badge.helperId = Number(helper.id);
                    icon.helperId = Number(helper.id);
                    containerList.helperList.push(icon);
                    containerList.helperBadge.push(badge);

                    cnt.addChild(icon);
                    cnt.addChild(disableIcon);
                    cnt.addChild(badge);
                    cnt.addChild(btnbuy);
                    return cnt;
                })();
                var col2 = (function () {
                    var helper = $w.GameApp.Models.Helper.getById(2);
                    var cnt = new $w.PIXI.Container();
                    var icon = (function () {
                        var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                        spr.clickable(function () {
                            PopupModul.openPopupHelper(2);
                        });
                        spr.position.x = 170;
                        spr.position.y = 219;
                        return spr;
                    })();
                    var badge = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res.icon_badgehelp.texture);
                        var text = new $w.PIXI.Text(32,
                                {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = (spr.width - text.width) / 2;
                        text.position.y = (spr.height - text.height) / 2;

                        spr.position.x = parent.position.x - (spr.width / 2);
                        spr.position.y = parent.position.y - (spr.height / 2);

                        spr.addChild(text);
                        return spr;
                    })(icon);
                    var btnbuy = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.btn_buyhelp.texture);

                        spr.clickable(function () {
                            $w.GameApp.Controller.purchaseHelper(helper.id);
                        });
                        spr.position.x = sibling.position.x + ((sibling.width - spr.width) / 2);
                        spr.position.y = sibling.position.y + sibling.height + 25;

                        return spr;
                    })(icon);
                    var disableIcon = (function () {
                        var spr = new $w.PIXI.Sprite(res.icon_help_disable.texture);

                        spr.position.x = icon.position.x;
                        spr.position.y = icon.position.y;

                        spr.interactive = true;
                        spr.visible = false;

                        //-- inject container list
                        containerList.switchableIcons.eliminatechar = spr;

                        return spr;
                    })();

                    //-- inject container list
                    badge.helperId = Number(helper.id);
                    icon.helperId = Number(helper.id);
                    containerList.helperList.push(icon);
                    containerList.helperBadge.push(badge);

                    cnt.addChild(icon);
                    cnt.addChild(disableIcon);
                    cnt.addChild(badge);
                    cnt.addChild(btnbuy);
                    return cnt;
                })();
                var col3 = (function () {
                    var helper = $w.GameApp.Models.Helper.getById(3);
                    var cnt = new $w.PIXI.Container();
                    var icon = (function () {
                        var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                        spr.clickable(function () {
                            PopupModul.openPopupHelper(3);
                        });
                        spr.position.x = 295;
                        spr.position.y = 219;
                        return spr;
                    })();
                    var badge = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res.icon_badgehelp.texture);
                        var text = new $w.PIXI.Text(0,
                                {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = (spr.width - text.width) / 2;
                        text.position.y = (spr.height - text.height) / 2;

                        spr.position.x = parent.position.x - (spr.width / 2);
                        spr.position.y = parent.position.y - (spr.height / 2);

                        spr.addChild(text);
                        return spr;
                    })(icon);
                    var btnbuy = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.btn_buyhelp.texture);

                        spr.clickable(function () {
                            $w.GameApp.Controller.purchaseHelper(helper.id);
                        });
                        spr.position.x = sibling.position.x + ((sibling.width - spr.width) / 2);
                        spr.position.y = sibling.position.y + sibling.height + 25;

                        return spr;
                    })(icon);

                    //-- inject container list
                    badge.helperId = Number(helper.id);
                    icon.helperId = Number(helper.id);
                    containerList.helperList.push(icon);
                    containerList.helperBadge.push(badge);

                    cnt.addChild(icon);
                    cnt.addChild(badge);
                    cnt.addChild(btnbuy);
                    return cnt;
                })();

                conta.addChild(col1);
                conta.addChild(col2);
                conta.addChild(col3);

                return conta;
            })();
            var midcol = (function () {
                var conta = new $w.PIXI.Container();
                var bg = (function () {
                    var spr = new $w.PIXI.Sprite(res.wrapper_move.texture);
                    spr.position.x = 427;
                    spr.position.y = 183;
                    return spr;
                })();
                var bplus = (function () {
                    var spr = new $w.PIXI.Sprite(res.btn_buymove.texture);
                    spr.position.x = 507;
                    spr.position.y = 151;

                    spr.clickable(function () {
                        $w.GameApp.Controller.purchaseMove();
                    });
                    return spr;
                })();
                var textJumlah = (function (parent) {
                    var moveLeft = 30;
                    var text = new $w.PIXI.Text(moveLeft,
                            {font: 'bold 40px ' + hnm.fontName, fill: '#fff', align: 'center'});
                    text.position.x = (parent.width - text.width) / 2;
                    // text.position.y = 70;
                    //text.position.y = 110;
                    return text;
                })(bg);
                var textMove = (function (parent) {
                    var text = new $w.PIXI.Text('MOVES',
                            {font: 'bold 40px ' + hnm.fontName, fill: '#fff', align: 'center'});
                    text.position.y = 110;
                    text.position.x = (parent.width - text.width) / 2;
                    return text;
                })(bg);
                var moveWrapper = (function (child) {
                    var wrap = new $w.PIXI.Container();
                    wrap.position.y = 70;
                    wrap.addChild(child);
                    return wrap;
                })(textJumlah);
                var bgLock = (function () {
                    var spr = new $w.PIXI.Sprite(res.wrapper_move_locked.texture);
                    spr.position.x = 427;
                    spr.position.y = 183;

                    var text1 = (function (parent) {
                        var text = new $w.PIXI.Text('LOCKED\nMOVE',
                                {font: 'bold 40px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.y = 70;
                        text.position.x = (parent.width - text.width) / 2;
                        return text;
                    })(bg);

                    spr.addChild(text1);
                    spr.visible = false;

                    pixiCharm.pulse(spr, 40, 0.6);
                    return spr;
                })();
                var btngoldenhelper = (function () {
                    var spr = new $w.PIXI.Sprite(res.btn_ghelper.texture);

                    spr.position.x = 426;
                    spr.position.y = 335;

                    spr.visible = false;
                    spr.clickable(function () {
                        $w.GameApp.Models.Main.goldenBonus(function () {
                            hnm.helper.renderGoldenBonus();
                            hnm.move.bind();
                            hnm.move.render();
                        });
                    });
                    return spr;
                })();
                var btnMoveTerkunci = (function () {
                    var spr = new $w.PIXI.Sprite(res.move_terkunci.texture);

                    spr.position.x = 580;
                    spr.position.y = 335;

                    spr.visible = false;
                    
                    return spr;
                })();
                var btnMoveTerbuka = (function () {
                    var spr = new $w.PIXI.Sprite(res.move_terbuka.texture);

                    spr.position.x = 580;
                    spr.position.y = 335;

                    spr.visible = true;
                    
                    return spr;
                })();

                var timer;
                var bukaMove = function () {
                    bg.visible = true;
                    bgLock.visible = hnm.move.locked = false;
                    mynoty.close();
                    btnMoveTerkunci.visible = false;
                    btnMoveTerbuka.visible = true;
                };
                var kunciMove = function () {
                    bg.visible = false;
                    bgLock.visible = hnm.move.locked = true;
                    mynoty.show('Tap again to unlock move.');
                    timer = $w.setTimeout(function () {
                        mynoty.close();
                    }, 2000);
                    btnMoveTerkunci.visible = true;
                    btnMoveTerbuka.visible = false;
                };
                
                bg.clickable(kunciMove);
                bgLock.clickable(bukaMove);
                btnMoveTerbuka.clickable(kunciMove);
                btnMoveTerkunci.clickable(bukaMove);
                
                bg.addChild(moveWrapper);
                bg.addChild(textMove);

                conta.addChild(bg);
                conta.addChild(bgLock);
                conta.addChild(bplus);
                conta.addChild(btngoldenhelper);
                conta.addChild(btnMoveTerkunci);
                conta.addChild(btnMoveTerbuka);

                //conta.addChild(lockIcon);

                //-- inject containerlist
                containerList.moveLeft = moveWrapper;
                hnm.move.render();
                containerList.goldenhelper = btngoldenhelper;

                return conta;
            })();
            var rightcol = (function () {
                var conta = new $w.PIXI.Container();
                var col1 = (function () {
                    var helper = $w.GameApp.Models.Helper.getById(4);
                    var cnt = new $w.PIXI.Container();
                    var icon = (function () {
                        var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                        spr.clickable(function () {
                            PopupModul.openPopupHelper(4);
                        });
                        spr.position.x = 675;
                        spr.position.y = 219;
                        return spr;
                    })();
                    var badge = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res.icon_badgehelp.texture);
                        var text = new $w.PIXI.Text(32,
                                {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = (spr.width - text.width) / 2;
                        text.position.y = (spr.height - text.height) / 2;

                        spr.position.x = (parent.position.x + parent.width) - (spr.width / 2);
                        spr.position.y = parent.position.y - (spr.height / 2);

                        spr.addChild(text);
                        return spr;
                    })(icon);
                    var btnbuy = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.btn_buyhelp.texture);

                        spr.clickable(function () {
                            $w.GameApp.Controller.purchaseHelper(helper.id);
                        });
                        spr.position.x = sibling.position.x + ((sibling.width - spr.width) / 2);
                        spr.position.y = sibling.position.y + sibling.height + 25;

                        return spr;
                    })(icon);

                    //-- inject container list
                    badge.helperId = Number(helper.id);
                    icon.helperId = Number(helper.id);
                    containerList.helperList.push(icon);
                    containerList.helperBadge.push(badge);

                    cnt.addChild(icon);
                    cnt.addChild(badge);
                    cnt.addChild(btnbuy);
                    return cnt;
                })();
                var col2 = (function () {
                    var helper = $w.GameApp.Models.Helper.getById(5);
                    var cnt = new $w.PIXI.Container();
                    var icon = (function () {
                        var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                        spr.clickable(function () {
                            PopupModul.openPopupHelper(5);
                        });
                        spr.position.x = 800;
                        spr.position.y = 219;
                        return spr;
                    })();
                    var badge = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res.icon_badgehelp.texture);
                        var text = new $w.PIXI.Text(32,
                                {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = (spr.width - text.width) / 2;
                        text.position.y = (spr.height - text.height) / 2;

                        spr.position.x = (parent.position.x + parent.width) - (spr.width / 2);
                        spr.position.y = parent.position.y - (spr.height / 2);

                        spr.addChild(text);
                        return spr;
                    })(icon);
                    var btnbuy = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.btn_buyhelp.texture);

                        spr.clickable(function () {
                            $w.GameApp.Controller.purchaseHelper(helper.id);
                        });
                        spr.position.x = sibling.position.x + ((sibling.width - spr.width) / 2);
                        spr.position.y = sibling.position.y + sibling.height + 25;

                        return spr;
                    })(icon);

                    //-- inject container list
                    badge.helperId = Number(helper.id);
                    icon.helperId = Number(helper.id);
                    containerList.helperList.push(icon);
                    containerList.helperBadge.push(badge);

                    cnt.addChild(icon);
                    cnt.addChild(badge);
                    cnt.addChild(btnbuy);
                    return cnt;
                })();
                var col3 = (function () {
                    var helper = $w.GameApp.Models.Helper.getById(6);
                    var cnt = new $w.PIXI.Container();
                    var icon = (function () {
                        var spr = new $w.PIXI.Sprite(res['icon_help_' + helper.id].texture);
                        spr.clickable(function () {
                            PopupModul.openPopupHelper(6);
                        });
                        spr.position.x = 923;
                        spr.position.y = 219;
                        return spr;
                    })();
                    var badge = (function (parent) {
                        var spr = new $w.PIXI.Sprite(res.icon_badgehelp.texture);
                        var text = new $w.PIXI.Text(32,
                                {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});
                        text.position.x = (spr.width - text.width) / 2;
                        text.position.y = (spr.height - text.height) / 2;

                        spr.position.x = (parent.position.x + parent.width) - (spr.width / 2);
                        spr.position.y = parent.position.y - (spr.height / 2);

                        spr.addChild(text);
                        return spr;
                    })(icon);
                    var btnbuy = (function (sibling) {
                        var spr = new $w.PIXI.Sprite(res.btn_buyhelp.texture);

                        spr.clickable(function () {
                            $w.GameApp.Controller.purchaseHelper(helper.id);
                        });
                        spr.position.x = sibling.position.x + ((sibling.width - spr.width) / 2);
                        spr.position.y = sibling.position.y + sibling.height + 25;

                        return spr;
                    })(icon);

                    //-- inject container list
                    badge.helperId = Number(helper.id);
                    icon.helperId = Number(helper.id);
                    containerList.helperList.push(icon);
                    containerList.helperBadge.push(badge);

                    cnt.addChild(icon);
                    cnt.addChild(badge);
                    cnt.addChild(btnbuy);
                    return cnt;
                })();

                conta.addChild(col1);
                conta.addChild(col2);
                conta.addChild(col3);
                return conta;
            })();

            cont.addChild(leftcol);
            cont.addChild(midcol);
            cont.addChild(rightcol);

            //-- inject containerlist
            containerList.actionPanel = cont;

            return cont;
        })();
        var cube = (function () {
            var bg = (function () {
                var spr = new $w.PIXI.Sprite(res.bgcube.texture);
                spr.position.y = 470;
                spr.position.x = (1080 - spr.width) / 2;
                return spr;
            })();
            var zcontainer = new $w.PIXI.Container();

            zcontainer.width = bg.width;
            zcontainer.height = bg.height;

            //zcontainer.position.y = 470;
            //zcontainer.position.x = (1080 - bg.width) / 2;

            bg.addChild(zcontainer);
            bg.visible = false;

            //-- inject containerList
            containerList.rubik = zcontainer;

            return bg;
        })();
        var wrapperCube = (function (sibling) {
            var spr = new $w.PIXI.Sprite(res.bgcube.texture);
            spr.width = 112 * 8;
            spr.height = 112 * 8;

            //spr.position.x = sibling.position.x + 7;
            //spr.position.y = sibling.position.y + 7;

            spr.alpha = 0;
            //spr.rubikInteraction();
            spr.name = 'touchpad';
            hnm.rubikInteraction(spr);

            var properlayer = new $w.PIXI.Container();
            properlayer.width = spr.width;
            properlayer.height = spr.height;
            properlayer.name = 'layer';

            var layerAnim = new $w.PIXI.Container();
            var cont = new $w.PIXI.Container();
            var properText = new $w.PIXI.Container();

            cont.addChild(spr);
            cont.addChild(properlayer);
            cont.addChild(layerAnim);
            cont.addChild(properText);

            containerList.layerAnim = layerAnim;
            containerList.properText = properText;

            cont.width = spr.width;
            cont.height = spr.height;
            cont.position.x = sibling.position.x + 7;
            cont.position.y = sibling.position.y + 7;

            return cont;
        })(cube);
        var rowScore = (function () {
            var row = new $w.PIXI.Container();
            var scorePositions = [
                {x: 50, y: 1707},
                {x: 236, y: 1674},
                {x: 415, y: 1657},
                {x: 600, y: 1657},
                {x: 765, y: 1674},
                {x: 943, y: 1707}
            ];

            for (var i = 0; i < scorePositions.length; i++) {
                var boxscore = (function () {
                    var cid = hnm.Data.scores[i].cid;
                    var spr = new $w.PIXI.Sprite(res['sc_' + cid].texture);

                    spr.position.x = scorePositions[i].x;
                    spr.position.y = scorePositions[i].y;

                    spr.cid = cid;
                    spr.class = 'iconchar';

                    return spr;
                })();

                row.addChild(boxscore);
            }

            //-- inject container list
            containerList.score = row;

            scoring.renderScore();

            return row;
        })();
        var btnScore = (function () {
            var cont1 = new $w.PIXI.Container();
            var graphics = new $w.PIXI.Graphics();
            var onclick = function () {
                PopupModul.openPopupExchange(function () {});
            };
            // set a fill and a line style again and draw a rectangle
            graphics.lineStyle(2, 0x0000FF, 1);
            graphics.beginFill(0xFF700B, 1);
            graphics.drawRect(0, 0, 185, 55);

            cont1.addChild(graphics);
            cont1.position.x = 445;
            cont1.position.y = 1860;
            cont1.alpha = 0;
            cont1.interactive = true;

            cont1.tap = onclick;
            cont1.click = onclick;

            return cont1;
        })();

        container.addChild(row1);
        container.addChild(cube);
        container.addChild(wrapperCube);
        container.addChild(row2);
        container.addChild(rowScore);
        container.addChild(btnScore);

        //hnm.cubicArray.renderRubik();
        hnm.helper.renderBadge();

        return container;
    }

    /**
     * scale - akhir dari background/renderer sesuai layar
     */
    hnm.scale = $w.devicePixelRatio;

    hnm.Data = {
        chars: {common: [3, 5, 7, 10, 12], special: 6},
        scores: [
            {cid: 3, total: 0, cname: "THOROD"}, {cid: 5, total: 0, cname: "EOS"}, {cid: 7, total: 0, cname: "STARKAD"},
            {cid: 10, total: 0, cname: "GNUPI"}, {cid: 12, total: 0, cname: "ORODOCUS"}, {cid: 6, total: 0, cname: "KAYERITH"}
        ]
    };
    hnm.stats = {moveLeft: 30};
    hnm.fontName = 'OpenSans';
    hnm.initRenderer = function () {
        var scale = hnm.scale;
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

        hnm.scale = scale;
    };
    hnm.initializeAssets = function () {
        var assets = [];
        var initFont = function (callback) {
            $w.WebFontConfig = {
                custom: {
                    families: ['OpenSans'],
                    urls: ['hatchnmatch/assets/OpenSans/styles.css']
                }, active: function () {
                    callback();
                }
            };
            // include the web-font loader script1
            /* jshint ignore:start */
            (function () {
                var wf = document.createElement('script');
                //wf.src = ('https:' === document.location.protocol ? 'https' : 'http') + '://ajax.googleapis.com/ajax/libs/webfont/1/webfont.js';
                wf.src = 'asset/js/webfontloader.js';
                wf.type = 'text/javascript';
                wf.async = 'true';
                var s = document.getElementsByTagName('script')[0];
                s.parentNode.insertBefore(wf, s);
            })();
            /* jshint ignore:end */
        };
        var afterHelperLoaded = function () {
            bindAssset();
            initFont(function () {
                $w.PIXI.loader.add(assets).load(hnm.createGame);
            });
        };

        //-- binding asset karna data char nunggu setelah dari server
        function bindAssset() {

            var worldAssetUrl = 'hatchnmatch/assets/bg.jpg';

            assets = [
                {name: 'anim_awesome', url: 'hatchnmatch/animations/awesome/skeleton.json'},
                {name: 'anim_fantastic', url: 'hatchnmatch/animations/fantastic/skeleton.json'},
                {name: 'anim_great', url: 'hatchnmatch/animations/great/skeleton.json'},
                {name: 'anim_spectacular', url: 'hatchnmatch/animations/spectacular/skeleton.json'},
                {name: "anim_matching", url: 'hatchnmatch/animations/matching/skeleton.json'}
            ];
            assets.push({name: 'world', url: worldAssetUrl});
            assets.push({name: 'boxcube_empty', url: 'hatchnmatch/assets/box-cube-empty.png'});
            assets.push({name: 'bgcube', url: 'hatchnmatch/assets/bg-cube.jpg'});
            assets.push({name: 'btn_buyhelp', url: 'hatchnmatch/assets/btn-buyhelp.png'});
            assets.push({name: 'btn_buymove', url: 'hatchnmatch/assets/btn-buymove.png'});
            assets.push({name: 'btn_ghelper', url: 'hatchnmatch/assets/btn-goldenhelper.png'});
            assets.push({name: 'btn_imdone', url: 'hatchnmatch/assets/btn-imdone.png'});

            assets.push({name: 'energy_empty', url: 'hatchnmatch/assets/energy-empty.png'});
            assets.push({name: 'energy_fill', url: 'hatchnmatch/assets/energy-fill.png'});
            assets.push({name: 'move_terkunci', url: 'hatchnmatch/assets/btn-padlock.png'});
            assets.push({name: 'move_terbuka', url: 'hatchnmatch/assets/btn-unlock.png'});

            assets.push({name: 'icon_help_disable', url: 'hatchnmatch/assets/icon-help-disable.png'});
            assets.push({name: 'icon_badgehelp', url: 'hatchnmatch/assets/icon-badge-help.png'});
            assets.push({name: 'icon_help_1', url: 'hatchnmatch/assets/icon-help-2xscore.png'});
            assets.push({name: 'icon_help_6', url: 'hatchnmatch/assets/icon-help-clearonecolor.png'});
            assets.push({name: 'icon_help_4', url: 'hatchnmatch/assets/icon-help-dynamite.png'});

            assets.push({name: 'icon_help_2', url: 'hatchnmatch/assets/icon-help-eliminatestarkad.png'});
            assets.push({name: 'icon_help_3', url: 'hatchnmatch/assets/icon-help-reset.png'});
            assets.push({name: 'icon_help_5', url: 'hatchnmatch/assets/icon-help-swap.png'});
            assets.push({name: 'icon_lock', url: 'hatchnmatch/assets/icon-lock.png'});

            assets.push({name: 'wrapper_diamond', url: 'hatchnmatch/assets/wrapper-diamond.png'});
            assets.push({name: 'wrapper_coin', url: 'hatchnmatch/assets/wrapper-coin.png'});
            assets.push({name: 'wrapper_move', url: 'hatchnmatch/assets/wrapper-move.png'});
            assets.push({name: 'wrapper_move_locked', url: 'hatchnmatch/assets/wrapper-lock-move.png'});
            assets.push({name: 'swipearea', url: 'hatchnmatch/assets/swipearea.jpg'});

            assets.push({name: 'popup_box', url: 'hatchnmatch/assets/popup-box.png'});
            assets.push({name: 'popup_bg', url: 'hatchnmatch/assets/popup-bg.png'});
            assets.push({name: 'popup_btn', url: 'hatchnmatch/assets/popup-btn.png'});
            assets.push({name: 'popup_btn_disable', url: 'hatchnmatch/assets/popup-btn-disable.png'});

            //-- box cubic kosong
            assets.push({name: 'boxc_0', url: 'hatchnmatch/assets/box-cube-empty.png'});

            //-- asset tiap char
            for (var i = 0; i < hnm.Data.chars.common.length; i++) {
                var cid = hnm.Data.chars.common[i];

                //-- score char 
                assets.push({name: 'sc_' + cid, url: 'hatchnmatch/assets/sc-' + cid + '.png'});

                //-- box char di cubix
                assets.push({name: 'boxc_' + cid, url: 'hatchnmatch/assets/box-cube-c-' + cid + '.png'});

                //-- connector
                assets.push({name: 'con_down_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-down.png'});
                assets.push({name: 'con_down_left_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-down-left.png'});
                assets.push({name: 'con_down_right_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-down-right.png'});

                assets.push({name: 'con_left_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-left.png'});
                assets.push({name: 'con_left_right_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-left-right.png'});

                assets.push({name: 'con_right_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-right.png'});
                assets.push({name: 'con_up_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-up.png'});
                assets.push({name: 'con_up_down_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-up-down.png'});
                assets.push({name: 'con_up_left_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-up-left.png'});
                assets.push({name: 'con_up_right_' + cid, url: 'hatchnmatch/assets/connector/con-' + cid + '-up-right.png'});

            }

            //-- asset special char
            assets.push({name: 'sc_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/sc-' + hnm.Data.chars.special + '.png'});
            assets.push({name: 'boxc_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/box-cube-s-' + hnm.Data.chars.special + '.png'});

            //-- connector
            assets.push({name: 'con_down_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-down.png'});
            assets.push({name: 'con_down_left_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-down-left.png'});
            assets.push({name: 'con_down_right_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-down-right.png'});

            assets.push({name: 'con_left_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-left.png'});
            assets.push({name: 'con_left_right_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-left-right.png'});

            assets.push({name: 'con_right_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-right.png'});
            assets.push({name: 'con_up_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-up.png'});
            assets.push({name: 'con_up_down_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-up-down.png'});
            assets.push({name: 'con_up_left_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-up-left.png'});
            assets.push({name: 'con_up_right_' + hnm.Data.chars.special, url: 'hatchnmatch/assets/connector/con-s-up-right.png'});


        }

        $w.GameApp.Models.Main.fetchServerData(function () {
            $w.GameApp.Models.Helper.fetch(afterHelperLoaded);
        });
    };
    hnm.mainScene = new $w.PIXI.Container();
    hnm.createGame = function () {
        var scale = hnm.scale;
        var main = new MainScene();
        var swipearea = new $w.GameApp.SwipeAreaCubic();
        var popup = new PopupModul.createContainer();
        var animation = new $w.hatchNmatch.initAnimation();

        $w.hatchNmatch.animation.setupMatchAnim();
        //$w.hatchNmatch.animation.setupWelcomeAnim();

        hnm.root.addChild(main);
        hnm.root.addChild(swipearea);
        hnm.root.addChild(animation);
        hnm.root.addChild(popup);

        hnm.root.scale.set(scale, scale);
        hnm.gameLoop(0);

        $w.dispatchEvent(new CustomEvent('hnmready', {bubble: true, cancelable: true}));
        $w.dispatchEvent(new CustomEvent('gameappready', {bubble: true, cancelable: true}));
    };
    hnm.root = new $w.PIXI.Container();
    hnm.gameLoop = function () {
        $w.requestAnimationFrame(hnm.gameLoop);
        $w.GameApp.renderer.render(hnm.root);
        pixiCharm.update();
    };
    hnm.cubicArray = (function () {
        var self = {};

        function randomizeRubik() {
            var listchars = hnm.Data.scores;
            var formation = {
                block1: [10, 10, 11, 11, 11, 11],
                block2: [11, 11, 10, 10, 11, 11],
                block3: [11, 11, 11, 11, 10, 10],
                block4: [11, 11, 11, 11, 10, 10],
                block5: [11, 11, 10, 10, 11, 11],
                block6: [10, 10, 11, 11, 11, 11]
            };
            var result = [];

            //-- create block
            for (var prop in formation) {
                var formula = formation[prop];
                var block = [];
                for (var i = 0; i < formula.length; i++) {
                    for (var j = 0; j < formula[i]; j++) {
                        var char = listchars[i];
                        block.push(char.cid);

                        //-- inject testing
                        /*
                         if (j === 6) {
                         block.push(0);
                         } else {
                         block.push(char.cid);
                         }
                         */
                    }
                    block.shuffle();
                }
                result.push(block);
            }

            result.shuffle();

            self.firstdata = $w.clone(result);
            return result;
        }

        /**
         * Hasil randomize index array char 
         */
        self.data = randomizeRubik();
        self.firstdata = [];
        self.randomize = randomizeRubik;

        /**
         * Untuk mengetahui posisi baris di dalam array cubic
         * @param {int} index array
         * @returns {Number}
         */
        self.getRowNum = function (index) {
            var num = 0;

            //-- out of index number
            if (index < 0 || index > 64) {
                return 0;
            }

            num = (index + 1) / 8;
            num = Math.abs(num);
            num = Math.ceil(num);
            //num = num- 1;

            return num;
        };

        /**
         * Untuk mengetahui posisi oolom di dalam array cubic
         * @param {int} index array
         * @returns {Number}
         */
        self.getColNum = function (index) {
            var num = 0;

            //-- out of index number
            if (index < 0 || index > 64) {
                //return 0;
            }

            num = index % 8;
            num = Math.abs(num);
            num = Math.ceil(num);
            num = num + 1;

            return num;
        };

        /**
         * Untuk mengetahui ujung index array kolom
         * @param {type} index of array
         * @returns {Number|int} index of array
         */
        self.getIndexEdgeCol = function (index) {
            var col = self.getColNum(index);
            var boxIdx = col - 1;

            return boxIdx;
        };

        /**
         * Untuk mengetahui ujung index array baris
         * @param {type} index of array
         * @returns {Number|int} index of array
         */
        self.getIndexEdgeRow = function (index) {
            var row = self.getRowNum(index);
            var boxIdx = (row - 1) * 8;

            return boxIdx;
        };

        self.getColElements = function (rowNum) {
            var start = (rowNum - 1) * 8;
            var result = [];
            for (var no = 0; no < 8; no++) {
                result.push(start);
                start++;
            }
            return result;
        };
        self.getRowElements = function (colNum) {
            var start = colNum - 1;
            var result = [];
            for (var no = 0; no < 8; no++) {
                var idx = (no * 8) + start;
                result.push(idx);
            }
            return result;
        };

        /**
         * Untuk mendapatkan index col / row di sisi belakangnya
         * @param {int} num
         * @returns {Number| 1 to 8}
         */
        self.getBackSideIndex = function (num) {
            var idx = Number(num);
            var result = 8 - idx + 1;

            return result;
        };

        self.getIndexArray = function (row, col) {
            if (row <= 0 || col <= 0 || row > 8 || col > 8) {
                return -1;
            }
            return ((row - 1) * 8) + (col - 1);
        };

        self.renderRubik = function () {
            var res = $w.PIXI.loader.resources;
            var rubik = (function () {
                var zcontainer = new $w.PIXI.Container();
                var idx = 0;

                for (var row = 0; row < 8; row++) {
                    for (var col = 0; col < 8; col++) {
                        var cid = hnm.cubicArray.data[blockEnum.FRONT][idx];
                        var spr = new $w.PIXI.Sprite(res['boxc_' + cid].texture);

                        spr.position.x = col * (spr.width);
                        spr.position.y = row * (spr.height);

                        spr.idx = idx;
                        spr.cid = cid;

                        //spr.swipeable();

                        zcontainer.addChild(spr);
                        idx++;
                    }
                }

                zcontainer.position.set(7, 7);
                return zcontainer;
            })();

            var jlh = containerList.rubik.children.length;

            if (jlh > 0) {
                var old = containerList.rubik.children[0];
                containerList.rubik.removeChild(old);
                if (old && old.destroy) {
                    old.destroy();
                }
            }

            containerList.rubik.addChild(rubik);
            //rubik.rubikInteraction();

            //console.log(containerList.rubik);
            //console.log(containerList.rubik.children.length);
        };

        return self;
    })();
    hnm.move = (function () {
        var move = {};
        move.value = 0;
        move.render = function () {
            if (move.value < 0) {
                return;
            }
            var res = $w.PIXI.loader.resources;
            var wrapper = containerList.moveLeft;
            var textJumlah = (function () {
                var moveLeft = (function () {
                    var n = Number(move.value);
                    if (n <= 0) {
                        n = 0;
                    }
                    return String(n);
                })();
                var text = new $w.PIXI.Text(moveLeft,
                        {font: 'bold 40px ' + hnm.fontName, fill: '#fff', align: 'center'});
                text.position.x = (res.wrapper_move.texture.width - text.width) / 2;
                return text;
            })();

            var jlh = wrapper.children.length;
            if (jlh > 0) {
                var old = wrapper.children[0];
                wrapper.removeChild(old);
                if (old && old.destroy) {
                    old.destroy();
                }
            }

            wrapper.addChild(textJumlah);

            if (hnm.move.value <= 0) {
                hnm.move.icm = false;
                hnm.move.value = 0;
            } else {
                hnm.move.icm = true;
            }
        };
        move.bind = function () {
            hnm.move.value = 0;
            if ($w.GameApp.Models.Main.record && $w.GameApp.Models.Main.record.ml) {
                hnm.move.value = Number($w.GameApp.Models.Main.record.ml);
            }
        };

        /**
         * Untuk menghitung move
         * @param {string} direction up-down / left-right
         * @param {integet} position kolom-n atau row-n
         */
        move.increase = function (direction, position) {
            hnm.move.value -= 1;

            if (hnm.move.value <= 0) {
                hnm.move.icm = false;
            }
            hnm.move.render();

            var notasi = {
                way: direction, pos: position, cube: hnm.cubicArray.data
            };
            $w.GameApp.Models.Main.moving(notasi, function () {
                //hnm.move.bind();
                //hnm.move.render();
            });
            //hnm.move.render();
        };

        /**
         * move lock dari tombol move
         */
        move.locked = false;

        /**
         * is can move
         */
        move.icm = false;
        return move;
    })();
    hnm.helper = (function () {
        var helper = {};

        function reset() {
            hnm.cubicArray.data = $w.clone(hnm.cubicArray.firstdata);
            hnm.cubicArray.renderRubik();
            $w.GameApp.renderer3d.showOff();
        }

        function dynamite() {
            helper.callback = function (blockProp) {
                var clusterArray = (function () {
                    var sisi = [];
                    sisi[0] = hnm.cubicArray.getIndexArray(blockProp.row - 1, blockProp.col - 1);
                    sisi[1] = hnm.cubicArray.getIndexArray(blockProp.row - 1, blockProp.col);
                    sisi[2] = hnm.cubicArray.getIndexArray(blockProp.row - 1, blockProp.col + 1);

                    sisi[3] = hnm.cubicArray.getIndexArray(blockProp.row, blockProp.col - 1);
                    sisi[4] = hnm.cubicArray.getIndexArray(blockProp.row, blockProp.col);
                    sisi[5] = hnm.cubicArray.getIndexArray(blockProp.row, blockProp.col + 1);

                    sisi[6] = hnm.cubicArray.getIndexArray(blockProp.row + 1, blockProp.col - 1);
                    sisi[7] = hnm.cubicArray.getIndexArray(blockProp.row + 1, blockProp.col);
                    sisi[8] = hnm.cubicArray.getIndexArray(blockProp.row + 1, blockProp.col + 1);

                    var i = sisi.length;
                    while (i--) {
                        if (sisi[i] < 0 || sisi[i] > 63) {
                            sisi.splice(i, 1);
                        }
                    }
                    return sisi;
                })();
                var data = $w.clone(hnm.cubicArray.data[blockEnum.FRONT]);
                var matchBlocks = [];
                for (var idx = 0; idx < clusterArray.length; idx++) {
                    var cid = $w.clone(data[clusterArray[idx]]);
                    if (cid === 0) {
                        continue;
                    }
                    for (var i = 0; i < hnm.Data.scores.length; i++) {
                        if (cid === hnm.Data.scores[i].cid) {
                            hnm.Data.scores[i].total = Number(hnm.Data.scores[i].total) + 1;
                            if (scoring.isDoubleScore === true) {
                                hnm.Data.scores[i].total = hnm.Data.scores[i].total + 1;
                            }
                        }
                    }
                    hnm.cubicArray.data[blockEnum.FRONT][clusterArray[idx]] = 0;

                    $w.GameApp.Models.Main.matching(cid, [clusterArray[idx]], 0, function () {
                        //scoring.renderScore();
                    });

                    var block = {cid: cid, idx: clusterArray[idx]};
                    matchBlocks.push(block);
                    //scoring.showScore(1, block, 0);
                }

                $w.GameSound('dynamite');
                $w.hatchNmatch.animation.matchingBlocks(matchBlocks);
                scoring.showScore('@' + matchBlocks.length, blockProp, 0);

                hnm.cubicArray.renderRubik();
                scoring.renderScore();
                helper.highlight = 0;
                showHelper();
                hnm.move.icm = true;
            };
            helper.highlight = 4;
            hideHelper('Choose the char to use "Dynamite"');
            hnm.move.icm = false;
        }
        function eliminateChar() {
            hnm.helper.callback = function (blockProp) {
                if (blockProp.cid === 0) {
                    return;
                }
                var cid = blockProp.cid;
                var data = hnm.cubicArray.data;
                var subsChar = (function () {
                    var arr = [];
                    for (var i = 0; i < hnm.Data.scores.length; i++) {
                        var sc = hnm.Data.scores[i];
                        if (sc.cid !== cid) {
                            arr.push(sc.cid);
                        }
                    }

                    return arr;
                })();
                var subIdx = 0;

                var temp = [];
                for (var i = 0; i < data.length; i++) {
                    var blockSide = data[i];
                    var tempSide = [];
                    for (var idx = 0; idx < blockSide.length; idx++) {
                        var tcid = blockSide[idx];
                        if (blockSide[idx] === cid) {
                            //startkadPos.push(idx);
                            //blockSide[idx] = subsChar[subIdx];
                            tcid = subsChar[subIdx];
                            subIdx++;
                            if (subIdx === subsChar.length) {
                                subIdx = 0;
                            }
                        }
                        tempSide.push(tcid);
                    }
                    temp.push(tempSide);
                }
                hnm.cubicArray.data = temp;
                hnm.cubicArray.renderRubik();
                hnm.helper.highlight = 0;
                showHelper();
                hnm.move.icm = true;
            };
            hnm.helper.highlight = 2;
            containerList.switchableIcons.eliminatechar.visible = true;
            hideHelper('Choose a char you wish to eliminate');
            hnm.move.icm = false;
        }
        function clearChar() {
            hnm.helper.callback = function (blockProp) {
                if (blockProp.cid === 0) {
                    return;
                }
                var cid = blockProp.cid;
                var data = hnm.cubicArray.data[blockEnum.FRONT];
                var matchBlocks = [];
                var charIdxs = (function () {
                    var idxs = [];
                    var i = data.length;
                    while (i--) {
                        if (data[i] === cid) {
                            idxs.push(i);
                            matchBlocks.push({idx: i, cid: cid});
                        }
                    }
                    return idxs;
                })();

                var idx = charIdxs.length;
                while (idx--) {
                    hnm.cubicArray.data[blockEnum.FRONT][charIdxs[idx]] = 0;
                }

                for (var i = 0; i < hnm.Data.scores.length; i++) {
                    if (cid === hnm.Data.scores[i].cid) {
                        hnm.Data.scores[i].total = Number(hnm.Data.scores[i].total) + charIdxs.length;
                        if (scoring.isDoubleScore === true) {
                            hnm.Data.scores[i].total = hnm.Data.scores[i].total + charIdxs.length;
                        }
                        break;
                    }
                }
                $w.GameApp.Models.Main.matching(cid, charIdxs, 0, function () {
                    //scoring.renderScore();
                });

                $w.GameSound('clearchar');
                $w.hatchNmatch.animation.matchingBlocks(matchBlocks);
                scoring.showScore(matchBlocks.length, blockProp, 0);

                scoring.renderScore();
                hnm.cubicArray.renderRubik();
                hnm.helper.highlight = 0;
                showHelper();
                hnm.move.icm = true;
            };
            hnm.helper.highlight = 6;
            hideHelper('Choose a char you wish to destroy');
            hnm.move.icm = false;
        }
        function swapBlock() {
            var block1 = null;
            var block2 = null;
            var pulseItem;

            function pulseElm(blockProp) {
                var parentCont = containerList.rubik.children[0];
                for (var i = 0; i < parentCont.children.length; i++) {
                    var child = parentCont.children[i];
                    if (child && child.idx && child.idx === blockProp.idx) {
                        pulseItem = pixiCharm.pulse(child, 20, 0.5);
                        break;
                    }
                }
            }

            hnm.helper.callback = function (blockProp) {

                if (block1 === null) {
                    block1 = blockProp;
                    pulseElm(blockProp);
                    return;
                }

                if (block1 !== null && block2 === null) {
                    block2 = blockProp;
                }

                if (block1 !== null && block2 !== null && block1 === block2) {
                    block1 = block2 = null;
                    return;
                }

                hnm.cubicArray.data[blockEnum.FRONT][block1.idx] = block2.cid;
                hnm.cubicArray.data[blockEnum.FRONT][block2.idx] = block1.cid;
                hnm.cubicArray.renderRubik();

                hnm.helper.highlight = 0;
                showHelper();
                hnm.move.icm = true;
            };
            hnm.helper.highlight = 5;
            hideHelper('Choose 2 chars to  "Swap"');
            hnm.move.icm = false;
        }

        function showHelper() {
            mynoty.close();
            containerList.actionPanel.visible = true;
        }
        function hideHelper(message) {
            mynoty.show(message);
            containerList.actionPanel.visible = false;
        }

        helper.callback;
        helper.highlight = 0;
        helper.renderBadge = function () {
            var hlist = containerList.helperBadge;
            for (var i = 0; i < hlist.length; i++) {
                var badge = hlist[i];
                var sisaSaldo = $w.GameApp.Models.Helper.getSaldo(Number(badge.helperId)).toString();

                //-- hapus saldo sebelumnya
                if (badge.children.length > 0) {
                    for (var j = 0; j < badge.children.length; j++) {
                        var chd = badge.children[j];
                        badge.removeChild(chd);
                        if (chd && chd.destroy) {
                            chd.destroy();
                        }
                    }
                }

                var saldo = new $w.PIXI.Text(sisaSaldo,
                        {font: 'bold 25px ' + hnm.fontName, fill: '#fff', align: 'center'});

                saldo.position.x = (badge.width - saldo.width) / 2;
                saldo.position.y = (badge.height - saldo.height) / 2;

                badge.addChild(saldo);
            }

        };
        helper.run = function (helperId) {

            switch (Number(helperId)) {
                case 1 :
                    scoring.isDoubleScore = true;
                    containerList.switchableIcons.doublescore.visible = true;
                    break;
                case 2 :
                    eliminateChar();
                    break;
                case 3 :
                    reset();
                    break;
                case 4 :
                    dynamite();
                    break;
                case 5:
                    swapBlock();
                    break;
                case 6 :
                    clearChar();
                    break;
            }

            //-- kirim ke server
            $w.GameApp.Models.Helper.useHelper(helperId, helper.renderBadge);
        };
        helper.renderGoldenBonus = function () {
            var record = $w.GameApp.Models.Main.record;
            if (Number(record.ihg) === 1 && Number(record.iug) === 0) {
                containerList.goldenhelper.visible = true;
            } else {
                containerList.goldenhelper.visible = false;
            }
        };
        helper.showHelper = showHelper;

        return helper;
    })();
    hnm.popup = PopupModul;
    hnm.containerList = containerList;
    hnm.scoring = scoring;

    $w.addEventListener('hnmready', function () {
        //$w.console.clear();
        //$w.GameApp.debugable = true;
        //$w.console['warn'] = function () { };

        //console.log($w.GameApp);

        if ($w.GameApp.Models.Main.totalEnergy > 0) {
            controller.onPlay();
        } else {
            PopupModul.openPopupWelcome();
        }
        //console.log($w.GameApp.Models.Main);
    });

    $w.initHnM = setup;
    $w.hatchNmatch = hnm;
})(this);

(function ($w) {
    'use strict';
    var anima = {
        awesome: {},
        fantastic: {},
        great: {},
        spectacular: {}
    };
    var spineWelcome;
    var welcomeContainer;
    var matchContainer;

    function createAnim(name) {
        var res = $w.PIXI.loader.resources;
        var aname = 'anim_' + name;
        var spineData = res[aname].spineData;
        var spineContainer = (function () {
            var cont = new $w.PIXI.Container();

            return cont;
        })();
        var spineObj = (function () {
            var spineChar = new $w.PIXI.spine.Spine(spineData);
            spineChar.skeleton.setToSetupPose();
            spineChar.update(1);
            spineChar.autoUpdate = false;

            var localRect = spineChar.getLocalBounds();
            spineChar.position.set(-localRect.x, -localRect.y);
            spineChar.state.setAnimation(0, spineData.animations[0].name, false);
            spineChar.state.addListener({
                complete: function () {
                    spineContainer.visible = false;
                    //console.log('complete');
                },
                start: function () {
                    spineContainer.visible = true;
                    //console.log('start');
                }
            });
            return spineChar;
        })();

        spineContainer.addChild(spineObj);

        // spineContainer.width = (40 / 100 * 1080);
        spineContainer.position.y = 500;
        spineContainer.position.x = (1080 - spineContainer.width) / 2;

        if (name === 'great') {
            spineContainer.scale.set(2, 2);
            spineContainer.position.y = 600;
            spineContainer.position.x = 450;
        }

        if (name === 'spectacular') {
            spineContainer.position.y = 100;
            spineContainer.position.x = 0;
        }

        if (name === 'awesome') {
            spineObj.state.timeScale = 1;
        }
        spineObj.state.timeScale = 1.5;

        return spineContainer;
    }
    function initialize() {

        //var scale = $w.hatchNmatch.scale;
        var container = new $w.PIXI.Container();

        for (var prop in anima) {
            anima[prop] = new createAnim(prop);
            anima[prop].visible = false;
            container.addChild(anima[prop]);
        }


        //container.addChild(anim.fantastic);

        return container;
    }
    function play(aname) {
        for (var prop in anima) {
            anima[prop].visible = false;
        }
        anima[aname].visible = true;
        $w.GameApp.renderer.render($w.hatchNmatch.root);

        //console.log(anima[aname]);
        var spineObj = anima[aname].children[0];
        var spineData = spineObj.spineData;

        spineObj.skeleton.setToSetupPose();
        spineObj.autoUpdate = true;

        spineObj.state.setAnimation(0, spineData.animations[0].name, false);
        //console.log(spineObj);
    }
    function playMatch(block) {
        var spineContainer = matchContainer.children[block.idx];
        var spineObj = spineContainer.children[0];
        var spineData = spineObj.spineData;
        var texture = $w.PIXI.loader.resources['boxc_' + block.cid].texture;
//console.log(spineObj);
        //spineContainer.visible = true;
        //spineObj.hackTextureBySlotName('objtexture', texture);
//spineContainer.visible = true;
        spineObj.skeleton.setToSetupPose();
        spineObj.update(1);
        spineObj.autoUpdate = true;
        spineObj.state.setAnimation(0, spineData.animations[0].name, false);
        //spineObj.state.addAnimation(0, spineData.animations[0].name, false);

        // spineContainer.visible = true;
    }
    function showMatchingAnim(matchBlocks) {
        for (var i = 0; i < matchBlocks.length; i++) {
            matchContainer.children[matchBlocks[i].idx].visible = true;
            $w.GameApp.renderer.render($w.hatchNmatch.root);
            $w.GameApp.renderer.render($w.hatchNmatch.root);
            playMatch(matchBlocks[i]);

        }
    }
    function setupMatchAnim() {
        var res = $w.PIXI.loader.resources;
        var aname = 'anim_matching';
        var spineData = res[aname].spineData;
        var boxSize = 112;
        var pcont = new $w.PIXI.Container();

        function createAnimBlock(pos) {
            var spineContainer = (function () {
                var cont = new $w.PIXI.Container();

                return cont;
            })();
            var spineObj = (function () {
                var spineChar = new $w.PIXI.spine.Spine(spineData);
                spineChar.skeleton.setToSetupPose();
                spineChar.update(1);
                spineChar.autoUpdate = false;

                var localRect = spineChar.getLocalBounds();
                spineChar.position.set(-localRect.x, -localRect.y);
                spineChar.state.setAnimation(0, spineData.animations[0].name, false);
                //spineChar.skeleton.setToSetupPose();
                return spineChar;
            })();

            spineContainer.addChild(spineObj);
            spineContainer.visible = false;

            spineObj.state.addListener({
                complete: function () {
                    spineContainer.visible = false;
                    //console.log('complete');
                },
                start: function () {
                    spineContainer.visible = true;
                    //console.log('start');
                }
            });
            spineObj.state.timeScale = 1.5;

            //spineContainer.position.set(pos);
            spineContainer.position.x = pos.x;
            spineContainer.position.y = pos.y;

            return spineContainer;
        }

        var idx = 0;
        for (var row = 0; row < 8; row++) {
            for (var col = 0; col < 8; col++) {
                var pos = {x: (col * boxSize), y: (row * boxSize)};
                var child = new createAnimBlock(pos);
                //child.visible = false;
                child.idx = idx;
                pcont.addChild(child);
                idx++;
            }
        }

        matchContainer = pcont;
        $w.hatchNmatch.containerList.layerAnim.addChild(pcont);
        return pcont;
    }
    function setupWelcomeAnim() {
        var res = $w.PIXI.loader.resources;
        var aname = 'anim_welcome';
        var spineData = res[aname].spineData;
        var boxSize = 112;
        var pcont = new $w.PIXI.Container();

        var spineContainer = (function () {
            var cont = new $w.PIXI.Container();

            return cont;
        })();
        var spineObj = (function () {
            var spineChar = new $w.PIXI.spine.Spine(spineData);
            spineChar.skeleton.setToSetupPose();
            spineChar.update(0);
            spineChar.autoUpdate = true;

            var localRect = spineChar.getLocalBounds();
            spineChar.position.set(-localRect.x, -localRect.y);
            spineChar.state.setAnimation(0, spineData.animations[0].name, true);
            //spineChar.skeleton.setToSetupPose();
            return spineChar;
        })();

        spineObj.state.addListener({complete: function () {
                spineContainer.visible = false;
                // console.log(spineContainer.idx);
            }});

        spineContainer.addChild(spineObj);
        //spineContainer.position.set(pos);
        spineContainer.position.x = boxSize * 3;
        spineContainer.position.y = boxSize * 0;
        spineContainer.visible = false;

        pcont.addChild(spineContainer);

        spineWelcome = spineObj;
        welcomeContainer = spineContainer;
        //spineContainer.visible = false;
        $w.hatchNmatch.containerList.welcomeAnim.addChild(pcont);
    }
    function playWelcome() {
        var spineObj = spineWelcome;
        var spineData = spineObj.spineData;

        welcomeContainer.visible = true;
        spineObj.skeleton.setToSetupPose();
        spineObj.autoUpdate = true;
        spineObj.state.setAnimation(0, spineData.animations[0].name, false);
    }

    $w.hatchNmatch.initAnimation = initialize;
    $w.hatchNmatch.animation = {
        play: function (aname) {
            play(aname);
            $w.GameSound(aname);
        },
        matchingBlocks: showMatchingAnim,
        setupMatchAnim: setupMatchAnim,
        setupWelcomeAnim: setupWelcomeAnim,
        playWelcome: playWelcome
    };
})(this);

(function ($w) {
    var assets = {
        awesome: 'hatchnmatch/sounds/AWESOME.mp3',
        fantastic: 'hatchnmatch/sounds/Fantastic.mp3',
        great: 'hatchnmatch/sounds/Great.mp3',
        spectacular: 'hatchnmatch/sounds/Spectacural.mp3',
        click: 'minigame/assets/sounds/Button_Sound.mp3',
        move: 'hatchnmatch/sounds/candy_land2_2.mp3',
        match: 'hatchnmatch/sounds/colour_bomb_created.mp3',
        dynamite: 'hatchnmatch/sounds/mulock_break_4.mp3',
        clearchar: 'hatchnmatch/sounds/ufo_lazer.mp3'
    };
    var cb = {success: function () { }, error: function () { }};

    function initialize() {
        var bgmId = 'hnm';
        var bgmUrl = 'hatchnmatch/sounds/GentleClosure.mp3';

        if ($w.plugins && $w.plugins.NativeAudio) {
            for (var prop in assets) {
                $w.plugins.NativeAudio.preloadSimple(prop, assets[prop], cb.success, cb.error);
            }


            $w.plugins.NativeAudio.preloadComplex(bgmId, bgmUrl, 1, 1, 0, function (msg) {
                //-- jika sukses mainkan lah
                $w.plugins.NativeAudio.loop(bgmId);

            }, function (msg) {
                console.log('error: ' + msg);
            });

            $w.plugins.NativeAudio.stop('island');
            $w.plugins.NativeAudio.unload('island');
            $w.plugins.NativeAudio.stop('main');
            $w.plugins.NativeAudio.unload('main');
        }
    }

    $w.document.addEventListener('deviceready', initialize);

    $w.GameSound = function (name) {

        try {
            $w.plugins.NativeAudio.play(name);
        } catch (e) {

        }
        //console.log('play ' + name);
    };
})(this);