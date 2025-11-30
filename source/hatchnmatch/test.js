/*
 (function ($w) {
 var container, stats;
 var camera, scene, renderer;
 var cube, plane;
 var targetRotation = 0;
 var targetRotationOnMouseDown = 0;
 var mouseX = 0;
 var mouseXOnMouseDown = 0;
 var windowHalfX = window.innerWidth / 2;
 var windowHalfY = window.innerHeight / 2;
 
 init();
 animate();
 
 function init() {
 container = $w.document.createElement('div');
 $w.document.body.appendChild(container);
 
 camera = new $w.THREE.PerspectiveCamera(70, $w.innerWidth / $w.innerHeight, 1, 1000);
 camera.position.y = 150;
 camera.position.z = 500;
 scene = new $w.THREE.Scene();
 
 // Cube
 var geometry = new $w.THREE.BoxGeometry(256, 256, 256);
 for (var i = 0; i < geometry.faces.length; i += 2) {
 var hex = Math.random() * 0xffffff;
 geometry.faces[ i ].color.setHex(hex);
 geometry.faces[ i + 1 ].color.setHex(hex);
 }
 //console.log(geometry);
 
 var material = new $w.THREE.MeshBasicMaterial({vertexColors: $w.THREE.FaceColors, overdraw: 0.5});
 cube = new $w.THREE.Mesh(geometry, material);
 cube.position.y = 150;
 
 
 var materials = (function () {
 var materials = [];
 for (var i = 1; i <= 6; i++) {
 var img = new Image();
 img.src = 'hatchnmatch/assets/temp-' + i + '.png';
 var tex = new $w.THREE.Texture(img);
 img.tex = tex;
 img.onload = function () {
 this.tex.needsUpdate = true;
 };
 var mat = new $w.THREE.MeshBasicMaterial({color: 0xffffff, map: tex});
 materials.push(mat);
 }
 return materials;
 })();
 
 //var cubeSidesMaterial = new $w.THREE.MultiMaterial(materials);
 var cubeGeometry = new $w.THREE.BoxBufferGeometry(100, 100, 100, 1, 1, 1);
 
 var cube2 = new $w.THREE.Mesh(cubeGeometry, materials);
 
 scene.add(cube2);
 
 
 //var mtr =  $w.THREE.MeshBasicMaterial({});
 //console.log(mtr);
 
 
 // Plane
 var geometry = new $w.THREE.PlaneBufferGeometry(200, 200);
 geometry.rotateX(-Math.PI / 2);
 
 var material = new $w.THREE.MeshBasicMaterial({color: 0xe0e0e0, overdraw: 0.5});
 plane = new $w.THREE.Mesh(geometry, material);
 scene.add(plane);
 renderer = new $w.THREE.CanvasRenderer();
 renderer.setClearColor(0xf0f0f0);
 renderer.setPixelRatio($w.devicePixelRatio);
 renderer.setSize($w.innerWidth, $w.innerHeight);
 container.appendChild(renderer.domElement);
 stats = new Stats();
 container.appendChild(stats.dom);
 
 //$w.document.addEventListener('mousedown', onDocumentMouseDown, false);
 //$w.document.addEventListener('touchstart', onDocumentTouchStart, false);
 //$w.document.addEventListener('touchmove', onDocumentTouchMove, false);
 //$w.addEventListener('resize', onWindowResize, false);
 
 }
 function onWindowResize() {
 windowHalfX = $w.innerWidth / 2;
 windowHalfY = $w.innerHeight / 2;
 camera.aspect = $w.innerWidth / $w.innerHeight;
 camera.updateProjectionMatrix();
 renderer.setSize($w.innerWidth, $w.innerHeight);
 }
 //
 function onDocumentMouseDown(event) {
 event.preventDefault();
 $w.document.addEventListener('mousemove', onDocumentMouseMove, false);
 $w.document.addEventListener('mouseup', onDocumentMouseUp, false);
 $w.document.addEventListener('mouseout', onDocumentMouseOut, false);
 mouseXOnMouseDown = event.clientX - windowHalfX;
 targetRotationOnMouseDown = targetRotation;
 }
 function onDocumentMouseMove(event) {
 mouseX = event.clientX - windowHalfX;
 targetRotation = targetRotationOnMouseDown + (mouseX - mouseXOnMouseDown) * 0.02;
 }
 function onDocumentMouseUp(event) {
 $w.document.removeEventListener('mousemove', onDocumentMouseMove, false);
 $w.document.removeEventListener('mouseup', onDocumentMouseUp, false);
 $w.document.removeEventListener('mouseout', onDocumentMouseOut, false);
 }
 function onDocumentMouseOut(event) {
 $w.document.removeEventListener('mousemove', onDocumentMouseMove, false);
 $w.document.removeEventListener('mouseup', onDocumentMouseUp, false);
 $w.document.removeEventListener('mouseout', onDocumentMouseOut, false);
 }
 function onDocumentTouchStart(event) {
 if (event.touches.length === 1) {
 event.preventDefault();
 mouseXOnMouseDown = event.touches[ 0 ].pageX - windowHalfX;
 targetRotationOnMouseDown = targetRotation;
 }
 }
 function onDocumentTouchMove(event) {
 if (event.touches.length === 1) {
 event.preventDefault();
 mouseX = event.touches[ 0 ].pageX - windowHalfX;
 targetRotation = targetRotationOnMouseDown + (mouseX - mouseXOnMouseDown) * 0.05;
 }
 }
 //
 function animate() {
 requestAnimationFrame(animate);
 stats.begin();
 render();
 stats.end();
 }
 function render() {
 //plane.rotation.y = cube.rotation.y += (targetRotation - cube.rotation.y) * 0.05;
 cube.rotation.x += 0.005;
 cube.rotation.y += 0.01;
 
 //plane.rotation.y = cube.rotation.y;
 //plane.rotation.x = cube.rotation.x;
 
 renderer.render(scene, camera);
 }
 })(this);
 */

(function ($w) {
    var width = 300;
    var height = 500;
    var targetRotation = 0;
    var targetRotationOnMouseDown = 0;
    var mouseX = 0;
    var mouseXOnMouseDown = 0;
    var windowHalfX = window.innerWidth / 2;
    var windowHalfY = window.innerHeight / 2;

    var renderer = new $w.THREE.WebGLRenderer({antialias: true, alpha: true});
    renderer.setSize(width, height);
    renderer.setClearColor(0xf0f0f0);

    $w.document.body.appendChild(renderer.domElement);

    var scene = new $w.THREE.Scene();

    var materials = (function () {
        var materials = [];
        for (var i = 1; i <= 6; i++) {
            var img = new Image();
            img.src = 'hatchnmatch/assets/temp-' + i + '.jpg';
            var tex = new $w.THREE.Texture(img);
            img.tex = tex;
            img.onload = function () {
                this.tex.needsUpdate = true;
            };
            var mat = new $w.THREE.MeshBasicMaterial({color: 0xffffff, map: tex});
            materials.push(mat);
        }
        
        return materials;
    })();

    var cubeGeometry = new $w.THREE.CubeGeometry(100, 100, 100);
    //var cubeMaterial = new $w.THREE.MeshLambertMaterial({color: 0xffffff});
    var cube = new $w.THREE.Mesh(cubeGeometry, materials);
    cube.rotation.y = Math.PI * 45 / 180;
    scene.add(cube);
    scene.background = 0xffffff;

    console.log($w.THREE);

    var camera = new $w.THREE.PerspectiveCamera(45, width / height, 0.1, 10000);
    camera.position.y = 0;
    camera.position.z = 300;
    camera.lookAt(cube.position);

    scene.add(camera);

    var skyboxGeometry = new $w.THREE.CubeGeometry(10000, 10000, 10000);
    var skyboxMaterial = new $w.THREE.MeshBasicMaterial({color: 0xffffff, side: $w.THREE.BackSide});
    var skybox = new $w.THREE.Mesh(skyboxGeometry, skyboxMaterial);

    scene.add(skybox);

    var pointLight = new $w.THREE.PointLight(0xffffff);
    pointLight.position.set(0, 300, 200);

    scene.add(pointLight);
    scene.background = new $w.THREE.Color(0xffffff);

    $w.document.addEventListener('mousedown', onDocumentMouseDown, false);
    $w.document.addEventListener('touchstart', onDocumentTouchStart, false);
    $w.document.addEventListener('touchmove', onDocumentTouchMove, false);
    $w.addEventListener('resize', onWindowResize, false);

    function render() {
        requestAnimationFrame(render);

        //cube.rotation.y -= clock.getDelta();
        //cube.rotation.x += 0.005;
        cube.rotation.y += (targetRotation - cube.rotation.y) * 0.05;
        //cube.rotation.x += (targetRotation - cube.rotation.x) * 0.05;

        renderer.render(scene, camera);
    }

    function onWindowResize() {
        windowHalfX = $w.innerWidth / 2;
        windowHalfY = $w.innerHeight / 2;
        camera.aspect = $w.innerWidth / $w.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize($w.innerWidth, $w.innerHeight);
    }
    //
    function onDocumentMouseDown(event) {
        //event.preventDefault();
        $w.document.addEventListener('mousemove', onDocumentMouseMove, false);
        $w.document.addEventListener('mouseup', onDocumentMouseUp, false);
        $w.document.addEventListener('mouseout', onDocumentMouseOut, false);
        mouseXOnMouseDown = event.clientX - windowHalfX;
        targetRotationOnMouseDown = targetRotation;
    }
    function onDocumentMouseMove(event) {
        mouseX = event.clientX - windowHalfX;
        targetRotation = targetRotationOnMouseDown + (mouseX - mouseXOnMouseDown) * 0.02;
    }
    function onDocumentMouseUp(event) {
        $w.document.removeEventListener('mousemove', onDocumentMouseMove, false);
        $w.document.removeEventListener('mouseup', onDocumentMouseUp, false);
        $w.document.removeEventListener('mouseout', onDocumentMouseOut, false);
    }
    function onDocumentMouseOut(event) {
        $w.document.removeEventListener('mousemove', onDocumentMouseMove, false);
        $w.document.removeEventListener('mouseup', onDocumentMouseUp, false);
        $w.document.removeEventListener('mouseout', onDocumentMouseOut, false);
    }
    function onDocumentTouchStart(event) {
        if (event.touches.length === 1) {
            //event.preventDefault();
            mouseXOnMouseDown = event.touches[ 0 ].pageX - windowHalfX;
            targetRotationOnMouseDown = targetRotation;
        }
    }
    function onDocumentTouchMove(event) {
        if (event.touches.length === 1) {
            //event.preventDefault();
            mouseX = event.touches[ 0 ].pageX - windowHalfX;
            targetRotation = targetRotationOnMouseDown + (mouseX - mouseXOnMouseDown) * 0.05;
        }
    }

    render();
})(this);

/*
 (function ($w) {
 var camera, scene, renderer;
 var mesh;
 
 init();
 animate();
 
 function init() {
 camera = new $w.THREE.PerspectiveCamera(70, $w.innerWidth / $w.innerHeight, 1, 1000);
 camera.position.z = 400;
 scene = new $w.THREE.Scene();
 
 
 var loader = new $w.THREE.CubeTextureLoader();
 loader.setPath('hatchnmatch/assets/');
 
 var textureCube = loader.load([
 'temp-1.jpg', 'temp-2.jpg',
 'temp-3.jpg', 'temp-4.jpg',
 'temp-5.jpg', 'temp-6.jpg'
 ]);
 
 
 //var texture = new THREE.TextureLoader().load('textures/crate.gif');
 //var geometry = new $w.THREE.BoxBufferGeometry(200, 200, 200);
 //var material = new THREE.MeshBasicMaterial({map: texture});
 
 var geometry = new $w.THREE.BoxGeometry(200,200,200);
 var material = new $w.THREE.MeshBasicMaterial( { color: 0xffffff, envMap: textureCube } );
 
 mesh = new $w.THREE.Mesh(geometry, material);
 scene.add(mesh);
 
 
 
 renderer = new $w.THREE.WebGLRenderer();
 renderer.setPixelRatio($w.devicePixelRatio);
 renderer.setSize($w.innerWidth, $w.innerHeight);
 renderer.setClearColor(0xffffff);
 
 $w.document.body.appendChild(renderer.domElement);
 //
 $w.window.addEventListener('resize', onWindowResize, false);
 }
 function onWindowResize() {
 camera.aspect = $w.innerWidth / $w.innerHeight;
 camera.updateProjectionMatrix();
 renderer.setSize($w.innerWidth, $w.innerHeight);
 }
 function animate() {
 requestAnimationFrame(animate);
 
 mesh.rotation.x += 0.005;
 mesh.rotation.y += 0.01;
 renderer.render(scene, camera);
 }
 })(this);
 */

