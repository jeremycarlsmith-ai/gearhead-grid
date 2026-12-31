import { solve, uniqueness } from '../../engine/solver';
import { isComplete, conflicts, Puzzle } from '../../engine/rules';
import { logicalSolve } from '../../engine/hints';
const p: Puzzle={size:5,regions:Array.from({length:25},(_,i)=>Math.floor(i/5)),givens:[0,7,14,16,23]};
function assert(v:boolean,m:string){if(!v)throw new Error(m);}
assert(uniqueness(p)==='unique','Fully specified valid puzzle is unique');
assert(isComplete(p,solve(p).solutions[0]),'Solution satisfies rules');
assert(conflicts(p,0,6),'Diagonal contact forbidden');
assert(logicalSolve(p).complete,'Complete board recognized');
const open={...p,givens:[]};
assert(uniqueness(open)==='multiple','Open row regions have multiple solutions');
assert(uniqueness(open,1)==='unknown','Budget exhaustion is not uniqueness');
