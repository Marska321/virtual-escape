import './style.css';
import { Engine, Scene, UniversalCamera, Vector3, Color4, TransformNode } from 'babylonjs';
import { MaterialManager } from './managers/materialManager';
import { InteractionManager } from './managers/interactionManager';
import { LightingManager } from './managers/lightingManager';
import { AudioManager } from './audio/audioManager';
import { buildRoom1 } from './rooms/room1';
import { buildRoom2 } from './rooms/room2';
import { buildRoom3 } from './rooms/room3';
import { initGameTimer } from './ui/gameTimer';

const initGame = async () => {
    const canvas = document.getElementById('renderCanvas') as HTMLCanvasElement;
    if (!canvas) return;

    const engine = new Engine(canvas, true);
    const scene = new Scene(engine);
    (window as any).gameScene = scene;
    scene.clearColor = new Color4(0.05, 0.05, 0.05, 1);
    
    scene.collisionsEnabled = true;
    scene.gravity = new Vector3(0, -9.81, 0);

    const camera = new UniversalCamera('mainCamera', new Vector3(0, 1.6, 0), scene);
    camera.setTarget(new Vector3(0, 1.6, 1));
    camera.attachControl(canvas, true);
    
    camera.applyGravity = true;
    camera.checkCollisions = true;
    camera.ellipsoid = new Vector3(0.5, 0.8, 0.5);
    camera.minZ = 0.1;
    camera.speed = 0.1;
    camera.inertia = 0.7;
    camera.keysUp.push(87);    // W
    camera.keysDown.push(83);  // S
    camera.keysLeft.push(65);  // A
    camera.keysRight.push(68); // D

    // Initialize Managers
    const materials = new MaterialManager(scene);
    (window as any).materialManager = materials;
    materials.init();
    const interactions = new InteractionManager(scene);
    (window as any).interactionManager = interactions;
    const lighting = new LightingManager(scene);
    const audio = new AudioManager();

    // Setup Room Roots
    const rootRoom1 = new TransformNode("root_room1", scene);
    rootRoom1.position = new Vector3(0, 0, 0);

    const rootRoom2 = new TransformNode("root_room2", scene);
    rootRoom2.position = new Vector3(0, 0, 10);
    rootRoom2.rotation.y = Math.PI;

    const rootRoom3 = new TransformNode("root_room3", scene);
    rootRoom3.position = new Vector3(0, 0, 20);
    rootRoom3.rotation.y = Math.PI;

    // Build Rooms
    buildRoom1(scene, rootRoom1, materials, interactions, lighting, audio);
    buildRoom2(scene, rootRoom2, materials, interactions);
    buildRoom3(scene, rootRoom3, materials);

    initGameTimer();

    // Provide some debug info after everything is prepared
    scene.executeWhenReady(() => {
        console.log(`[VERIFY] Mesh count: ${scene.meshes.length}`);
        const activeInteractables = interactions.getInteractables();
        console.log(`[VERIFY] Interactables registered:`, activeInteractables.map(m => m.metadata.displayName));
    });

    canvas.addEventListener('click', () => {
        engine.enterPointerlock();
    });

    engine.runRenderLoop(() => {
        scene.render();
    });

    window.addEventListener('resize', () => {
        engine.resize();
    });
};

initGame();
