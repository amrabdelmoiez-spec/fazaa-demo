/* Fazaa demo — boot */
(function(){
 S=load();if(!S){seed();save()}
 const ph=$('#phone');
 ph.insertAdjacentHTML('beforeend',`<div id="switch"><span class="pill"></span><button data-m="c" class="on">${ic('user')} تطبيق العميل</button><button data-m="a">${ic('grid')} لوحة الشركة</button><span class="dot"></span></div><canvas id="fx"></canvas>`);
 $$('#switch button').forEach(b=>b.onclick=()=>{const m=b.dataset.m;const was=M.mode;setMode(m);
  if(m==='a'&&was!=='a'){const fresh=S.reqs.filter(r=>r.status==='new'&&r.created>(M.flags.seenA||0)&&r.unreadA);M.flags.seenA=Date.now();
   if(fresh.length&&S.admin.logged)setTimeout(()=>{ting();toast(`${ic('bell')} ${fresh.length===1?'طلب جديد وصل من '+esc(fresh[0].name):fresh.length+' طلبات جديدة'}`)},500)}});
 M.nav.c=[{v:'splash',p:{}}];M.nav.a=[{v:S.admin.logged?'aHome':'aLogin',p:{}}];
 const q=new URLSearchParams(location.search);
 if(q.get('app')==='admin'){M.mode='a';$('#stage').classList.add('wide');$$('#switch button').forEach(b=>b.classList.toggle('on',b.dataset.m==='a'))}
 render('f');setTimeout(updSwitch,80);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(updSwitch);setTimeout(updSwitch,1500);window.addEventListener('resize',updSwitch);
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
