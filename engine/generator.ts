import { Puzzle } from './rules';
import { uniqueness } from './solver';
import { assessDifficulty } from './difficulty';

export function generate(size:number, options:{attempts?:number; clues?:number; minScore?:number; maxScore?:number; random?:()=>number}={}):Puzzle {
  if(!Number.isInteger(size)||size<5||size>14) throw new Error('Invalid size');
  const clues=options.clues??0;
  if(!Number.isInteger(clues)||clues<0||clues>=size) throw new Error('Invalid clue count');
  const random=options.random??Math.random, attempts=options.attempts??200;
  function shuffle<T>(a:T[]):T[]{for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  for(let attempt=0;attempt<attempts;attempt++){
    const cols=shuffle(Array.from({length:size},(_,i)=>i));
    if(cols.some((c,i)=>i>0&&Math.abs(c-cols[i-1])<=1)) continue;
    const regions=Array(size*size).fill(-1);
    cols.forEach((c,r)=>regions[r*size+c]=r);
    let remaining=size*size-size;
    while(remaining){
      const frontier:number[][]=[];
      for(let i=0;i<regions.length;i++) if(regions[i]<0){
        const neighbors=[i-size,i+size,...(i%size?[i-1]:[]),...(i%size<size-1?[i+1]:[])];
        for(const j of neighbors) if(j>=0&&j<regions.length&&regions[j]>=0) frontier.push([i,regions[j]]);
      }
      const [i,r]=frontier[Math.floor(random()*frontier.length)]; regions[i]=r; remaining--;
    }
    const givens=shuffle(cols.map((c,r)=>r*size+c)).slice(0,clues).sort((a,b)=>a-b);
    const p:Puzzle={size,regions,givens};
    if(uniqueness(p)!=='unique') continue;
    const d=assessDifficulty(p);
    if(d.logicallySolvable&&d.score!==null&&d.score>=(options.minScore??0)&&d.score<=(options.maxScore??Infinity)) return p;
  }
  throw new Error('No qualifying puzzle found within generation budget');
}
