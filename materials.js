import * as THREE from 'three';

const loader = new THREE.TextureLoader();

const darkWoodTexture = loader.load('textures/darkWood.jpg');
darkWoodTexture.colorSpace = THREE.SRGBColorSpace;

const woodTexture = loader.load('textures/wood.jpg');
woodTexture.colorSpace = THREE.SRGBColorSpace;

const lightWoodTexture = loader.load('textures/lightWood.jpg');
lightWoodTexture.colorSpace = THREE.SRGBColorSpace;

const matErialTexture = loader.load('textures/matErial.jpg');
matErialTexture.colorSpace = THREE.SRGBColorSpace;

const floorTexture = loader.load('textures/floor.jpg');
floorTexture.colorSpace = THREE.SRGBColorSpace;

const metalTexture = loader.load('textures/metal.jpg');
metalTexture.colorSpace = THREE.SRGBColorSpace;
metalTexture.wrapS = THREE.RepeatWrapping; 
metalTexture.wrapT = THREE.RepeatWrapping; 
metalTexture.repeat.set(0.2, 0.2);

const metalLightTexture = loader.load('textures/metalLight.jpg');
metalLightTexture.colorSpace = THREE.SRGBColorSpace;
metalLightTexture.wrapS = THREE.RepeatWrapping; 
metalLightTexture.wrapT = THREE.RepeatWrapping; 
metalLightTexture.repeat.set(0.2, 0.2);

const beltTexture = loader.load('textures/belt.jpg');
beltTexture.colorSpace = THREE.SRGBColorSpace;

const beigeTexture = loader.load('textures/beige.jpg');
beigeTexture.colorSpace = THREE.SRGBColorSpace;
beigeTexture.wrapS = THREE.RepeatWrapping; 
beigeTexture.wrapT = THREE.RepeatWrapping; 
beigeTexture.repeat.set(0.2, 0.2);

const wallTexture = loader.load('textures/wall.jpg');
wallTexture.colorSpace = THREE.SRGBColorSpace;
wallTexture.wrapS = THREE.RepeatWrapping; 
wallTexture.wrapT = THREE.RepeatWrapping; 
wallTexture.repeat.set(.1, .1);

// Textured
export const darkWood = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, metalness: 0.05, map: darkWoodTexture });
export const wood = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, metalness: 0.05, map: woodTexture });
export const lightWood = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, metalness: 0.05, map: lightWoodTexture });
export const matErial = new THREE.MeshStandardMaterial({ color: 0x008800, roughness: 0.2, metalness: 0.0, map: matErialTexture });
export const floor = new THREE.MeshStandardMaterial({ color: 0xd9dde2, map: floorTexture })
export const metal = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, side: THREE.DoubleSide, map: metalTexture });
export const metalLight = new THREE.MeshStandardMaterial({ color: 0xd0d0d0, metalness: 1, side: THREE.DoubleSide, map: metalLightTexture });
export const belt = new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, map: beltTexture });
export const beige = new THREE.MeshStandardMaterial({ color: 0xf5f5dc, metalness: 0.1, roughness: 0.7, side: THREE.DoubleSide, flatShading: true, map: beigeTexture });
export const wall = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, metalness: 0.5, map: wallTexture });

//Untextured
export const bulb = new THREE.MeshBasicMaterial({ color: 0xFFFF80});
export const black = new THREE.MeshStandardMaterial({ color: 0x000000, side: THREE.DoubleSide });
export const ceiling = new THREE.MeshStandardMaterial({ color: 0x000000, transparent: true, opacity: 0.9, side: THREE.DoubleSide});
export const foot = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 1, metalness: 0.0 });
export const glass = new THREE.MeshPhysicalMaterial({
  color: 0xdff2ff,      
  transparent: true,
  opacity: 0.25,        
  roughness: 0.05,       
  metalness: 0.1,
  reflectivity: 0.9,
  clearcoat: 1.0,       
  clearcoatRoughness: 0.05,
  envMapIntensity: 1.2,
  depthWrite: false,     
  side: THREE.DoubleSide
});
export const matRed = new THREE.MeshStandardMaterial({ color: 0xff0000 });
export const matGrey = new THREE.MeshStandardMaterial({ color: 0xd3d3d3 });
export const matYellow  = new THREE.MeshStandardMaterial({ color: 0xffff00 });
export const matWhite = new THREE.MeshStandardMaterial({ color: 0xffffff }); 
export const matBlack = new THREE.MeshStandardMaterial({ color: 0x000000 }); 

//Robot texturing
const rockTexture = loader.load('textures/robot/rock.jpg');
rockTexture.colorSpace = THREE.SRGBColorSpace;

const paintedTexture = loader.load('textures/robot/painted.jpg');
paintedTexture.colorSpace = THREE.SRGBColorSpace;

export const rock = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: rockTexture,
    roughness: 1.0
});

export const shiny = new THREE.MeshPhysicalMaterial({
  color: 0xaaaaaa,
  roughness: 0.22,          
  metalness: 0.05,         
  clearcoat: 0.35,           
  clearcoatRoughness: 0.12,
  envMapIntensity: 1.2,
});

export const painted = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: paintedTexture,
    roughness: 1.0
});