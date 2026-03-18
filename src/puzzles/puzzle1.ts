import { gameState, solvePuzzle } from '../state/gameState';
import { showTextCard } from '../ui/overlayManager';
import { Animation, Vector3, MeshBuilder, Scene, TransformNode } from 'babylonjs';
import { Howl } from 'howler';

const fetchText = async (file: string) => {
    try {
        const r = await fetch(`/content/${file}`);
        return await r.text();
    } catch {
        return "The text has faded entirely...";
    }
};

export const puzzle1 = {
    handleClockClick: async () => {
        const text = await fetchText('journal_page_2.txt');
        showTextCard("Grandfather Clock", text);
        
        if (!gameState.clockExamined) {
            gameState.clockExamined = true;
            puzzle1.checkPuzzle1Progress();
        }
    },
    
    handlePortraitClick: async (index: number) => {
        const text = await fetchText(`portrait_${index}.txt`);
        const names = [
            "Lady Constance Ashworth",
            "Dr. Horatio Vane",
            "Unknown Naval Officer",
            "Miss Ada Whitmore",
            "Professor Ashworth"
        ];
        showTextCard(names[index - 1] || "Portrait", text);
        
        if (!gameState.portraitGazesFound.includes(index)) {
            gameState.portraitGazesFound.push(index);
            puzzle1.checkPuzzle1Progress();
        }
    },

    checkPuzzle1Progress: () => {
        if (gameState.puzzle1_solved) return;
        if (gameState.clockExamined && gameState.portraitGazesFound.length >= 5) {
            solvePuzzle(1);
            try { new Howl({ src: ['/audio/ui/puzzle_solve.ogg'] }).play(); } catch (e) {}
            puzzle1.triggerClockReveal();
        }
    },
    
    triggerClockReveal: () => {
        const scene = (window as any).gameScene as Scene;
        if (!scene) return;
        const clock = scene.getNodeByName("clock") as TransformNode;
        if (clock) {
            const jolt = new Animation("clockJolt", "position.y", 60, Animation.ANIMATIONTYPE_FLOAT, Animation.ANIMATIONLOOPMODE_CONSTANT);
            const y0 = clock.position.y;
            jolt.setKeys([{ frame: 0, value: y0 }, { frame: 10, value: y0 + 0.2 }, { frame: 20, value: y0 }]);
            clock.animations.push(jolt);
            scene.beginAnimation(clock, 0, 20, false);
        }

        // Spawn brass key
        const interactions = (window as any).interactionManager;
        const materials = (window as any).materialManager;

        const key = MeshBuilder.CreateCylinder("brass_key", { diameter: 0.1, height: 0.4 }, scene);
        key.position = new Vector3(3, 0.2, -3.5);
        key.rotation = new Vector3(0, 0, Math.PI / 2);
        key.scaling = Vector3.Zero(); // Scale 0 to 1
        
        if (materials && materials.brass) key.material = materials.brass;
        
        const scaleAnim = new Animation("keyPop", "scaling", 60, Animation.ANIMATIONTYPE_VECTOR3, Animation.ANIMATIONLOOPMODE_CONSTANT);
        scaleAnim.setKeys([{ frame: 0, value: Vector3.Zero() }, { frame: 30, value: new Vector3(1, 1, 1) }]);
        key.animations.push(scaleAnim);
        scene.beginAnimation(key, 0, 30, false);

        if (interactions) {
            key.checkCollisions = true;
            interactions.registerInteractable(key, {
                interactive: true,
                displayName: "Brass Key",
                room: 1,
                puzzleRelevant: true,
                onInteract: () => {
                    import('../ui/overlayManager').then(m => m.showToast("You picked up the Brass Key!"));
                    key.dispose();
                },
                examined: false
            });
        }
    }
};
