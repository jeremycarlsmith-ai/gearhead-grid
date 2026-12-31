import { Puzzle, validatePuzzle, conflicts } from './rules';

export interface SolveResult {
  solutions: number[][];
  exhaustive: boolean;
  nodes: number;
}

// Search by most constrained unfilled row, with forward checking.
export function solve(p: Puzzle, limit = 2, maxNodes = 1000000): SolveResult {
  validatePuzzle(p);
  if (!Number.isSafeInteger(limit) || limit < 1 || !Number.isSafeInteger(maxNodes) || maxNodes < 1) throw new Error('Invalid search limits');
  const n = p.size, solutions: number[][] = [], placed = [...p.givens];
  const rows = new Set(placed.map(i => Math.floor(i/n)));
  let nodes = 0, stopped = false;
  function visit(): void {
    if (stopped) return;
    if (++nodes > maxNodes) { stopped = true; return; }
    if (rows.size === n) {
      solutions.push([...placed].sort((a,b)=>a-b));
      if (solutions.length >= limit) stopped = true;
      return;
    }
    let best: number[] | undefined;
    let row = -1;
    for (let r=0;r<n;r++) {
      if (rows.has(r)) continue;
      const options = Array.from({length:n},(_,c)=>r*n+c).filter(i=>placed.every(j=>!conflicts(p,i,j)));
      if (!options.length) return;
      if (!best || options.length < best.length) { best=options; row=r; }
    }
    rows.add(row);
    for (const i of best!) {
      placed.push(i); visit(); placed.pop();
      if (stopped) break;
    }
    rows.delete(row);
  }
  visit();
  return {solutions, exhaustive: !stopped, nodes: Math.min(nodes,maxNodes)};
}

export function uniqueness(p: Puzzle, maxNodes = 1000000): 'unique'|'multiple'|'none'|'unknown' {
  const r=solve(p,2,maxNodes);
  if (r.solutions.length>=2) return 'multiple';
  if (!r.exhaustive) return 'unknown';
  return r.solutions.length===1?'unique':'none';
}
