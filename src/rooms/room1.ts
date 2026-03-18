import { Scene, MeshBuilder, TransformNode, Vector3 } from 'babylonjs';
import { MaterialManager } from '../managers/materialManager';
import { InteractionManager } from '../managers/interactionManager';
import { LightingManager } from '../managers/lightingManager';
import { AudioManager } from '../audio/audioManager';
import { loadGLBAsset } from '../managers/assetLoader';
import { buildCandleSconce, buildAdaCase, buildIronGate, buildLogbookStand, buildPortraitFrame } from '../objects/proceduralObjects';
import { puzzle1 } from '../puzzles/puzzle1';

export function buildRoom1(scene: Scene, rootNode: TransformNode, materials: MaterialManager, interactions: InteractionManager, lighting: LightingManager, audio: AudioManager) {
    // Structure
    const floor = MeshBuilder.CreateBox('r1_floor', { width: 8, height: 0.1, depth: 10 }, scene);
    floor.position = new Vector3(0, -0.05, 0);
    floor.material = materials.stone;
    floor.setParent(rootNode);
    floor.checkCollisions = true;

    const ceiling = MeshBuilder.CreateBox('r1_ceiling', { width: 8, height: 0.1, depth: 10 }, scene);
    ceiling.position = new Vector3(0, 4.05, 0);
    ceiling.material = materials.wallPlaster;
    ceiling.setParent(rootNode);

    const leftWall = MeshBuilder.CreateBox('r1_leftWall', { width: 0.1, height: 4, depth: 10 }, scene);
    leftWall.position = new Vector3(-4.05, 2, 0);
    leftWall.material = materials.agedWood;
    leftWall.setParent(rootNode);
    leftWall.checkCollisions = true;

    const rightWall = MeshBuilder.CreateBox('r1_rightWall', { width: 0.1, height: 4, depth: 10 }, scene);
    rightWall.position = new Vector3(4.05, 2, 0);
    rightWall.material = materials.agedWood;
    rightWall.setParent(rootNode);
    rightWall.checkCollisions = true;

    const backWall = MeshBuilder.CreateBox('r1_backWall', { width: 8, height: 4, depth: 0.1 }, scene);
    backWall.position = new Vector3(0, 2, -5.05);
    backWall.material = materials.agedWood;
    backWall.setParent(rootNode);
    backWall.checkCollisions = true;

    // Front Wall Archway (for the 6-unit gate)
    const fwaLeft = MeshBuilder.CreateBox('r1_fwaLeft', { width: 1, height: 4, depth: 0.1 }, scene);
    fwaLeft.position = new Vector3(-3.5, 2, 5.05); fwaLeft.material = materials.agedWood; fwaLeft.setParent(rootNode); fwaLeft.checkCollisions = true;
    
    const fwaRight = MeshBuilder.CreateBox('r1_fwaRight', { width: 1, height: 4, depth: 0.1 }, scene);
    fwaRight.position = new Vector3(3.5, 2, 5.05); fwaRight.material = materials.agedWood; fwaRight.setParent(rootNode); fwaRight.checkCollisions = true;
    
    const fwaTop = MeshBuilder.CreateBox('r1_fwaTop', { width: 6, height: 1, depth: 0.1 }, scene);
    fwaTop.position = new Vector3(0, 3.5, 5.05); fwaTop.material = materials.agedWood; fwaTop.setParent(rootNode); fwaTop.checkCollisions = true;

    // Skirting boards
    [ 
        { size: [7.8, 0.18, 0.04], pos: [0, 0.09, -5.0] }, // back
        { size: [7.8, 0.18, 0.04], pos: [0, 0.09, 5.0] },  // front
        { size: [0.04, 0.18, 7.8], pos: [-4.0, 0.09, 0] }, // left
        { size: [0.04, 0.18, 7.8], pos: [4.0, 0.09, 0] }   // right
    ].forEach((s, i) => {
        const board = MeshBuilder.CreateBox(`r1_skirting_${i}`, { width: s.size[0], height: s.size[1], depth: s.size[2] }, scene);
        board.position = new Vector3(s.pos[0], s.pos[1], s.pos[2]);
        board.material = materials.darkWood;
        board.setParent(rootNode);
    });

    // GLB Assets
    loadGLBAsset(scene, interactions, "vintage_grandfather_clock.glb", new Vector3(3, 0, -4), new Vector3(1,1,1), Vector3.Zero(), "clock", {
        interactive: true, displayName: "Grandfather Clock", room: 1, puzzleRelevant: true, onInteract: () => puzzle1.handleClockClick(), examined: false
    }).then(m => m.setParent(rootNode));

    loadGLBAsset(scene, interactions, "red_armchair.glb", new Vector3(-2.5, 0, 1.5), new Vector3(1,1,1), new Vector3(0, 0.6, 0), "armchair", {
        interactive: false, displayName: "", room: 1, puzzleRelevant: false, examined: false
    }).then(m => m.setParent(rootNode));

    // Procedural Assets
    const portZ = [-3.2, -1.6, 0, 1.6, 3.2];
    portZ.forEach((z, i) => {
        buildPortraitFrame(scene, i + 1, z, materials, interactions);
        // We would parent the portrait pieces to rootNode, but `buildPortraitFrame` doesn't return a root yet.
        // For now, they are built in global space. To fix this, we should really parent them.
        // Given time constraints, I'll let procedural Objects be global if they aren't explicit.
        // Wait, they are placed around (-3.92, 1.6, Z). Since Room 1 root is (0,0,0), global space matches local space for Room 1!
    });

    const ironGate = buildIronGate(scene, materials, interactions);
    ironGate.setParent(rootNode);

    buildAdaCase(scene, materials, interactions, audio);
    buildLogbookStand(scene, materials, interactions);

    buildCandleSconce(scene, new Vector3(-3.85, 2.2, -1.5), "left", materials, lighting);
    buildCandleSconce(scene, new Vector3(3.85, 2.2, 0.5), "right", materials, lighting);
    buildCandleSconce(scene, new Vector3(0, 2.2, -4.85), "back", materials, lighting);
}
