import { generate } from './generator';
export const STANDARD_SIZE=8;
export const STARTING_CLUES=[6,4,3,2,1,0] as const;
// Intended for offline puzzle catalog generation, not synchronous mobile UI.
// Clue counts are provisional; logical score thresholds require calibration.
export function generateTier(tier:number, random?:()=>number){
 if(!Number.isInteger(tier)||tier<0||tier>=STARTING_CLUES.length) throw new Error('Invalid tier');
 return generate(STANDARD_SIZE,{clues:STARTING_CLUES[tier],attempts:tier===5?100000:10000,random});
}
