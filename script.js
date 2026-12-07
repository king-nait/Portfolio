/* ===== EDIT THIS ===== */
const CONFIG={email:"you@example.com",city:"Lagos",
 tagline:"Graphic designer making flyers, logos and brands that get noticed.",
 about:"I design flyers, logos and social media graphics for churches, events and brands, and I shape every piece from the first sketch to the final export.",
 services:["Posters & Flyers","Logo & Brand Identity","Social Media Graphics","Event & Conference Branding","Frontend Web Design"]};
/* Works load from your Google Drive by file ID. Share the folder as "Anyone with the link: Viewer",
   or set  src:"images/name.jpg"  on a work to use a local file. */
const NAMED=[["Hand of God","1Y4Zp99Ej4aEx_ZX1grVNUW8Tu-c-zxUe"],["Movie Night","1ErEZ1F6PbduQ7t51V3tst1jKvrHWWO7n"],["Movie Night II","1ug5PfhKZaNnTpbK9AGbzuZ9EqQMj84Od"],["Movie Night III","1rCq7fvHoMrgitaLQ4aglPefjx6IFF957"],["Media & Sound Vigil","1MEAFm86nl_CYQCyD_mltLqsKmfM79Aqw"]];
const IDS=["1rth9Ybg5F9uhOaxIWGvKKLZb87irdCD_","1dOU9BTPKIDV27RafiY97kFvW0g94NE4Q","1fprW2Lk6Gswl3gl1lzO_8kYDnEtceAFD","1nXGsfTMbN01V23U2duI8TDxUJw9Oifqd","1xkiF0wfUKYVGcGmoNfosFzcm_Ecn2ngC","1rc08KDnmSxWzf_GoedGIQp3lsdWLBwXD","19k64OP4dwxQw2iFgJzxW8Ml66fQKrY9g","1JUDs3XUxjeplFiO-jYjaMb4Dw7wPPqux","14HsbAPyYqH10sBxyMlCeaFMM8UhB1nBg","1QsP_7BfwNQoOVxhr1AcCqodIgoH8z0zr","1b0CpJn0Mdy7zj1cQmKgnAH52SdUvhG6e","1gSa-NPAekqjy1aPPvh-zylOAP6Ub3NEw","1rsPSR7uNYDEeTk3AMO8NF8IuMBaYK2Z3","1WxhNmLuF0BeXj42lvNPe3TUd7_xQW8J8","1g6DCnB-fTYMc6oNuIzpbZFtclroF8YUc","1oIIaV6wJHfAk65CRq4fuDgrUZUYBzr8i","1R3iSgp20xOvJad7MuWMZ0FbY5PIjyZdW","1hYXVLVQQ126S3urGADJLIJBitURQw1QQ","19sqNpt1Ec663Ytk6qkAAimmXioi9wkqZ","1amOqQpwkDZNkR9z3u39Jt5MB0H_nmbWZ","1js9tulkebgI-3dTePJs_lhsnbJSoO7CZ","1QupeE_bwMK80QfOFf6G-9wYPkoQ0RF1J","1npZ9i3TSXQhQPYndb1i3CsFixAxsQyBl","1cbz8JUFRZt6fClQKkxzRI9jf4PGuPMBM","1SuFCMOFIRVViNUIQRiVRtKFINFRWI71S","13QhjBHiLjom72J_8yV9PanE5yEzOisNw","1NrhPM37v7XuOAXQg5eUP1Ea5y5mIejj1","1FgcPrQ7KguAvUbDz5JM5TrAj-EDVUnOu","17dlkSwalOtYbBhaCusyVvtgPo5lXtCpI","1MhteGe_rwsIDqROFFtuNSDgZoL1oQuJb","1VpbXQZ9i_vp_4R5J_ON12V7ayD4TomE0","1JzHbNwfBMTiYESLxfne8nGXZkUwHft-G","1-aQUEAdngDWPkDsH35NVOXAz-uJjN3hf","1jXntbZrkHJ3513JMqLLAapCxgNlJ6zyh","1Rj2dR16foCWenslLZFxk0AFZ1JK38k-e","1n2n1n8krlBsp6ngZz8zJ5j8DCQYOUiC2","1b7DSpg166o1SJnul2bxptXzJSL29QgIB","1FA3Ih6Zh19aFO_Zjq3nApPBNwVuZ8dWk","1fH3RegIHsJuX6wqeUEOfqOLoriAsEO-9","1kxe5RCxpvDZP7ZVMi7uTJw-3YH9bvYHZ","11FrCSI-E3UK5_7PpJLYcHFPnkRdmrkqr","1iOTjwEf0vhsSYw1CR7PwZBZywvBXIHMd","1oOrmKFKEWb6-h6QYOEh0WFjcqFAwdkqr","15V0BzsoRwfBs_bKXM4Tw34G4P8bMZQw9","16R0QL5zW0glCk4OgxnXkklJk_XGiu_UG","1D9iTwnv88gLIMawGOK5N5b1emod8BPDW"];
const WORKS=[...NAMED.map(([t,id])=>({t,id})),...IDS.map((id,n)=>({t:"Design "+String(n+1).padStart(2,"0"),id}))];
/* ===== page ===== */
const $=id=>document.getElementById(id),esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const src=(w,sz)=>w.src||`https://drive.google.com/thumbnail?id=${w.id}&sz=w${sz}`;
document.querySelectorAll('.c1').forEach(e=>e.textContent=CONFIG.city);$('city').textContent=CONFIG.city+' · NG';
$('tagline').textContent=CONFIG.tagline;$('aboutT').textContent=CONFIG.about;
['mail1','mail2','mail3'].forEach(i=>$(i).href='mailto:'+CONFIG.email);$('mail3').textContent=CONFIG.email;
const tiles=a=>a.map(w=>`<button class=tile data-i="${WORKS.indexOf(w)}" aria-label="Open ${esc(w.t)}"><img src="${src(w,600)}" alt="${esc(w.t)}" loading="lazy" referrerpolicy="no-referrer"></button>`).join('');
const dbl=h=>`<div class=trk style="--t:70s">${h}${h}</div>`;
$('work').querySelector('.rowA').innerHTML=dbl(tiles(WORKS.slice(0,16)));$('work').querySelector('.rowB').innerHTML=dbl(tiles(WORKS.slice(16,32)));
document.querySelectorAll('.giant .trk,.cta .trk').forEach(t=>{t.innerHTML+=t.innerHTML;});
$('svc').innerHTML=CONFIG.services.map((s,i)=>`<a class=rv href="#contact"><span>0${i+1}</span>${esc(s)}<span>→</span></a>`).join('');
addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&t.closest('.tile')){const i=+t.closest('.tile').dataset.i;t.replaceWith(Object.assign(document.createElement('div'),{className:'ph2',innerHTML:esc(WORKS[i].t),style:`--h:${(i*37)%360}`}))}},true);
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.2});document.querySelectorAll('.rv').forEach(el=>io.observe(el));
document.addEventListener('click',e=>{const t=e.target.closest('.tile');if(!t)return;const w=WORKS[t.dataset.i];
 $('lbbody').innerHTML=`<img src="${src(w,1600)}" alt="${esc(w.t)}" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=ph2 style=--h:260>${esc(w.t).replace(/'/g,'')}</div>'"><p>${esc(w.t)}</p>`;$('lb').hidden=false;$('lbx').focus()});
const close=()=>{$('lb').hidden=true};$('lbx').onclick=close;$('lb').onclick=e=>{if(e.target===$('lb'))close()};addEventListener('keydown',e=>e.key==='Escape'&&close());

/* ===== lanyard: verlet strap + swinging badge ===== */
const cv=$('rope'),cx=cv.getContext('2d'),badge=$('badge'),logo=new Image();logo.src='images/logo.png';
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,P,B,N=9,seg,BL,ax,drag=false,off={x:0,y:0},tgt={x:0,y:0},live=true;
function init(){const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
 ax=W>800?W*.72:W*.5;BL=badge.offsetHeight-30;seg=Math.min(H*.34,300)/N;P=[];
 for(let i=0;i<=N;i++){const x=ax+i*.4,y=-24+i*seg;P.push({x,y,px:x+(rm?0:i*1.6),py:y})}
 const e=P[N];B={x:e.x,y:e.y+BL,px:e.x+(rm?0:16),py:e.y+BL}}
const relax=(a,b,d,wa,wb)=>{const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,f=(l-d)/l;a.x+=dx*f*wa;a.y+=dy*f*wa;b.x-=dx*f*wb;b.y-=dy*f*wb};
function sim(){const g=.6;
 for(const p of P.slice(1).concat(B)){const vx=(p.x-p.px)*.992,vy=(p.y-p.py)*.992;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+g}
 if(drag){B.x=tgt.x;B.y=tgt.y;B.px=B.x;B.py=B.y}
 for(let k=0;k<16;k++){P[0].x=ax;P[0].y=-24;
  for(let i=0;i<N;i++)relax(P[i],P[i+1],seg,i?.5:0,i?.5:1);
  relax(P[N],B,BL,drag?1:.7,drag?0:.3)}}
function draw(t){cx.clearRect(0,0,W,H);cx.lineCap='round';cx.lineJoin='round';
 cx.beginPath();cx.moveTo(P[0].x,P[0].y);for(let i=1;i<=N;i++)cx.lineTo(P[i].x,P[i].y);
 cx.strokeStyle='#3b1bb8';cx.lineWidth=20;cx.stroke();cx.strokeStyle='#5a2cff';cx.lineWidth=16;cx.stroke();
 if(logo.complete)for(let i=0;i<N;i++){const a=P[i],b=P[i+1],an=Math.atan2(b.y-a.y,b.x-a.x);cx.save();cx.translate((a.x+b.x)/2,(a.y+b.y)/2);cx.rotate(an);cx.globalAlpha=.85;cx.drawImage(logo,-19,-5,38,19.5);cx.restore()}
 const E=P[N],vx=B.x-E.x,vy=B.y-E.y,rot=-Math.atan2(vx,vy),wob=Math.max(-35,Math.min(35,(B.x-B.px)*3))+(rm?0:Math.sin(t*.0012)*4);
 badge.style.transform=`perspective(900px) translate3d(${E.x}px,${E.y}px,0) rotate(${rot}rad) rotateY(${wob}deg)`;
 badge.style.setProperty('--sx',(-60+Math.max(-80,Math.min(80,wob*3)))+'%')}
init();addEventListener('resize',init);
(function loop(t){if(live){sim();draw(t)}requestAnimationFrame(loop)})(0);
new IntersectionObserver(e=>live=e[0].isIntersecting).observe($('top'));
const local=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
badge.addEventListener('pointerdown',e=>{drag=true;badge.setPointerCapture(e.pointerId);const p=local(e);off={x:B.x-p.x,y:B.y-p.y};tgt={x:B.x,y:B.y};e.preventDefault()});
badge.addEventListener('pointermove',e=>{if(!drag)return;const p=local(e);tgt={x:Math.max(30,Math.min(W-30,p.x+off.x)),y:Math.max(BL*.4,Math.min(H-20,p.y+off.y))}});
['pointerup','pointercancel'].forEach(n=>badge.addEventListener(n,()=>{drag=false}));
