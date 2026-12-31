# UX-002 First-run tutorial
Alpha playtest feedback: player could not understand how to play. Successful engine tests do not establish usability.
## Release gate
Pause feature expansion until a new player can complete an introductory puzzle without external instructions.
## Proposed flow
1. Welcome: Find the missing parts. Show a small board with four of five parts installed.
2. Teach one part per row, column, and colored area with separate highlighted examples.
3. Teach no touching, including corners, by highlighting forbidden neighbors.
4. Automatically mark squares ruled out by installed parts in beginner mode; distinguish automatic marks from manual notes.
5. Ask the player to install the final part. Explain why the remaining cell works. No penalty during training.
6. Follow with a five-by-five board with two missing parts and contextual guidance.
7. Celebrate completion and unlock the standard eight-by-eight Sunday Driver board.
## Interface
Use clear goal text and remaining-part count. Show a persistent visual rules legend. Explain hints before applying them. Provide replayable tutorial and optional auto-marking in regular play. Do not rely on color alone; use region borders and accessible labels.
## Acceptance
Verify tutorial boards with the engine, test all steps and controls, then conduct first-time human playtesting. Target understanding the objective and first move within 30 seconds; this is a target, not a measured result.
