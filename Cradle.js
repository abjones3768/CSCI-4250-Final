//I will create a drinking bird 

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

let scene, camera, renderer, controls;
let cradle = new THREE.Group();
const matRed = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const matGrey = new THREE.MeshBasicMaterial({ color: 0xd3d3d3 });
const matYellow  = new THREE.MeshBasicMaterial({ color: 0xffff00 });
const matWhite = new THREE.MeshBasicMaterial({ color: 0xffffff }); 
const matBlack = new THREE.MeshBasicMaterial({ color: 0x000000 }); 
// Initialize scene
init();

// ──────────────────────────────────────────────────────────────────────────────
// SETUP (scene, camera, renderer)
// ──────────────────────────────────────────────────────────────────────────────
function init() {
  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x101418);

  // Camera
  const aspect = window.innerWidth / window.innerHeight;
  const orthoSize = 4;
  const height = orthoSize / 2;
  const width = height * aspect;

  camera = new THREE.OrthographicCamera(
    -width, width,
    height, -height,
    0.1, 100
  );

  camera.position.set(2, 2, 2);
  camera.lookAt(0, 0.5, 0);

  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  document.body.appendChild(renderer.domElement);

  // Controls
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.target.set(0, 0.5, 0);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
  directionalLight.position.set(5, 10, 5);
  scene.add(directionalLight);

  // Ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.8 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Grid helper
  const gridHelper = new THREE.GridHelper(10, 10);
  scene.add(gridHelper);


  // Axes helper
  const axesHelper = new THREE.AxesHelper(2);
  scene.add(axesHelper);

  createCradle();
  // Handle resize
  window.addEventListener('resize', onWindowResize);

  animate();
}

// ──────────────────────────────────────────────────────────────────────────────
// CREATE DRINKING BIRD
// ──────────────────────────────────────────────────────────────────────────────
function createCradle() {
  scene.add(cradle);
  
  //Base
  const base = new THREE.Mesh( 
    new THREE.BoxGeometry(1.3, 0.1, 2), 
    new THREE.MeshStandardMaterial( { color: 0x404040, roughness: 0.25, metalness:0.75 } ) 
  );
  base.position.y += 0.05;
  cradle.add(base);

  const silverBar = new THREE.Group();
  const rod = new THREE.Mesh( 
    new THREE.CylinderGeometry( 0.035, 0.035, 1.25, 32 ), 
    new THREE.MeshStandardMaterial( { color: 0xe0e4e8 , roughness: 0.25, metalness:0.8 } ) 
  );
  rod.position.y = 0.625;
  rod.position.x = 0.55;
  rod.position.z = 0.85;
  silverBar.add(rod);
  const rod2 = rod.clone(true);
  rod2.position.z = -0.85;
  silverBar.add(rod2);
  const rod3 = new THREE.Mesh( 
    new THREE.CylinderGeometry( 0.035, 0.035, 1.78, 32 ), 
    new THREE.MeshStandardMaterial( { color: 0xe0e4e8 , roughness: 0.25, metalness:0.8 } ) 
  );
  rod3.position.y += 1.245;
  rod3.position.x = 0.55;
  rod3.rotation.x = Math.PI/2;
  silverBar.add(rod3);
  cradle.add(silverBar);
  const silverBar2 = silverBar.clone(true);
  silverBar2.position.x = -1.1;
  cradle.add(silverBar2);

  //Ball
  const stringBall = new THREE.Group();
  const ball = new THREE.Mesh( 
    new THREE.SphereGeometry( 0.175, 32, 32), 
    new THREE.MeshStandardMaterial( { color: 0xe0e4e8 , roughness: 0.25, metalness:0.8 }) 
  );
  ball.position.y += 0.4;
  ball.position.z += 0.6
  stringBall.add(ball);

  const Ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.03, 0.01, 32, 48),
    new THREE.MeshStandardMaterial({ color: 0xe0e4e8 })
  );
  Ring.position.y += 0.58;
  Ring.position.z += 0.6;
  stringBall.add(Ring);

  const string = new THREE.Mesh( 
    new THREE.CylinderGeometry( 0.005, 0.005, 0.85, 32 ), 
    new THREE.MeshStandardMaterial( { color: 0xe0e4e8 } ) 
  );
  string.rotation.z = THREE.MathUtils.degToRad(-40);
  string.position.y = 0.93;
  string.position.x += 0.26;
  string.position.z += 0.6;
  stringBall.add(string);
  const string2 = string.clone(true);
  string2.rotation.z = THREE.MathUtils.degToRad(40);
  string2.position.x -= 0.52;
  stringBall.add(string2);

  stringBall.position.z -= 0.10
  const stringBall2 = stringBall.clone(true);
  stringBall2.position.z -= 0.35;
  const stringBall3 = stringBall.clone(true);
  stringBall3.position.z -= 0.7;
  const stringBall4 = stringBall.clone(true);
  stringBall4.position.z -= 1.05;

  cradle.add(stringBall);
  cradle.add(stringBall2);
  cradle.add(stringBall3);
  cradle.add(stringBall4);

}


// ──────────────────────────────────────────────────────────────────────────────
// RENDER LOOP
// ──────────────────────────────────────────────────────────────────────────────
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  
  renderer.render(scene, camera);
}

// ──────────────────────────────────────────────────────────────────────────────
// WINDOW RESIZE HANDLER
// ──────────────────────────────────────────────────────────────────────────────
function onWindowResize() {
  const aspect = window.innerWidth / window.innerHeight;

  const height = 4 / 2;
  const width = height * aspect;

  camera.left = -width;
  camera.right = width;
  camera.top = height;
  camera.bottom = -height;

  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
}
