'use strict';
(function ($w) {
    var $ = $w.jQuery;
    var app = $w.angular.module("gamesapp", []);

    var grup1 = [1, 2, 3];
    var grup2 = [1, 2, 3];
    //var grup2 = [5, 12, 8] [4, 10, 9];

    var incrementId = 1;

    function Monster(cobj) {
        this.id = incrementId;
        //this.id = Number(cobj.id);
        this.charId = Number(cobj.id);
        this.name = cobj.name;
        this.speed = String(cobj.speed).toLowerCase();
        this.hp = Number(cobj.attack.hp);
        this.damage = Number(cobj.attack.damage);
        this.role = cobj.attack.peran;
        this.etarget = (function (that) {
            var result = '';
            if (that.role === 'batu') {
                result = 'gunting';
            }
            if (that.role === 'gunting') {
                result = 'kertas';
            }
            if (that.role === 'kertas') {
                result = 'batu';
            }
            return result;
        })(this);
        this.timing = (function (that) {
            if (that.speed === 'slow') {
                return 1000;
            }
            if (that.speed === 'medium') {
                return 750;
            }
            if (that.speed === 'rapid') {
                return 500;
            }
        })(this);
        this.doingHit = 0;

        incrementId++;
    }

    function Controller(scope, http) {
        var req = http.get('characters.json');
        var detik = 0;
        var timing = 0;

        scope.Chars = [];
        scope.grup1 = [];
        scope.grup2 = [];
        scope.form = {
            attacker: grup1,
            defender: grup2,
            totalDecor: 1,
            decorHp: 100,
            mgoldHp: 1000,
            duration: 30
        };
        scope.fight = function () {
            console.clear();
            grup1 = scope.form.attacker;
            grup2 = scope.form.defender;

            $w.setTimeout(duel, 350);
        };

        function increaseCounter() {
            timing = timing + 250;
            detik = detik + 0.25;


            if (timing > 2000) {
                //timing = timing - 2000;
            }
        }

        function isMonsterCanHitting(hero) {
            var result = false;
            //console.log(timing)
            switch (hero.speed) {
                case 'slow':
                    if (timing >= 1000 && (timing % 1000) === 0) {
                        result = true;
                    }
                    break;
                case 'medium':
                    if ((timing % 750) === 0) {
                        result = true;
                    }
                    break;
                case 'rapid':
                    if ((timing % 500) === 0) {
                        result = true;
                    }
                    break;

            }
            return result;
        }

        function getChar(id) {
            var data = scope.Chars;
            var result = null;
            for (var i = 0; i < data.length; i++) {
                if (Number(id) === Number(data[i].id)) {
                    result = data[i];
                    break;
                }
            }
            return result;
        }
        function showResult(message) {
            //console.log('detik : ' + detik);
            console.log('result : ' + message);
            console.log(scope.grup1, scope.grup2);
        }

        /*
         function destroyDecor() {
         var nDecor = scope.form.totalDecor;
         var playerDecors = (function () {
         function Decoration(name) {
         this.hp = Number(scope.form.decorHp);
         this.name = name;
         }
         var data = [];
         for (var i = 0; i < nDecor; i++) {
         var decor = new Decoration('ItemDecor-' + (i + 1));
         data.push(decor);
         }
         return data;
         })();
         var destroying = true;
         
         function updateDecor(decorObj) {
         if (decorObj.hp < 0) {
         decorObj = 0;
         }
         for (var i = 0; i < playerDecors.length; i++) {
         if (playerDecors[i].name === decorObj.name) {
         playerDecors[i] = decorObj;
         break;
         }
         }
         }
         
         function charHitDecor() {
         var aliveChars = (function () {
         var data = [];
         
         for (var i = 0; i < scope.grup1.length; i++) {
         if (scope.grup1[i].hp > 0) {
         data.push(scope.grup1[i]);
         }
         }
         return data;
         })();
         
         for (var i = 0; i < aliveChars.length; i++) {
         var hero = aliveChars[i];
         var decorTarget = (function findDecor() {
         var decor = null;
         for (var i = 0; i < playerDecors.length; i++) {
         if (playerDecors[i].hp > 0) {
         decor = playerDecors[i];
         break;
         }
         }
         return decor;
         })();
         if (decorTarget !== null && (timing % hero.timing) === 0) {
         decorTarget.hp = decorTarget.hp - hero.damage;
         if (decorTarget.hp < 0) {
         decorTarget.hp = 0;
         }
         updateDecor(decorTarget);
         console.log('detik ke-' + detik + ' ' + hero.name + ' hit ' + decorTarget.name + ' ' + decorTarget.hp);
         }
         }
         }
         
         if (playerDecors.length === 0) {
         return destroyMgold();
         }
         
         do {
         //-- cek apakah decor masih bisa dipukul gak
         var isAnyDecorToDestroy = false;
         for (var i = 0; i < playerDecors.length; i++) {
         if (playerDecors[i].hp > 0) {
         isAnyDecorToDestroy = true;
         break;
         }
         }
         
         if (isAnyDecorToDestroy) {
         charHitDecor();
         } else {
         destroying = false;
         increaseCounter();
         destroyMgold();
         break;
         }
         
         if (detik === 30) {
         destroying = false;
         showResult('times up');
         }
         
         increaseCounter();
         
         } while (destroying)
         }
         function destroyMgold() {
         var mgoldHp = Number(scope.form.mgoldHp);
         var aliveChars = (function () {
         var data = [];
         
         for (var i = 0; i < scope.grup1.length; i++) {
         if (scope.grup1[i].hp > 0) {
         data.push(scope.grup1[i]);
         }
         }
         return data;
         })();
         var destroying = true;
         
         function charHitMgold() {
         
         for (var i = 0; i < aliveChars.length; i++) {
         var hero = aliveChars[i];
         if (mgoldHp > 0 && (timing % hero.timing) === 0) {
         mgoldHp = mgoldHp - hero.damage;
         if (mgoldHp < 0) {
         mgoldHp = 0;
         }
         console.log('detik ke-' + detik + ' ' + hero.name + ' hit gunung emas ' + mgoldHp);
         }
         }
         }
         
         do {
         if (mgoldHp > 0) {
         charHitMgold();
         } else {
         destroying = false;
         showResult('attacker win, defender lose');
         break;
         }
         
         if (detik === 30) {
         destroying = false;
         showResult('times up, cannot destroy gold');
         break;
         }
         
         increaseCounter();
         } while (destroying)
         }
         */

        function findEnemy(hero, grup) {
            //-- cek lawan sesuai peran
            //-- ambil lawan yang darahnya lebih banyak
            //-- ambil lawan yang sejenis perannya
            var result = null;
            var enemygrup = (grup === 1) ? scope.grup2 : scope.grup1;
            var matchEnemies = [];
            var enemyBySameRole = [];
            var lastEnemy = getChar(hero.doingHit);
            if (lastEnemy && lastEnemy.hp > 0) {
                

                return lastEnemy;
            }

            function searchByTarget() {
                var thebest = null;
                for (var i = 0; i < matchEnemies.length; i++) {
                    if (matchEnemies[i].hp <= 0) {
                        continue;
                    }
                    if (thebest === null) {
                        thebest = matchEnemies[i];
                    }
                    if (matchEnemies[i].hp > thebest.hp) {
                        thebest = matchEnemies[i];
                    }
                }
                return thebest;
            }
            function searchBySameRole() {
                var thebest = null;
                for (var i = 0; i < enemyBySameRole.length; i++) {
                    if (enemyBySameRole[i].hp <= 0) {
                        continue;
                    }
                    if (thebest === null) {
                        thebest = enemyBySameRole[i];
                    }
                    if (enemyBySameRole[i].hp > thebest.hp) {
                        thebest = enemyBySameRole[i];
                    }
                }
                return thebest;
            }
            function searchByHighestHp() {
                var thebest = null;
                for (var i = 0; i < enemygrup.length; i++) {
                    if (enemygrup[i].hp <= 0) {
                        continue;
                    }
                    if (thebest === null) {
                        thebest = enemygrup[i];
                    }
                    if (enemygrup[i].hp > thebest.hp) {
                        thebest = enemygrup[i];
                    }
                }
                return thebest;
            }

            for (var i = 0; i < enemygrup.length; i++) {
                if (hero.etarget === enemygrup[i].role) {
                    matchEnemies.push(enemygrup[i]);
                }

                if (hero.role === enemygrup[i].role) {
                    enemyBySameRole.push(enemygrup[i]);
                }
            }

            if (matchEnemies.length > 0) {
                result = searchByTarget();
                if (result === null) {
                    result = searchBySameRole();
                }
            } else {
                result = searchBySameRole();
            }


            if (hero.role === 'none') {
                result = searchBySameRole();
                if (!result) {
                    result = searchByHighestHp();
                }
            }


            return result;
        }
        function updateMonster(hero, grup) {
            var monsterGrup = (grup === 1) ? scope.grup1 : scope.grup2;

            if (hero.hp <= 0) {
                hero.hp = 0;
            }
            for (var i = 0; i < monsterGrup.length; i++) {
                if (hero.id === monsterGrup[i].id) {
                    monsterGrup[i] = hero;
                }
            }

            if (grup === 1) {
                scope.grup1 = monsterGrup;
            } else {
                scope.grup2 = monsterGrup;
            }

        }
        function duel() {
            var fighting = true;
            var nDecor = Number(scope.form.totalDecor);
            var mgoldHp = Number(scope.form.mgoldHp);
            var duration = Number(scope.form.duration);
            var playerDecors = (function () {
                function Decoration(name) {
                    this.hp = Number(scope.form.decorHp);
                    this.name = name;
                }
                var data = [];
                for (var i = 0; i < nDecor; i++) {
                    var decor = new Decoration('ItemDecor-' + (i + 1));
                    data.push(decor);
                }
                return data;
            })();

            var grup1vsgrup2 = function () {
                if (detik === 0) {
                    return;
                }

                //-- grup1 serang grup2
                for (var i = 0; i < scope.grup1.length; i++) {
                    var hero = scope.grup1[i];
                    var enemy = findEnemy(hero, 1);
                    var isCanHitting = isMonsterCanHitting(hero);

                    if (enemy !== null && isCanHitting && hero.hp > 0) {
                        enemy.hp = enemy.hp - hero.damage;
                        hero.doingHit = enemy.id;
                        updateMonster(enemy, 2);
                        updateMonster(hero, 1);
                        var text = 'detik ke-' + detik + ' ' + hero.name + '(' + hero.id + ')[att] ' + hero.hp + ' hit ' + enemy.name + '(' + enemy.id + ') ' + enemy.hp;
                        console.log(text);
                    }
                }
            };
            var grup2vsgrup1 = function () {
                if (detik === 0) {
                    return;
                }

                for (var i = 0; i < scope.grup2.length; i++) {
                    var hero = scope.grup2[i];
                    var enemy = findEnemy(hero, 2);
                    var isCanHitting = isMonsterCanHitting(hero);
                    if (enemy !== null && isCanHitting && hero.hp > 0) {
                        enemy.hp = enemy.hp - hero.damage;
                        hero.doingHit = enemy.id;
                        updateMonster(enemy, 1);
                        updateMonster(hero, 2);
                        var text = 'detik ke-' + detik + ' ' + hero.name + '(' + hero.id + ')[def] ' + hero.hp + ' hit ' + enemy.name + '(' + enemy.id + ') ' + enemy.hp;
                        console.log(text);
                    }
                }
            };

            var destroyMgold = function () {
                var aliveChars = (function () {
                    var data = [];

                    for (var i = 0; i < scope.grup1.length; i++) {
                        if (scope.grup1[i].hp > 0) {
                            data.push(scope.grup1[i]);
                        }
                    }
                    return data;
                })();
                for (var i = 0; i < aliveChars.length; i++) {
                    var hero = aliveChars[i];
                    var isCanHitting = isMonsterCanHitting(hero);

                    if (mgoldHp > 0 && isCanHitting) {
                        mgoldHp = mgoldHp - hero.damage;
                        if (mgoldHp < 0) {
                            mgoldHp = 0;
                        }
                        console.log('detik ke-' + detik + ' ' + hero.name + '(' + hero.id + ') hit gunung emas ' + mgoldHp);
                    }
                }
            };
            var destroyDecor = function () {
                var aliveChars = (function () {
                    var data = [];

                    for (var i = 0; i < scope.grup1.length; i++) {
                        if (scope.grup1[i].hp > 0) {
                            data.push(scope.grup1[i]);
                        }
                    }
                    return data;
                })();

                function updateDecor(decorObj) {
                    if (decorObj.hp < 0) {
                        decorObj = 0;
                    }
                    for (var i = 0; i < playerDecors.length; i++) {
                        if (playerDecors[i].name === decorObj.name) {
                            playerDecors[i] = decorObj;
                            break;
                        }
                    }
                }

                for (var i = 0; i < aliveChars.length; i++) {
                    var hero = aliveChars[i];
                    var decorTarget = (function findDecor() {
                        var decor = null;
                        for (var i = 0; i < playerDecors.length; i++) {
                            if (playerDecors[i].hp > 0) {
                                decor = playerDecors[i];
                                break;
                            }
                        }
                        return decor;
                    })();
                    var isCanHitting = isMonsterCanHitting(hero);

                    if (decorTarget !== null && isCanHitting) {
                        decorTarget.hp = decorTarget.hp - hero.damage;
                        if (decorTarget.hp < 0) {
                            decorTarget.hp = 0;
                        }
                        updateDecor(decorTarget);
                        console.log('detik ke-' + detik + ' ' + hero.name + '(' + hero.id + ') hit ' + decorTarget.name + ' ' + decorTarget.hp);
                    }
                }
            };

            var isAttackerVsDefenderDone = false;
            var isDestroyingDecorDone = (playerDecors.length > 0) ? false : true;
            //var isDestroyingMgoldDone = false;

            scope.grup1 = [];
            scope.grup2 = [];

            detik = 0;
            timing = 0;

            for (var i = 0; i < grup1.length; i++) {
                var char = getChar(grup1[i]);
                var mons = new Monster(char);
                scope.grup1.push(mons);
            }

            for (var i = 0; i < grup2.length; i++) {
                var char = getChar(grup2[i]);
                var mons = new Monster(char);
                scope.grup2.push(mons);
            }

            do {

                if (!isAttackerVsDefenderDone) {
                    grup1vsgrup2();
                    grup2vsgrup1();

                    if (scope.grup1[0].hp <= 0 && scope.grup1[1].hp <= 0 && scope.grup1[2].hp <= 0) {
                        fighting = false;
                        showResult('attacker lose, defender win');
                        break;
                    }
                    if (scope.grup2[0].hp <= 0 && scope.grup2[1].hp <= 0 && scope.grup2[2].hp <= 0) {
                        isAttackerVsDefenderDone = true;
                        increaseCounter();
                        continue;
                    }
                }

                if (isAttackerVsDefenderDone && !isDestroyingDecorDone) {
                    var isAnyDecorToDestroy = false;
                    for (var i = 0; i < playerDecors.length; i++) {
                        if (playerDecors[i].hp > 0) {
                            isAnyDecorToDestroy = true;
                            break;
                        }
                    }

                    if (isAnyDecorToDestroy) {
                        destroyDecor();
                    } else {
                        isDestroyingDecorDone = true;
                    }

                }

                if (isAttackerVsDefenderDone && isDestroyingDecorDone) {
                    if (mgoldHp > 0) {
                        destroyMgold();
                    } else {
                        fighting = false;
                        showResult('attacker win, defender lose');
                        break;
                    }
                }

                if (detik === duration) {
                    fighting = false;
                    showResult('times up. attacker gagal.');
                    break;
                }

                increaseCounter();

            } while (fighting)

            /*  
             while (fighting) {
             grup1vsgrup2();
             grup2vsgrup1();
             
             if (scope.grup1[0].hp <= 0 && scope.grup1[1].hp <= 0 && scope.grup1[2].hp <= 0) {
             fighting = false;
             showResult('attacker lose, defender win');
             }
             
             if (scope.grup2[0].hp <= 0 && scope.grup2[1].hp <= 0 && scope.grup2[2].hp <= 0) {
             fighting = false;
             //showResult('attacker win, defender lose');
             increaseCounter();
             destroyDecor();
             break;
             }
             
             if (detik === 30) {
             fighting = false;
             showResult('times up. attacker dikalahkan defender');
             }
             
             increaseCounter();
             }
             */

        }

        function init(result) {
            scope.Chars = result;


            // duel();
        }

        req.success(init);
    }

    app.controller('Controller', ['$scope', '$http', Controller]);
})(this);