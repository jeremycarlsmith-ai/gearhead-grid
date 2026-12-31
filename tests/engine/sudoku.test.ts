import {generate,valid,solve,logicalSolve,candidates} from '../../engine/sudoku/core';
import {inventory} from '../../engine/sudoku/inventory';
function check(v:boolean,msg:string){if(!v)throw new Error(msg);}
let seed=42;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(const n of [4,8] as const)for(let k=0;k<10;k++){
 const p=generate(n,n===4?6:30,random);
 check(valid(p.solution,n),'valid solution');
 check(p.removed>0,'removed clues');
 check(solve(p.board,n).length===1,'unique');
 check(logicalSolve(p.board,n).complete,'logical');
 check(inventory(p.board,n,p.solution).reduce((s,x)=>s+x.remaining,0)===p.removed,'inventory');
 check(inventory(p.solution,n,p.solution).every(x=>x.complete),'complete inventory');
 const i=p.board.indexOf(0);check(candidates(p.board,n,i).includes(p.solution[i]),'correct candidate');
 const bad=[...p.solution];bad[1]=bad[0];check(!valid(bad,n)&&solve(bad,n).length===0,'reject duplicates');
}
console.log('Sudoku and inventory tests passed');
