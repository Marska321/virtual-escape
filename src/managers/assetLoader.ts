import { Scene, SceneLoader, Vector3, MeshBuilder } from 'babylonjs';
import 'babylonjs-loaders';
import type { InteractionMetadata } from '../managers/interactionManager';
import { InteractionManager } from '../managers/interactionManager';

export async function loadGLBAsset(
    scene: Scene,
    interactionManager: InteractionManager,
    filename: string,
    position: Vector3,
    scaling: Vector3,
    rotation: Vector3,
    name: string,
    metadata: InteractionMetadata,
    onLoaded?: (meshes: any[]) => void
) {
    try {
        const result = await SceneLoader.ImportMeshAsync("", "/assets/", filename, scene);
        const root = result.meshes[0];
        root.name = name;
        root.position = position;
        root.scaling = scaling;
        if (rotation) {
            root.rotation = rotation;
        }

        // Apply metadata to all child meshes for picking
        result.meshes.forEach(m => {
            m.checkCollisions = true;
            if (metadata.interactive) {
                interactionManager.registerInteractable(m, metadata);
            }
        });

        if (onLoaded) {
            onLoaded(result.meshes);
        }
        return root;
    } catch (e) {
        console.warn(`Failed to load ${filename}. Generating placeholder.`);
        const placeholder = MeshBuilder.CreateBox(name + "_placeholder", { size: 1 }, scene);
        placeholder.position = position;
        placeholder.scaling = scaling;
        if (rotation) {
            placeholder.rotation = rotation;
        }
        placeholder.checkCollisions = true;
        if (metadata.interactive) {
            interactionManager.registerInteractable(placeholder, metadata);
        }
        return placeholder;
    }
}
