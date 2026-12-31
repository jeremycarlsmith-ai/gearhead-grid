import { Puzzle } from './rules';
import { logicalSolve } from './hints';
export function assessDifficulty(p: Puzzle) {
  const r=logicalSolve(p);
  return { logicallySolvable:r.complete, advancedSteps:r.advancedSteps,
    placements:r.steps.filter(s=>s.kind==='place').length,
    score:r.complete ? r.advancedSteps*5 + p.size-p.givens.length : null };
}
// Raw score only: rank thresholds require playtesting.
