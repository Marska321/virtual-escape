import { Scene, MeshBuilder, TransformNode, Vector3 } from 'babylonjs';
import { MaterialManager } from '../managers/materialManager';
import { InteractionManager } from '../managers/interactionManager';
import { loadGLBAsset } from '../managers/assetLoader';
import { buildGlobe, buildTelescope } from '../objects/proceduralObjects';
import { puzzle3 } from '../puzzles/puzzle3';
import { puzzle4 } from '../puzzles/puzzle4';
import { showTextPopup } from '../ui/popup';

export function buildRoom2(scene: Scene, rootNode: TransformNode, materials: MaterialManager, interactions: InteractionManager) {
    // Structure
    const floor = MeshBuilder.CreateBox('r2_floor', { width: 8, height: 0.1, depth: 10 }, scene);
    floor.position = new Vector3(0, -0.05, 0);
    floor.material = materials.stone;
    floor.setParent(rootNode);
    floor.checkCollisions = true;

    const ceiling = MeshBuilder.CreateBox('r2_ceiling', { width: 8, height: 0.1, depth: 10 }, scene);
    ceiling.position = new Vector3(0, 4.05, 0);
    ceiling.material = materials.wallPlaster;
    ceiling.setParent(rootNode);

    const wallDefs = [
        { name: 'leftWall', size: [0.1, 4, 10], pos: [-4.05, 2, 0] },
        { name: 'rightWall', size: [0.1, 4, 10], pos: [4.05, 2, 0] }
    ];

    wallDefs.forEach(w => {
        const wall = MeshBuilder.CreateBox(`r2_${w.name}`, { width: w.size[0], height: w.size[1], depth: w.size[2] }, scene);
        wall.position = new Vector3(w.pos[0], w.pos[1], w.pos[2]);
        wall.material = materials.agedWood; // "wood wainscoting makes lower walls darker" -> agedWood
        wall.setParent(rootNode);
        wall.checkCollisions = true;

        // Wainscoting rail
        const isZWall = w.size[0] > w.size[2]; // if width > depth
        const railWidth = isZWall ? 7.8 : 0.06;
        const railDepth = isZWall ? 0.06 : 7.8;
        // slightly offset to prevent z-fighting
        const offsetAxis = isZWall ? [0, 0, w.pos[2] > 0 ? -0.05 : 0.05] : [w.pos[0] > 0 ? -0.05 : 0.05, 0, 0];
        
        const rail = MeshBuilder.CreateBox(`r2_${w.name}_rail`, { width: railWidth, height: 0.06, depth: railDepth }, scene);
        rail.position = new Vector3(w.pos[0] + offsetAxis[0], 1.1, w.pos[2] + offsetAxis[2]);
        rail.material = materials.darkWood;
        rail.setParent(rootNode);
    });

    // Back Wall Archway (for next room, 4 wide gap)
    const bwaLeft = MeshBuilder.CreateBox('r2_bwaLeft', { width: 2, height: 4, depth: 0.1 }, scene);
    bwaLeft.position = new Vector3(-3, 2, -5.05); bwaLeft.material = materials.agedWood; bwaLeft.setParent(rootNode); bwaLeft.checkCollisions = true;
    const bwaRight = MeshBuilder.CreateBox('r2_bwaRight', { width: 2, height: 4, depth: 0.1 }, scene);
    bwaRight.position = new Vector3(3, 2, -5.05); bwaRight.material = materials.agedWood; bwaRight.setParent(rootNode); bwaRight.checkCollisions = true;
    const bwaTop = MeshBuilder.CreateBox('r2_bwaTop', { width: 4, height: 1, depth: 0.1 }, scene);
    bwaTop.position = new Vector3(0, 3.5, -5.05); bwaTop.material = materials.agedWood; bwaTop.setParent(rootNode); bwaTop.checkCollisions = true;

    // Front Wall Archway (matches Room 1 gate: 6 wide)
    const fwaLeft = MeshBuilder.CreateBox('r2_fwaLeft', { width: 1, height: 4, depth: 0.1 }, scene);
    fwaLeft.position = new Vector3(-3.5, 2, 5.05); fwaLeft.material = materials.agedWood; fwaLeft.setParent(rootNode); fwaLeft.checkCollisions = true;
    const fwaRight = MeshBuilder.CreateBox('r2_fwaRight', { width: 1, height: 4, depth: 0.1 }, scene);
    fwaRight.position = new Vector3(3.5, 2, 5.05); fwaRight.material = materials.agedWood; fwaRight.setParent(rootNode); fwaRight.checkCollisions = true;
    const fwaTop = MeshBuilder.CreateBox('r2_fwaTop', { width: 6, height: 1, depth: 0.1 }, scene);
    fwaTop.position = new Vector3(0, 3.5, 5.05); fwaTop.material = materials.agedWood; fwaTop.setParent(rootNode); fwaTop.checkCollisions = true;

    // Skirting boards
    [ 
        { size: [7.8, 0.18, 0.04], pos: [0, 0.09, -5.0] }, // back
        { size: [7.8, 0.18, 0.04], pos: [0, 0.09, 5.0] },  // front
        { size: [0.04, 0.18, 7.8], pos: [-4.0, 0.09, 0] }, // left
        { size: [0.04, 0.18, 7.8], pos: [4.0, 0.09, 0] }   // right
    ].forEach((s, i) => {
        const board = MeshBuilder.CreateBox(`r2_skirting_${i}`, { width: s.size[0], height: s.size[1], depth: s.size[2] }, scene);
        board.position = new Vector3(s.pos[0], s.pos[1], s.pos[2]);
        board.material = materials.darkWood;
        board.setParent(rootNode);
    });

    // GLB Assets
    const bookshelfMeta = { interactive: true, displayName: "Bookshelves", room: 2, puzzleRelevant: true, onInteract: () => puzzle4.handleBookshelfClick(), examined: false };
    
    // We instantiate 3 bookshelves
    loadGLBAsset(scene, interactions, "dusty_old_bookshelf_free.glb", new Vector3(-2.5, 0, -4.9), new Vector3(1.1,1.1,1.1), Vector3.Zero(), "bookshelf_1", bookshelfMeta)
        .then(m => m.setParent(rootNode));
    loadGLBAsset(scene, interactions, "dusty_old_bookshelf_free.glb", new Vector3(0, 0, -4.9), new Vector3(1.1,1.1,1.1), Vector3.Zero(), "bookshelf_2", bookshelfMeta)
        .then(m => m.setParent(rootNode));
    loadGLBAsset(scene, interactions, "dusty_old_bookshelf_free.glb", new Vector3(2.5, 0, -4.9), new Vector3(1.1,1.1,1.1), Vector3.Zero(), "bookshelf_3", bookshelfMeta)
        .then(m => m.setParent(rootNode));

    loadGLBAsset(scene, interactions, "western_style_antique_safe.glb", new Vector3(-3, 0, -4.2), new Vector3(1.2,1.2,1.2), new Vector3(0, 0.4, 0), "safe", {
        interactive: true, displayName: "Iron Safe", room: 2, puzzleRelevant: true, onInteract: () => puzzle3.handleSafeClick(), examined: false
    }).then(m => m.setParent(rootNode));

    loadGLBAsset(scene, interactions, "victorian_style_tabledesk.glb", new Vector3(0, 0, 0), new Vector3(1,1,1), Vector3.Zero(), "desk", {
        interactive: true, displayName: "Writing Desk", room: 2, puzzleRelevant: true, onInteract: () => puzzle3.handleDeskClick(), examined: false
    }).then(m => m.setParent(rootNode));

    loadGLBAsset(scene, interactions, "classic_candelabrum.glb", new Vector3(1.8, 0, 1.2), new Vector3(0.8,0.8,0.8), Vector3.Zero(), "candelabrum", {
        interactive: true, displayName: "Candelabrum", room: 2, puzzleRelevant: false, onInteract: () => showTextPopup("Twelve candles. Ashworth lit them every evening at dusk, without fail."), examined: false
    }).then(m => m.setParent(rootNode));

    // Procedural Assets
    // Note: To properly parent procedural assets, we should pass rootNode down or adjust their positions.
    // Given the prompt specifications, we are adding them at the indicated coordinates. I will offset them by the rootNode position so they exist in Room 2 global space.
    buildGlobe(scene, new Vector3(2.5, 0, 1.2).add(rootNode.position), materials, interactions);
    buildTelescope(scene, new Vector3(3.2, 0.85, -2.8).add(rootNode.position), materials, interactions);
}
