import { Puzzle, validPlacements, isComplete } from './rules';
import { Session, start } from './session';
export interface Progress { version:1; puzzleId:string; current:Session; history:Session[]; }
export function begin(p:Puzzle,puzzleId:string):Progress{return {version:1,puzzleId,current:start(p),history:[]};}
export function record(p:Progress,next:Session):Progress{
 if(next===p.current)return p;
 return {...p,current:next,history:[...p.history,p.current].slice(-100)};
}
export function undo(puzzle:Puzzle,p:Progress):Progress{
 if(!p.history.length||isComplete(puzzle,p.current.placed))return p;
 const previous=p.history[p.history.length-1];
 return {...p,current:{...previous,mistakes:p.current.mistakes,hints:p.current.hints},history:p.history.slice(0,-1)};
}
export function restart(puzzle:Puzzle,p:Progress):Progress{
 if(isComplete(puzzle,p.current.placed))return p;
 return {...p,current:{...start(puzzle),mistakes:p.current.mistakes,hints:p.current.hints},history:[]};
}
export function restore(puzzle:Puzzle,puzzleId:string,raw:string):Progress|null{
 try{
 const p=JSON.parse(raw) as Progress;
 const valid=(s:Session)=>Array.isArray(s.placed)&&Array.isArray(s.excluded)&&validPlacements(puzzle,s.placed)&&puzzle.givens.every(i=>s.placed.includes(i))&&new Set(s.excluded).size===s.excluded.length&&s.excluded.every(i=>Number.isInteger(i)&&i>=0&&i<puzzle.size*puzzle.size&&!s.placed.includes(i))&&[s.mistakes,s.hints].every(i=>Number.isSafeInteger(i)&&i>=0);
 if(p.version!==1||p.puzzleId!==puzzleId||!valid(p.current)||!Array.isArray(p.history)||p.history.length>100||!p.history.every(s=>valid(s)&&s.mistakes<=p.current.mistakes&&s.hints<=p.current.hints))return null;
 return p;
 }catch{return null;}
}
