import { gameState } from '../state/gameState';

let timerInterval: number | null = null;

export function initGameTimer() {
    let timerDiv = document.getElementById('gameTimer');
    if (!timerDiv) {
        timerDiv = document.createElement('div');
        timerDiv.id = 'gameTimer';
        Object.assign(timerDiv.style, {
            position: 'absolute',
            top: '20px',
            right: '20px',
            color: '#d4af37', // Gold-ish
            fontFamily: 'monospace',
            fontSize: '24px',
            fontWeight: 'bold',
            textShadow: '1px 1px 2px #000',
            zIndex: '500',
            pointerEvents: 'none'
        });
        document.body.appendChild(timerDiv);
    }

    timerInterval = window.setInterval(() => {
        if (gameState.game_completed) {
            if (timerInterval) clearInterval(timerInterval);
            return;
        }
        
        if (!gameState.gameStartTime) return;
        const diff = Date.now() - gameState.gameStartTime;
        const totalSeconds = Math.floor(diff / 1000);
        const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
        const s = (totalSeconds % 60).toString().padStart(2, '0');
        timerDiv!.innerText = `${m}:${s}`;
    }, 1000);
}
