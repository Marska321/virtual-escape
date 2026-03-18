import './style.css';
import { Engine, Scene, FreeCamera, Vector3, HemisphericLight, MeshBuilder, Color4 } from 'babylonjs';

/**
 * Initializes the Babylon.js engine and scene
 */
const initGame = async () => {
    const canvas = document.getElementById('renderCanvas') as HTMLCanvasElement;
    if (!canvas) {
        console.error('Render canvas not found');
        return;
    }

    const engine = new Engine(canvas, true);
    
    // Create scene
    const scene = new Scene(engine);
    // Near-black background
    scene.clearColor = new Color4(0.05, 0.05, 0.05, 1);

    // Create a free camera
    const camera = new FreeCamera('mainCamera', new Vector3(0, 1.6, -5), scene);
    camera.setTarget(Vector3.Zero());
    camera.attachControl(canvas, true);

    // Create light
    const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene);
    light.intensity = 0.7;

    // Create ground box (placeholder for a room)
    const ground = MeshBuilder.CreateBox('ground', { width: 10, height: 0.1, depth: 10 }, scene);
    ground.position.y = 0;

    // Run the render loop
    engine.runRenderLoop(() => {
        scene.render();
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        engine.resize();
    });
};

initGame();
