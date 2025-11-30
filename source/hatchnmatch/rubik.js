/**
 * Render object 3d Cubic
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {
    var width = $w.innerWidth;
    var height = $w.innerHeight;
    var size = 10;
    var scale = 0.35;
    var renderer = (function () {
        var renderer = new $w.THREE.WebGLRenderer({antialias: true, alpha: true});
        renderer.setSize(width, height);
        renderer.setClearColor(0xffffff, 0);
        //renderer.setClearColor(0x000000, 1);
        renderer.setPixelRatio($w.devicePixelRatio);
        return renderer;
    })();
    var scene = new $w.THREE.Scene();
    var cube, cubeGeometry;
    var materials = [];
    var textures = [];
    var camera = (function () {
        var camera = new $w.THREE.PerspectiveCamera(45, tWidth / tHeight, 0.1, 10000);
        //camera.position.y = 80;
        //camera.position.x = -80;
        camera.position.z = size;
        //camera.lookAt(cube.position);

        return camera;
    })();
    var tWidth = 1080;
    var tHeight = 1920;
    var to_remove = [];
    var renderer3d = (function () {
        var renderer3d = {};
        renderer3d.view = renderer;
        //renderer3d.init = init;
        renderer3d.point = {x: 0, y: 0};
        renderer3d.showOff = function () {
            renderer3d.stopRendering = false;
            initRubic3d(true);
            console.log('show off rubic');
        };
        renderer3d.stopRendering = false;
        return renderer3d;
    })();

    /**
     * Scaling biar bisa masuk ke semua lebar device
     */
    (function () {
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
    })();

    function clearScene() {
        scene.remove(cube);
        scene.remove(camera);
        for (var i = materials.length - 1; i >= 0; i--) {
            materials[i].dispose();
            materials.slice(i, 1);
            delete materials[i];
        }
        materials = [];

        for (var i = textures.length - 1; i >= 0; i--) {
            textures[i].dispose();
            textures.slice(i, 1);
            delete textures[i];
        }
        textures = [];
        cubeGeometry.dispose();

        for (var i = to_remove.length - 1; i >= 0; i--) {
            if (to_remove[i].destroy) {
                to_remove[i].destroy();
                to_remove.slice(i, 1);
                delete to_remove[i];
            }
        }
        to_remove = [];

        $w.hatchNmatch.root.alpha = 1;
        //renderer3d.stopRendering = false;
    }

    function SwipeAreaCubic() {
        var res = $w.PIXI.loader.resources;
        var spr = new $w.PIXI.Sprite(res.swipearea.texture);
        var timerShow;

        function hideCubicRotateInteraction() {
            $w.clearTimeout(timerShow);
            if (!this.showing) {
                return;
            }
            $w.hatchNmatch.root.alpha = 1;
            renderer3d.stopRendering = true;

            clearScene();

            spr.showing = false;
        }

        function beginShowRubic3d(evt) {
            if (spr.showing) {
                return;
            }
            spr.initialPoint = evt.data.getLocalPosition(spr.parent);

            renderer3d.stopRendering = true;
            $w.hatchNmatch.root.alpha = 0;
            initRubic3d(false);
            spr.showing = true;
            //var hnm = $w.hatchNmatch;
            //var leftside = hnm.cubicArray.data[0];
            //console.log(leftside);
        }

        function rotatingRubic3d(evt) {
            // var popup = $w.hatchNmatch.containerList.popup.visible;
            if ($w.hatchNmatch.containerList.popup.visible || !this.showing) {
                return;
            }
            this.finalPoint = evt.data.getLocalPosition(this.parent);
            var distance = 0;
            var movedistance = 0;
            var maxRotation = Math.PI * 2;
            var speed = (5 / 100 * maxRotation);

            var lrAbs = Math.abs(this.finalPoint.x - this.initialPoint.x);
            var udAbs = Math.abs(this.finalPoint.y - this.initialPoint.y);

            if (lrAbs > udAbs) {
                //-- cek kiri kanan
                if (this.initialPoint.x < this.finalPoint.x) {
                    //-- kanan
                    distance = this.finalPoint.x - this.initialPoint.x;
                    movedistance = distance * 100 / 1080;
                    speed = (movedistance / 100 * maxRotation) * 2;
                    cube.rotation.y = cube.rotation.y + speed;

                    var maxAllow = maxRotation + (maxRotation / 2);
                    if (cube.rotation.y > maxAllow) {
                        cube.rotation.y = maxAllow;
                    }
                } else {
                    //-- kiri
                    distance = this.initialPoint.x - this.finalPoint.x;
                    movedistance = distance * 100 / 1080;
                    speed = (movedistance / 100 * maxRotation) * 2;
                    cube.rotation.y = cube.rotation.y - speed;

                    var maxAllow = maxRotation - (maxRotation / 2);
                    if (cube.rotation.y < maxAllow) {
                        cube.rotation.y = maxAllow;
                    }
                }
            } else {
                //-- cek atas bawah
                if (this.initialPoint.y < this.finalPoint.y) {
                    //-- bawah
                    distance = this.finalPoint.y - this.initialPoint.y;
                    movedistance = distance * 100 / 1080;
                    speed = (movedistance / 100 * maxRotation) * 2;
                    cube.rotation.x = cube.rotation.x + speed;

                    var maxAllow = maxRotation + (maxRotation / 2);
                    if (cube.rotation.x > maxAllow) {
                        cube.rotation.x = maxAllow;
                    }
                } else {
                    //-- atas
                    distance = this.initialPoint.y - this.finalPoint.y;
                    movedistance = distance * 100 / 1080;
                    speed = (movedistance / 100 * maxRotation) * 2;
                    cube.rotation.x = cube.rotation.x - speed;

                    var maxAllow = maxRotation - (maxRotation / 2);
                    if (cube.rotation.x < maxAllow) {
                        cube.rotation.x = maxAllow;
                    }
                }
            }

            renderer.render(scene, camera);
            this.initialPoint = $w.clone(this.finalPoint);
        }

        spr.height = 434;
        spr.position.y = 1410;
        spr.interactive = true;

        spr.touchstart = function(evt){
            timerShow = $w.setTimeout(function(){
                beginShowRubic3d(evt);
            }, 350);
        };
        spr.touchmove = rotatingRubic3d;
        spr.touchend = hideCubicRotateInteraction;
        spr.touchendoutside = hideCubicRotateInteraction;
        spr.alpha = 0;
        return spr;
    }

    function createImage(sideIdx) {
        var hnm = $w.hatchNmatch;
        var res = $w.PIXI.loader.resources;
        var rwidth = Math.floor(res.bgcube.texture.width * hnm.scale);
        var rheight = Math.floor(res.bgcube.texture.height * hnm.scale);
        var renderer = (function () {
            var renderer = new $w.PIXI.autoDetectRenderer(rwidth, rheight, $w.GameApp.rendererOptions, true);
            renderer.view.style.width = rwidth + 'px';
            renderer.view.style.height = rheight + 'px';

            //renderer.view.width = rwidth;
            //renderer.view.height = rheight;

            renderer.plugins.interaction.destroy();
            return renderer;
        })();

        var stage = new $w.PIXI.Container();
        var bg = (function () {
            var spr = new $w.PIXI.Sprite(res.bgcube.texture);
            return spr;
        })();
        var zcontainer = new $w.PIXI.Container();
        var idx = 0;

        for (var row = 0; row < 8; row++) {
            for (var col = 0; col < 8; col++) {
                var cid = hnm.cubicArray.data[sideIdx][idx];
                var spr = new $w.PIXI.Sprite(res['boxc_' + cid].texture);

                spr.position.x = col * (spr.width);
                spr.position.y = row * (spr.height);

                spr.idx = idx;
                spr.cid = cid;

                zcontainer.addChild(spr);
                idx++;
            }
        }

        bg.addChild(zcontainer);
        zcontainer.position.set(7, 7);
        stage.addChild(bg);
        //bg.width = rwidth;
        //bg.height = rheight;
        //bg.scale.set(hnm.scale, hnm.scale);
        //stage.width = rwidth;
        //stage.height = rheight;
        stage.scale.set(hnm.scale, hnm.scale);
        renderer.render(stage);

        to_remove.push(stage);

        return renderer.view;
    }

    function initRubic3d(isAnimating) {
        var maxRotation = Math.PI * 2;
        var speed = (5 / 100 * maxRotation);

        cube = (function () {
            materials = (function () {
                materials = [];
                for (var i = 0; i < 6; i++) {
                    var texture = new $w.THREE.CanvasTexture(createImage(i));
                    var mat = new $w.THREE.MeshBasicMaterial({color: 0xffffff, map: texture});
                    texture.minFilter = $w.THREE.LinearFilter;
                    materials.push(mat);
                    textures.push(texture);
                }
                materials.swap(0, 1);

                return materials;
            })();
            cubeGeometry = new $w.THREE.CubeGeometry(size, size, size);
            cube = new $w.THREE.Mesh(cubeGeometry, materials);
            //cube.rotation.y = Math.PI * 45 / 180;
            //cube.rotation.x = Math.PI * 45 / 180;

            cube.scale.set(scale, scale, scale);

            return cube;
        })();
        camera = (function () {
            var camera = new $w.THREE.PerspectiveCamera(45, tWidth / tHeight, 0.1, 10000);
            //camera.position.y = 80;
            //camera.position.x = -80;
            camera.position.z = size;
            //camera.lookAt(cube.position);

            return camera;
        })();
        scene.add(camera);
        scene.add(cube);

        camera.lookAt(cube.position);

        renderer3d.rendering = function () {
            if (renderer3d.stopRendering) {
                return;
            }
            var rotateCube = function () {

                if (cube.rotation.x !== maxRotation) {
                    cube.rotation.x = cube.rotation.x + (speed / 2);
                }

                if (cube.rotation.y !== maxRotation) {
                    cube.rotation.y = cube.rotation.y + (speed / 1);
                }
            };

            renderer.render(scene, camera);
            requestAnimationFrame(renderer3d.rendering);

            if (cube.rotation.y === maxRotation && cube.rotation.x === maxRotation) {
                $w.hatchNmatch.root.alpha = 1;
                renderer3d.stopRendering = true;
                clearScene();
            } else {
                rotateCube();
            }

        };

        if (!isAnimating) {
            cube.rotation.x = maxRotation;
            cube.rotation.y = maxRotation;
            renderer.render(scene, camera);
            renderer3d.stopRendering = true;
        } else {
            cube.rotation.x = 0;
            cube.rotation.y = 0;
            renderer3d.rendering();
        }

        $w.hatchNmatch.root.alpha = 0;

        /*
         function keypress(evt) {
         if (evt.key === 'a') {
         cube.rotation.y -= speed;
         }
         if (evt.key === 'd') {
         cube.rotation.y += speed;
         }
         if (evt.key === 'w') {
         cube.rotation.x -= speed;
         }
         if (evt.key === 's') {
         cube.rotation.x += speed;
         
         }
         renderer.render(scene, camera);
         //console.log(cube.rotation);
         }
         $w.addEventListener('keypress', keypress);
         */

    }

    function initializeRenderer() {
        var left = ($w.innerWidth - tWidth) / 2;

        renderer.setSize(tWidth, tHeight);

        var canvas3d = renderer.domElement;
        canvas3d.style.position = 'fixed';
        canvas3d.style.zIndex = '0';
        canvas3d.style.top = 0;
        canvas3d.style.left = left + 'px';
        //canvas3d.style.display = 'none';
        //var rheight = 70 / 100 * $w.innerHeight;
        //canvas3d.style.height = rheight + 'px';


        var canvas2d = $w.GameApp.renderer.view;
        canvas2d.style.position = 'fixed';
        canvas2d.style.top = 0;
        canvas2d.style.left = left + 'px';
        canvas2d.style.zIndex = '1';

        $w.jQuery('#gameLayout').append(renderer.domElement);
    }

    $w.addEventListener('hnmready', initializeRenderer);

    $w.GameApp.renderer3d = renderer3d;
    $w.GameApp.SwipeAreaCubic = SwipeAreaCubic;
})(this);