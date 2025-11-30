/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

(function ($w) {
    'use strict';
    var $ = $w.jQuery;
    var to = {};
    var currentScene = 0;
    var scene = [];
    var eventClick;

    scene[0] = {
        text: "Hello, welcome to Hatch Market! I, Orodocus will guide you through this tutorial to become a Hatcher. Let's start with the menu",
        fn: function () {
            
        }
    };
    scene[1] = {
        text: "In the 'shop' menu, you can buy diamond and incubator to hatch the egg",
        fn: function () {
            $w.GameApp.rootScope.setSlide(0);
            var allmenu = $('#t-bottomNavWrapper .bottomNav li');
            $(allmenu).removeClass('focus');
            $(allmenu[0]).addClass('focus');
        }
    };
    scene[2] = {
        text: "The 'character' menu will help you to get to know the selection of monsters",
        fn: function () {
            $w.GameApp.rootScope.setSlide(1);
            var allmenu = $('#t-bottomNavWrapper .bottomNav li');
            $(allmenu).removeClass('focus');
            $(allmenu[1]).addClass('focus');
        }
    };
    scene[3] = {
        text: "'Hatch' is the place to hatch your eggs",
        fn: function () {
            $w.GameApp.rootScope.setSlide(2);
            var allmenu = $('#t-bottomNavWrapper .bottomNav li');
            $(allmenu).removeClass('focus');
            $(allmenu[2]).addClass('focus');
        }
    };
    scene[4] = {
        text: "In 'island', you and your monsters can start farming for coins",
        fn: function () {
            $w.GameApp.rootScope.setSlide(3);
            var allmenu = $('#t-bottomNavWrapper .bottomNav li');
            $(allmenu).removeClass('focus');
            $(allmenu[3]).addClass('focus');
        }
    };
    scene[5] = {
        text: "'Spread' is the place to spread your egg codes to social medias",
        fn: function () {
            $w.GameApp.rootScope.setSlide(4);
            var allmenu = $('#t-bottomNavWrapper .bottomNav li');
            $(allmenu).removeClass('focus');
            $(allmenu[4]).addClass('focus');
        }
    };
    scene[6] = {
        text: " Lastly, in 'redeem', you can exchange your coins with exciting gifts",
        fn: function () {
            $w.GameApp.rootScope.setSlide(5);
            var allmenu = $('#t-bottomNavWrapper .bottomNav li');
            $(allmenu).removeClass('focus');
            $(allmenu[5]).addClass('focus');
        }
    };
    scene[7] = {
        text: "Let's get started. To receive an egg, you will need eggcode from other users. But for tutorial's sake, we're using 'FREECODE' as your eggcode",
        fn: function () {
            $w.GameApp.rootScope.setSlide(2);
            var allmenu = $('#t-bottomNavWrapper .bottomNav li');
            $(allmenu).removeClass('focus');
        }
    };
    scene[8] = {
        text: " Enter 'FREECODE' and select confirm",
        fn: function () {
            $w.GameApp.rootScope.setSlide(2);
            var allmenu = $('#t-bottomNavWrapper .bottomNav li');
            $(allmenu).removeClass('focus');
        }
    };
    scene[9] = {
        text: '',
        fn: function () {
            $('#tutorial-section').hide();
            $('#inputCodeButton').click($w.GameApp.rootScope.enterCode);
            $('#inputCodeButton').addClass('animated bounce');

            $('#t-header .inner').html('<p>Confirm Enter Code</p>');
            $('#t-header').show();
        }
    };
    scene[10] = {
        text: "You have received your first egg! Remember, in the future you need to search for hashtag #hatchmarket in social medias for eggcode.",
        fn: function () {
            $('#tutorial-section').show();
            $('#t-header .inner').html('');
            $('#t-header').hide();
        }
    };
    scene[11] = {
        text: "Now, let's use the incubator to hatch the egg",
        fn: function () {
            $('#tutorial-section').show();

        }
    };
    scene[12] = {
        text: "The faded color shows that you don't own the selected incubator",
        fn: function () {
            var t1 = '<img src="asset/img/egg-incubator/Incubator-Lv.1-outline.png" style="width:30vw;">';
            $('#t-content').html(t1);
        }
    };
    scene[13] = {
        text: 'And vice versa. This is a mini incubator. You will receive it every six hours for free',
        fn: function () {
            var t1 = '<img src="asset/img/egg-incubator/Incubator-Lv.1.png" style="width:30vw;">';
            $('#t-content').html(t1);
        }
    };
    scene[14] = {
        text: "You can buy premium incubators in 'shop' menu",
        fn: function () {
            var t1 = '<table style="margin:auto;" id="t-active-incubator"><tr class="row1"><td class="col-left"><img src="asset/img/egg-incubator/Incubator-Lv.4.png" style="width:30vw;"></td><td class="col-right"><img src="asset/img/egg-incubator/Incubator-Lv.5.png" style="width:30vw;"></td></tr><tr class="row2"><td class="col-left"><img src="asset/img/egg-incubator/Incubator-Lv.2.png" style="width:25vw;"></td><td class="col-right"><img src="asset/img/egg-incubator/Incubator-Lv.3.png" style="width:25vw;"></td></tr></table>';
            $('#t-content').html(t1);
        }
    };
    scene[15] = {
        text: "Let's hatch the egg! Select your mini incubator!",
        fn: function () {
            $('#t-content').html('');
        }
    };
    scene[16] = {
        text: '',
        fn: function () {
            $('#tutorial-section').hide();
            //$('#hatchingAreaHeader').hide();
            $('#t-header .inner').html('<p>Select mini incubator</p>');
            $('#t-header').show();
            $w.GameApp.rootScope.t_chooseIncubator();
        }
    };
    scene[17] = {
        text: 'Your egg is being hatched',
        fn: function () {
            $('#tutorial-section').show();
            //$('#hatchingAreaHeader').show();
            $('#t-header .inner').html('');
            $('#t-header').hide();
            //$w.GameApp.rootScope.onScene17();
        }
    };
    scene[18] = {
        text: 'This is the time indicator for the duration of hatching',
        fn: function () {
            eventClick = function () {
                var dr = $('#slot-1 .hatchingDuration').clone();
                $('#t-content').html(dr);
            };
            var dr = $('#slot-1 .hatchingDuration').clone();
            $('#t-content').html(dr);
            $w.addEventListener('serverdatetick', eventClick);
        }
    };
    scene[19] = {
        text: "Below it is the shortcut to finish hatching in no time. Let's select it for now",
        fn: function () {
            $w.removeEventListener('serverdatetick', eventClick);
            $('#slot-1 .borderBox.actionButton').addClass('animated bounce');
            $('#t-content').html('');
        }
    };
    scene[20] = {
        text: '',
        fn: function () {
            $('#tutorial-section').hide();
            //$('#hatchingAreaHeader').hide();
            $('#t-header .inner').html('<p>Select Finish Now</p>');
            $('#t-header').show();
            $('#slot-1 .borderBox.actionButton').removeClass('animated bounce');
            $('#slot-1 .borderBox.actionButton').addClass('animated bounceIn');
        }
    };
    scene[21] = {
        text: '',
        fn: function () {
            $('#tutorial-section').hide();
            //$('#hatchingAreaHeader').hide();
            $('#t-header .inner').html('<p>Select Open Now</p>');
            $('#t-header').show();

            $('#slot-1 .borderBox.actionButton.done').addClass('animated bounce');
        }
    };
    scene[22] = {
        text: "Wow! You've received your first monster!",
        fn: function () {
            $('#tutorial-section').show();
            //$('#hatchingAreaHeader').show();
            $('#t-header').hide();
            //$w.GameApp.rootScope.onScene22();

            /*
            $w.setTimeout(function () {
                $w.tutorial.next();
            }, 2500);
            */
        }
    };
    scene[23] = {
        text: '',
        fn: function () {
            $('#tutorial-section').hide();
            $('#modalChar .tutorial-header-enter-egg').show();
        }
    };
    scene[24] = {
        text: "Now let's head to 'spread' menu to share your eggcode",
        fn: function () {
            $('#tutorial-section').show();

        }
    };
    scene[25] = {
        text: '',
        fn: function () {
            $('#tutorial-section').hide();
            $('#t-header .inner').html('<p>Select spread</p>');
            $('#t-header').show();

            $('#menuspreading').click(function () {
                $w.GameApp.rootScope.setSlide(4);
                $w.tutorial.next();
            });
        }
    };
    scene[26] = {
        text: "This is a list of the eggcodes that you own. Let's spread 'em!",
        fn: function () {
            $('#tutorial-section').show();
            $('#t-header').hide();
        }
    };
    scene[27] = {
        text: '.',
        fn: function () {
            var firstChar = $w.GameApp.rootScope.playerChars[0];
            //console.log(firstChar);
            $('#tutorial-section').hide();
            $('#t-header .inner').html('<p>Now, Select "'+firstChar.nickname+'"</p>');
            $('#t-header').show();
        }
    };
    scene[28] = {
        text: "There are 2 types of eggcode, silver and golden.",
        fn: function () {
            $('#tutorial-section').show();
            $('#t-header').hide();
        }
    };
    scene[29] = {
        text: "Golden eggcode can be attained by hatching your egg with premium incubators except mini incubator. If your golden eggcode is hatched by other players using premium incubators, you will receive 50 coins for every egg they hatched",
        fn: function () {
            

        }
    };
    scene[30] = {
        text: 'Silver eggcode can be attained by hatching your egg with mini incubator. While if silver eggcode is hatched 10 times by other players using mini incubator, you will automatically receive a stone incubator (premium)',
        fn: function () {


        }
    };
    scene[31] = {
        text: "Now, let's spread your eggcode to your social medias. Don't forget to include hashtag #hatchmarket in all your shared post!",
        fn: function () {


        }
    };
    scene[32] = {
        text: '',
        fn: function () {
            $('#tutorial-section').hide();
            $('#t-header .inner').html("<p>Select your social media's platform</p><p> post with hashtag #hatchmarket!</p>");
            $('#t-header').show();
        }
    };
    to.setScene = function (idx) {
        if (idx > (scene.length - 1)) {
            return;
        }
        var txt = scene[idx].text;
        var cbfunc = scene[idx].fn;
        currentScene = idx;
        $('#t-bottom-info-text').html(txt);
        cbfunc();
    };
    to.next = function () {
        var idx = currentScene + 1;
        to.setScene(idx);
    };

    //$w.addEventListener('gameappready', function () {
    //    $w.setTimeout(function () {
    //        to.setScene(0);
    //        $('#tutorial-section').show();
    //    }, 1000);
    //});

    $w.tutorial = to;
})(this);
