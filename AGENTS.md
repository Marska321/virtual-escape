# The Archivist's Secret — Codex instructions
 
## Project
Browser-based 3D first-person escape room. Victorian setting.
3 rooms, 5 puzzles. Single developer, non-coder.
Stack: Babylon.js + Vite + TypeScript + Howler.js
 
## Folder structure
/src          — all game logic
/src/rooms    — one file per room (room1.ts, room2.ts, room3.ts)
/src/puzzles  — one file per puzzle (puzzle1.ts through puzzle5.ts)
/src/state    — gameState.ts (single source of truth)
/src/audio    — audioManager.ts
/src/ui       — all HTML overlay UI
/assets       — .glb 3D model files
/audio        — .ogg audio files
/content      — .txt files for all in-game readable text
 
## Rules — always follow these
- Write TypeScript, never plain JavaScript
- Every function must have a JSDoc comment
- Never hardcode puzzle answers in comments
- After every change, confirm dev server still runs
- Keep each file under 200 lines
 
## Rules — never do these
- Never install paid dependencies
- Never use inline HTML styles
- Never modify gameState.ts without explaining the change



