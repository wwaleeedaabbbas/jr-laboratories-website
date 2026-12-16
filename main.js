{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* shapes */
let gid=0;
function realCap(a,b){const i=++gid;return `<svg viewBox="0 0 200 84" class="rc"><defs>
<linearGradient id="ga${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a[2]}"/><stop offset=".22" stop-color="${a[0]}"/><stop offset=".42" stop-color="${a[1]}"/><stop offset=".75" stop-color="${a[0]}"/><stop offset="1" stop-color="${a[2]}"/></linearGradient>
<linearGradient id="gb${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b[2]}"/><stop offset=".22" stop-color="${b[0]}"/><stop offset=".42" stop-color="${b[1]}"/><stop offset=".75" stop-color="${b[0]}"/><stop offset="1" stop-color="${b[2]}"/></linearGradient>
<filter id="gs${i}" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter></defs>
<path d="M104 8H42a34 34 0 0 0 0 68h62z" fill="url(#ga${i})"/>
<path d="M98 5h60a37 37 0 0 1 0 74H98z" fill="url(#gb${i})"/>
<path d="M98 5v74" stroke="#00000030" stroke-width="2"/>
<rect x="20" y="20" width="76" height="7" rx="3.5" fill="#fff" opacity=".75" filter="url(#gs${i})"/>
<rect x="106" y="17" width="70" height="8" rx="4" fill="#fff" opacity=".85" filter="url(#gs${i})"/>
<path d="M30 66c20 4 50 4 70 2" stroke="#ffffff40" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;}
const NAVY=['#1f5f95','#4f94cc','#0b2f50'],PEARL=['#e3e9ee','#ffffff','#9eacb8'],CORAL=['#e8603f','#ff9a80','#9c3018'],SKY=['#2aa3da','#7fd0f3','#0f5f88'];
const shape={
 cap:(a,b)=>realCap(NAVY,PEARL),
 old:(a,b)=>`<svg viewBox="0 0 64 64"><g transform="rotate(-35 32 32)"><rect x="8" y="22" width="48" height="20" rx="10" fill="${a}"/><path d="M32 22h14a10 10 0 0 1 0 20H32z" fill="${b}"/><path d="M14 27h12" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/></g></svg>`,
 tab:c=>`<svg viewBox="0 0 64 64"><ellipse cx="32" cy="36" rx="22" ry="16" fill="#00000022"/><ellipse cx="32" cy="32" rx="22" ry="16" fill="${c}"/><path d="M14 32h36" stroke="#00000022" stroke-width="2"/><path d="M20 24c6-3 14-3 20-2" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`,
 drop:c=>`<svg viewBox="0 0 64 64"><path d="M32 6c10 16 20 26 20 38a20 20 0 0 1-40 0c0-12 10-22 20-38z" fill="${c}"/><path d="M22 42c0-5 3-9 6-12" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`,
 leaf:c=>`<svg viewBox="0 0 64 64"><path d="M12 52C12 24 32 10 54 10c0 26-16 42-42 42z" fill="${c}"/><path d="M14 50L44 20" stroke="#fff" stroke-opacity=".5" stroke-width="3"/></svg>`
};
const icons={
 Syrups:'<svg viewBox="0 0 64 64"><rect x="24" y="4" width="16" height="9" rx="2" fill="#13499b"/><path d="M26 13h12v6c7 3 10 8 10 14v23a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V33c0-6 3-11 10-14z" fill="#d8742f"/><rect x="19" y="34" width="26" height="16" rx="3" fill="#fff"/><path d="M21 22c-2 4-3 7-3 11" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" fill="none"/></svg>',
 Sachets:'<svg viewBox="0 0 64 64"><rect x="14" y="6" width="36" height="52" rx="4" fill="#ff6b4a"/><rect x="14" y="6" width="36" height="6" fill="#c9442c"/><rect x="14" y="52" width="36" height="6" fill="#c9442c"/><rect x="20" y="22" width="24" height="18" rx="3" fill="#fff"/></svg>',
 Tablets:'<svg viewBox="0 0 64 64"><rect x="12" y="6" width="40" height="52" rx="6" fill="#cfd9d6"/><g fill="#fff" stroke="#b6c4c0"><ellipse cx="24" cy="18" rx="7" ry="5"/><ellipse cx="40" cy="18" rx="7" ry="5"/><ellipse cx="24" cy="32" rx="7" ry="5"/><ellipse cx="40" cy="32" rx="7" ry="5"/><ellipse cx="24" cy="46" rx="7" ry="5"/><ellipse cx="40" cy="46" rx="7" ry="5"/></g></svg>',
 Capsules:shape.cap('#13499b','#ff6b4a')
};
const P=[["magnesium-glycinate", "Magnesium Glycinate", "Tablets", "Mineral Supplement"], ["rayfid-de-softgel-capsule", "Rayfid-DE Softgel", "Capsules", "High Dose Vitamin D Capsule"], ["mecovk-tablet", "Mecovk Tablet", "Tablets", "Neuro Support Tablet"], ["meloset-drops", "Meloset Drops", "Drops", "Sleep Support Drops"], ["iq-enzyme-capsule", "IQ Enzyme Capsule", "Capsules", ""], ["vito-fast-multivitamins-syrup", "Vito Fast Syrup", "Syrups", "Kids Multivitamin Syrup"], ["migatin-powder", "Migatin Powder", "Sachets", ""], ["salmeg-z-tablet", "Salmeg Z Tablet", "Tablets", ""], ["hamrin-tablet", "Hamrin Tablet", "Tablets", "Brain Health Tablet"], ["migsure-pouch", "Migsure Pouch", "Sachets", "whey protien"], ["proget-sachet", "Proget Sachet", "Sachets", "probiotic"], ["fibrotic-sachet", "Fibrotic Sachet", "Sachets", "probiotic"], ["uriva-syrup", "Uriva Syrup", "Syrups", "kidney health"], ["hamasine-syrup", "Hamasine Syrup", "Syrups", "Multivitamin Syrup"], ["irosh-drops", "Irosh Drops", "Drops", "iron and folic acid formula"], ["aptigo-syrup", "Aptigo Syrup", "Syrups", "appetite syrup"], ["mig-d3-drops", "Mig D3 Drops", "Drops", "Vitamin D3 Drops"], ["irobiz-syrup", "irobiz Syrup", "Syrups", "iron syrup"], ["effergrow-jar", "Effergrow Jar", "Sachets", "alcium Effervescent Jar"], ["coliva-h-drops", "Coliva H Drops", "Drops", "Digestive Herbal Syrup"], ["craby-syrup", "Craby Syrup", "Syrups", "Urinary Tract Support Syrup"], ["carmig-syrup", "Carmig Syrup", "Syrups", "Calcium & Mineral Syrup"], ["migmal-plus-syrup", "Migmal Plus Syrup", "Syrups", "Multivitamin Syrup"], ["miglagen-sachet", "Miglagen Sachet", "Sachets", "Collagen Sachet"], ["ligen-syrup", "Ligen Syrup", "Syrups", "Brain Health Syrup"], ["jr-gripe-water", "JR Gripe water", "Syrups", ""], ["pulmed-syrup", "Pulmed Syrup", "Syrups", ""], ["sharbat-e-sadar", "Sharbat E Sadar", "Syrups", ""], ["ifol-plus-capsule", "Ifol Plus Capsule", "Capsules", ""], ["honey-kuff-syrup", "Honey kuff syrup", "Syrups", ""], ["cilrin-syrup", "Cilrin Syrup", "Syrups", ""], ["medisip-d-syrup", "Medisip-D Syrup", "Syrups", ""], ["protolax-syrup", "Protolax Syrup", "Syrups", ""], ["mibcid-syrup", "Mibcid Syrup", "Syrups", ""], ["berry-care-sachet", "Berry Care sachet", "Sachets", ""], ["closip-syrup", "Closip Syrup", "Syrups", ""], ["miglagen-tablet", "Miglagen Tablet", "Tablets", "Collagen & Bone Support Tablet"], ["liver-tonic-syp", "Liver Tonic Syp", "Syrups", ""], ["uni-d-tab-10s-chewable", "Uni D Tablet (Chewable)", "Tablets", ""], ["electingo-tablet", "Electingo Tablet", "Tablets", "Dietary Supplement"], ["biosit", "Biosit Tablet", "Tablets", "Supplement"], ["quatfol-tablet", "Quatfol Tablet", "Tablets", "Folic Acid Supplement"], ["migter-tab-20s", "Migter Tablet", "Tablets", ""], ["migarol-tab-30s", "Migarol Tablet", "Tablets", "Multivitamin Tablet"], ["forliv-tablet", "Forliv Tablet", "Tablets", "Gynae Tablet"], ["phartin-tab-childlock", "Phartin Tablet", "Tablets", "Daily Use supplement"], ["migton-sachet-10s", "Migton Sachet", "Sachets", ""], ["migzyme-tablet", "Migzyme Tablet", "Tablets", "CoQ10 Supplement"], ["d-zest-softgel-capsule-200000-i-u", "D-Zest Softgel Capsule (200000 IU)", "Capsules", "High Dose Vitamin D Capsule"], ["gluthin-tablet-30s", "Gluthin Tablet", "Tablets", ""], ["apticid-syp", "Apticid Syp", "Syrups", "antacid syrup"], ["mig-d-tablet-20s", "Mig-D Tablet", "Tablets", ""], ["miglex-syp", "Miglex Syp", "Syrups", ""], ["ligen-tablet", "Ligen Tablet", "Tablets", "Brain Health Tablet"], ["mibby-syp-120ml", "Mibby Syp", "Syrups", ""], ["gutzy-syp", "Gutzy Syrup", "Syrups", ""], ["migocal-d-sachet-10s", "Migocal-D Sachet", "Sachets", ""], ["crazit-sachet", "Crazit Sachet", "Sachets", ""], ["ziltacid-syrup", "Ziltacid Syrup", "Syrups", ""], ["vascof-syrup-120ml", "Vascof Syrup", "Syrups", ""], ["iv-go-syrup-120ml", "Iv Go Syrup", "Syrups", ""], ["faabnate-syrup-120ml-and-240ml-240ml", "Faabnate", "Syrups", ""], ["fibrotic-syrup-120ml", "Fibrotic Syrup", "Syrups", ""], ["salmeg-z", "Salmeg Z Syrup", "Syrups", ""], ["toot-siah-syrup", "Toot Siah Syrup", "Syrups", ""], ["bewell-ivyleaf-syrup", "Bewell Ivyleaf Syrup", "Syrups", ""], ["iv-drill-syrup", "Iv Drill", "Syrups", ""], ["fabrest-syrup", "Fabrest Syrup", "Syrups", ""], ["sono-c-tablet", "Sono-C Tablet", "Tablets", ""], ["reparol-tablet-30s", "Reparol Tablet", "Tablets", "horse chestnut extract"], ["orsup-d-tablet-20s", "Orsup-D-Tablet", "Tablets", ""], ["mobifit-tablet", "Mobifit Tablet", "Tablets", ""], ["inocal-tablet-30s", "Inocal Tablet", "Tablets", ""], ["faabcal-tablet-20s", "Faabcal Tablet", "Tablets", ""], ["effergrow-tablet", "Effergrow Tablet", "Tablets", "Calcium Effervescent Tablet"], ["gincomed-tablet-20s", "Gincomed Capsule", "Capsules", ""], ["cholimed-syrup-120ml", "Cholimed Syrup", "Syrups", ""], ["trifect-tablet-20s", "Trifect Tablet", "Tablets", ""], ["reviter-plus-syrup-120ml", "Reviter Syrup", "Syrups", ""], ["osimig-syrup", "Osimig Syrup", "Syrups", "Omega & Growth Syrup"], ["migmal-plus-tablet", "Migmal Plus Tablet", "Tablets", "Multivitamin Tablet"], ["lysova-syrup-120ml", "Lysova Syrup", "Syrups", ""], ["d-zest-softgel-capsule-10000iu", "D Zest Softgel Capsule (10000iu)", "Capsules", "Vitamin D3 Tablet"], ["viasil-tablet", "Viasil Tablet", "Tablets", "Male Fertility Support"], ["uriva-sachet-10s", "Uriva Sachet", "Sachets", ""], ["craby-z-sachet", "Craby Z Sachet", "Sachets", ""], ["craby-sachet", "Craby Sachet", "Sachets", "UTI Support Sachet"], ["c-med-syrup", "C Med Syrup", "Syrups", ""], ["zestfol-tablet", "Zestfol Tablet", "Tablets", "Folic Acid Supplement"], ["vitmegi-sachet", "Vitmegi Sachet", "Sachets", "Food supplement Powder"], ["vaginos-sachet", "Vaginos Sachet", "Sachets", "Vaginal Health Sachet"], ["si-qf-tablet-30s", "Si Qf Tablet", "Tablets", ""], ["si-fa-plus-tablet-30s", "Si Fa Tablet", "Tablets", ""], ["redifer-f-tablet-30s", "Redifer F Tablet", "Tablets", ""], ["prolap-3-tablet-30s", "Prolap 3 Tablet", "Tablets", ""], ["irosh-sachet-10s", "Irosh Sachet", "Sachets", ""], ["infion-sachet-10s", "Infion Sachet", "Sachets", ""], ["chirocure-sachet", "Chirocure Sachet", "Sachets", "PCOS"], ["zincon-syrup", "Zincon Syrup", "Syrups", ""], ["danmal-syrup-120ml", "Danmal Syrup", "Syrups", ""], ["akseer-e-jigar-syrup-120ml", "Akseer-E Jigar Syrup", "Syrups", ""], ["sicol-drop-15ml", "Sicol Drop", "Drops", ""], ["si-cid-syrup-120ml", "Si-cid Syrup", "Syrups", ""], ["rosel-sachet", "Rosel Sachet", "Sachets", ""], ["mylax-syrup", "Mylax Syrup", "Syrups", ""], ["ghutti-syrup", "Ghutti Syrup", "Syrups", ""], ["dirigo-syrup", "Dirigo Syrup", "Syrups", ""], ["coliva-h-syrup", "Coliva H Syrup", "Drops", "Digestive Drops"], ["coligo-drops", "Coligo Drops", "Drops", ""], ["eager-syrup", "Eager Syrup", "Syrups", ""], ["irobiz-tablet", "Irobiz Tablet", "Tablets", "iron and folic acid formula"], ["vita-rd-tablet", "Vita-RD Tablet", "Tablets", "Multivitamin & Mineral"], ["ossod-tablet-20s", "Ossod Tablet", "Tablets", ""], ["carmig-tablet", "Carmig Tablet", "Tablets", "Calcium + K2 Tablet"], ["trigo-syrup-120ml", "Trigo Syrup", "Syrups", ""], ["zincast-syp-120ml", "Zincast Syp", "Syrups", ""], ["jr-gudlax-syp-120ml", "Gudlax Syp", "Syrups", ""], ["jr-gastic-care-syp-120ml", "JR Gastic Care Syp 120ml", "Syrups", ""], ["aptifit-syp", "Aptifit Syp", "Syrups", "appetite syrup"], ["jr-ginseng-syp-120ml", "JR Ginseng Syp", "Syrups", ""], ["d-rex-syp-120ml", "D-Rex Syp", "Syrups", ""], ["ferrum-phos-iron-super-syp-120ml", "Ferrum Phos Iron Super Syp", "Syrups", ""], ["abitdol-d-sachet-10s", "Abitol D Sachet", "Sachets", ""], ["appics-syrup", "Appics Syrup", "Syrups", ""]];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const cats=[
 {n:'Syrups',d:'Liquid supplements and tonics for children and adults'},
 {n:'Sachets',d:'Powder blends, probiotics and collagen to mix with water'},
 {n:'Tablets',d:'Daily supplements in blister and strip packs'},
 {n:'Capsules',d:'Softgels and capsules, including high-dose vitamin D'},
 {n:'Drops',d:'Measured-dose drops for infants and children'}
];
const firstOf=c=>P.find(p=>p[2]===c)[0];
const docs=[
 {n:'DRAP approval',d:'Registration with the Drug Regulatory Authority of Pakistan.'},
 {n:'Form 6',d:'Filed for each product we manufacture.'},
 {n:'Form 7',d:'Filed for each product we manufacture.'},
 {n:'Manufacturing licence',d:'Licence for our own production facility.'}
];
const seal='<svg class="seal" viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="#13499b"/><circle cx="28" cy="28" r="19" fill="none" stroke="#fff" stroke-opacity=".5" stroke-dasharray="3 3"/><path d="M18 29l7 7 13-14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

$('#runner').innerHTML=realCap(NAVY,PEARL);
$('#cats').innerHTML=cats.map(c=>`<a class="cat" href="#products" data-cat="${c.n}"><div class="ic"><img src="p/${firstOf(c.n)}.webp" alt="" loading="lazy" decoding="async"></div><h3>${c.n}</h3><small>${c.d}</small><em>${P.filter(p=>p[2]===c.n).length} products →</em></a>`).join('');
$('#docs').innerHTML=docs.map(d=>`<div class="doc">${seal}<h3>${d.n}</h3><p>${d.d}</p><span>On file</span></div>`).join('');
const mqItems=['Vitamin C <em>C<sub>6</sub>H<sub>8</sub>O<sub>6</sub></em>','Zinc <em>Zn</em>','Iron <em>Fe</em>','Calcium <em>Ca</em>','Vitamin D3 <em>C<sub>27</sub>H<sub>44</sub>O</em>','Folic acid <em>C<sub>19</sub>H<sub>19</sub>N<sub>7</sub>O<sub>6</sub></em>','Magnesium <em>Mg</em>'];
const mqHtml=mqItems.map(t=>`<span>${t}</span><span style="color:var(--coral)">·</span>`).join('');
$('#mq').innerHTML=mqHtml;$('#mq2').innerHTML=mqHtml;

/* products */
let filter='All',shown=12;
const tabs=$('#tabs'),grid=$('#grid'),q=$('#q');
function drawProducts(anim){
  tabs.innerHTML=['All',...cats.map(c=>c.n)].map(t=>`<button type="button" aria-pressed="${t===filter}">${t}</button>`).join('');
  const term=q.value.trim().toLowerCase();
  const list=P.filter(p=>(filter==='All'||p[2]===filter)&&(!term||(p[1]+' '+p[3]).toLowerCase().includes(term)));
  grid.innerHTML=list.slice(0,shown).map(p=>`<div class="pc"><img src="p/${esc(p[0])}.webp" alt="${esc(p[1])}" loading="lazy" decoding="async"><div><span class="tag">${p[2].slice(0,-1)}</span><b>${esc(p[1])}</b>${p[3]?`<small>${esc(p[3])}</small>`:''}</div></div>`).join('')||'<p class="empty">No products match that search.</p>';
  $('#more').style.display=list.length>shown?'':'none';
  $('#count').textContent=`Showing ${Math.min(shown,list.length)} of ${list.length}`;
  if(anim&&window.gsap&&!reduce)gsap.from('#grid .pc',{y:30,opacity:0,duration:.5,stagger:.03,ease:'power3.out'});
  if(window.ScrollTrigger)ScrollTrigger.refresh();
}
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b){filter=b.textContent;shown=12;drawProducts(1);}});
$('#cats').addEventListener('click',e=>{const a=e.target.closest('[data-cat]');if(a){filter=a.dataset.cat;shown=12;drawProducts(1);}});
q.addEventListener('input',()=>{shown=12;drawProducts();});
$('#more').addEventListener('click',()=>{shown+=12;drawProducts();});
drawProducts();

/* split headings into words */
$$('.sw').forEach(h=>{h.innerHTML=h.textContent.split(' ').map(w=>`<span class="w"><span>${w}</span></span>`).join(' ');});

/* floating pills in hero */
const fl=$('#float');const floats=[];

const go=id=>{const t=document.getElementById(id);if(!t)return;if(lenis)lenis.scrollTo(t,{offset:id==='home'?0:-80,duration:1.4});else t.scrollIntoView({behavior:reduce?'auto':'smooth'});};
let lenis=null;
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const id=a.getAttribute('href').slice(1);go(id);history.replaceState(null,'','#'+id);});

/* nav highlight + hide on scroll */
const secs=['ranges','products','process','quality','contact'];
let lastY=0;
function onScroll(y){
  const h=document.documentElement.scrollHeight-innerHeight;
  $('#bar').style.transform=`scaleX(${h>0?y/h:0})`;
  let cur='';for(const s of secs){const el=document.getElementById(s);if(el.getBoundingClientRect().top<innerHeight*.4)cur=s;}
  if(cur==='products')cur='ranges';
  $$('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur));
  $('#hdr').classList.toggle('hide',y>lastY+4&&y>400);if(y<lastY-4)$('#hdr').classList.remove('hide');lastY=y;
}

let mx=0,my=0;
{const M={"a":[["O",-3.24,1.12,0.49],["C",-2.07,0.38,0.84],["C",-1.21,0.17,-0.4],["O",-2.05,-0.44,-1.41],["C",0.02,-0.73,-0.16],["O",0.72,-0.86,-1.43],["C",1.99,-0.4,-1.29],["O",2.84,-0.34,-2.16],["C",2.21,0.02,0.1],["O",3.37,0.5,0.61],["C",1.06,-0.17,0.74],["O",0.84,0.05,2.07],["H",-3.56,0.7,-0.34],["H",-2.4,-0.58,1.26],["H",-1.54,0.94,1.62],["H",-0.91,1.14,-0.82],["H",-1.48,-0.64,-2.17],["H",-0.28,-1.73,0.14],["H",4.01,0.51,-0.13],["H",1.68,0.38,2.45]],"b":[[0,1,1],[1,2,1],[2,3,1],[2,4,1],[4,5,1],[5,6,1],[6,7,2],[6,8,1],[8,9,1],[8,10,2],[10,11,1],[10,4,1],[0,12,1],[1,13,1],[1,14,1],[2,15,1],[3,16,1],[4,17,1],[9,18,1],[11,19,1]]};
 const col={C:['#5d6975','#1b2228',.72],O:['#ff6a5c','#9e2016',.68],H:['#ffffff','#8d9cab',.42]};
 const cv=$('#mol'),ctx=cv.getContext('2d');let W=0,H=0,ay=0,ax=.3;
 const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);};
 const molRO=new ResizeObserver(()=>{size();draw();});molRO.observe(cv);
 function draw(){
  if(!W)return;ctx.clearRect(0,0,W,H);
  const s=Math.min(W,H)/9.5,cy=Math.cos(ay+mx),sy=Math.sin(ay+mx),cx=Math.cos(ax+my*.6),sx=Math.sin(ax+my*.6);
  const P=M.a.map(([e,x,y,z])=>{let X=x*cy+z*sy,Z=-x*sy+z*cy;let Y=y*cx-Z*sx;Z=y*sx+Z*cx;const f=10/(10+Z);return{e,x:W/2+X*s*f,y:H/2-10+Y*s*f,z:Z,f};});
  ctx.lineCap='round';
  for(const [i,j,o] of M.b){const a=P[i],b=P[j],dz=(a.z+b.z)/2,al=.35+.5*(1-(dz+4)/8);
   ctx.strokeStyle=`rgba(210,225,240,${Math.max(.2,Math.min(.9,al))})`;ctx.lineWidth=.16*s*(a.f+b.f)/2;
   if(o===2){const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,ox=-dy/l*.13*s,oy=dx/l*.13*s;
    for(const k of[-1,1]){ctx.beginPath();ctx.moveTo(a.x+ox*k,a.y+oy*k);ctx.lineTo(b.x+ox*k,b.y+oy*k);ctx.stroke();}}
   else{ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}
  [...P].sort((a,b)=>b.z-a.z).forEach(p=>{const [c0,c1,r0]=col[p.e],r=r0*s*p.f;
   const g=ctx.createRadialGradient(p.x-r*.35,p.y-r*.4,r*.08,p.x,p.y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.28,c0);g.addColorStop(1,c1);
   ctx.globalAlpha=Math.max(.45,Math.min(1,.75-p.z*.08));ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;});
 }
 size();draw();
 if(!reduce){const tick=()=>{ay+=.005;ax=.3+Math.sin(ay*.7)*.25;draw();requestAnimationFrame(tick);};requestAnimationFrame(tick);}
}
if(window.gsap&&window.ScrollTrigger&&!reduce){
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){
    lenis=new Lenis({lerp:.09,smoothWheel:true});
    lenis.on('scroll',e=>{ScrollTrigger.update();onScroll(e.scroll);});
    gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
  }else addEventListener('scroll',()=>onScroll(scrollY),{passive:true});

  /* hero intro */
  gsap.from('#home .sw .w>span',{yPercent:110,duration:1,stagger:.06,ease:'power4.out',delay:.15});
  gsap.from('#home .fade, #home .pill, #home .heroLogo',{y:24,opacity:0,duration:.9,stagger:.12,delay:.5,ease:'power3.out'});
  gsap.from('.heroPhoto',{clipPath:'inset(12% 12% 12% 12% round 30px)',opacity:0,duration:1.6,ease:'expo.out',delay:.2});
  gsap.from('.molCard',{scale:.8,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'#ranges',start:'top 80%'}});
  gsap.fromTo('.heroPhoto img',{yPercent:-8},{yPercent:0,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});
  gsap.from('.pbar .wrap>*',{y:20,opacity:0,duration:.8,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'.pbar',start:'top 95%'}});
  floats.forEach((f,i)=>{
    gsap.to(f.el,{y:'+='+(14+i%5*6),x:'+='+(i%2?10:-10),rotate:'+='+((i%2?1:-1)*(8+i*2)),duration:5+i%5,yoyo:true,repeat:-1,ease:'sine.inOut',delay:-i});
    gsap.to(f.el,{yPercent:-200*f.d,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});
  });
  addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
    gsap.to('#heroArt',{x:x*8,y:y*8,duration:1.4,ease:'power2.out'});mx=x;my=y;});
  gsap.to('#heroArt',{yPercent:12,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});

  /* section headings and fades */
  $$('section:not(#home) .sw').forEach(h=>gsap.from(h.querySelectorAll('.w>span'),{yPercent:110,duration:.9,stagger:.04,ease:'power4.out',scrollTrigger:{trigger:h,start:'top 85%'}}));
  $$('section:not(#home) .fade').forEach(p=>gsap.from(p,{y:24,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:p,start:'top 90%'}}));
  gsap.from('.cat',{y:60,opacity:0,rotateX:-20,duration:.9,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'#cats',start:'top 85%'}});
  gsap.from('.doc',{y:50,opacity:0,duration:.8,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'#docs',start:'top 85%'}});
  gsap.from('.stats>div',{y:50,opacity:0,duration:.8,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.stats',start:'top 90%'}});

  /* capsule story */
  const grains=$('#grains');
  
  for(let i=0;i<34;i++)grains.insertAdjacentHTML('beforeend',`<circle cx="200" cy="200" r="${3+i%4}" fill="url(#gr)" opacity="0"/>`);
  const tl0=0;const tl=gsap.timeline({scrollTrigger:{trigger:'#story',start:'top top',end:'bottom bottom',scrub:1,
    onUpdate:s=>{const i=Math.min(2,Math.floor(s.progress*3));$$('#slides article').forEach((a,j)=>gsap.to(a,{opacity:j===i?1:0,y:j===i?0:(j<i?-30:30),duration:.5,overwrite:true}));$$('#dots i').forEach((d,j)=>d.classList.toggle('on',j===i));}}});
  tl.to('#capSvg',{rotate:180,duration:1,ease:'none',transformOrigin:'50% 50%'},0)
    .to('#capL',{x:-70,rotate:-25,svgOrigin:'160 200',duration:1},1)
    .to('#capR',{x:70,rotate:25,svgOrigin:'240 200',duration:1},1);
  [...grains.children].forEach((g,i)=>{const a=i/34*Math.PI*2,r=60+(i*17)%110;
    tl.to(g,{attr:{cx:200+Math.cos(a)*r,cy:200+Math.sin(a)*r*.8},opacity:1,duration:1,ease:'power2.out'},1.2+(i%6)*.05);});
  tl.to('#capSvg',{scale:.9,duration:.6},2.4);

  /* process runner */
  gsap.to('#fill',{height:'calc(100% - 20px)',ease:'none',scrollTrigger:{trigger:'#line',start:'top 60%',end:'bottom 60%',scrub:true}});
  gsap.to('#runner',{y:()=>$('#line').offsetHeight-60,ease:'none',scrollTrigger:{trigger:'#line',start:'top 60%',end:'bottom 60%',scrub:true,invalidateOnRefresh:true}});
  $$('#line article').forEach(a=>gsap.from(a,{x:40,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:a,start:'top 80%'}}));

  /* counters */
  $$('.count').forEach(c=>{const o={v:0};gsap.to(o,{v:+c.dataset.n,duration:1.4,ease:'power2.out',scrollTrigger:{trigger:c,start:'top 90%'},onUpdate:()=>c.textContent=Math.round(o.v)});});

  /* footer word */
  gsap.from('footer .big',{xPercent:-20,ease:'none',scrollTrigger:{trigger:'footer',start:'top bottom',end:'bottom bottom',scrub:true}});


  addEventListener('load',()=>ScrollTrigger.refresh());
}else{
  $('#story').style.height='auto';$('#story .pin').style.position='static';$('#story .pin').style.height='auto';
  $$('#slides article').forEach(a=>{a.style.position='static';a.style.opacity=1;a.style.marginBottom='28px'});
  $('#dots').style.display='none';
  addEventListener('scroll',()=>onScroll(scrollY),{passive:true});
}
if(location.hash.length>1)setTimeout(()=>go(location.hash.slice(1)),300);

/* enquiry */
const f=$('#f'),sent=$('#sent');
f.addEventListener('submit',e=>{
  e.preventDefault();
  const via=(e.submitter&&e.submitter.dataset.via)||'email';
  const v=id=>document.getElementById(id).value.trim();
  const body=`Name: ${v('n')}\nCompany: ${v('c')}\nEmail: ${v('e')}\nPhone: ${v('t')}\nInterest: ${v('k')}\n\n${v('m')}`;
  const em='info@jr-laboratories.com',ph='923002011522';
  const url=via==='wa'?`https://wa.me/${ph}?text=${encodeURIComponent(body)}`:`mailto:${em}?subject=${encodeURIComponent('Enquiry: '+v('k'))}&body=${encodeURIComponent(body)}`;
  sent.style.display='block';sent.innerHTML='';
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';
  a.textContent=via==='wa'?'Open WhatsApp to send your message':'Open your email app to send your message';
  sent.append('Your message is ready. ',a,'. ',via==='wa'?'If nothing opens, message 0300 2011522 on WhatsApp.':`If nothing opens, write to ${em}.`);
  a.click();
});
}
