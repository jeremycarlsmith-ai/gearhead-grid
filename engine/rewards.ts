export const TIERS = ['Sunday Driver','Apprentice','Mechanic','Engine Builder','Master Technician','Gearhead Legend'] as const;
const BASE=[100,250,500,1000,2000,5000] as const;
// Provisional economy; authoritative completion verification belongs on the server.
export function completionReward(tier:number,mistakes:number,hints:number){
  if(!Number.isInteger(tier)||tier<0||tier>=BASE.length||![mistakes,hints].every(n=>Number.isSafeInteger(n)&&n>=0)) throw new Error('Invalid completion metrics');
  const stars=mistakes===0?(hints===0?3:2):1;
  const multiplier=stars===3?1.5:stars===2?1.25:1;
  return {stars,xp:Math.round(BASE[tier]*multiplier),gp:Math.round(BASE[tier]*multiplier)};
}
