import { Scene, AbstractMesh, PointerEventTypes } from 'babylonjs';

export interface InteractionMetadata {
    interactive: boolean;
    displayName: string;
    room: number;
    puzzleRelevant: boolean;
    onInteract?: () => void;
    examined: boolean;
}

export class InteractionManager {
    private interactables: AbstractMesh[] = [];

    constructor(private scene: Scene) {
        this.scene.onPointerObservable.add((pointerInfo) => {
            if (pointerInfo.type === PointerEventTypes.POINTERDOWN) {
                if (pointerInfo.pickInfo && pointerInfo.pickInfo.hit && pointerInfo.pickInfo.pickedMesh) {
                    const mesh = pointerInfo.pickInfo.pickedMesh;
                    if (mesh.metadata && mesh.metadata.interactive && mesh.metadata.onInteract) {
                        mesh.metadata.onInteract();
                    }
                }
            }
        });
    }

    public registerInteractable(mesh: AbstractMesh, metadata: InteractionMetadata) {
        mesh.metadata = metadata;
        this.interactables.push(mesh);
    }

    public getInteractables() {
        return this.interactables;
    }
}
