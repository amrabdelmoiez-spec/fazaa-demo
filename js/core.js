/* Fazaa demo — core */
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const M=window.M={mode:'c',nav:{c:[],a:[]},flags:{}};

/* ---------- icons ---------- */
const P={
back:'<path d="M9 5l7 7-7 7"/>',chev:'<path d="M15 5l-7 7 7 7"/>',
home:'<path d="M3.5 10.5L12 3.5l8.5 7V20a1 1 0 01-1 1h-5v-6h-5v6h-5a1 1 0 01-1-1z"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2"/><circle cx="4.5" cy="12" r="1.2"/><circle cx="4.5" cy="18" r="1.2"/>',
bell:'<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.9-3.4 3.4-5 6.5-5s5.6 1.6 6.5 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.3c2.6-.3 4.8 1.2 5.5 4.2"/>',
plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
snow:'<path d="M12 2.5v19M4 7l16 10M20 7L4 17"/><path d="M9.5 4L12 6.5 14.5 4M9.5 20l2.5-2.5 2.5 2.5"/>',
drop:'<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 01-13 0C5.5 10 12 3 12 3z"/><path d="M9 15a3 3 0 003 3"/>',
bolt:'<path d="M13.5 2.5L5 13.5h6l-1 8 8.5-11h-6z"/>',
washer:'<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><circle cx="12" cy="13.5" r="4.5"/><path d="M7.5 6h.01M10.5 6h3"/>',
brush:'<path d="M4 4h12v5H4z"/><path d="M16 6.5h3.5v5H10v3"/><rect x="8.5" y="14.5" width="3" height="7" rx="1"/>',
hammer:'<path d="M14 4l6 6-2.5 2.5-6-6z"/><path d="M11.5 6.5L4 14l3 3 7.5-7.5"/><path d="M5.5 15.5L3 21"/>',
sat:'<path d="M5 11a7 7 0 008 8"/><path d="M4 20l5-5"/><circle cx="14.5" cy="9.5" r="2"/><path d="M14 3a7 7 0 017 7M14 6.5a3.5 3.5 0 013.5 3.5"/>',
tool:'<path d="M14.5 3.5a5 5 0 00-6 6.2L3 15.2 5.8 18l5.5-5.5a5 5 0 006.2-6l-3 3-2.5-.5-.5-2.5z"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
note:'<path d="M5 4h14v12l-4 4H5z"/><path d="M15 20v-4h4M9 9h6M9 13h4"/>',
cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
img:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.2 6l2.6 1.5M17.2 16.5l2.6 1.5M4.2 18l2.6-1.5M17.2 7.5L19.8 6M2.5 12h3M18.5 12h3"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
lock:'<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 018 0v3"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z"/>',
wa:'<path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-3.9-1z"/><path d="M9 9.5c.3 2.3 2.2 4.3 4.6 4.8l1-1.2 1.8.8c-.2 1.2-1.2 1.8-2.3 1.7-3.3-.4-6-3.1-6.3-6.4 0-1.1.6-2 1.7-2.2l.8 1.8z" fill="currentColor" stroke="none"/>',
pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/>',
gps:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
cal:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
logout:'<path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 8l-4 4 4 4M6 12h10"/>',
star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
inbox:'<path d="M4 13l2.5-8h11l2.5 8v6H4z"/><path d="M4 13h5l1 2h4l1-2h5"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
send:'<path d="M20.5 3.5L3.5 11l7 2.5 2.5 7z"/><path d="M20.5 3.5l-10 10"/>',
map:'<path d="M9 4L3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/>',
link:'<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
refresh:'<path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7"/>',
spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
moon:'<path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"/>',
car:'<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3.5 11h17v5h-17z"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
filter:'<path d="M4 5h16l-6 7.5V19l-4 2v-8.5z"/>',
dl:'<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
crm:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M7 12l3-3 2.5 2L17 7.5"/>',
sound:'<path d="M4 9.5h4l5-4v13l-5-4H4z"/><path d="M16.5 9a4 4 0 010 6M19 6.5a7.5 7.5 0 010 11"/>',
mute:'<path d="M4 9.5h4l5-4v13l-5-4H4z"/><path d="M17 9.5l4.5 5M21.5 9.5l-4.5 5"/>',
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n]||''}</svg>`;

/* ---------- formatting ---------- */
const nf=(n,d=0)=>Number(n||0).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const MO=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const dFmt=ts=>{const d=new Date(ts);return d.getDate()+' '+MO[d.getMonth()]};
const tFmt=ts=>{const d=new Date(ts);let h=d.getHours(),m=String(d.getMinutes()).padStart(2,'0');const ap=h>=12?'م':'ص';h=h%12||12;return h+':'+m+' '+ap};
const ago=ts=>{const s=(Date.now()-ts)/1000;if(s<60)return 'الآن';if(s<3600)return 'قبل '+Math.floor(s/60)+' د';if(s<86400)return 'قبل '+Math.floor(s/3600)+' س';if(s<172800)return 'أمس';return dFmt(ts)};
const uid=()=>Math.random().toString(36).slice(2,9);
const H=3600e3,D=24*H;
const phoneFmt=p=>{p=String(p||'').replace(/\D/g,'');if(p.startsWith('966'))p=p.slice(3);if(p.startsWith('0'))p=p.slice(1);return '+966 '+p.slice(0,2)+' '+p.slice(2,5)+' '+p.slice(5)};
const phoneIntl=p=>{p=String(p||'').replace(/\D/g,'');if(p.startsWith('966'))return p;if(p.startsWith('0'))p=p.slice(1);return '966'+p};

/* ---------- store ---------- */
const KEY='fazaa_demo_v1';
let S;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){try{const c=JSON.parse(JSON.stringify(S));c.reqs.forEach(r=>r.photos=r.photos.filter(p=>!p.startsWith('data:')));localStorage.setItem(KEY,JSON.stringify(c))}catch(_){}}}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)return s}catch(e){}return null}

/* ---------- status model ---------- */
const ST={
 new:{t:'طلب جديد',c:'s-new',i:'inbox',step:0},
 conf:{t:'تم التأكيد',c:'s-conf',i:'check',step:1},
 way:{t:'الفني في الطريق',c:'s-way',i:'car',step:2},
 work:{t:'جاري الصيانة',c:'s-work',i:'tool',step:3},
 done:{t:'تمت الصيانة',c:'s-done',i:'shield',step:4},
 cancel:{t:'ملغي',c:'s-cancel',i:'x',step:-1}
};
const FLOW=['new','conf','way','work','done'];
const stBadge=s=>`<span class="badge ${ST[s].c}">${ST[s].t}</span>`;
const svcOf=id=>S.svcs.find(x=>x.id===id)||S.svcs[0];
const techOf=id=>S.techs.find(t=>t.id===id);

/* ---------- toast / ripple / fx ---------- */
let tT;
function toast(t){const e=$('#toast');e.innerHTML=t;e.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('on'),2400)}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.tap,.chip,.svc,.nav-b');if(!b)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*1.2;const i=document.createElement('span');i.className='rip';i.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;if(getComputedStyle(b).position==='static')b.style.position='relative';b.appendChild(i);setTimeout(()=>i.remove(),650)});

/* soft notification chime (no whoosh) */
let AC;
function ting(){if(S&&S.settings.mute)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;[[1318.5,0],[1975.5,.09]].forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.16,t+d+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d+.9);o.connect(g).connect(AC.destination);o.start(t+d);o.stop(t+d+1)})}catch(e){}}

function confetti(){const c=$('#fx');if(!c||!c.getContext)return;const ph=$('#phone');c.width=ph.clientWidth;c.height=ph.clientHeight;const x=c.getContext('2d');if(!x)return;const cols=['#ff5a1f','#ffb020','#1f2a5c','#22c58b','#ffffff','#3b82f6'];const ps=Array.from({length:120},()=>({x:c.width/2,y:c.height*.42,vx:(Math.random()-.5)*13,vy:Math.random()*-13-3,r:Math.random()*6+3,c:cols[Math.random()*cols.length|0],a:Math.random()*6,s:(Math.random()-.5)*.3}));let n=0;c.classList.add('on');(function f(){x.clearRect(0,0,c.width,c.height);ps.forEach(p=>{p.vy+=.38;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.a+=p.s;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});if(++n<120)requestAnimationFrame(f);else{x.clearRect(0,0,c.width,c.height);c.classList.remove('on')}})()}

function countUp(root){$$('[data-count]',root).forEach(el=>{const to=+el.dataset.count,dec=+(el.dataset.dec||0);const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/900),e=1-Math.pow(1-k,3);el.textContent=nf(to*e,dec);if(k<1)requestAnimationFrame(f)})(t0)})}

/* ---------- sheets ---------- */
let sheetT;
function sheet(html,cls=''){clearTimeout(sheetT);const r=$('#sheet-root');r.innerHTML=`<div class="sh-bg"></div><div class="sheet ${cls}"><div class="grab"></div>${html}</div>`;r.classList.add('on');requestAnimationFrame(()=>r.classList.add('show'));$('.sh-bg',r).onclick=closeSheet;return $('.sheet',r)}
function closeSheet(){const r=$('#sheet-root');r.classList.remove('show');sheetT=setTimeout(()=>{r.classList.remove('on');r.innerHTML=''},300)}

/* ---------- router ---------- */
const V={};
function go(v,p={}){M.nav[M.mode].push({v,p});render('f')}
function back(){const n=M.nav[M.mode];if(n.length>1){n.pop();render('b')}}
function reset(v,p={}){M.nav[M.mode]=[{v,p}];render('f')}
function replace(v,p={}){const n=M.nav[M.mode];n[n.length-1]={v,p};render('n')}
function cur(){const n=M.nav[M.mode];return n[n.length-1]}
window.__appBack=()=>{if($('#sheet-root').classList.contains('on')){closeSheet();return true}const n=M.nav[M.mode];if(n.length>1){back();return true}return false};
let lastScr;
function render(dir='n'){
 const a=$('#app');const c=cur();if(!c)return;
 if(lastScr&&lastScr._cleanup)lastScr._cleanup();
 const el=document.createElement('div');el.className='scr '+(M.mode==='a'?'adm ':'')+(dir==='f'?'in-f':dir==='b'?'in-b':'');
 const fn=V[c.v];el.innerHTML=fn?fn(c.p,el):'<div class="pad">?</div>';
 a.innerHTML='';a.appendChild(el);lastScr=el;
 if(fn&&fn.after)fn.after(c.p,el);
 bind(el);countUp(el);updBadges();
}
function bind(root){
 $$('[data-go]',root).forEach(b=>b.onclick=()=>{const p=b.dataset.p?JSON.parse(b.dataset.p):{};go(b.dataset.go,p)});
 $$('[data-reset]',root).forEach(b=>b.onclick=()=>{const p=b.dataset.p?JSON.parse(b.dataset.p):{};reset(b.dataset.reset,p)});
 $$('[data-back]',root).forEach(b=>b.onclick=back);
}
const J=o=>esc(JSON.stringify(o));

/* ---------- mode switch ---------- */
function setMode(m){if(M.mode===m)return;closeSheet();M.mode=m;$$('#switch button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));$('#stage').classList.toggle('wide',m==='a');$('#phone').classList.add('flip');setTimeout(()=>{render('n');$('#phone').classList.remove('flip');updSwitch()},240);updSwitch()}
function updSwitch(){const on=$('#switch button.on'),pill=$('#switch .pill');if(on&&pill){pill.style.width=on.offsetWidth+'px';pill.style.transform=`translateX(${on.offsetLeft-4}px)`}}
function updBadges(){const d=$('#switch .dot');if(!d)return;const nA=S.reqs.filter(r=>r.unreadA).length,nC=S.reqs.filter(r=>r.phone===S.me.phone&&r.unreadC).length+S.notifs.filter(n=>!n.read).length;const n=M.mode==='c'?nA:nC;d.textContent=n||'';d.classList.toggle('on',n>0);d.style.left=M.mode==='c'?'auto':'';d.dataset.side=M.mode}

/* ---------- live events between the two apps ---------- */
function notifyC(title,body,rid){S.notifs.unshift({id:uid(),title,body,rid,ts:Date.now(),read:false});save();if(M.mode==='c'){ting();banner(title,body,rid)}updBadges()}
function banner(title,body,rid){const b=document.createElement('div');b.className='banner';b.innerHTML=`<div class="bn-ic">${logoMark(26)}</div><div><b>${esc(title)}</b><span>${esc(body)}</span></div>`;$('#phone').appendChild(b);requestAnimationFrame(()=>b.classList.add('on'));b.onclick=()=>{b.remove();if(rid&&M.mode==='c')go('cReq',{id:rid})};setTimeout(()=>{b.classList.remove('on');setTimeout(()=>b.remove(),400)},3600)}
function logoMark(s=40){return `<svg width="${s}" height="${s}" viewBox="0 0 64 64"><defs><linearGradient id="lg${s}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a2e"/><stop offset="1" stop-color="#ff3d14"/></linearGradient></defs><rect width="64" height="64" rx="18" fill="url(#lg${s})"/><path d="M32 12c-8.6 0-15.5 6.8-15.5 15.3C16.5 38.6 32 52 32 52s15.5-13.4 15.5-24.7C47.5 18.8 40.6 12 32 12z" fill="#fff"/><path d="M36.6 21.4a6.4 6.4 0 00-7.8 8l-6.2 6.2 2.8 2.8 6.2-6.2a6.4 6.4 0 008-7.8l-3.6 3.6-3-.8-.8-3z" fill="#ff4a18"/></svg>`}
