//I will create a drinking bird 

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

let scene, camera, renderer, controls;
let lamp = new THREE.Group();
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

  createLamp();
  // Handle resize
  window.addEventListener('resize', onWindowResize);

  animate();
}

// ──────────────────────────────────────────────────────────────────────────────
// CREATE DRINKING BIRD
// ──────────────────────────────────────────────────────────────────────────────
function createLamp() {
  scene.add(lamp);
  
  //Base
  const base = new THREE.Mesh( 
    new THREE.CylinderGeometry( 0.5, 0.75, 0.25, 32 ), 
    new THREE.MeshStandardMaterial( { color: 0x404040, roughness: 0.25, metalness:0.75 } ) 
  );
  base.position.y += 0.11;
  lamp.add(base);
  //Rod
  const rod = new THREE.Mesh( 
    new THREE.CylinderGeometry( 0.075, 0.075, 3, 32 ), 
    new THREE.MeshStandardMaterial( { color: 0x404040, roughness: 0.25, metalness:0.75 } ) 
  );
  rod.position.y = 1.5;
  lamp.add(rod);

  //Lampshade
  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.8, 1.2, 32, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffdfa0, roughness:0.85,transparent: true, opacity: 0.95, side: THREE.DoubleSide })
  );
  shade.position.y = 2.5;
  lamp.add(shade);

  //shadeRing
  const shadeRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.05, 32, 48),
    new THREE.MeshStandardMaterial({ color: 0x404040 })
  );
  shadeRing.position.y = 3.1;
  shadeRing.rotation.x = Math.PI/2;
  lamp.add(shadeRing);

  //ring connectors
  const bar = new THREE.Mesh( 
    new THREE.CylinderGeometry( 0.045, 0.045, 0.7, 32), 
    new THREE.MeshStandardMaterial( { color: 0x404040, roughness: 0.25, metalness:0.75 } ) 
  ); 
  bar.position.y = 2.5;
  bar.rotation.x = Math.PI/2;
  lamp.add(bar);

  const connect1 = new THREE.Mesh( 
    new THREE.CylinderGeometry( 0.045, 0.045, 0.65, 32), 
    new THREE.MeshStandardMaterial( { color: 0x404040, roughness: 0.25, metalness:0.75 } ) 
  ); 
  connect1.position.y = 2.85;
  connect1.position.z += 0.3
  lamp.add(connect1);

  const connect2 = new THREE.Mesh( 
    new THREE.CylinderGeometry( 0.045, 0.045, 0.65, 32), 
    new THREE.MeshStandardMaterial( { color: 0x404040, roughness: 0.25, metalness:0.75 } ) 
  ); 
  connect2.position.y = 2.85;
  connect2.position.z -= 0.3
  lamp.add(connect2);
  
  const bulb = new THREE.Mesh( 
    new THREE.SphereGeometry( 0.2, 32, 32), 
    new THREE.MeshBasicMaterial( { color: 0xffffff } ) 
  );
  bulb.position.y = 2.85;
  lamp.add(bulb);

  const string = new THREE.Mesh( 
    new THREE.CylinderGeometry( 0.015, 0.015, 1, 32), 
    new THREE.MeshStandardMaterial( { color: 0x404040, roughness: 0.25, metalness:0.75 } ) 
  ); 
  string.position.y = 2;
  string.position.z -= 0.3
  lamp.add(string);

  const stringTip = new THREE.Mesh( 
    new THREE.CylinderGeometry( 0.025, 0.025, 0.2, 32), 
    new THREE.MeshStandardMaterial( { color: 0x404040  } ) 
  ); 
  stringTip.position.y = 1.55;
  stringTip.position.z -= 0.3
  lamp.add(stringTip);
 
  const downLight = new THREE.SpotLight(0xffffff, 8);
  downLight.position.set(0, 2.85, 0);
  downLight.target.position.set(0, 0, 0);
  downLight.angle = Math.PI / 6;
  downLight.penumbra = 0.2;
  lamp.add(downLight);
  lamp.add(downLight.target);

  const outwardLight = new THREE.PointLight(0xffdfa0, 2, 5);
  outwardLight.position.set(0, 2.85, 0);
  lamp.add(outwardLight);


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