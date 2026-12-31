export const PARTS = ['Tire','Wrench','Piston','Spark plug','Gear','Brake disc','Battery','Oil filter'] as const;
export function inventory(board:readonly number[],size:4|8,solution?:readonly number[]){
 if(board.length!==size*size||board.some(v=>!Number.isInteger(v)||v<0||v>size))throw new Error('Invalid board');
 if(solution&&(solution.length!==board.length||solution.some(v=>!Number.isInteger(v)||v<1||v>size)))throw new Error('Invalid solution');
 return PARTS.slice(0,size).map((name,i)=>{
  const symbol=i+1;
  const installed=board.filter((v,j)=>v===symbol&&(!solution||solution[j]===v)).length;
  return {symbol,name,installed,remaining:Math.max(0,size-installed),complete:installed===size};
 });
}
