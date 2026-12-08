// AI Statement: I completed this assignment without using generative AI tools.

/* ---------------- Imports ---------------- */
import * as THREE from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';
import * as DESK from './desk.js';
import * as PC from './pc.js';
import * as ENV from './environment.js';
import * as LIGHT from './light.js';
import * as MACHINE from './machineBase.js';
import * as BELTS from './belts.js';
import * as BIRD from './bird.js';
import * as ROBOT from './robot.js';
import * as LAMP from './lamp.js';
import * as CRADLE from './cradle.js';

/* ---------------- Scene, Renderer, Camera Init ---------------- */
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true; // Renders shadows once on load
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(16, 32, 16);
const controls = new MapControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.5;
controls.panSpeed = 0.6;
controls.rotateSpeed = 0.5;
controls.zoomSpeed = 0.8;
controls.target.set(0, 0.55, 0);
controls.screenSpacePanning = true; 

/* ---------------- Lights & Ground ---------------- */
var light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(20, 20, 20);
light.target.position.set(0, 0, 0);
scene.add(light);
const ground = ENV.buildFloor();
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

/* ---------------- Animation Control ---------------- */
var isDrinking = false
window.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === 'a'){
    if(isDrinking){
      isDrinking = false;
    } else {
      isDrinking = true;
    }
  }
});

var creatingRobot = false
window.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === 'r'){
    if(creatingRobot){
      creatingRobot = false;
    } else {
      creatingRobot = true;
    }
  }
});

window.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === 'b'){
    rockMoving = false;
    cubeMoving = false;
    shinyMoving = false;
    shinyLeft = true;
    shinyUp = false;
    shinyRight = false;
    partsMoving = false;
    robotMoving = false;
    robotRight = true;
    robotUp = false;
    paintedMoving = false;
    start = true;
    creatingRobot = false;

    rock.position.set(16, 2.5, 8);
    cube.position.set(0, -50, 1);
    shiny.position.set(0, -50, 1);
    parts.position.set(0, -50, 1);
    robot.position.set(0, -50, 1);
    painted.position.set(0, -50, 1);
  }
});

var rockMoving = false;
var cubeMoving = false;
var shinyMoving = false;
var shinyLeft = true;
var shinyUp = false;
var shinyRight = false;
var partsMoving = false;
var robotMoving = false;
var robotRight = true;
var robotUp = false;
var paintedMoving = false;
var start = true;

var speed = 2

function animateRobot()
{
  if (start)
  {
    start = false;
    rockMoving = true;
    return;
  }
  if (rockMoving)
  {
    rock.position.x -= speed
    if (rock.position.x <= 8)
    {
      cube.position.x = rock.position.x
      cube.position.y = rock.position.y
      cube.position.z = rock.position.z
      rock.position.y = -50;
      rockMoving = false;
      cubeMoving = true;
      cubeSound.play()
    }
  }
  if (cubeMoving)
  {
    cube.position.x -= speed
    if (cube.position.x <= -4)
    {
      shiny.position.x = cube.position.x
      shiny.position.y = cube.position.y
      shiny.position.z = cube.position.z
      cube.position.y = -50;
      cubeMoving = false;
      shinyMoving = true;
      shinySound.play()
    }
  }
  if (shinyMoving)
  {
    if (shinyLeft)
    {
      shiny.position.x -= speed;
      if (shiny.position.x <= -12)
      {
        shinyLeft = false
        shinyUp = true;
      }
    }
    if (shinyUp)
    {
      shiny.position.z -= speed;
      if (shiny.position.z <= 0)
      {
        shinyUp = false
        shinyRight = true;
      }
    }
    if (shinyRight)
    {
      shiny.position.x += speed;
      if (shiny.position.x >= -6)
      {
        shinyMoving = false;
        parts.position.x = shiny.position.x
        parts.position.y = shiny.position.y
        parts.position.z = shiny.position.z
        shiny.position.y = -50
        partsMoving = true;
        partsSound.play()
      }
    }
  }
  if (partsMoving)
  {
    parts.position.x += speed;
    if (parts.position.x >= 6)
    {
      robot.position.x = parts.position.x
      robot.position.y = parts.position.y
      robot.position.z = parts.position.z
      parts.position.y = -50;
      partsMoving = false;
      robotMoving = true;
      robotSound.play()
    }
  }
  if (robotMoving)
  {
    if (robotRight)
    {
      robot.position.x += speed;
      if (robot.position.x >= 12)
      {
        robotRight = false
        robotUp = true
      }
    }
    if (robotUp)
    {
      robot.position.z -= speed;
      if (robot.position.z <= -8)
      {
        robotMoving = false
        paintedMoving = true
        painted.position.x = robot.position.x
        painted.position.y = robot.position.y
        painted.position.z = robot.position.z
        robot.position.y = -50
        paintedSound.play();
      }
    }
  }
  if (paintedMoving)
  {
    painted.position.z -= speed;
    if (painted.position.z <= -14)
    {
      paintedMoving = false;
    }
  }
}

/* ---------------- Audio ---------------- */
const listener = new THREE.AudioListener();
camera.add(listener);
const loader = new THREE.AudioLoader();

const cubeSound = new THREE.Audio(listener);
loader.load('sounds/forge_hammer.ogg', (buffer) => {
  cubeSound.setBuffer(buffer);
  cubeSound.setLoop(false);
  cubeSound.setVolume(1);
});

const shinySound = new THREE.Audio(listener);
loader.load('sounds/pump.ogg', (buffer) => {
  shinySound.setBuffer(buffer);
  shinySound.setLoop(false);
  shinySound.setVolume(1);
});

const partsSound = new THREE.Audio(listener);
loader.load('sounds/saw.ogg', (buffer) => {
  partsSound.setBuffer(buffer);
  partsSound.setLoop(false);
  partsSound.setVolume(1);
});

const robotSound = new THREE.Audio(listener);
loader.load('sounds/assembler.ogg', (buffer) => {
  robotSound.setBuffer(buffer);
  robotSound.setLoop(false);
  robotSound.setVolume(1);
});

const paintedSound = new THREE.Audio(listener);
loader.load('sounds/chemical.ogg', (buffer) => {
  paintedSound.setBuffer(buffer);
  paintedSound.setLoop(false);
  paintedSound.setVolume(1);
});

/* ---------------- Scene Building ---------------- */
const desk = DESK.buildDesk();
desk.position.set(-9, 0, -7)
desk.rotation.set(0, Math.PI, 0)
scene.add(desk)

const bird = BIRD.createDrinkingBird();
bird.position.set(-9, 2.1, -6.5);
bird.scale.set(0.25, 0.25, 0.25)
bird.rotation.set(0, Math.PI, 0);
scene.add(bird)

const saucer = BIRD.createSaucer();
saucer.position.set(-9, 2.1, -6.5);
saucer.scale.set(0.25, 0.25, 0.25)
scene.add(saucer)

const cup = BIRD.createCup();
cup.position.set(-9, 2.1, -6.625);
cup.scale.set(0.25, 0.25, 0.25)
scene.add(cup);

const pc = PC.buildPC();
pc.position.set(-8, 2.05, -7); // Position on table mat
pc.scale.set(0.5, 0.5, 0.5);
pc.rotation.set(0, Math.PI, 0)
scene.add(pc)

const room = ENV.buildRoom();
room.position.set(0, 8, 0);
room.scale.set(8.75, 4, 8.75);
scene.add(room)

const lamp = LAMP.createLamp();
lamp.position.set(-10.5, 2.05, -6.5);
lamp.scale.set(0.25, 0.25, 0.25)
scene.add(lamp)

const cradle = CRADLE.createCradle();
cradle.rotation.set(0, Math.PI / 2, 0)
cradle.position.set(-9.75, 2.05, -6.5);
cradle.scale.set(0.25, 0.25, 0.25)
scene.add(cradle);

const light1 = LIGHT.buildLight();
light1.position.set(-8, 12, 8);
const light2 = LIGHT.buildLight();
light2.position.set(-8, 12, -8);
const light3 = LIGHT.buildLight();
light3.position.set(8, 12, 8);
const light4 = LIGHT.buildLight();
light4.position.set(8, 12, -8);
scene.add(light1, light2, light3, light4)

var beltArr = [];
var beltCornerArr = [];
const numBelts = 32;
for (var i = 0; i < numBelts; i++)
{
  beltArr[i] = BELTS.buildBelt();
}
for (var i = 0; i < numBelts; i++)
{
  beltCornerArr[i] = BELTS.buildCornerBelt();
}

beltArr[0].position.set(16, 2, 8);
beltArr[1].position.set(14, 2, 8);
beltArr[2].position.set(12, 2, 8);
beltArr[3].position.set(4, 2, 8);
beltArr[4].position.set(2, 2, 8);
beltArr[5].position.set(0, 2, 8);
beltArr[6].position.set(-8, 2, 8);
beltArr[7].position.set(-10, 2, 8);
beltArr[8].position.set(-12, 2, 6);
beltArr[8].rotation.set(0, Math.PI / 2, 0);
beltArr[9].position.set(-12, 2, 4);
beltArr[9].rotation.set(0, Math.PI / 2, 0);
beltArr[10].position.set(-12, 2, 2);
beltArr[10].rotation.set(0, Math.PI / 2, 0);
beltArr[11].position.set(-10, 2, 0)
beltArr[12].position.set(-2, 2, 0);
beltArr[13].position.set(0, 2, 0);
beltArr[14].position.set(2, 2, 0);
beltArr[15].position.set(10, 2, 0);
beltArr[16].position.set(12, 2, -2);
beltArr[16].rotation.set(0, Math.PI / 2, 0);
beltArr[17].position.set(12, 2, -4);
beltArr[17].rotation.set(0, Math.PI / 2, 0);
beltArr[18].position.set(12, 2, -12);
beltArr[18].rotation.set(0, Math.PI / 2, 0);
beltArr[19].position.set(12, 2, -14);
beltArr[19].rotation.set(0, Math.PI / 2, 0);
beltArr[20].position.set(12, 2, -16);
beltArr[20].rotation.set(0, Math.PI / 2, 0);
scene.add(beltArr[0], beltArr[1], beltArr[2], 
          beltArr[3], beltArr[4], beltArr[5], 
          beltArr[6], beltArr[7], beltArr[8], 
          beltArr[9], beltArr[10], beltArr[11],
          beltArr[12], beltArr[13], beltArr[14],
          beltArr[15], beltArr[16], beltArr[17],
          beltArr[18], beltArr[19], beltArr[20],);

beltCornerArr[0].position.set(-12, 2, 8);
beltCornerArr[1].position.set(-12, 2, 0);
beltCornerArr[1].rotation.set(0, -Math.PI / 2, 0);
beltCornerArr[2].position.set(12, 2, 0);
beltCornerArr[2].rotation.set(0, Math.PI / 2, 0);
scene.add(beltCornerArr[0], beltCornerArr[1], beltCornerArr[2]);

const machine = MACHINE.buildMachine();
machine.position.set(10, 1.25, 9.75);
machine.rotation.set(0, Math.PI, 0);
const machine2 = MACHINE.buildMachine();
machine2.position.set(-2, 1.25, 9.75);
machine2.rotation.set(0, Math.PI, 0);
const machine3 = MACHINE.buildMachine();
machine3.position.set(-4, 1.25, 1.75)
machine3.rotation.set(0, Math.PI, 0);
const machine4 = MACHINE.buildMachine();
machine4.position.set(8, 1.25, 1.75)
machine4.rotation.set(0, Math.PI, 0);
const machine5 = MACHINE.buildMachine();
machine5.position.set(13.75, 1.25, -10)
machine5.rotation.set(0, -Math.PI / 2, 0);
scene.add(machine, machine2, machine3, machine4, machine5)

const rock = ROBOT.buildRock();
rock.position.set(16, 2.5, 8);
scene.add(rock);

const cube = ROBOT.buildCube();
cube.position.set(0, -50, 1);
scene.add(cube);

const shiny = ROBOT.buildShiny();
shiny.position.set(0, -50, 1);
scene.add(shiny);

const parts = ROBOT.buildParts();
parts.position.set(0, -50, 1);
scene.add(parts)

const robot = ROBOT.buildRobot();
robot.position.set(0, -50, 1);
scene.add(robot);

const painted = ROBOT.buildPainted();
painted.position.set(0, -50, 1);
scene.add(painted);

/* ---------------- Resize & Render ---------------- */
function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', onResize);

/* ---------------- Render Loop ---------------- */
function animate() {
  requestAnimationFrame(animate);
  if(isDrinking){
    BIRD.moveBird.rotation.x = Math.abs(Math.sin(Date.now()*0.003)*(Math.PI/2));
  }
  if(creatingRobot)
  {
    animateRobot();
  }
  controls.update();
  renderer.shadowMap.needsUpdate = true;
  renderer.render(scene, camera);
}

animate();