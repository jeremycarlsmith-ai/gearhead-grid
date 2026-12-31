export type Size=4|8;
export function candidates(board:readonly number[],n:Size,i:number):number[]{
 const r=Math.floor(i/n),c=i%n,w=n/2;
 const used=new Set(board.filter((_,j)=>j!==i&&(Math.floor(j/n)===r||j%n===c||(Math.floor(j/n/2)===Math.floor(r/2)&&Math.floor((j%n)/w)===Math.floor(c/w)))));
 return Array.from({length:n},(_,k)=>k+1).filter(v=>!used.has(v));
}
export function valid(board:readonly number[],n:Size):boolean{
 return board.length===n*n&&board.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=n&&(!v||candidates(board,n,i).includes(v)));
}
export function solve(board:readonly number[],n:Size,limit=2):number[][]{
 if(!valid(board,n))return [];
 const b=[...board],out:number[][]=[];
 function visit(){
  if(out.length>=limit)return;
  let index=-1,options:number[]=[];
  for(let i=0;i<b.length;i++)if(!b[i]){
   const a=candidates(b,n,i);if(!a.length)return;
   if(index<0||a.length<options.length){index=i;options=a;}
  }
  if(index<0){out.push([...b]);return;}
  for(const v of options){b[index]=v;visit();b[index]=0;if(out.length>=limit)return;}
 }
 visit();return out;
}
export function deduction(board:readonly number[],n:Size):{cell:number,value:number,reason:string}|null{
 if(!valid(board,n))return null;
 const options=board.map((v,i)=>v?[]:candidates(board,n,i));
 for(let i=0;i<board.length;i++)if(options[i].length===1)return {cell:i,value:options[i][0],reason:'Only one part fits this square.'};
 const w=n/2;
 for(const [name,key] of [['row',(i:number)=>Math.floor(i/n)],['column',(i:number)=>i%n],['region',(i:number)=>Math.floor(i/n/2)*2+Math.floor((i%n)/w)]] as const){
  for(let k=0;k<n;k++)for(let v=1;v<=n;v++){
   const cells=options.map((a,i)=>key(i)===k&&a.includes(v)?i:-1).filter(i=>i>=0);
   if(cells.length===1)return {cell:cells[0],value:v,reason:'Only one square in this '+name+' can hold this part.'};
  }
 }
 return null;
}
export function logicalSolve(board:readonly number[],n:Size){
 const b=[...board];let steps=0;
 while(b.includes(0)){const h=deduction(b,n);if(!h)break;b[h.cell]=h.value;steps++;}
 return {board:b,complete:!b.includes(0)&&valid(b,n),steps};
}
export function generate(n:Size,blanks:number,random:()=>number=Math.random){
 const shuffle=(a:number[])=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const symbols=shuffle(Array.from({length:n},(_,i)=>i+1));
 const solution=Array.from({length:n*n},(_,i)=>symbols[(Math.floor(i/n)*(n/2)+Math.floor(Math.floor(i/n)/2)+i%n)%n]);
 const board=[...solution];let removed=0;
 for(const i of shuffle(Array.from({length:n*n},(_,i)=>i))){
  if(removed>=blanks)break;board[i]=0;
  if(solve(board,n).length===1&&logicalSolve(board,n).complete)removed++;else board[i]=solution[i];
 }
 return {board,solution,removed};
}
