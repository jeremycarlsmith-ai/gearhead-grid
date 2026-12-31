import { completionReward } from '../../engine/rewards';
function assert(v:boolean,m:string){if(!v)throw new Error(m);}
for(let tier=0;tier<6;tier++){
 const basic=completionReward(tier,1,0), perfect=completionReward(tier,0,0);
 assert(perfect.xp>basic.xp,'Precision bonus');
 assert(completionReward(tier,0,1).stars===2,'Hint rating');
 if(tier>0)assert(basic.xp>completionReward(tier-1,0,0).xp,'Difficulty gradient');
}
