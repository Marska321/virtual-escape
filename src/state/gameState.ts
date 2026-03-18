export const gameState = {
    currentRoom: 1,
    gameStartTime: Date.now(),
    game_completed: false,

    puzzle1_solved: false,
    puzzle2_solved: false,
    puzzle3_solved: false,
    puzzle4_solved: false,
    puzzle5_solved: false,

    portraitGazesFound: [] as number[],
    portraitLetters: "TRUTH", // or whatever letters
    gateWordAttempts: 0,
    
    clockExamined: false,
    logbookExamined: false,
    lettersRead: [] as number[],
    
    safeComboRevealed: false,
    safeUnlocked: false
};

export function solvePuzzle(n: number) {
    (gameState as any)[`puzzle${n}_solved`] = true;
    console.log(JSON.stringify({ event: "puzzle_solved", puzzleNumber: n, timestamp: Date.now() }));
}

export function getElapsedTime(): string {
    if (!gameState.gameStartTime) return "00:00";
    const diff = Date.now() - gameState.gameStartTime;
    const totalSeconds = Math.floor(diff / 1000);
    const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const s = (totalSeconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}
