// Slots built from the supplied designs
(()=>{
const W=[20,19,18,17,12,10,8,6],PAY=[1,1,1.2,1.2,2,2.5,3,5];
// id, name, cols, rows, mode, wild, free spins, free multiplier, accent, info, k (payout scale)
const LIST=[
 ['ice','Ice Vacation',5,4,'ways',1,8,2,'#7dd3fc'],
 ['fruit','Fruitylicious',5,3,'ways',0,10,1,'#ff5fa2'],
 ['tribe','Lost Tribe',5,4,'ways',1,8,2,'#f2b33d'],
 ['renegade','Renegade Revengers',6,4,'ways',1,8,4,'#c084fc'],
 ['raging','Raging Riches',5,4,'ways',1,8,2,'#ffd23f'],
 ['roman','Roman Bonanza',6,5,'any',1,10,2,'#f59e0b'],
 ['west','Wild West Wins',5,6,'cluster',1,8,2,'#d9a441'],
 ['ymir','Castle of Ymir',6,6,'cluster',1,8,2,'#a5d8ff'],
 ['bison','Bison Canyon',5,4,'ways',1,8,2,'#fb923c'],
 ['maya','Maya Slots',5,3,'ways',1,8,2,'#34d399'],
 ['fiesta','Fiesta de los Muertos',5,4,'ways',1,8,2,'#2dd4bf']];
const K={"ice":0.5461,"fruit":1.9121,"tribe":0.547,"renegade":0.1987,"raging":0.5512,"roman":0.2227,"west":1.5955,"ymir":1.0955,"bison":0.5514,"maya":2.0682,"fiesta":0.549};
const pickW=w=>{let r=Math.random()*w.reduce((a,b)=>a+b),i=0;while((r-=w[i])>0)i++;return i};
function wins(g,grid){
 const hit=new Set();let p=0;const W8=g.wild?8:-1;
 if(g.mode==='ways'){for(let s=0;s<8;s++){let n=0,ways=1,keys=[];for(let c=0;c<g.cols;c++){const m=grid[c].map((v,r)=>v===s||v===W8?c+','+r:null).filter(Boolean);if(!m.length)break;n++;ways*=m.length;keys.push(...m)}
   if(n>=3&&keys.some(k=>{const[c,r]=k.split(',');return grid[c][r]===s})){p+=PAY[s]*[1,3,10,30][n-3]*ways/10;keys.forEach(k=>hit.add(k))}}}
 else for(let s=0;s<8;s++){
  if(g.mode==='any'){const keys=[];grid.forEach((col,c)=>col.forEach((v,r)=>{if(v===s||v===W8)keys.push(c+','+r)}));if(keys.length>=8&&keys.some(k=>{const[c,r]=k.split(',');return grid[c][r]===s})){p+=PAY[s]*(keys.length-7);keys.forEach(k=>hit.add(k))}}
  else{const seen=new Set();for(let c=0;c<g.cols;c++)for(let r=0;r<g.rows;r++){if(grid[c][r]!==s||seen.has(c+','+r))continue;const q=[[c,r]],cl=[];seen.add(c+','+r);
     while(q.length){const[a,b]=q.pop();cl.push(a+','+b);[[a+1,b],[a-1,b],[a,b+1],[a,b-1]].forEach(([x,y])=>{const v=grid[x]?.[y];if((v===s||v===W8)&&!seen.has(x+','+y)){seen.add(x+','+y);q.push([x,y])}})}
     if(cl.length>=5){p+=PAY[s]*(cl.length-4);cl.forEach(k=>hit.add(k))}}
    [...seen].forEach(k=>{const[a,b]=k.split(',');if(grid[a][b]===W8)seen.delete(k)})}}
 return {p,hit}}
function run(g){
 const n=()=>pickW(g.w),fill=()=>Array.from({length:g.cols},()=>Array.from({length:g.rows},n));
 const frames=[];let total=0,left=1,free=false;const need=g.cols*g.rows>=30?4:3;
 while(left--){let grid=fill(),step=0;
  const scat=grid.flat().filter(v=>v===9).length;
  for(;;){const{p,hit}=wins(g,grid);const x=(g.id==='fruit'?2**Math.min(step,4):step+1)*(free?g.fm:1);total+=p*x*g.k;
   frames.push({grid:grid.map(c=>[...c]),hit:[],win:[...hit],free,note:(free?`Free spin, ${left} left. `:'')+(p?(x>1?`Win ×${x}`:'Win!'):'')});
   if(!p||g.mode==='ways'&&g.id!=='fruit'||step>15)break;step++;
   grid=grid.map((col,c)=>{const keep=col.filter((v,r)=>!hit.has(c+','+r));while(keep.length<g.rows)keep.unshift(n());return keep})}
  if(!free&&scat>=need){free=true;left=g.freeN;frames.push({...frames[frames.length-1],note:`${g.freeN} FREE SPINS!`})}}
 return {frames,mult:total}}
const GAMES={};
LIST.forEach(([id,name,cols,rows,mode,wild,freeN,fm,color])=>{
 const n=rows*cols>=30;
 GAMES[id]={id,name,cols,rows,mode,wild,freeN,fm,color,k:K[id]||1,run,img:true,
  sy:Array.from({length:10},(_,i)=>ART[`${id}${i}`]),
  w:[...W,wild?(mode==='ways'?3:2):0,n?2.6:2.4],
  info:(mode==='ways'?'Match 3+ on neighboring reels from the left.':mode==='any'?'8+ matching anywhere pays, then winners tumble.':'Touching groups of 5+ pay, then winners tumble.')+
   (wild?' Wild substitutes.':'')+` ${n?4:3}+ scatters give ${freeN} free spins${fm>1?` with wins ×${fm}`:''}.`+(id==='fruit'?' Each tumble doubles the multiplier, up to ×16.':'')};
});
if(typeof window==='undefined'){module.exports={GAMES,K};return}

Object.assign(SL,GAMES);
const oc=window.cell;
window.cell=(e,t)=>e&&e.startsWith('data:image/webp')?`<img class="sym" data-s="${e}" src="${e}" alt="">`:oc(e,t);
Object.values(GAMES).forEach(g=>{
 TH[g.id]=[g.color,'#111827','#111827','🎰'];
 TB[g.id]=['#111827','#111827','',g.color,g.info,g.sy[g.wild?8:9],4];
});
const list=document.querySelector('.games');
list.insertAdjacentHTML('afterbegin',Object.values(GAMES).map(g=>`<button class="game-card art-card" data-slot="1" onclick="openGame('${g.id}')"><img src="${g.id==='bison'?g.sy[8]:ART[`${g.id}_logo`]}" alt=""><strong>${g.name}</strong></button>`).join(''));
document.querySelector('.section-head span').textContent=list.children.length+' games · demo mode';
const prev=renderGame;
renderGame=function(){
 prev();const g=GAMES[game];
 // restore selections after leaving and returning
 const sel=(id,i)=>{const el=document.querySelectorAll(`#${id} .pill`);if(el.length&&i>=0)el.forEach((e,j)=>e.classList.toggle('selected',i===j))};
 if(game==='dice')sel('targets',[30,40,50,60,70].indexOf(target));
 if(game==='mines')sel('mineCounts',[3,5,8,12].indexOf(trapCount));
 if(game==='plinko')sel('risk',['low','medium','high'].indexOf(risk));
 if(game==='roulette')sel('colors',['green','red','black'].indexOf(chosenColor));
 if(game==='baccarat')sel('bacSide',['player','banker','tie'].indexOf(bacChoice));
 if(game==='keno')kenoPicks.forEach(n=>$('k'+n).classList.add('open-safe'));
 if(!g)return;
 const G=$('game');G.querySelector('.hero-art')?.remove();
 G.style.setProperty('--scene',`linear-gradient(#0006,#000c),url("${ART[g.id+'_bg']}")`);
 if(g.id!=='bison')G.querySelector('.logo').innerHTML=`<img src="${ART[g.id+'_logo']}" alt="${g.name}">`;
 $('sg').classList.add('art');
};
const og=openGame;
openGame=function(k){og(k);const g=GAMES[k],d=document.querySelector('.sheet.intro');if(g&&d)d.style.setProperty('--scene',`linear-gradient(#0008,#000c),url("${ART[k+'_bg']}")`)};
})();
