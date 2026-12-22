/* Fazaa demo — company dashboard */
const NEXT={new:['conf','تأكيد الطلب'],conf:['way','الفني في الطريق'],way:['work','بدأت الصيانة'],work:['done','تمت الصيانة']};
const MSG_C={conf:r=>['تم تأكيد طلبك ✅',`طلب ${svcOf(r.svc).n} رقم #${r.no} تأكد${techOf(r.tech)?' والفني '+techOf(r.tech).n:''}`],
 way:r=>['الفني في الطريق 🚗',`${techOf(r.tech)?techOf(r.tech).n:'الفني'} متجه لك الحين`],work:r=>['بدأت الصيانة 🔧','الفني بدأ الشغل على طلبك #'+r.no],
 done:r=>['تمت الصيانة ✅ قيّم الزيارة','كيف كانت زيارة فني '+svcOf(r.svc).n+'؟ رأيك يهمنا ⭐']};

function aShell(on,body,title,extra=''){const nNew=S.reqs.filter(r=>r.status==='new').length,nU=S.reqs.filter(r=>r.unreadA).length;
 const items=[['aHome','grid','الرئيسية'],['aReqs','inbox','الطلبات',nNew],['aChats','chat','الرسائل',S.reqs.filter(r=>r.unreadA&&r.msgs.length&&r.msgs[r.msgs.length-1].f==='c').length],['aRates','star','التقييمات'],['aSet','gear','الإعدادات']];
 return `<div class="ash"><aside class="aside"><div class="a-brand">${logoMark(38)}<div><b>${esc(S.settings.company)}</b><small>لوحة استقبال الطلبات</small></div></div>
  <nav>${items.map(([v,i,t,n])=>`<button class="a-nav tap ${on===v?'on':''}" data-reset="${v}">${ic(i)}<span>${t}</span>${n?`<i class="nb">${n}</i>`:''}</button>`).join('')}</nav>
  <div class="a-live"><span class="lv-dot"></span>متصل مباشر · ${nU} تحديث</div></aside>
 <main class="amain"><header class="atop"><div><h1>${title}</h1><small>${DAYS[new Date().getDay()]} ${dFmt(Date.now())}</small></div><div class="atop-x">${extra}<button class="ib tap" id="mute" title="الصوت">${ic(S.settings.mute?'mute':'sound')}</button><div class="av sm">${'م ع'}</div></div></header>
 <div class="acont">${body}</div></main>
 <nav class="abot">${items.map(([v,i,t,n])=>`<button class="nav-b ${on===v?'on':''}" data-reset="${v}">${ic(i)}<span>${t}</span>${n?`<i class="nb">${n}</i>`:''}</button>`).join('')}</nav></div>`}
function aAfter(el){const m=$('#mute',el);if(m)m.onclick=()=>{S.settings.mute=!S.settings.mute;save();m.innerHTML=ic(S.settings.mute?'mute':'sound');if(!S.settings.mute)ting()}}

V.aLogin=()=>`<div class="alogin"><div class="blob b1"></div><div class="blob b2"></div><div class="al-card glass2">${logoMark(60)}<h1>لوحة تحكم الشركة</h1><p>استقبال طلبات الصيانة من تطبيق العملاء</p>
 <label class="lbl">البريد</label><input class="in dk" value="ops@fazaa.sa" dir="ltr"><label class="lbl">كلمة المرور</label><input class="in dk" type="password" value="demo1234" dir="ltr">
 <button class="btn pri big" id="in">دخول ${ic('chev')}</button><p class="fine">نسخة تجريبية: البيانات معبأة</p></div></div>`;
V.aLogin.after=(p,el)=>{$('#in',el).onclick=()=>{S.admin.logged=true;save();reset('aHome')}};

/* ---------- overview ---------- */
V.aHome=()=>{const R=S.reqs,now=Date.now();const rated=R.filter(r=>r.rating);const avg=rated.length?rated.reduce((a,r)=>a+r.rating.s,0)/rated.length:0;
 const k=[['inbox','طلبات جديدة',R.filter(r=>r.status==='new').length,'#ff5a1f','aReqs',{f:'new'}],['tool','قيد التنفيذ',R.filter(r=>['conf','way','work'].includes(r.status)).length,'#2f7cf6','aReqs',{f:'run'}],['shield','مكتملة',R.filter(r=>r.status==='done').length,'#22b07d','aReqs',{f:'done'}],['star','متوسط التقييم',avg,'#f5a300','aRates',{}]];
 const days=[...Array(7)].map((_,i)=>{const d0=new Date(now-(6-i)*D);d0.setHours(0,0,0,0);const n=R.filter(r=>r.created>=+d0&&r.created<+d0+D).length;return {l:DAYS[d0.getDay()].slice(0,3).replace('ال',''),n:n+[4,6,3,7,5,8,0][i]}});const mx=Math.max(...days.map(d=>d.n));
 const bySvc=S.svcs.map(s=>({s,n:R.filter(r=>r.svc===s.id).length})).filter(x=>x.n);const tot=bySvc.reduce((a,x)=>a+x.n,0);let acc=0;
 const donut=bySvc.map(x=>{const a0=acc/tot,a1=(acc+=x.n)/tot;return arc(a0,a1,x.s.col)}).join('');
 const latest=R.slice().sort((a,b)=>b.created-a.created).slice(0,6);
 return aShell('aHome',`<div class="kpis">${k.map(([i,t,n,c,v,pp],x)=>`<button class="kpi tap" style="--c:${c};animation-delay:${x*70}ms" data-reset="${v}" data-p='${J(pp)}'><span>${ic(i)}</span><b data-count="${n}" data-dec="${i==='star'?1:0}">0</b><small>${t}</small></button>`).join('')}</div>
 <div class="agrid"><section class="acard feed"><div class="ac-h"><h3>${ic('bolt')} آخر الطلبات</h3><button class="lnk" data-reset="aReqs">الكل</button></div>${latest.map(r=>aRow(r)).join('')}</section>
 <section class="acard"><div class="ac-h"><h3>${ic('chart')} الطلبات آخر 7 أيام</h3></div><div class="bars">${days.map((d,i)=>`<div><i style="--h:${mx?d.n/mx*100:0}%;animation-delay:${i*60}ms"><em>${d.n}</em></i><span>${d.l}</span></div>`).join('')}</div></section>
 <section class="acard"><div class="ac-h"><h3>${ic('grid')} حسب الخدمة</h3></div><div class="donut"><svg viewBox="0 0 42 42">${donut}<circle cx="21" cy="21" r="11" fill="var(--card)"/></svg><div class="leg">${bySvc.map(x=>`<div><i style="background:${x.s.col}"></i>${x.s.n}<b>${x.n}</b></div>`).join('')}</div></div></section>
 <section class="acard chans"><div class="ac-h"><h3>${ic('link')} قنوات استقبال الطلبات</h3></div>
  <div class="chn ${S.settings.chDash?'on':''}">${ic('grid')}<div><b>لوحة التحكم</b><small>الطلبات توصل هنا لحظياً</small></div><i></i></div>
  <div class="chn ${S.settings.chWa?'on':''}">${ic('wa')}<div><b>واتساب الشركة</b><small class="ltr">${phoneFmt(S.settings.wa)}</small></div><i></i></div>
  <div class="chn on">${ic('crm')}<div><b>ربط مع نظام CRM</b><small>الطلب ينتقل لتطبيق الفنيين عندكم</small></div><i></i></div></section></div>`,'نظرة عامة')};
V.aHome.after=(p,el)=>aAfter(el);
function arc(a0,a1,c){const r=15.9,C=2*Math.PI*r;return `<circle cx="21" cy="21" r="${r}" fill="none" stroke="${c}" stroke-width="6" stroke-dasharray="${(a1-a0)*C} ${C}" stroke-dashoffset="${-a0*C}" transform="rotate(-90 21 21)"/>`}
function aRow(r){const sv=svcOf(r.svc);return `<button class="arow tap ${r.unreadA?'fresh':''}" data-go="aReq" data-p='${J({id:r.id})}'><span class="ar-ic" style="--c:${sv.col}">${ic(sv.i)}</span><div class="ar-m"><b>${esc(r.name)}</b><small>${esc(sv.n)} · ${esc(r.issue)} · ${esc(r.loc.district)}</small></div><div class="ar-e">${stBadge(r.status)}<small>${ago(r.created)}</small></div>${r.unreadA?'<i class="pulse"></i>':''}</button>`}

/* ---------- requests ---------- */
V.aReqs=(p)=>{const f=p.f||'all',q=p.q||'';let L=S.reqs.slice().sort((a,b)=>b.created-a.created);
 if(f==='new')L=L.filter(r=>r.status==='new');if(f==='run')L=L.filter(r=>['conf','way','work'].includes(r.status));if(f==='done')L=L.filter(r=>r.status==='done');if(f==='cancel')L=L.filter(r=>r.status==='cancel');
 if(q)L=L.filter(r=>(r.name+r.phone+r.no+r.issue+r.loc.district).includes(q));
 const cnt=x=>S.reqs.filter(x).length;
 const F=[['all','الكل',S.reqs.length],['new','جديدة',cnt(r=>r.status==='new')],['run','قيد التنفيذ',cnt(r=>['conf','way','work'].includes(r.status))],['done','مكتملة',cnt(r=>r.status==='done')],['cancel','ملغية',cnt(r=>r.status==='cancel')]];
 return aShell('aReqs',`<div class="atools"><div class="srch">${ic('search')}<input id="q" placeholder="بحث بالاسم، الجوال، رقم الطلب أو الحي" value="${esc(q)}"></div></div>
 <div class="chips fl">${F.map(([k,t,n])=>`<button class="chip ${f===k?'on':''}" data-f="${k}">${t} <b>${n}</b></button>`).join('')}</div>
 <div class="atable"><div class="at-h"><span>#</span><span>العميل</span><span>الخدمة</span><span>الحي</span><span>الموعد</span><span>الحالة</span><span>الوقت</span></div>
 ${L.map((r,i)=>{const sv=svcOf(r.svc),sl=SLOTS.find(s=>s.id===r.slot)||SLOTS[0];return `<button class="at-r tap ${r.unreadA?'fresh':''}" style="animation-delay:${i*35}ms" data-go="aReq" data-p='${J({id:r.id})}'><span class="ltr">#${r.no}</span><span><b>${esc(r.name)}</b><small class="ltr">${phoneFmt(r.phone)}</small></span><span><i class="dotc" style="background:${sv.col}"></i>${esc(sv.n)}<small>${esc(r.issue)}</small></span><span>${esc(r.loc.district)}</span><span>${sl.id==='asap'?'<b class="urg">طارئ</b>':sl.t}</span><span>${stBadge(r.status)}</span><span>${ago(r.created)}${r.unreadA?'<i class="pulse"></i>':''}</span></button>`}).join('')||`<div class="empty">${ic('inbox')}<b>لا توجد طلبات</b></div>`}</div>`,'الطلبات')};
V.aReqs.after=(p,el)=>{aAfter(el);$$('[data-f]',el).forEach(b=>b.onclick=()=>replace('aReqs',{f:b.dataset.f,q:$('#q',el).value}));let t;$('#q',el).oninput=e=>{clearTimeout(t);t=setTimeout(()=>{replace('aReqs',{f:p.f,q:e.target.value});const i=$('#q');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},350)}};

V.aReq=(p)=>{const r=S.reqs.find(x=>x.id===p.id);if(!r)return aShell('aReqs','','الطلب');const sv=svcOf(r.svc),t=techOf(r.tech),k=ST[r.status].step,sl=SLOTS.find(s=>s.id===r.slot)||SLOTS[0];const nx=NEXT[r.status];
 const techs=S.techs.slice().sort((a,b)=>(b.sp===r.svc)-(a.sp===r.svc));
 return aShell('aReqs',`<button class="lnk bk" data-back>${ic('back')} رجوع للطلبات</button>
 <div class="rq-grid"><div class="col">
 <section class="acard rq-top"><div class="rqt-img" style="background-image:url(${sv.img})"></div><div class="rqt-b"><div class="rqt-h"><span class="ar-ic" style="--c:${sv.col}">${ic(sv.i)}</span><div><h2>${esc(sv.n)} · ${esc(r.issue)}</h2><small>طلب <b class="ltr">#${r.no}</b> · ${dFmt(r.created)} ${tFmt(r.created)} · وصل عبر ${r.via.map(v=>v==='wa'?'واتساب':'التطبيق').join(' و')}</small></div>${stBadge(r.status)}</div>
  ${r.status!=='cancel'?`<div class="stepper">${FLOW.map((s,i)=>`<div class="${i<=k?'on':''} ${i===k?'now':''}"><i>${ic(ST[s].i)}</i><span>${ST[s].t}</span></div>`).join('')}</div>`:`<div class="note-bad">${ic('x')} ألغى العميل هذا الطلب</div>`}
  ${nx?`<div class="rq-act"><button class="btn pri" id="nx">${ic(ST[nx[0]].i)} ${nx[1]}</button>${r.status==='new'?'<button class="btn ghost dk" id="rej">رفض</button>':''}</div>`:''}</div></section>
 <section class="acard"><div class="ac-h"><h3>${ic('user')} بيانات العميل</h3></div><div class="cust"><div class="av">${esc(r.name.split(' ').map(x=>x[0]).slice(0,2).join(''))}</div><div><b>${esc(r.name)}</b><small class="ltr">${phoneFmt(r.phone)}</small></div>
  <a class="ib tap" href="tel:+${phoneIntl(r.phone)}" title="اتصال">${ic('phone')}</a><a class="ib tap wa" href="https://wa.me/${phoneIntl(r.phone)}" target="_blank" rel="noopener" title="واتساب">${ic('wa')}</a></div>
  <div class="kv"><span>الملاحظات</span><p>${esc(r.notes||'بدون ملاحظات')}</p></div>
  ${r.photos.length?`<div class="kv"><span>صور العميل</span><div class="photos sm">${r.photos.map(x=>`<div class="ph" style="background-image:url(${x})"></div>`).join('')}</div></div>`:''}
  <div class="kv"><span>الموعد المفضل</span><p>${sl.id==='asap'?'<b class="urg">طارئ · أقرب وقت</b>':sl.t+' · '+sl.s}</p></div></section>
 <section class="acard"><div class="ac-h"><h3>${ic('pin')} الموقع</h3><a class="lnk" href="https://maps.google.com/?q=${r.loc.lat.toFixed(5)},${r.loc.lng.toFixed(5)}" target="_blank" rel="noopener">فتح في خرائط جوجل</a></div><p class="addr">${esc(r.loc.district)}${r.loc.detail?' · '+esc(r.loc.detail):''}</p><div id="amap" class="map mid"></div></section>
 </div><div class="col">
 <section class="acard"><div class="ac-h"><h3>${ic('users')} الفني</h3><span class="crm-tag">${ic('crm')} من نظام CRM</span></div>
  ${t?`<div class="cust"><div class="av o">${esc(t.n.split(' ').map(x=>x[0]).join(''))}</div><div><b>${esc(t.n)}</b><small>فني ${esc(svcOf(t.sp).n)} · ★ ${t.r}</small></div>${['done','cancel'].includes(r.status)?'':'<button class="btn ghost dk sm" id="chg">تغيير</button>'}</div>`:
  (r.status==='cancel'?'<p class="muted">—</p>':`<div class="techs">${techs.slice(0,4).map(x=>`<button class="tch tap" data-tech="${x.id}"><div class="av o sm">${esc(x.n.split(' ').map(y=>y[0]).join(''))}</div><b>${esc(x.n)}</b><small>${esc(svcOf(x.sp).n)} · ★${x.r}</small></button>`).join('')}</div><p class="fine">اختار فني، والطلب ينتقل لتطبيق الفنيين في نظامكم</p>`)}</section>
 <section class="acard chatbox"><div class="ac-h"><h3>${ic('chat')} مراسلة العميل</h3><span class="muted sm">داخل التطبيق</span></div><div class="msgs" id="msgs">${r.msgs.length?chatHtml(r,'a'):'<p class="muted c">ما فيه رسائل بعد. ابدأ المحادثة مع العميل</p>'}</div>
  <div class="quick">${['تم استلام طلبك، بنتواصل معك لتأكيد الموعد','الفني بيكون عندك خلال ساعة','ممكن ترسل صورة للعطل؟'].map(q=>`<button class="chip" data-q="${q}">${q}</button>`).join('')}</div>
  <div class="composer dk"><input id="mi" placeholder="اكتب رسالة للعميل…"><button class="send tap" id="ms">${ic('send')}</button></div></section>
 ${r.rating?`<section class="acard"><div class="ac-h"><h3>${ic('star')} تقييم العميل</h3><small class="muted">${ago(r.rating.ts)}</small></div><div class="stars-s">${stars(r.rating.s)}</div>${r.rating.tags.length?`<div class="chips sm">${r.rating.tags.map(x=>`<span class="chip on">${esc(x)}</span>`).join('')}</div>`:''}${r.rating.c?`<p class="quote">“${esc(r.rating.c)}”</p>`:''}</section>`:(r.status==='done'?`<section class="acard"><p class="muted">${ic('clock')} أرسلنا للعميل طلب تقييم الزيارة، بانتظار رده</p></section>`:'')}
 <section class="acard"><div class="ac-h"><h3>${ic('wa')} نسخة الواتساب</h3></div><div class="wa-bub dk">${waText(r).replace(/\n/g,'<br>')}</div><button class="btn ghost dk sm" id="wa">${ic('wa')} جرّب الإرسال لواتساب</button></section>
 </div></div>`,'طلب <span class="ltr">#'+r.no+'</span>')};
V.aReq.after=(p,el)=>{aAfter(el);const r=S.reqs.find(x=>x.id===p.id);if(!r)return;if(r.unreadA){r.unreadA=false;save();updBadges()}
 const m=mkMap($('#amap',el),r.loc.lat,r.loc.lng,{zoom:15,marker:true});el._cleanup=()=>m&&m.remove();
 const box=$('#msgs',el);box.scrollTop=1e5;
 const nx=$('#nx',el);if(nx)nx.onclick=()=>{const to=NEXT[r.status][0];if(to==='way'&&!r.tech){toast('اختار الفني أول');return}setStatus(r,to);replace('aReq',{id:r.id})};
 const rj=$('#rej',el);if(rj)rj.onclick=()=>{r.status='cancel';r.tl.push({s:'cancel',ts:Date.now()});r.msgs.push({f:'a',t:'نعتذر منك، ما نقدر نخدم هذا الطلب حالياً. تقدر تتواصل معنا لأي استفسار.',ts:Date.now()});r.unreadC=true;save();notifyC('تحديث على طلبك','نعتذر، تعذر تنفيذ الطلب #'+r.no,r.id);replace('aReq',{id:r.id})};
 $$('[data-tech]',el).forEach(b=>b.onclick=()=>{r.tech=b.dataset.tech;if(r.status==='new')setStatus(r,'conf');else save();toast('تم تعيين '+techOf(r.tech).n+' ✅');replace('aReq',{id:r.id})});
 const cg=$('#chg',el);if(cg)cg.onclick=()=>{r.tech=null;save();replace('aReq',{id:r.id})};
 const send=t=>{t=t.trim();if(!t)return;r.msgs.push({f:'a',t,ts:Date.now()});r.unreadC=true;save();box.innerHTML=chatHtml(r,'a');box.scrollTop=1e5;$('#mi',el).value='';notifyC('رسالة من '+S.settings.company,t,r.id)};
 $('#ms',el).onclick=()=>send($('#mi',el).value);$('#mi',el).onkeydown=e=>{if(e.key==='Enter')send(e.target.value)};$$('[data-q]',el).forEach(b=>b.onclick=()=>send(b.dataset.q));
 $('#wa',el).onclick=()=>{window.open('https://wa.me/?text='+encodeURIComponent(waText(r)),'_blank')}};
function setStatus(r,to){r.status=to;r.tl.push({s:to,ts:Date.now()});r.unreadC=true;const [t,b]=MSG_C[to](r);r.msgs.push({f:'a',t:b,ts:Date.now(),auto:true});save();notifyC(t,b,r.id);toast('تم تحديث الحالة: '+ST[to].t)}

/* ---------- chats ---------- */
V.aChats=()=>{const L=S.reqs.filter(r=>r.msgs.length).sort((a,b)=>b.msgs[b.msgs.length-1].ts-a.msgs[a.msgs.length-1].ts);
 return aShell('aChats',`<div class="acard clist">${L.map(r=>{const lm=r.msgs[r.msgs.length-1];const un=r.unreadA&&lm.f==='c';return `<button class="crow tap ${un?'un':''}" data-go="aReq" data-p='${J({id:r.id})}'><div class="av">${esc(r.name.split(' ').map(x=>x[0]).slice(0,2).join(''))}</div><div><b>${esc(r.name)} <small>· <span class="ltr">#${r.no}</span></small></b><p>${lm.f==='a'?'أنت: ':''}${esc(lm.t)}</p></div><small>${ago(lm.ts)}</small>${un?'<i class="pulse"></i>':''}</button>`}).join('')||`<div class="empty">${ic('chat')}<b>لا توجد محادثات</b></div>`}</div>`,'الرسائل')};
V.aChats.after=(p,el)=>aAfter(el);

/* ---------- ratings ---------- */
V.aRates=()=>{const L=S.reqs.filter(r=>r.rating).sort((a,b)=>b.rating.ts-a.rating.ts);const n=L.length;const avg=n?L.reduce((a,r)=>a+r.rating.s,0)/n:0;
 const dist=[5,4,3,2,1].map(s=>({s,c:L.filter(r=>r.rating.s===s).length}));
 const tech=S.techs.map(t=>{const x=L.filter(r=>r.tech===t.id);return {t,n:x.length,a:x.length?x.reduce((a,r)=>a+r.rating.s,0)/x.length:0}}).filter(x=>x.n);
 return aShell('aRates',`<div class="agrid"><section class="acard rsum"><div class="big-avg"><b data-count="${avg}" data-dec="1">0</b><div class="stars-s">${stars(Math.round(avg))}</div><small>من ${n} تقييم</small></div><div class="dist">${dist.map(d=>`<div><span>${d.s} ★</span><i><em style="--w:${n?d.c/n*100:0}%"></em></i><b>${d.c}</b></div>`).join('')}</div></section>
 <section class="acard"><div class="ac-h"><h3>${ic('users')} تقييم الفنيين</h3></div>${tech.map(x=>`<div class="trow"><div class="av o sm">${esc(x.t.n.split(' ').map(y=>y[0]).join(''))}</div><b>${esc(x.t.n)}</b><span class="stars-s sm">${stars(Math.round(x.a))}</span><small>${x.a.toFixed(1)}</small></div>`).join('')}</section></div>
 <section class="acard"><div class="ac-h"><h3>${ic('chat')} آراء العملاء</h3></div>${L.map(r=>`<button class="rv tap" data-go="aReq" data-p='${J({id:r.id})}'><div class="rv-h"><b>${esc(r.name)}</b><span class="stars-s sm">${stars(r.rating.s)}</span><small>${ago(r.rating.ts)}</small></div><small class="muted">${esc(svcOf(r.svc).n)} · ${techOf(r.tech)?esc(techOf(r.tech).n):''}</small>${r.rating.c?`<p>“${esc(r.rating.c)}”</p>`:''}${r.rating.tags.length?`<div class="chips sm">${r.rating.tags.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>`:''}</button>`).join('')}</section>`,'التقييمات')};
V.aRates.after=(p,el)=>{aAfter(el);$$('.dist em',el).forEach(e=>e.classList.add('go'))};

/* ---------- settings ---------- */
V.aSet=()=>{const s=S.settings;const tg=(id,on,t,sub,i)=>`<div class="srow">${ic(i)}<div><b>${t}</b><small>${sub}</small></div><button class="tgl ${on?'on':''}" data-tg="${id}"><i></i></button></div>`;
 return aShell('aSet',`<div class="agrid"><section class="acard"><div class="ac-h"><h3>${ic('link')} استقبال الطلبات</h3></div>
 ${tg('chDash',s.chDash,'لوحة التحكم','الطلب يظهر هنا لحظياً مع تنبيه صوتي','grid')}
 ${tg('chWa',s.chWa,'واتساب الشركة','كل طلب يوصل كرسالة جاهزة فيها البيانات والموقع','wa')}
 <label class="lbl">رقم واتساب الاستقبال</label><div class="phone-in dk"><span class="cc">+966</span><input id="wa" inputmode="numeric" value="${esc(s.wa.replace(/^966/,''))}"></div>
 ${tg('autoAck',s.autoAck,'رد تلقائي للعميل','رسالة ترحيب أول ما يوصل الطلب','chat')}</section>
 <section class="acard"><div class="ac-h"><h3>${ic('gear')} عام</h3></div><label class="lbl">اسم الشركة في التطبيق</label><input class="in dk" id="cn" value="${esc(s.company)}">
 <label class="lbl">رسوم الكشف (ر.س)</label><input class="in dk" id="fee" inputmode="numeric" value="${s.fee}">${tg('mute',!s.mute,'صوت تنبيه الطلبات','نغمة خفيفة مع كل طلب أو رسالة','sound')}
 <button class="btn pri" id="sv">حفظ الإعدادات</button></section>
 <section class="acard"><div class="ac-h"><h3>${ic('crm')} الربط مع نظام CRM</h3><span class="crm-tag ok">متصل</span></div><p class="muted">تطبيق العملاء منفصل تماماً عن تطبيق الفنيين والموظفين. أول ما الطلب يتأكد، ينتقل تلقائياً لنظام CRM اللي عندكم، والتحديثات ترجع للعميل.</p>
  <div class="kv"><span>Webhook</span><p class="ltr mono">https://api.your-crm.com/hooks/new-request</p></div><div class="kv"><span>API Key</span><p class="ltr mono">sk_live_••••••••••••7f3a</p></div></section>
 <section class="acard"><div class="ac-h"><h3>${ic('grid')} الخدمات في التطبيق</h3></div><div class="svl">${S.svcs.map(x=>`<div class="svl-i"><span class="ar-ic" style="--c:${x.col}">${ic(x.i)}</span><b>${x.n}</b><small>${x.sub.length} أعطال</small></div>`).join('')}</div>
 <button class="btn ghost dk sm" id="rs">${ic('refresh')} إعادة الديمو لبدايته</button></section></div>`,'الإعدادات')};
V.aSet.after=(p,el)=>{aAfter(el);$$('[data-tg]',el).forEach(b=>b.onclick=()=>{const k=b.dataset.tg;if(k==='mute'){S.settings.mute=!S.settings.mute;b.classList.toggle('on',!S.settings.mute)}else{S.settings[k]=!S.settings[k];b.classList.toggle('on',S.settings[k])}save()});
 $('#sv',el).onclick=()=>{S.settings.company=$('#cn',el).value.trim()||'فزعة للصيانة';S.settings.fee=+$('#fee',el).value||0;S.settings.wa='966'+$('#wa',el).value.replace(/\D/g,'').replace(/^0/,'');save();toast('تم الحفظ ✅');replace('aSet')};
 $('#rs',el).onclick=()=>{localStorage.removeItem(KEY);location.reload()}};
