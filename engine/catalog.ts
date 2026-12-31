import { Puzzle, validatePuzzle } from './rules';
import { uniqueness } from './solver';
import { assessDifficulty } from './difficulty';
import { generateTier, STARTING_CLUES, STANDARD_SIZE } from './tiers';

export interface CatalogEntry { id:string; tier:number; puzzle:Puzzle; score:number; }
export function verifyEntry(entry:CatalogEntry):void {
 const {tier,puzzle,score}=entry;
 validatePuzzle(puzzle);
 if(!Number.isInteger(tier)||tier<0||tier>=STARTING_CLUES.length||puzzle.size!==STANDARD_SIZE||puzzle.givens.length!==STARTING_CLUES[tier]) throw new Error('Invalid catalog tier');
 const d=assessDifficulty(puzzle);
 if(uniqueness(puzzle)!=='unique'||!d.logicallySolvable||d.score!==score) throw new Error('Unverified catalog entry');
}
export function buildCatalog(perTier:number,seed:number):CatalogEntry[]{
 if(!Number.isSafeInteger(perTier)||perTier<1||perTier>100||!Number.isSafeInteger(seed)) throw new Error('Invalid catalog parameters');
 let state=seed>>>0;
 const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
 const entries:CatalogEntry[]=[], seen=new Set<string>();
 for(let tier=0;tier<STARTING_CLUES.length;tier++){
  let count=0;
  for(let attempt=0;count<perTier&&attempt<perTier*10;attempt++){
   const puzzle=generateTier(tier,random);
   const key=JSON.stringify([puzzle.regions,puzzle.givens]);
   if(seen.has(key))continue;
   const score=assessDifficulty(puzzle).score;
   if(score===null)throw new Error('Missing logical score');
   const entry={id:'v1-'+(seed>>>0)+'-'+tier+'-'+count,tier,puzzle,score};
   verifyEntry(entry);seen.add(key);entries.push(entry);count++;
  }
  if(count!==perTier)throw new Error('Catalog generation incomplete');
 }
 return entries;
}
