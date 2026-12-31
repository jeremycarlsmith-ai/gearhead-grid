# DEV-001 Core Puzzle Engine
Status: implementation draft, not release-ready.

## Implemented
- Connected regions and one part per row, column and region; no touching.
- Bounded exact search and uniqueness classification.
- Logical hints and preliminary complexity score.
- Random connected-region generation with uniqueness and logical-solvability rejection gates.
- Provisional six-tier XP/GP and precision rewards.
- Initial regression tests and strict TypeScript configuration.

## Validation gates
- Execute compilation and regression tests.
- Measure generator acceptance rates and runtime across sizes 5, 6, 8, 10, 12, 14.
- Improve generation strategy if acceptance is low; never serve unverified boards.
- Calibrate difficulty using playtesting, not size alone.
- Verify player hint state and reward eligibility; server authority required for ranked play.
- Integrate into a playable UI without modifying preserved prototypes.
- No merge or release until validation passes.

## Local test commands
With Node and TypeScript installed:
```sh
tsc -p tsconfig.engine.json
node dist/engine-test/tests/engine/solver.test.js
node dist/engine-test/tests/engine/rewards.test.js
```
