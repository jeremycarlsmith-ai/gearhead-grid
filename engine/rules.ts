// Gearhead Grid: pure puzzle rules. Cell indices are row-major.
export interface Puzzle {
  size: number;
  regions: readonly number[];
  givens: readonly number[];
}

export function conflicts(p: Puzzle, a: number, b: number): boolean {
  if (a === b) return false;
  const ar = Math.floor(a / p.size), br = Math.floor(b / p.size);
  const ac = a % p.size, bc = b % p.size;
  return ar === br || ac === bc || p.regions[a] === p.regions[b] ||
    (Math.abs(ar - br) <= 1 && Math.abs(ac - bc) <= 1);
}

export function validatePuzzle(p: Puzzle): void {
  const n = p.size;
  if (!Number.isInteger(n) || n < 5 || n > 14 || p.regions.length !== n*n)
    throw new Error('Invalid board dimensions');
  if (p.regions.some(r => !Number.isInteger(r) || r < 0 || r >= n))
    throw new Error('Invalid region identifier');
  for (let r=0; r<n; r++) {
    const cells = p.regions.map((v,i)=>v===r?i:-1).filter(i=>i>=0);
    if (!cells.length) throw new Error('Missing region');
    const seen = new Set<number>([cells[0]]), queue = [cells[0]];
    for (let k=0;k<queue.length;k++) {
      const i=queue[k], neighbors=[i-n,i+n,...(i%n?[i-1]:[]),...(i%n<n-1?[i+1]:[])];
      for (const j of neighbors) if (j>=0 && j<n*n && p.regions[j]===r && !seen.has(j)) {
        seen.add(j); queue.push(j);
      }
    }
    if (seen.size!==cells.length) throw new Error('Disconnected region');
  }
  if (!validPlacements(p,p.givens)) throw new Error('Invalid givens');
}

export function validPlacements(p: Puzzle, cells: readonly number[]): boolean {
  return new Set(cells).size === cells.length &&
    cells.every((a,i)=>Number.isInteger(a)&&a>=0&&a<p.size*p.size &&
      cells.slice(0,i).every(b=>!conflicts(p,a,b)));
}

export function isComplete(p: Puzzle, cells: readonly number[]): boolean {
  return cells.length===p.size && validPlacements(p,cells) &&
    p.givens.every(g=>cells.includes(g));
}
