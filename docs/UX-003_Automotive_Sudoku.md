# UX-003 Automotive Sudoku
User approved the direction of filling the board with distinct automotive parts instead of locating identical parts.
## Rules
Each row, column and region contains every symbol exactly once. Remove the no-touch rule. Preserve fixed givens. Require unique solutions and logical solvability.
## Proposed implementation
Use 8x8 standard boards with 2x4 rectangular regions initially; evaluate irregular regions later. Eight symbols: tire, wrench, piston, spark plug, gear, brake disc, battery, oil filter. Persistent labeled selectable inventory, matching-symbol highlighting, pencil notes, clear region borders and accessible labels. Selecting a part and then a cell places it. Allow erasing editable cells. Training uses 4x4 with 2x2 regions and four symbols, no penalties. Difficulty uses logical techniques and clue counts calibrated anew; old clue counts do not apply.
## Migration
Preserve previous engine and alpha as legacy prototypes. Build a separate symbol-based engine and tests before replacing the browser alpha. Retain garage, earned XP/GP and social progression concepts. Do not merge or deploy until validated.
