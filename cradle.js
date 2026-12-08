import * as THREE from 'three';
import * as HELPERS from './helpers.js';
import * as MATERIALS from "./materials.js";

export function createCradle() {
  var cradle = new THREE.Group();
  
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

  cradle.traverse((child) => {
    if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
    }
  });

  return cradle
}