import { Scene, MeshBuilder, Vector3, Color3, TransformNode, PBRMaterial } from 'babylonjs';
import { MaterialManager } from '../managers/materialManager';
import { InteractionManager } from '../managers/interactionManager';
import { LightingManager } from '../managers/lightingManager';
import { AudioManager } from '../audio/audioManager';
import { puzzle2 } from '../puzzles/puzzle2';
import { puzzle3 } from '../puzzles/puzzle3';
import { showTextPopup } from '../ui/popup';

export function buildGlobe(scene: Scene, position: Vector3, materials: MaterialManager, interactions: InteractionManager) {
    const globeSphere = MeshBuilder.CreateSphere("globe_sphere", { diameter: 0.42, segments: 24 }, scene);
    globeSphere.position = new Vector3(position.x, position.y + 1.05, position.z);
    
    const mapMat = new PBRMaterial("globeMat", scene);
    mapMat.albedoColor = new Color3(0.25, 0.35, 0.28);
    mapMat.roughness = 0.7;
    mapMat.metallic = 0.1;
    globeSphere.material = mapMat;

    const globeAxis = MeshBuilder.CreateCylinder("globe_axis", { diameter: 0.025, height: 0.52 }, scene);
    globeAxis.position = globeSphere.position.clone();
    globeAxis.rotation = new Vector3(0, 0, 0.22);
    globeAxis.material = materials.brass;

    const globeRing = MeshBuilder.CreateTorus("globe_ring", { diameter: 0.48, thickness: 0.018, tessellation: 32 }, scene);
    globeRing.position = globeSphere.position.clone();
    globeRing.rotation = new Vector3(Math.PI / 2, 0, 0);
    globeRing.material = materials.brass;

    const globeArm = MeshBuilder.CreateCylinder("globe_arm", { diameter: 0.02, height: 0.3 }, scene);
    globeArm.position = new Vector3(position.x, position.y + 0.88, position.z);
    globeArm.material = materials.brass;

    const globePole = MeshBuilder.CreateCylinder("globe_pole", { diameter: 0.035, height: 0.78 }, scene);
    globePole.position = new Vector3(position.x, position.y + 0.39, position.z);
    globePole.material = materials.brass;

    const globeBase = MeshBuilder.CreateBox("globe_base", { width: 0.34, height: 0.04, depth: 0.34 }, scene);
    globeBase.position = new Vector3(position.x, position.y + 0.02, position.z);
    globeBase.material = materials.darkWood;

    // Register interactive
    globeSphere.checkCollisions = true;
    interactions.registerInteractable(globeSphere, {
        interactive: true,
        displayName: "Ashworth's Globe",
        room: 2,
        puzzleRelevant: true,
        onInteract: () => puzzle3.handleGlobeClick(),
        examined: false
    });
}

export function buildTelescope(scene: Scene, position: Vector3, materials: MaterialManager, interactions: InteractionManager) {
    const tube = MeshBuilder.CreateCylinder("telescope_tube", { diameter: 0.12, height: 0.85 }, scene);
    tube.position = position.clone();
    tube.rotation = new Vector3(0, 0, Math.PI * 0.18);
    tube.material = materials.brass;

    const eye = MeshBuilder.CreateCylinder("telescope_eye", { diameter: 0.075, height: 0.18 }, scene);
    eye.position = position.add(new Vector3(-0.4, -0.15, 0));
    eye.rotation = tube.rotation.clone();
    eye.material = materials.brass;

    const lens = MeshBuilder.CreateCylinder("telescope_lens", { diameter: 0.13, height: 0.015 }, scene);
    lens.position = position.add(new Vector3(0.42, 0.15, 0));
    lens.rotation = tube.rotation.clone();
    const lensMat = new PBRMaterial("lensMat", scene);
    lensMat.albedoColor = new Color3(0.55, 0.65, 0.72);
    lensMat.roughness = 0.05;
    lensMat.metallic = 0.1;
    lensMat.alpha = 0.6;
    lens.material = lensMat;

    for (let i = 1; i <= 3; i++) {
        const leg = MeshBuilder.CreateCylinder(`telescope_leg_${i}`, { diameter: 0.018, height: 0.55 }, scene);
        const angle = (i * 120) * (Math.PI / 180);
        leg.position = position.add(new Vector3(0, -0.3, 0));
        leg.rotation = new Vector3(Math.cos(angle) * 0.3, Math.sin(angle) * 0.3, 0.3);
        leg.material = materials.darkWood;
    }

    tube.checkCollisions = true;
    interactions.registerInteractable(tube, {
        interactive: true,
        displayName: "Telescope",
        room: 2,
        puzzleRelevant: false,
        onInteract: () => showTextPopup("Pointed at a bricked-up window. Whatever Ashworth was watching, he could no longer see it."),
        examined: false
    });
}

export function buildPortraitFrame(scene: Scene, index: number, zPosition: number, materials: MaterialManager, interactions: InteractionManager) {
    const canvas = MeshBuilder.CreateBox(`portrait_canvas_${index}`, { width: 0.52, height: 0.68, depth: 0.015 }, scene);
    canvas.position = new Vector3(-3.92, 1.6, zPosition);
    canvas.rotation = new Vector3(0, Math.PI / 2, 0);
    
    const mat = new PBRMaterial(`portraitMat_${index}`, scene);
    const colors = [
        new Color3(0.12, 0.08, 0.06),
        new Color3(0.06, 0.08, 0.12),
        new Color3(0.08, 0.06, 0.10),
        new Color3(0.10, 0.09, 0.07),
        new Color3(0.07, 0.07, 0.07)
    ];
    mat.albedoColor = colors[index - 1] || colors[0];
    mat.roughness = 0.95;
    mat.metallic = 0.0;
    canvas.material = mat;

    const names = [
        "Portrait \u2014 Lady Constance Ashworth",
        "Portrait \u2014 Dr. Horatio Vane",
        "Portrait \u2014 Unknown Naval Officer",
        "Portrait \u2014 Miss Ada Whitmore",
        "Portrait \u2014 Professor Ashworth"
    ];

    canvas.checkCollisions = true;
    interactions.registerInteractable(canvas, {
        interactive: true,
        displayName: names[index - 1] || "Portrait",
        room: 1,
        puzzleRelevant: true,
        onInteract: () => puzzle2.handlePortraitClick(index),
        examined: false
    });

    // Borders
    const topBar = MeshBuilder.CreateBox(`portrait_frame_${index}_top`, { width: 0.62, height: 0.04, depth: 0.04 }, scene);
    topBar.position = new Vector3(-3.92, 1.94, zPosition);
    topBar.rotation = new Vector3(0, Math.PI / 2, 0);
    topBar.material = materials.brass;

    const bottomBar = MeshBuilder.CreateBox(`portrait_frame_${index}_bottom`, { width: 0.62, height: 0.04, depth: 0.04 }, scene);
    bottomBar.position = new Vector3(-3.92, 1.26, zPosition);
    bottomBar.rotation = new Vector3(0, Math.PI / 2, 0);
    bottomBar.material = materials.brass;

    const leftBar = MeshBuilder.CreateBox(`portrait_frame_${index}_left`, { width: 0.04, height: 0.76, depth: 0.04 }, scene);
    leftBar.position = new Vector3(-3.92, 1.6, zPosition - 0.26);
    leftBar.rotation = new Vector3(0, Math.PI / 2, 0);
    leftBar.material = materials.brass;

    const rightBar = MeshBuilder.CreateBox(`portrait_frame_${index}_right`, { width: 0.04, height: 0.76, depth: 0.04 }, scene);
    rightBar.position = new Vector3(-3.92, 1.6, zPosition + 0.26);
    rightBar.rotation = new Vector3(0, Math.PI / 2, 0);
    rightBar.material = materials.brass;
}

export function buildIronGate(scene: Scene, materials: MaterialManager, interactions: InteractionManager) {
    const root = new TransformNode("gate_root", scene);

    const gateMeta = {
        interactive: true,
        displayName: "Iron Gate",
        room: 1,
        puzzleRelevant: true,
        onInteract: () => puzzle2.handleGateClick(),
        examined: false
    };

    const topBar = MeshBuilder.CreateBox("gate_top", { width: 6.2, height: 0.12, depth: 0.1 }, scene);
    topBar.position = new Vector3(0, 3.05, 3.5);
    topBar.material = materials.ironRust;
    topBar.setParent(root);
    interactions.registerInteractable(topBar, gateMeta);

    const bottomBar = MeshBuilder.CreateBox("gate_bottom", { width: 6.2, height: 0.12, depth: 0.1 }, scene);
    bottomBar.position = new Vector3(0, 0.06, 3.5);
    bottomBar.material = materials.ironRust;
    bottomBar.setParent(root);
    interactions.registerInteractable(bottomBar, gateMeta);

    const leftPost = MeshBuilder.CreateBox("gate_left", { width: 0.12, height: 3.2, depth: 0.1 }, scene);
    leftPost.position = new Vector3(-3.06, 1.6, 3.5);
    leftPost.material = materials.ironRust;
    leftPost.setParent(root);
    interactions.registerInteractable(leftPost, gateMeta);

    const rightPost = MeshBuilder.CreateBox("gate_right", { width: 0.12, height: 3.2, depth: 0.1 }, scene);
    rightPost.position = new Vector3(3.06, 1.6, 3.5);
    rightPost.material = materials.ironRust;
    rightPost.setParent(root);
    interactions.registerInteractable(rightPost, gateMeta);

    const xPoses = [-2.6, -1.86, -1.12, -0.37, 0.37, 1.12, 1.86, 2.6];
    xPoses.forEach((x, i) => {
        const bar = MeshBuilder.CreateBox(`gate_bar_${i}`, { width: 0.06, height: 2.85, depth: 0.06 }, scene);
        bar.position = new Vector3(x, 1.52, 3.5);
        bar.material = materials.ironRust;
        bar.setParent(root);
        bar.checkCollisions = true;
        interactions.registerInteractable(bar, gateMeta);

        const tip = MeshBuilder.CreateCylinder(`gate_tip_${i}`, { diameter: 0.09, height: 0.15, tessellation: 4 }, scene);
        tip.position = new Vector3(x, 2.94, 3.5);
        tip.material = materials.ironRust;
        tip.setParent(root);
        interactions.registerInteractable(tip, gateMeta);
    });

    topBar.checkCollisions = true;
    return root;
}

export function buildAdaCase(scene: Scene, materials: MaterialManager, interactions: InteractionManager, audio: AudioManager) {
    const panels = [
        { name: "back", w: 0.7, h: 1.7, d: 0.02, pos: new Vector3(-2, 0.85, -4.85) },
        { name: "left", w: 0.02, h: 1.7, d: 0.65, pos: new Vector3(-2.35, 0.85, -4.53) },
        { name: "right", w: 0.02, h: 1.7, d: 0.65, pos: new Vector3(-1.65, 0.85, -4.53) },
        { name: "top", w: 0.7, h: 0.02, d: 0.65, pos: new Vector3(-2, 1.7, -4.53) },
        { name: "front", w: 0.7, h: 1.7, d: 0.02, pos: new Vector3(-2, 0.85, -4.2) }
    ];

    panels.forEach(p => {
        const panel = MeshBuilder.CreateBox(`ada_case_${p.name}`, { width: p.w, height: p.h, depth: p.d }, scene);
        panel.position = p.pos;
        panel.material = materials.glass;
        panel.checkCollisions = true;

        if (p.name === "front") {
            interactions.registerInteractable(panel, {
                interactive: true,
                displayName: "Ada \u2014 Analytical Automaton",
                room: 1,
                puzzleRelevant: false,
                onInteract: () => {
                    audio.play('ada_intro_01');
                    showTextPopup("Ada's eyes flicker. A faint mechanical hum. Then silence.");
                },
                examined: false
            });
        }
    });

    const plinth = MeshBuilder.CreateBox("ada_plinth", { width: 0.78, height: 0.12, depth: 0.73 }, scene);
    plinth.position = new Vector3(-2, 0.06, -4.53);
    plinth.material = materials.brass;
    plinth.checkCollisions = true;

    // Automaton basic blocks
    const torso = MeshBuilder.CreateCylinder("ada_torso", { diameter: 0.14, height: 0.38 }, scene);
    torso.position = new Vector3(-2, 0.62, -4.53);
    torso.material = materials.brass;

    const head = MeshBuilder.CreateSphere("ada_head", { diameter: 0.13 }, scene);
    head.position = new Vector3(-2, 0.92, -4.53);
    head.material = materials.brass;

    const nameplate = MeshBuilder.CreateBox("ada_nameplate", { width: 0.28, height: 0.06, depth: 0.01 }, scene);
    nameplate.position = new Vector3(-2, 0.14, -4.19);
    nameplate.material = materials.brass;
}

export function buildLogbookStand(scene: Scene, materials: MaterialManager, interactions: InteractionManager) {
    const pole = MeshBuilder.CreateCylinder("logbook_pole", { diameter: 0.04, height: 0.9 }, scene);
    pole.position = new Vector3(1.2, 0.45, 2.2);
    pole.material = materials.darkWood;

    const base = MeshBuilder.CreateCylinder("logbook_base", { diameter: 0.28, height: 0.04 }, scene);
    base.position = new Vector3(1.2, 0.02, 2.2);
    base.material = materials.darkWood;

    const lectern = MeshBuilder.CreateBox("logbook_lectern", { width: 0.38, height: 0.025, depth: 0.28 }, scene);
    lectern.position = new Vector3(1.2, 0.92, 2.2);
    lectern.rotation = new Vector3(0.22, 0, 0);
    lectern.material = materials.darkWood;

    const book = MeshBuilder.CreateBox("logbook", { width: 0.30, height: 0.025, depth: 0.22 }, scene);
    book.position = new Vector3(1.2, 0.94, 2.22);
    book.rotation = new Vector3(0.22, 0, 0);
    book.material = materials.leather;
    book.checkCollisions = true;

    interactions.registerInteractable(book, {
        interactive: true,
        displayName: "Visitor's Logbook",
        room: 1,
        puzzleRelevant: true,
        onInteract: () => puzzle2.handleLogbookClick(),
        examined: false
    });
}

export function buildCandleSconce(scene: Scene, position: Vector3, wallSide: string, materials: MaterialManager, lighting: LightingManager) {
    const bracket = MeshBuilder.CreateBox(`sconce_bracket_${wallSide}`, { width: 0.18, height: 0.04, depth: 0.14 }, scene);
    bracket.position = position;
    bracket.material = materials.brass;

    const candle = MeshBuilder.CreateCylinder(`candle_${wallSide}`, { diameter: 0.03, height: 0.12 }, scene);
    candle.position = position.add(new Vector3(0, 0.08, 0));
    const candleMat = new PBRMaterial("candleMat", scene);
    candleMat.albedoColor = new Color3(0.92, 0.88, 0.78);
    candleMat.roughness = 1.0;
    candleMat.metallic = 0.0;
    candle.material = candleMat;

    const flamePos = candle.position.add(new Vector3(0, 0.08, 0));
    const flame = MeshBuilder.CreateSphere(`flame_${wallSide}`, { diameter: 0.04 }, scene);
    flame.scaling.y = 1.5;
    flame.position = flamePos;
    const flameMat = new PBRMaterial("flameMat", scene);
    flameMat.albedoColor = new Color3(1.0, 0.75, 0.1);
    flameMat.emissiveColor = new Color3(1.0, 0.55, 0.05);
    flameMat.roughness = 1.0;
    flame.material = flameMat;

    lighting.attachCandleLight(flamePos, `light_${wallSide}`);
}
