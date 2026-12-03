import * as THREE from 'three';
import * as HELPERS from './helpers.js';
import * as MATERIALS from "./materials.js";

export function buildRock()
{
    var radius = 0.5;
    var detail = 1;
    const geometry = new THREE.IcosahedronGeometry(radius, detail);
    const positionAttribute = geometry.attributes.position;
    const vertex = new THREE.Vector3();

    for (let i = 0; i < positionAttribute.count; i++) {
        vertex.fromBufferAttribute(positionAttribute, i);

        const noise = Math.sin(vertex.x * 3.5) * Math.cos(vertex.y * 3.5) * Math.sin(vertex.z * 3.5);
        const displacement = 1 + noise * 0.25; // Adjust 0.25 for more/less jaggedness

        vertex.multiplyScalar(displacement);
        
        vertex.y *= 0.75;

        positionAttribute.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }

    geometry.computeVertexNormals();

    const rock = new THREE.Mesh(geometry, MATERIALS.rock);
    rock.castShadow = true;
    rock.receiveShadow = true;

    return rock;
}

export function buildCube()
{
    var geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5)
    var cube = new THREE.Mesh(geometry, MATERIALS.rock);
    cube.castShadow = true;
    cube.receiveShadow = true;
    return cube
}

export function buildShiny()
{
    var geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5)
    var cube = new THREE.Mesh(geometry, MATERIALS.shiny);
    cube.castShadow = true;
    cube.receiveShadow = true;
    return cube
}

export function buildParts()
{
    var head = new THREE.BoxGeometry(0.25, 0.25, 0.25)
    var headMesh = new THREE.Mesh(head, MATERIALS.shiny)

    var neck = new THREE.BoxGeometry(0.1, 0.25, 0.1)
    var neckMesh = new THREE.Mesh(neck, MATERIALS.shiny);

    var arm1 = new THREE.BoxGeometry(0.25, 0.0625, 0.0625);
    var arm2 = new THREE.BoxGeometry(0.0625, 0.25, 0.0625);
    var armMesh = new THREE.Mesh(arm1, MATERIALS.shiny);
    var forearm = new THREE.Mesh(arm2, MATERIALS.shiny)
    forearm.position.set(0.1, -0.15, 0)
    armMesh.add(forearm);

    var armMesh2 = armMesh.clone();
    armMesh2.rotation.set(0, Math.PI, 0);

    var body = new THREE.BoxGeometry(0.25, 0.25, 0.25)
    var bodyMesh = new THREE.Mesh(body, MATERIALS.shiny);

    var leg = new THREE.BoxGeometry(0.0625, 0.25, 0.0625);
    var legMesh1 = new THREE.Mesh(leg, MATERIALS.shiny)
    var legMesh2 = new THREE.Mesh(leg, MATERIALS.shiny)

    headMesh.position.set(0.4, 0, 0.4);
    headMesh.rotation.set(0, 0.523599, 0)
    bodyMesh.add(headMesh);

    neckMesh.position.set(0.2, 0, 0.1);
    neckMesh.rotation.set(Math.PI / 2, 0, 0.785398)
    bodyMesh.add(neckMesh)

    armMesh.position.set(0.4, 0, -0.2)
    armMesh2.position.set(-0.4, 0, 0.1);
    armMesh.rotation.set(Math.PI / 2, 0, 1.0472)
    armMesh2.rotation.set(Math.PI / 2, 0, 0.523599)
    bodyMesh.add(armMesh, armMesh2);

    legMesh1.position.set(-0.4, 0, -0.2)
    legMesh1.rotation.set(Math.PI / 2, 0, 0.785398)
    legMesh2.position.set(0.6, 0, 0.3)
    legMesh2.rotation.set(Math.PI / 2, 0, 1.0472)
    bodyMesh.add(legMesh1, legMesh2);

    return bodyMesh
}

export function buildRobot()
{
    var head = new THREE.BoxGeometry(0.25, 0.25, 0.25)
    var headMesh = new THREE.Mesh(head, MATERIALS.shiny)

    var neck = new THREE.BoxGeometry(0.1, 0.25, 0.1)
    var neckMesh = new THREE.Mesh(neck, MATERIALS.shiny);

    var arm1 = new THREE.BoxGeometry(0.25, 0.0625, 0.0625);
    var arm2 = new THREE.BoxGeometry(0.0625, 0.25, 0.0625);
    var armMesh = new THREE.Mesh(arm1, MATERIALS.shiny);
    var forearm = new THREE.Mesh(arm2, MATERIALS.shiny)
    forearm.position.set(0.1, -0.15, 0)
    armMesh.add(forearm);

    var armMesh2 = armMesh.clone();
    armMesh2.rotation.set(0, Math.PI, 0);

    var body = new THREE.BoxGeometry(0.25, 0.25, 0.25)
    var bodyMesh = new THREE.Mesh(body, MATERIALS.shiny);

    var leg = new THREE.BoxGeometry(0.0625, 0.25, 0.0625);
    var legMesh1 = new THREE.Mesh(leg, MATERIALS.shiny)
    var legMesh2 = new THREE.Mesh(leg, MATERIALS.shiny)

    headMesh.position.set(0, 0.35, 0);
    bodyMesh.add(headMesh);

    neckMesh.position.set(0, 0.2, 0);
    bodyMesh.add(neckMesh)

    armMesh.position.set(0.1, 0.1, 0)
    armMesh2.position.set(-0.1, 0.1, 0);
    bodyMesh.add(armMesh, armMesh2);

    legMesh1.position.set(-0.05, -0.25, 0)
    legMesh2.position.set(0.05, -0.25, 0)
    bodyMesh.add(legMesh1, legMesh2);

    return bodyMesh
}

export function buildPainted()
{
    var head = new THREE.BoxGeometry(0.25, 0.25, 0.25)
    var headMesh = new THREE.Mesh(head, MATERIALS.painted)

    var neck = new THREE.BoxGeometry(0.1, 0.25, 0.1)
    var neckMesh = new THREE.Mesh(neck, MATERIALS.painted);

    var arm1 = new THREE.BoxGeometry(0.25, 0.0625, 0.0625);
    var arm2 = new THREE.BoxGeometry(0.0625, 0.25, 0.0625);
    var armMesh = new THREE.Mesh(arm1, MATERIALS.painted);
    var forearm = new THREE.Mesh(arm2, MATERIALS.painted)
    forearm.position.set(0.1, -0.15, 0)
    armMesh.add(forearm);

    var armMesh2 = armMesh.clone();
    armMesh2.rotation.set(0, Math.PI, 0);

    var body = new THREE.BoxGeometry(0.25, 0.25, 0.25)
    var bodyMesh = new THREE.Mesh(body, MATERIALS.painted);

    var leg = new THREE.BoxGeometry(0.0625, 0.25, 0.0625);
    var legMesh1 = new THREE.Mesh(leg, MATERIALS.painted)
    var legMesh2 = new THREE.Mesh(leg, MATERIALS.painted)

    headMesh.position.set(0, 0.35, 0);
    bodyMesh.add(headMesh);

    neckMesh.position.set(0, 0.2, 0);
    bodyMesh.add(neckMesh)

    armMesh.position.set(0.1, 0.1, 0)
    armMesh2.position.set(-0.1, 0.1, 0);
    bodyMesh.add(armMesh, armMesh2);

    legMesh1.position.set(-0.05, -0.25, 0)
    legMesh2.position.set(0.05, -0.25, 0)
    bodyMesh.add(legMesh1, legMesh2);

    var eye = new THREE.BoxGeometry(0.0625, 0.0625, 0.00125)
    var eyeMesh = new THREE.Mesh(eye, MATERIALS.matWhite)
    var eyeMesh2 = eyeMesh.clone();
    eyeMesh.position.set(-0.1, 0.35, 0.13);
    eyeMesh2.position.set(0.1, 0.35, 0.13);
    bodyMesh.add(eyeMesh, eyeMesh2)

    var mouth = new THREE.BoxGeometry(0.2, 0.06, 0.00125)
    var mouthMesh = new THREE.Mesh(mouth, MATERIALS.matWhite)
    mouthMesh.position.set(0, 0.25, 0.13);
    bodyMesh.add(mouthMesh)

    return bodyMesh
}