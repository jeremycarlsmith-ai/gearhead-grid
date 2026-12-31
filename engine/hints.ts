import { Puzzle, conflicts, validatePuzzle, isComplete } from './rules';
export interface Hint { kind: 'place'|'exclude'; cell: number; reason: string; }
export function nextHint(p: Puzzle, placed: readonly number[], excluded: readonly number[]): Hint | null {
  validatePuzzle(p);
  const n=p.size, blocked=new Set(excluded), selected=new Set(placed);
  const available=Array.from({length:n*n},(_,i)=>i).filter(i=>!selected.has(i)&&!blocked.has(i)&&placed.every(j=>!conflicts(p,i,j)));
  for(let i=0;i<n*n;i++) if(!selected.has(i)&&!blocked.has(i)&&placed.some(j=>conflicts(p,i,j))) return {kind:'exclude',cell:i,reason:'This cell conflicts with an installed part.'};
  const units=[{name:'row',key:(i:number)=>Math.floor(i/n)},{name:'column',key:(i:number)=>i%n},{name:'region',key:(i:number)=>p.regions[i]}];
  for(const u of units) for(let k=0;k<n;k++){
    if(placed.some(i=>u.key(i)===k)) continue;
    const options=available.filter(i=>u.key(i)===k);
    if(options.length===1) return {kind:'place',cell:options[0],reason:'Only one available cell remains in this '+u.name+'.'};
    if(options.length>1) {
      const target=available.find(i=>!options.includes(i)&&options.every(j=>conflicts(p,i,j)));
      if(target!==undefined) return {kind:'exclude',cell:target,reason:'Every possible placement in this '+u.name+' conflicts with this cell.'};
    }
  }
  return null;
}
export function logicalSolve(p:Puzzle){
  const placed=[...p.givens], excluded:number[]=[], steps:Hint[]=[];
  for(let i=0;i<p.size*p.size;i++){
    if(isComplete(p,placed)) break;
    const h=nextHint(p,placed,excluded); if(!h) break;
    steps.push(h); (h.kind==='place'?placed:excluded).push(h.cell);
  }
  return {complete:isComplete(p,placed),placed,steps,advancedSteps:steps.filter(h=>h.reason.startsWith('Every')).length};
}
