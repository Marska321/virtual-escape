import { Scene, MeshBuilder, TransformNode, Vector3, PBRMaterial, Color3 } from 'babylonjs';
import { MaterialManager } from '../managers/materialManager';

export function buildRoom3(scene: Scene, rootNode: TransformNode, materials: MaterialManager) {
    // Structure
    const stoneLabMat = materials.stone.clone("stoneLab");
    if (stoneLabMat) {
        stoneLabMat.diffuseColor = new Color3(0.18, 0.16, 0.14);
    }
    const floor = MeshBuilder.CreateBox('r3_floor', { width: 8, height: 0.1, depth: 10 }, scene);
    floor.position = new Vector3(0, -0.05, 0);
    floor.material = stoneLabMat || materials.stone;
    floor.setParent(rootNode);
    floor.checkCollisions = true;

    const ceiling = MeshBuilder.CreateBox('r3_ceiling', { width: 8, height: 0.1, depth: 10 }, scene);
    ceiling.position = new Vector3(0, 4.05, 0);
    ceiling.material = materials.wallPlaster;
    ceiling.setParent(rootNode);

    const leftWall = MeshBuilder.CreateBox('r3_leftWall', { width: 0.1, height: 4, depth: 10 }, scene);
    leftWall.position = new Vector3(-4.05, 2, 0);
    leftWall.material = materials.wallPlaster;
    leftWall.setParent(rootNode);
    leftWall.checkCollisions = true;

    const rightWall = MeshBuilder.CreateBox('r3_rightWall', { width: 0.1, height: 4, depth: 10 }, scene);
    rightWall.position = new Vector3(4.05, 2, 0);
    rightWall.material = materials.wallPlaster;
    rightWall.setParent(rootNode);
    rightWall.checkCollisions = true;

    // Back wall is solid (where the brick focal point is)
    const backWall = MeshBuilder.CreateBox('r3_backWall', { width: 8, height: 4, depth: 0.1 }, scene);
    backWall.position = new Vector3(0, 2, -5.05);
    backWall.material = materials.wallPlaster;
    backWall.setParent(rootNode);
    backWall.checkCollisions = true;

    // Front Wall Archway (matches Room 2 back wall: 4 wide gap)
    const fwaLeft = MeshBuilder.CreateBox('r3_fwaLeft', { width: 2, height: 4, depth: 0.1 }, scene);
    fwaLeft.position = new Vector3(-3, 2, 5.05); fwaLeft.material = materials.wallPlaster; fwaLeft.setParent(rootNode); fwaLeft.checkCollisions = true;
    const fwaRight = MeshBuilder.CreateBox('r3_fwaRight', { width: 2, height: 4, depth: 0.1 }, scene);
    fwaRight.position = new Vector3(3, 2, 5.05); fwaRight.material = materials.wallPlaster; fwaRight.setParent(rootNode); fwaRight.checkCollisions = true;
    const fwaTop = MeshBuilder.CreateBox('r3_fwaTop', { width: 4, height: 1, depth: 0.1 }, scene);
    fwaTop.position = new Vector3(0, 3.5, 5.05); fwaTop.material = materials.wallPlaster; fwaTop.setParent(rootNode); fwaTop.checkCollisions = true;

    // Exposed brick section
    const brickMat = new PBRMaterial("brickMat", scene);
    brickMat.albedoColor = new Color3(0.28, 0.16, 0.10);
    brickMat.roughness = 0.95;

    const brick = MeshBuilder.CreateBox("r3_brick", { width: 2.5, height: 1.8, depth: 0.06 }, scene);
    brick.position = new Vector3(0, 0.9, -4.98);
    brick.material = brickMat;
    brick.setParent(rootNode);
}
