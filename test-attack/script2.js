
(function ($w) {
	'use strict';
    var $ = $w.jQuery;
    var app = $w.angular.module("gamesapp", []);

    var grup1 = [1, 2, 3];
    var grup2 = [1, 2, 3];
    //var grup2 = [5, 12, 8] [4, 10, 9];

    var incrementId = 1;

    function Monster(cobj, lv) {
        this.id = incrementId;
        this.level = (lv) ? Number(lv) : 1;
        this.charId = Number(cobj.id);
        this.name = cobj.name;
        this.speed = String(cobj.speed).toLowerCase();
        this.initHp = Number(cobj.attack.hp);
        this.hp = (function (that) {
            var increasedHp = 0;

            if (that.level === 2) {
                increasedHp = 10 / 100 * that.initHp;
            }
            if (that.level === 3) {
                increasedHp = 20 / 100 * that.initHp;
            }

            return Math.floor(that.initHp + increasedHp);
        })(this);
        this.totalHp = this.hp;
        this.damage = (function (that) {
            var increasedDamage = 0;

            if (that.level === 2) {
                increasedDamage = 10 / 100 * cobj.attack.damage;
            }
            if (that.level === 3) {
                increasedDamage = 20 / 100 * cobj.attack.damage;
            }

            return Math.floor(cobj.attack.damage + increasedDamage);
        })(this);
        this.initDamage = this.damage;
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
        this.escape = 0;

        incrementId++;
    }

    function Controller(scope, http) {
        var req = http.get('characters.json');
        var detik = 0;
        var timing = 0;
        var playerDecors = [];
        var mgoldHp = 0;
        var anyEscapeChar = false;

        scope.Chars = [];
        scope.grup1 = [];
        scope.grup2 = [];
        scope.form = {
            attacker: grup1,
            attackerLevel: [1, 1, 1],
            defender: grup2,
            defenderLevel: [1, 1, 1],
            totalDecor: 1,
            decorHp: 100,
            mgoldHp: 1000,
            duration: 30
        };
        scope.fight = function () {
            console.clear();
            grup1 = scope.form.attacker;
            grup2 = scope.form.defender;

            $w.clearInterval(scope.interval);
            $w.setTimeout(duel, 350);
        };

        scope.interval;
        scope.countdown = 0;
        scope.escapeAttack = escapeAttack;
        scope.attackSpecial = 10;

        function escapeAttack(posn) {
            var momon = {};
            for (var i = 0; i < scope.grup1.length; i++) {
                if (i === Number(posn)) {
                    momon = scope.grup1[i];
                    break;
                }
            }

            var text = momon.name + ' curi serangan di detik ke-' + detik;
            $w.document.getElementById('escape_text').innerHTML = text;

            var bonus = Number(scope.attackSpecial);

            momon.escape = 1;
            momon.damage = Math.ceil(momon.damage + (bonus / 100 * momon.damage));

            updateMonster(momon, 1);
            anyEscapeChar = true;
        }

        function showCountdown() {
            $w.document.getElementById('countdown').innerHTML = scope.countdown;
        }

        function initLiveResult() {

            //-- hp attacker
            for (var i = 0; i < 3; i++) {
                var aMomon = scope.grup1[i];
                var aDivName = $w.document.getElementById('a_' + i + '_name');
                var aDivHp = $w.document.getElementById('a_' + i + '_hp');
                if (aMomon) {
                    aDivName.innerHTML = aMomon.name + '-' + aMomon.id;
                    aDivHp.innerHTML = 100;
                } else {
                    aDivName.innerHTML = '-';
                    aDivHp.innerHTML = '-';
                }
            }

            //-- hp defender
            for (var i = 0; i < 3; i++) {
                var aMomon = scope.grup2[i];
                var aDivName = $w.document.getElementById('d_' + i + '_name');
                var aDivHp = $w.document.getElementById('d_' + i + '_hp');
                if (aMomon) {
                    aDivName.innerHTML = aMomon.name + '-' + aMomon.id;
                    aDivHp.innerHTML = 100;
                } else {
                    aDivName.innerHTML = '-';
                    aDivHp.innerHTML = '-';
                }
            }

            //-- hp decor
            for (var i = 0; i < 5; i++) {
                var ddiv = $w.document.getElementById('decor_' + i + '_hp');
                var decor = playerDecors[i];
                if (decor) {
                    ddiv.innerHTML = 100;
                } else {
                    ddiv.innerHTML = '-';
                }
            }

            //-- curi serangan
            $w.document.getElementById('escape_text').innerHTML = '';

            $w.document.getElementById('mgold_hp').innerHTML = 100;

        }

        function showLiveResult() {
            //-- attacker
            for (var i = 0; i < scope.grup1.length; i++) {
                var div = $w.document.getElementById('a_' + i + '_hp');
                var momon = scope.grup1[i];
                var hpLeft = Math.ceil(momon.hp / momon.totalHp * 100);

                div.innerHTML = hpLeft;
            }

            //--defender
            for (var i = 0; i < scope.grup2.length; i++) {
                var div = $w.document.getElementById('d_' + i + '_hp');
                var momon = scope.grup2[i];
                var hpLeft = Math.ceil(momon.hp / momon.totalHp * 100);

                div.innerHTML = hpLeft;
            }
        }

        function increaseCounter() {
            timing = timing + 250;
            detik = detik + 0.25;

            if ((timing % 1000) === 0) {
                scope.countdown = Number(scope.countdown) - 1;
                showCountdown();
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

        function findEnemy(hero, grup) {
            //-- cek lawan sesuai peran
            //-- ambil lawan yang darahnya lebih banyak
            //-- ambil lawan yang sejenis perannya
            var result = null;
            var enemygrup = (grup === 1) ? scope.grup2 : scope.grup1;
            var matchEnemies = [];
            var enemyBySameRole = [];
            var lastEnemy = (function (pcid) {
                var result = null;
                for (var i = 0; i < enemygrup.length; i++) {
                    if (pcid === enemygrup[i].id) {
                        result = enemygrup[i];
                    }
                }
                return result;
            })(hero.doingHit);

            if (lastEnemy && lastEnemy.hp > 0 && lastEnemy.escape === 0) {
                //console.log(lastEnemy);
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
                    if (enemygrup[i].escape === 1) {
                        continue;
                    }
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
                if (hero.etarget === enemygrup[i].role && enemygrup[i].escape === 0) {
                    matchEnemies.push(enemygrup[i]);
                }

                if (hero.role === enemygrup[i].role && enemygrup[i].escape === 0) {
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

            //  console.log(hero);
        }
        function updateDecor(decorObj) {
            if (decorObj.hp < 0) {
                decorObj = 0;
            }
            for (var i = 0; i < playerDecors.length; i++) {

                if (playerDecors[i].name === decorObj.name) {
                    var ddiv = $w.document.getElementById('decor_' + i + '_hp');
                    var hpLeft = Math.ceil(decorObj.hp / decorObj.totalHp * 100);
                    playerDecors[i] = decorObj;
                    ddiv.innerHTML = hpLeft;
                    break;
                }
            }

        }
        function updateMgold() {
            var totalHp = Number(scope.form.mgoldHp);
            var hpLeft = Math.ceil(mgoldHp / totalHp * 100);
            var mdiv = $w.document.getElementById('mgold_hp');

            mdiv.innerHTML = hpLeft;
        }
        function checkIfStillHaveAliveChar(whichGroup) {
            var charsInGrup = (whichGroup === 1) ? scope.grup1 : scope.grup2;
            var result = [];

            for (var i = 0; i < charsInGrup.length; i++) {
                if (charsInGrup[i].hp > 0) {
                    //result = true;
                    result.push(charsInGrup[i]);
                    //break;
                }
            }
            return result;
        }
        function duel() {
            var fighting = true;
            var nDecor = Number(scope.form.totalDecor);
            var duration = Number(scope.form.duration);

            mgoldHp = Number(scope.form.mgoldHp);
            playerDecors = (function () {
                function Decoration(name) {
                    this.hp = Number(scope.form.decorHp);
                    this.totalHp = this.hp;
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

                    if (enemy !== null && isCanHitting && hero.hp > 0 && hero.escape === 0) {
                        enemy.hp = enemy.hp - hero.damage;
                        hero.doingHit = enemy.id;
                        updateMonster(enemy, 2);
                        updateMonster(hero, 1);
                        var text = 'detik ke-' + detik + ' ' + hero.name + '(' + hero.id + ')[att] ' + hero.hp + ' hit ' + enemy.name + '(' + enemy.id + ') ' + enemy.hp;
                        console.log(text);
                    }
                }
                showLiveResult();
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
                showLiveResult();
            };

            var destroyMgold = function () {
                var aliveChars = (function () {
                    var data = [];

                    for (var i = 0; i < scope.grup1.length; i++) {
                        if (scope.grup1[i].hp > 0 && scope.grup1[i].escape === 0) {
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

                    updateMgold();
                }
            };
            var destroyDecor = function () {
                var aliveChars = (function () {
                    var data = [];

                    for (var i = 0; i < scope.grup1.length; i++) {
                        if (scope.grup1[i].hp > 0 && scope.grup1[i].escape === 0) {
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

            var escapeCharAttack = function () {
                var momon = null;
                for (var i = 0; i < scope.grup1.length; i++) {
                    if (scope.grup1[i].escape === 1 && scope.grup1[i].hp > 0) {
                        momon = scope.grup1[i];
                        break;
                    }
                }
                if (momon === null) {
                    return;
                }

                var isAnyDecorToDestroy = false;
                for (var i = 0; i < playerDecors.length; i++) {
                    if (playerDecors[i].hp > 0) {
                        isAnyDecorToDestroy = true;
                        //break;
                    }
                }

                var isCanHitting = isMonsterCanHitting(momon);

                if (isAnyDecorToDestroy) {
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

                    if (decorTarget !== null && isCanHitting) {
                        decorTarget.hp = decorTarget.hp - momon.damage;
                        if (decorTarget.hp < 0) {
                            decorTarget.hp = 0;
                        }
                        updateDecor(decorTarget);
                        console.log('detik ke-' + detik + ' ' + momon.name + '(' + momon.id + ') hit ' + decorTarget.name + ' ' + decorTarget.hp);

                        return;
                    }
                }

                if (!isAnyDecorToDestroy && mgoldHp > 0) {

                    if (mgoldHp > 0 && isCanHitting) {
                        mgoldHp = mgoldHp - momon.damage;
                        if (mgoldHp < 0) {
                            mgoldHp = 0;
                        }
                        console.log('detik ke-' + detik + ' ' + momon.name + '(' + momon.id + ') hit gunung emas ' + mgoldHp);
                    }

                    updateMgold();
                    return;
                }
            };

            var defenderVsEscapeChar = function () {
                for (var i = 0; i < scope.grup2.length; i++) {
                    var hero = scope.grup2[i];
                    var enemy = (function () {
                        var result = null;
                        for (var i = 0; i < scope.grup1.length; i++) {
                            if (scope.grup1[i].escape === 1 && scope.grup1[i].hp > 0) {
                                result = scope.grup1[i];
                                break;
                            }
                        }
                        return result;
                    })();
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

            scope.grup1 = [];
            scope.grup2 = [];

            detik = 0;
            timing = 0;
            anyEscapeChar = false;

            scope.countdown = duration;

            for (var i = 0; i < grup1.length; i++) {
                var char = getChar(grup1[i]);
                var level = (scope.form.attackerLevel[i] > 0) ? scope.form.attackerLevel[i] : 1;
                if (char) {
                    var mons = new Monster(char, level);
                    scope.grup1.push(mons);
                }
            }

            for (var i = 0; i < grup2.length; i++) {
                var char = getChar(grup2[i]);
                var level = (scope.form.defenderLevel[i] > 0) ? scope.form.defenderLevel[i] : 1;
                if (char) {
                    var mons = new Monster(char, level);
                    scope.grup2.push(mons);
                }
            }

            function doFighting() {
                var isAttackerStillHaveChar = checkIfStillHaveAliveChar(1);
                var isDefenderStillHaveChar = checkIfStillHaveAliveChar(2);

                increaseCounter();

                if (mgoldHp <= 0) {
                    showResult('attacker win');
                    $w.clearInterval(scope.interval);
                    return;
                }

                if (!isAttackerVsDefenderDone) {
                    grup1vsgrup2();
                    grup2vsgrup1();

                    if (isAttackerStillHaveChar.length === 1 && anyEscapeChar) {
                        defenderVsEscapeChar();
                    }

                    if (isAttackerStillHaveChar.length <= 0) {
                        fighting = false;
                        showResult('attacker lose, defender win');
                        //break;
                        $w.clearInterval(scope.interval);
                        return;
                    }

                    if (isDefenderStillHaveChar.length <= 0) {
                        isAttackerVsDefenderDone = true;
                        increaseCounter();
                        //continue;
                        return;
                    }

                }

                if (isAttackerVsDefenderDone && !isDestroyingDecorDone) {
                    var isAnyDecorToDestroy = false;
                    for (var i = 0; i < playerDecors.length; i++) {
                        if (playerDecors[i].hp > 0) {
                            isAnyDecorToDestroy = true;
                            //break;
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
                        //break;
                        $w.clearInterval(scope.interval);
                        return;
                    }
                }

                if (anyEscapeChar) {
                    escapeCharAttack();
                }

                if (detik === duration) {
                    fighting = false;
                    showResult('times up. attacker gagal.');
                    // break;
                    $w.clearInterval(scope.interval);
                    return;
                }

            }

            showCountdown();
            initLiveResult();
            scope.interval = $w.setInterval(doFighting, 250);
        }

        function init(result) {
            scope.Chars = result;


            // duel();
        }

        req.success(init);
    }

    app.controller('Controller', ['$scope', '$http', Controller]);
})(this);