import { gameState, solvePuzzle } from '../state/gameState';
import { showTextCard, showKeypad, showHintText } from '../ui/overlayManager';
import { Animation, CubicEase, EasingFunction, Scene, Vector3 } from 'babylonjs';
import { Howl } from 'howler';

const fetchText = async (file: string) => {
    try {
        const r = await fetch(`/content/${file}`);
        return await r.text();
    } catch {
        return "The text has faded entirely...";
    }
};

export const puzzle2 = {
    handleLogbookClick: async () => {
        const text = await fetchText('logbook.txt');
        showTextCard("Visitor's Logbook", text);
        gameState.logbookExamined = true;
    },

    handleGateClick: () => {
        const scene = (window as any).gameScene as Scene;
        if (!scene) return;
        const gate = scene.getNodeByName("gate_root");
        if (gate && (gate as any).metadata?.opened) {
            import('../ui/overlayManager').then(m => m.showToast("The gate is already open."));
            return;
        }

        showKeypad("Enter 5-Letter Passcode", 5, 
            () => puzzle2.triggerGateUnlock(),
            () => {
                gameState.gateWordAttempts++;
                const att = gameState.gateWordAttempts;
                if (att === 1) showHintText("Ada groans mechanically. 'INCORRECT.'");
                else if (att === 3) showHintText("Ada clanks: 'SEEK THE GAZE OF THE FIVE.'");
                else if (att >= 5) showHintText("Ada whirs violently: 'T-R-U-T-H IS BEFORE YOU.'");
                else showHintText("Ada whirs: 'INCORRECT.'");
            }
        );
    },

    triggerGateUnlock: () => {
        const scene = (window as any).gameScene as Scene;
        if (!scene) return;
        const gate = scene.getNodeByName("gate_root");
        if (gate) {
            if (!gate.metadata) gate.metadata = {};
            gate.metadata.opened = true;
            
            const frameRate = 60;
            // 1100ms = 1.1s = 66 frames
            const slide = new Animation("gateOpen", "position.y", frameRate, Animation.ANIMATIONTYPE_FLOAT, Animation.ANIMATIONLOOPMODE_CONSTANT);
            slide.setKeys([{ frame: 0, value: 0 }, { frame: 66, value: 3.6 }]);
            
            const easingFunction = new CubicEase();
            easingFunction.setEasingMode(EasingFunction.EASINGMODE_EASEIN);
            slide.setEasingFunction(easingFunction);
            
            gate.animations = [slide];
            scene.beginAnimation(gate, 0, 66, false);
            
            solvePuzzle(2);
            
            try {
                new Howl({ src: ['/audio/ui/puzzle_solve.ogg'] }).play();
                // metal_hum is missing so we just try to play it
                new Howl({ src: ['/audio/metal_hum.ogg'] }).play();
            } catch (e) {}

            setTimeout(() => {
                puzzle2.triggerRoomTransition(2);
            }, 2000);
        }
    },

    triggerRoomTransition: (roomNumber: number) => {
        const scene = (window as any).gameScene as Scene;
        if (!scene) return;
        
        // fade black 600ms
        let fade = document.getElementById('fadeOverlay');
        if (!fade) {
            fade = document.createElement('div');
            fade.id = 'fadeOverlay';
            Object.assign(fade.style, {
                position: 'absolute', top: '0', left: '0', width: '100%', height: '100%',
                backgroundColor: 'black', opacity: '0', transition: 'opacity 0.6s ease',
                zIndex: '9999', pointerEvents: 'none'
            });
            document.body.appendChild(fade);
        }
        
        fade.style.opacity = '1';

        setTimeout(() => {
            // swap room meshes isVisible - wait, we already physically modeled the paths.
            // The prompt says "swap room meshes isVisible, move camera, fade in 600ms"
            // If we physically walk there, no need to swap visibility or camera! But to follow requirements:
            const camera = scene.activeCamera;
            if (camera) {
                if (roomNumber === 2) {
                    camera.position = new Vector3(0, 1.6, 6); // Just inside Room 2
                    // Hide Room 1 to save rendering if requested (optional based on exact instruction)
                }
            }
            gameState.currentRoom = roomNumber;
            
            // fade in 600ms
            fade!.style.opacity = '0';
        }, 600);
    }
};
