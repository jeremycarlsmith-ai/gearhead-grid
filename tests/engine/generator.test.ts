import { generateTier, STARTING_CLUES, STANDARD_SIZE } from '../../engine/tiers';
import { uniqueness } from '../../engine/solver';
import { assessDifficulty } from '../../engine/difficulty';
import { validatePuzzle } from '../../engine/rules';
for(let tier=0;tier<STARTING_CLUES.length;tier++){
 let seed=20261231+tier;
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const start=Date.now();
 const p=generateTier(tier,random);
 validatePuzzle(p);
 if(p.size!==STANDARD_SIZE||p.givens.length!==STARTING_CLUES[tier]||uniqueness(p)!=='unique'||!assessDifficulty(p).logicallySolvable) throw new Error('Invalid generated tier '+tier);
 console.log('Tier',tier,'ms',Date.now()-start,'difficulty',assessDifficulty(p).score);
}
