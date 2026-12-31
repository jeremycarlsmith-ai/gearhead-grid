import { Puzzle, validatePuzzle, isComplete, validPlacements } from './rules';
import { nextHint } from './hints';
import { completionReward } from './rewards';
export interface Session { placed:number[]; excluded:number[]; mistakes:number; hints:number; }
export function start(p:Puzzle):Session {validatePuzzle(p);return {placed:[...p.givens],excluded:[],mistakes:0,hints:0};}
export function move(p:Puzzle,s:Session,cell:number,mode:'place'|'exclude'):Session {
 if(!Number.isInteger(cell)||cell<0||cell>=p.size*p.size||p.givens.includes(cell)||isComplete(p,s.placed))return s;
 const placed=s.placed.filter(i=>i!==cell),excluded=s.excluded.filter(i=>i!==cell);
 if(mode==='place'&&!s.placed.includes(cell)){
  if(!validPlacements(p,[...placed,cell]))return {...s,mistakes:s.mistakes+1};
  placed.push(cell);
 }
 if(mode==='exclude'&&!s.excluded.includes(cell))excluded.push(cell);
 return {...s,placed,excluded};
}
export function hint(p:Puzzle,s:Session):Session {
 if(isComplete(p,s.placed))return s;
 const h=nextHint(p,s.placed,s.excluded);
 if(!h)return s;
 return {...move(p,s,h.cell,h.kind),hints:s.hints+1};
}
export function reward(p:Puzzle,s:Session,tier:number){
 return isComplete(p,s.placed)?completionReward(tier,s.mistakes,s.hints):null;
}
