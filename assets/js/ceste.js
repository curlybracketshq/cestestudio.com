/* Shared by both pages: the drawings, the kiln and the English/Italian switch. */
const Ceste=(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let it=0; // 0 English, 1 Italian

/* Drawing kit: every piece is a plump shape plus the logo's comma-shaped shine marks */
const n=v=>v.toFixed(1);
const shine=(x1,y1,cx,cy,x2,y2,w=9)=>{ // a comma that swells in the middle
  [x1,y1,cx,cy,x2,y2]=[x1,y1,cx,cy,x2,y2].map(Number);
  const d=Math.hypot(x2-x1,y2-y1)||1, a=-(y2-y1)/d*w, b=(x2-x1)/d*w;
  return `<path fill="var(--m)" stroke="var(--m)" stroke-width="2.5" stroke-linejoin="round" d="M${x1} ${y1}Q${n(cx+a)} ${n(cy+b)} ${x2} ${y2}Q${n(cx-a)} ${n(cy-b)} ${x1} ${y1}Z"/>`};
const body=d=>`<path fill="var(--p)" d="${d}"/>`;
const loop=(d,w=19)=>`<path fill="none" stroke="var(--p)" stroke-width="${w}" stroke-linecap="round" d="${d}"/>`;
const mouth=(x,y,rx,ry,r=-2)=>`<ellipse fill="var(--m)" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})"/>`;
const art={
  mug:loop('M146 92C200 78 198 160 142 156',21)+body('M34 66C34 46 152 42 156 62C162 104 160 158 148 184C134 204 64 206 48 188C34 160 32 110 34 66Z')+mouth(95,64,47,9)+shine(48,92,46,130,58,168)+shine(64,182,69,187,78,189,4)+shine(174,102,186,112,182,130,5),
  vase:body('M76 20C74 4 126 2 128 18C128 42 116 54 124 72C174 94 178 168 142 200C122 214 80 214 60 202C22 170 26 98 78 74C86 54 78 44 76 20Z')+mouth(102,19,17,6)+shine(80,90,40,106,42,152)+shine(46,166,48,174,53,180,5)+shine(88,34,92,46,89,58,4),
  bowl:body('M10 92C8 68 188 62 192 86C190 136 160 168 132 178C136 206 68 208 72 182C38 170 12 140 10 92Z')+mouth(101,88,74,13)+shine(26,116,34,146,62,164)+shine(74,170,80,174,88,175,4)+shine(174,110,170,128,158,142,5),
  plate:body('M14 122C6 66 58 20 112 22C168 26 200 72 190 122C180 176 132 206 88 200C44 194 18 164 14 122Z')+`<path fill="none" stroke="var(--m)" stroke-width="5" d="M42 118C38 80 74 48 112 50C150 54 170 84 164 118C156 152 124 176 92 172C62 168 44 146 42 118Z"/>`+`<path fill="var(--m)" d="M104 104C90 78 122 68 118 98C136 78 152 104 122 110C146 122 126 146 112 122C106 148 76 136 96 114C70 112 80 88 104 104Z"/>`+shine(28,92,38,58,66,42)+shine(26,112,24,118,27,126,4),
  jug:loop('M142 66C200 54 196 150 140 146')+body('M48 40C36 28 52 14 68 22C92 32 134 14 144 30C150 52 136 66 144 88C168 124 158 176 138 198C118 212 66 212 50 196C28 170 30 120 54 90C64 70 60 52 48 40Z')+mouth(104,33,33,7,-4)+shine(64,96,38,124,46,164)+shine(54,178,58,186,66,190,5)+shine(174,76,184,90,180,110,5),
  stick:body('M84 24C84 10 118 8 120 24C120 34 116 38 118 44C146 52 146 86 124 94C158 102 160 142 130 150C176 156 184 200 146 206C120 210 78 210 52 206C22 198 30 158 74 150C42 140 46 102 78 94C56 84 58 52 86 44C88 38 84 32 84 24Z')+mouth(102,23,13,5)+shine(80,56,68,66,75,80,5)+shine(72,106,58,120,71,136,6)+shine(58,168,42,178,49,192,6),
};

/* Pots on the hero table: piece, x, floor, size, colours */
$('#pots').innerHTML=[['bowl',0,374,1.15,'cream','maroon'],['stick',262,368,1.6,'maroon','cream'],['jug',500,372,1.7,'cream','maroon'],['mug',760,384,1.05,'maroon','cream'],['vase',985,372,1.75,'cream','maroon']]
 .map(([k,x,y,s,p,m])=>`<ellipse cx="${x+112*s}" cy="${y-2}" rx="${86*s}" ry="${8*s}" fill="var(--shade)"/><g transform="translate(${x} ${y-207*s}) scale(${s})"><g class="poke pot" style="--p:var(--${p});--m:var(--${m})">${art[k]}</g></g>`).join('');

/* The kiln: one vase, a different accident every firing */
const base=[34,30,62,92,98,78,52]; // half-widths from rim to foot
let pot=null;
function fire(first){
  const r=(a,b)=>a+Math.random()*(b-a), y0=first?205:r(170,275);
  const lean=first?22:r(-52,52), fat=first?1:r(.72,1.3);
  const w=base.map((v,i)=>[v*fat*r(.84,1.18),v*fat*r(.84,1.18)]);
  if(!first&&Math.random()<.3)w[0]=w[0].map(v=>v*1.8);
  pot={y0,lean,fat,w,flip:!first&&Math.random()<.5,drip:[0,1,2,3,4].map(()=>r(20,110))};
  paintPot(); say();
}
function paintPot(){
  const{y0,lean,w,flip,drip}=pot, H=492-y0, y=i=>y0+H*i/6, x=i=>260+lean*(1-i/6)**1.5;
  const R=w.map((v,i)=>[x(i)+v[1],y(i)]), L=w.map((v,i)=>[x(i)-v[0],y(i)]).reverse(), P=[...R,...L], N=P.length;
  let d=`M${P[0].map(n)}`;
  for(let i=0;i<N;i++){const a=P[(i+N-1)%N],b=P[i],c=P[(i+1)%N],e=P[(i+2)%N];
    d+=`C${n(b[0]+(c[0]-a[0])/6)} ${n(b[1]+(c[1]-a[1])/6)} ${n(c[0]-(e[0]-b[0])/6)} ${n(c[1]-(e[1]-b[1])/6)} ${n(c[0])} ${n(c[1])}`}
  const g=y0+H*.36; let k=`M60 ${n(y0-60)}H460V${n(g)}`;
  drip.forEach((v,i)=>{const X=460-80*i; k+=`C${X} ${n(g+v)} ${X-46} ${n(g+v)} ${X-46} ${n(g)}C${X-46} ${n(g-16)} ${X-80} ${n(g-16)} ${X-80} ${n(g)}`});
  const s=i=>[x(i)-w[i][0]*.76,y(i)], [ax,ay]=s(2.0|0),[bx,by]=s(3),[cx,cy]=s(4);
  $('#fired').setAttribute('style',`--p:var(--${flip?'blue':'cream'});--g:var(--${flip?'cream':'blue'});--m:var(--maroon)`);
  $('#fired').innerHTML=`<clipPath id="cut"><path d="${d}"/></clipPath><path fill="var(--p)" d="${d}"/><path clip-path="url(#cut)" fill="var(--g)" d="${k}Z"/>`
    +mouth(x(0),y0+1,(w[0][0]+w[0][1])*.4,8,lean/6)+shine(n(ax),n(ay),2*bx-(ax+cx)/2,by,n(cx),n(cy),11)+shine(n(cx+5),n(cy+20),n(cx+9),n(cy+27),n(cx+17),n(cy+34),5);
}
function say(){
  const{y0,lean,fat,w}=pot;
  const t=Math.abs(lean)>30?['It leaned.','È venuto storto.']:w[0][0]>50?['The rim opened up.','Il bordo si è allargato.']:fat>1.12?['It got fat.','È venuto grasso.']:fat<.86?['It came out skinny.','È venuto magro.']:y0>235?['It slumped.','Si è afflosciato.']:y0<190?['It came out taller.','È venuto più alto.']:['Not quite the plan.','Non era questo il piano.'];
  $('#result').textContent=t[it]+' Ceste.';
}

const squash=e=>{e.classList.remove('squash');e.getBoundingClientRect();e.classList.add('squash')};
$('#top').addEventListener('pointerover',e=>{const p=e.target.closest('.poke');if(p&&!p.contains(e.relatedTarget))squash(p)});
$('#top').addEventListener('pointerdown',e=>{const p=e.target.closest('.poke');if(p)squash(p)});
$('#fire').addEventListener('click',()=>{fire();squash($('#fired'))});

/* Language: English text is in the page, Italian sits next to it in data-it */
const listeners=[];
function setLang(v){
  it=v; document.documentElement.lang=it?'it':'en';
  for(const e of $$('[data-it]')){e.dataset.en??=e.textContent;e.textContent=it?e.dataset.it:e.dataset.en}
  $$('#lang span').forEach((s,i)=>s.classList.toggle('on',i===it));
  $('#lang').setAttribute('aria-label',it?'Switch to English':'Passa all’italiano');
  if(pot)say();
  listeners.forEach(f=>f(it));
}
$('#lang').addEventListener('click',()=>{setLang(it?0:1);try{localStorage.setItem('ceste-lang',it)}catch{}});

// Italian browsers start in Italian, until the visitor picks a language
let start=/^it/i.test(navigator.language)?1:0;
try{const l=localStorage.getItem('ceste-lang');if(l!==null)start=l==='1'?1:0}catch{}
setLang(start); fire(true);

return {$,$$,art,body,loop,mouth,shine,onLang(f){listeners.push(f);f(it)}};
})();
