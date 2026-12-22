/* Fazaa demo — customer app */
const myReqs=()=>S.reqs.filter(r=>r.phone===S.me.phone).sort((a,b)=>b.created-a.created);
const activeReq=()=>myReqs().find(r=>!['done','cancel'].includes(r.status));
const toRate=()=>myReqs().find(r=>r.status==='done'&&!r.rating);

function cNav(on){const u=S.notifs.filter(n=>!n.read).length+myReqs().filter(r=>r.unreadC).length;
 const b=(v,i,t,extra='')=>`<button class="nav-b ${on===v?'on':''}" data-reset="${v}">${ic(i)}<span>${t}</span>${extra}</button>`;
 return `<nav class="cnav">${b('cHome','home','الرئيسية')}${b('cReqs','list','طلباتي')}<button class="fab tap" data-go="cNew">${ic('plus')}</button>${b('cNotifs','bell','التنبيهات',u?`<i class="nb">${u}</i>`:'')}${b('cMe','user','حسابي')}</nav>`}
const topbar=(t,extra='')=>`<div class="top"><button class="ib tap" data-back>${ic('back')}</button><h2>${t}</h2><div class="top-x">${extra}</div></div>`;

/* ---------- splash / onboarding / login ---------- */
V.splash=()=>`<div class="splash"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>
 <div class="sp-logo">${logoMark(96)}</div><h1 class="sp-name">فزعة</h1><p class="sp-tag">صيانة بيتك… بضغطة زر</p><div class="sp-bar"><i></i></div></div>`;
V.splash.after=()=>{setTimeout(()=>{if(M.mode!=='c'||cur().v!=='splash')return;reset(!S.me.onb?'cOnb':!S.me.logged?'cLogin':'cHome')},2100)};

const ONB=[
 {img:'img/tech.jpg',t:'فنيين محترفين لبيتك',s:'تكييف، سباكة، كهرباء، أجهزة، دهانات ونجارة. كلها من تطبيق واحد.'},
 {img:'img/ac.jpg',t:'سجّل طلبك في دقيقة',s:'اختار الخدمة، اكتب ملاحظتك، حدد موقعك على الخريطة، والطلب يوصلنا فوراً.'},
 {img:'img/hero.jpg',t:'تابع وقيّم كل زيارة',s:'تعرف وين وصل الفني، تراسلنا من التطبيق، وبعد الصيانة تقيّم الزيارة.'}
];
V.cOnb=(p)=>{const i=p.i||0,o=ONB[i];return `<div class="onb">
 <div class="onb-img" style="background-image:url(${o.img})"><div class="onb-fade"></div></div>
 <button class="skip tap" data-x="skip">تخطي</button>
 <div class="onb-card"><div class="dots">${ONB.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
 <h1>${o.t}</h1><p>${o.s}</p>
 <button class="btn pri big" data-x="next">${i<2?'التالي':'يلا نبدأ'} ${ic('chev')}</button></div></div>`};
V.cOnb.after=(p,el)=>{const i=p.i||0;const fin=()=>{S.me.onb=true;save();reset('cLogin')};
 $('[data-x=skip]',el).onclick=fin;$('[data-x=next]',el).onclick=()=>{if(i<2)replace('cOnb',{i:i+1});else fin()};
 let x0=null;el.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});el.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(dx>50&&i<2)replace('cOnb',{i:i+1});else if(dx<-50&&i>0)replace('cOnb',{i:i-1});x0=null})};

V.cLogin=()=>`<div class="login"><div class="lg-hero"><div class="blob b1"></div><div class="blob b2"></div>${logoMark(64)}<h1>أهلاً فيك 👋</h1><p>سجّل برقم جوالك عشان نقدر نتواصل معك بخصوص طلباتك</p></div>
 <div class="lg-card"><label class="lbl">رقم الجوال</label><div class="phone-in"><span class="cc">🇸🇦 +966</span><input id="ph" inputmode="numeric" maxlength="10" placeholder="5X XXX XXXX" value="${esc(S.me.phone.replace(/^0/,''))}"></div>
 <label class="lbl">الاسم</label><input class="in" id="nm" value="${esc(S.me.name)}" placeholder="اسمك الكريم">
 <button class="btn pri big" id="send">إرسال رمز التحقق</button>
 <p class="fine">${ic('shield')} نسخة تجريبية: الرمز يتعبى تلقائياً</p></div></div>`;
V.cLogin.after=(p,el)=>{$('#send',el).onclick=()=>{const ph=$('#ph',el).value.replace(/\D/g,'');if(ph.length<9){toast('اكتب رقم جوال صحيح');return}S.me.phone='0'+ph.replace(/^0/,'');S.me.name=$('#nm',el).value.trim()||'عميل';save();go('cOtp')}};

V.cOtp=()=>`${topbar('رمز التحقق')}<div class="pad otp"><div class="otp-ic">${ic('lock')}</div><h2>أرسلنا الرمز على</h2><p class="ltr">${phoneFmt(S.me.phone)}</p>
 <div class="otp-boxes">${[0,1,2,3].map(()=>'<i></i>').join('')}</div><p class="muted" id="otpst">جاري التحقق…</p></div>`;
V.cOtp.after=(p,el)=>{const bx=$$('.otp-boxes i',el);'1234'.split('').forEach((d,k)=>setTimeout(()=>{bx[k].textContent=d;bx[k].classList.add('on')},500+k*260));
 setTimeout(()=>{if(cur().v!=='cOtp')return;$('#otpst',el).innerHTML=`<b class="ok">${ic('check')} تم التحقق</b>`;
  // the customer's own requests belong to this phone number
  S.reqs.forEach(r=>{if(r.name==='عبدالله السبيعي'||r.mine){r.phone=S.me.phone;r.name=S.me.name;r.mine=true}});
  S.me.logged=true;save();setTimeout(()=>reset('cHome'),650)},1800)};

/* ---------- home ---------- */
V.cHome=()=>{const a=activeReq(),rr=toRate();const first=S.me.name.split(' ')[0];
 return `<div class="cbody">
 <header class="hh"><div><small>${new Date().getHours()<12?'صباح الخير ☀️':'مساء الخير 🌙'}</small><h1>${esc(first)}</h1></div>
  <button class="loc-chip tap" data-go="cMe">${ic('pin')}<span>${esc(S.me.addr[0]?S.me.addr[0].district:'حدد موقعك')}</span></button></header>
 <section class="hero tap" data-go="cNew"><div class="hero-img" style="background-image:url(img/tech.jpg)"></div><div class="hero-glass">
  <span class="pill-w">${ic('bolt')} نوصلك بأسرع وقت</span><h2>عندك عطل؟<br>اطلب فني الحين</h2><span class="btn wht">سجّل طلب صيانة ${ic('chev')}</span></div></section>
 ${a?activeCard(a):''}
 ${rr?`<section class="rate-card tap" data-go="cRate" data-p='${J({id:rr.id})}'><div class="rc-stars">${'★★★★★'}</div><div><b>كيف كانت زيارة فني ${esc(svcOf(rr.svc).n)}؟</b><span>طلب <span class="ltr">#${rr.no}</span> · قيّم الزيارة في ثواني</span></div>${ic('chev')}</section>`:''}
 <div class="sec-h"><h3>وش تحتاج نصلح لك؟</h3></div>
 <div class="svc-grid">${S.svcs.map((s,k)=>`<button class="svc tap" style="--c:${s.col};animation-delay:${k*60}ms" data-go="cNew" data-p='${J({svc:s.id})}'><div class="svc-img" style="background-image:url(${s.img})"></div><div class="svc-ov"></div><span class="svc-ic">${ic(s.i)}</span><b>${s.n}</b></button>`).join('')}</div>
 <div class="sec-h"><h3>كيف يشتغل التطبيق؟</h3></div>
 <div class="how">${[['edit','سجّل طلبك','الخدمة والملاحظة والصور'],['pin','حدد موقعك','على الخريطة بضغطة'],['chat','نتواصل معك','رسائل وتنبيهات'],['star','قيّم الزيارة','بعد ما يخلص الفني']].map(([i,t,s],k)=>`<div class="how-i"><span>${ic(i)}<em>${k+1}</em></span><b>${t}</b><small>${s}</small></div>`).join('')}</div>
 <div class="trust"><div><b data-count="4.8" data-dec="1">0</b><small>تقييم العملاء</small></div><div><b data-count="1295">0</b><small>زيارة مكتملة</small></div><div><b>45 د</b><small>متوسط الوصول</small></div></div>
 </div>${cNav('cHome')}`};
function activeCard(r){const st=ST[r.status],sv=svcOf(r.svc),t=techOf(r.tech);const k=st.step;
 return `<section class="live tap" data-go="cReq" data-p='${J({id:r.id})}'><div class="lv-top"><span class="lv-dot"></span><b>طلبك الحالي · <span class="ltr">#${r.no}</span></b>${r.unreadC?`<i class="nb">جديد</i>`:''}</div>
 <div class="lv-row"><span class="lv-ic" style="--c:${sv.col}">${ic(sv.i)}</span><div><b>${sv.n} · ${esc(r.issue)}</b><small>${st.t}${t?' · '+esc(t.n):''}</small></div></div>
 <div class="lv-track">${FLOW.map((s,i)=>`<i class="${i<=k?'on':''} ${i===k?'now':''}"></i>`).join('')}</div>
 <div class="lv-lbl"><span>استلام</span><span>تأكيد</span><span>بالطريق</span><span>صيانة</span><span>تم</span></div></section>`}

/* ---------- new request wizard ---------- */
function draft(p){if(!M.draft||p.fresh){const a=S.me.addr[0]||{district:'حي النرجس',lat:24.8251,lng:46.6584,detail:''};M.draft={svc:p.svc||null,issue:'',notes:'',photos:[],loc:{district:a.district,lat:a.lat,lng:a.lng,detail:a.detail},slot:'asap',name:S.me.name,phone:S.me.phone}}if(p.svc)M.draft.svc=p.svc;return M.draft}
V.cNew=(p)=>{const d=draft({...p,fresh:!p._init&&(p.svc!==undefined||!M.draft||M.draft.sent)});p._init=true;const step=p.step||1;
 const prog=`<div class="wz-prog">${['المشكلة','الموقع','الموعد'].map((t,i)=>`<div class="${i+1<=step?'on':''}"><i>${i+1<step?ic('check'):i+1}</i><span>${t}</span></div>`).join('<b></b>')}</div>`;
 let body='';
 if(step===1){const sv=d.svc?svcOf(d.svc):null;
  body=`<label class="lbl">نوع الخدمة</label><div class="svc-pick">${S.svcs.map(s=>`<button class="chip svcp ${d.svc===s.id?'on':''}" style="--c:${s.col}" data-svc="${s.id}">${ic(s.i)}${s.n}</button>`).join('')}</div>
  ${sv?`<label class="lbl">وش المشكلة؟</label><div class="chips">${sv.sub.map(x=>`<button class="chip ${d.issue===x?'on':''}" data-iss="${esc(x)}">${esc(x)}</button>`).join('')}<button class="chip ${d.issue&&!sv.sub.includes(d.issue)?'on':''}" data-iss="أخرى">أخرى</button></div>`:''}
  <label class="lbl">ملاحظاتك للفني</label><textarea class="in ta" id="notes" placeholder="مثال: المكيف في غرفة النوم ويطلع صوت قوي…">${esc(d.notes)}</textarea>
  <label class="lbl">صور العطل <small>(اختياري)</small></label><div class="photos">${d.photos.map((ph,i)=>`<div class="ph" style="background-image:url(${ph})"><button data-rm="${i}">${ic('x')}</button></div>`).join('')}<label class="ph add tap">${ic('cam')}<span>أضف صورة</span><input type="file" accept="image/*" id="pf" multiple hidden></label></div>`}
 if(step===2){body=`<div class="map-wrap"><div id="pickmap" class="map"></div><div class="map-pin">${ic('pin')}<i></i></div><button class="gps tap" id="gps">${ic('gps')}</button><div class="map-tip">حرّك الخريطة وحط الدبوس على بيتك</div></div>
  <div class="addr-card"><div class="ad-row">${ic('pin')}<div><b id="dist">${esc(d.loc.district)}</b><small id="coords" class="ltr">${d.loc.lat.toFixed(5)}, ${d.loc.lng.toFixed(5)}</small></div></div>
  ${S.me.addr.length?`<div class="chips sm">${S.me.addr.map(a=>`<button class="chip" data-addr="${a.id}">${ic('home')}${esc(a.label)}</button>`).join('')}</div>`:''}
  <label class="lbl">تفاصيل العنوان</label><input class="in" id="detail" value="${esc(d.loc.detail)}" placeholder="اسم الشارع، رقم الفيلا أو الشقة، علامة مميزة"></div>`}
 if(step===3){body=`<label class="lbl">متى يناسبك؟</label><div class="slots">${SLOTS.map(s=>`<button class="slot tap ${d.slot===s.id?'on':''}" data-slot="${s.id}">${ic(s.i)}<b>${s.t}</b><small>${s.s}</small></button>`).join('')}</div>
  <label class="lbl">بيانات التواصل</label><input class="in" id="nm" value="${esc(d.name)}" placeholder="الاسم"><div class="phone-in"><span class="cc">+966</span><input id="ph" inputmode="numeric" value="${esc(d.phone.replace(/^0/,''))}"></div>
  <div class="summary"><h4>ملخص الطلب</h4>
   <div><span>الخدمة</span><b>${esc(svcOf(d.svc).n)} · ${esc(d.issue)}</b></div>
   <div><span>الموقع</span><b>${esc(d.loc.district)}</b></div>
   <div><span>الصور</span><b>${d.photos.length?d.photos.length+' صورة':'بدون'}</b></div>
   <div><span>رسوم الكشف</span><b>${S.settings.fee} ر.س <small>تُخصم من قيمة الإصلاح</small></b></div></div>
  <div class="chan-note">${ic('send')} طلبك يوصل للشركة مباشرة على ${[S.settings.chDash?'<b>لوحة التحكم</b>':'',S.settings.chWa?'<b>واتساب</b>':''].filter(Boolean).join(' و')}</div>`}
 return `${topbar('طلب صيانة جديد')}${prog}<div class="pad wz">${body}</div>
  <div class="foot"><button class="btn pri big" id="nx">${step<3?'التالي':'إرسال الطلب'} ${ic(step<3?'chev':'send')}</button></div>`};
V.cNew.after=(p,el)=>{const d=M.draft,step=p.step||1;
 const nx=$('#nx',el);
 if(step===1){$$('[data-svc]',el).forEach(b=>b.onclick=()=>{d.notes=$('#notes',el).value;if(d.svc!==b.dataset.svc){d.svc=b.dataset.svc;d.issue=''}replace('cNew',{step:1})});
  $$('[data-iss]',el).forEach(b=>b.onclick=()=>{d.issue=b.dataset.iss;$$('[data-iss]',el).forEach(x=>x.classList.toggle('on',x===b))});
  $$('[data-rm]',el).forEach(b=>b.onclick=()=>{d.notes=$('#notes',el).value;d.photos.splice(+b.dataset.rm,1);replace('cNew',{step:1})});
  const pf=$('#pf',el);if(pf)pf.onchange=async()=>{d.notes=$('#notes',el).value;for(const f of [...pf.files].slice(0,4-d.photos.length)){try{d.photos.push(await shrink(f))}catch(e){}}replace('cNew',{step:1})};
  nx.onclick=()=>{d.notes=$('#notes',el).value.trim();if(!d.svc){toast('اختار نوع الخدمة');return}if(!d.issue){toast('اختار وش المشكلة');return}go('cNew',{step:2})}}
 if(step===2){const m=mkMap($('#pickmap',el),d.loc.lat,d.loc.lng,{zoom:15,pick:true});
  const upd=(lat,lng)=>{d.loc.lat=lat;d.loc.lng=lng;d.loc.district=nearestDistrict(lat,lng);$('#dist',el).textContent=d.loc.district;$('#coords',el).textContent=lat.toFixed(5)+', '+lng.toFixed(5)};
  if(m){m.on('movestart',()=>el.querySelector('.map-pin').classList.add('up'));m.on('moveend',()=>{el.querySelector('.map-pin').classList.remove('up');const c=m.getCenter();upd(c.lat,c.lng)})}
  $('#gps',el).onclick=()=>{if(!navigator.geolocation){toast('الموقع غير متاح في هذا الجهاز');return}toast('جاري تحديد موقعك…');navigator.geolocation.getCurrentPosition(ps=>{const {latitude:a,longitude:b}=ps.coords;if(m)m.setView([a,b],17);upd(a,b);toast('تم تحديد موقعك ✅')},()=>toast('ما قدرنا نوصل لموقعك، حرّك الخريطة يدوياً'),{timeout:8000})};
  $$('[data-addr]',el).forEach(b=>b.onclick=()=>{const a=S.me.addr.find(x=>x.id===b.dataset.addr);if(m)m.setView([a.lat,a.lng],17);upd(a.lat,a.lng);d.loc.district=a.district;$('#dist',el).textContent=a.district;$('#detail',el).value=a.detail});
  nx.onclick=()=>{d.loc.detail=$('#detail',el).value.trim();go('cNew',{step:3})};el._cleanup=()=>{d.loc.detail=($('#detail',el)||{}).value||d.loc.detail;if(m)m.remove()}}
 if(step===3){$$('[data-slot]',el).forEach(b=>b.onclick=()=>{d.slot=b.dataset.slot;$$('[data-slot]',el).forEach(x=>x.classList.toggle('on',x===b))});
  nx.onclick=()=>{d.name=$('#nm',el).value.trim();const ph=$('#ph',el).value.replace(/\D/g,'');if(!d.name){toast('اكتب الاسم');return}if(ph.length<9){toast('اكتب رقم جوال صحيح');return}d.phone='0'+ph.replace(/^0/,'');submitReq()}}
};
function shrink(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,720/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.72))};im.onerror=rej;im.src=fr.result};fr.onerror=rej;fr.readAsDataURL(file)})}

function submitReq(){const d=M.draft;const no=++S.seq;const now=Date.now();
 const r={id:'r'+no,no,svc:d.svc,issue:d.issue,notes:d.notes,photos:d.photos.slice(),name:d.name,phone:d.phone,loc:{...d.loc},slot:d.slot,created:now,status:'new',tl:[{s:'new',ts:now}],tech:null,msgs:[],rating:null,unreadA:true,unreadC:false,mine:d.phone===S.me.phone,
  via:[S.settings.chDash?'dash':null,S.settings.chWa?'wa':null].filter(Boolean)};
 if(r.mine){r.phone=S.me.phone}
 S.reqs.push(r);d.sent=true;save();
 const sh=sheet(`<div class="sending"><div class="snd-ring">${logoMark(54)}</div><h3>جاري إرسال طلبك…</h3>
  <div class="snd-list">${S.settings.chDash?`<div data-k="0">${ic('grid')}<span>لوحة تحكم الشركة</span><i></i></div>`:''}${S.settings.chWa?`<div data-k="1">${ic('wa')}<span>واتساب الشركة</span><i></i></div>`:''}<div data-k="2">${ic('bell')}<span>تنبيه لفريق العمليات</span><i></i></div></div></div>`,'tall');
 $$('.snd-list>div',sh).forEach((x,k)=>setTimeout(()=>x.classList.add('ok'),600+k*520));
 setTimeout(()=>{closeSheet();M.nav.c=[{v:'cHome',p:{}}];go('cSent',{id:r.id});confetti();ting()},2400);
 if(S.settings.autoAck)setTimeout(()=>{if(r.msgs.length)return;r.msgs.push({f:'a',t:`هلا ${r.name.split(' ')[0]} 👋 استلمنا طلبك رقم #${r.no} وبيتواصل معك فريقنا خلال دقائق لتأكيد الموعد.`,ts:Date.now(),auto:true});r.unreadC=true;save();notifyC('رسالة من '+S.settings.company,'استلمنا طلبك رقم #'+r.no,r.id)},9000)}

V.cSent=(p)=>{const r=S.reqs.find(x=>x.id===p.id);const sv=svcOf(r.svc);return `<div class="sent"><div class="sent-ok"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36"/><path d="M24 41l11 11 22-24"/></svg></div>
 <h1>وصلنا طلبك 🎉</h1><p>رقم الطلب <b class="ltr">#${r.no}</b> · ${esc(sv.n)}</p>
 <div class="via">${r.via.includes('dash')?`<div>${ic('grid')}<span>وصل على لوحة التحكم</span>${ic('check','ok')}</div>`:''}${r.via.includes('wa')?`<div>${ic('wa')}<span>وصل على واتساب الشركة</span>${ic('check','ok')}</div>`:''}</div>
 ${r.via.includes('wa')?`<div class="wa-prev"><div class="wa-h">${ic('wa')}<span>هكذا توصل الرسالة لواتساب الشركة</span></div><div class="wa-bub">${waText(r).replace(/\n/g,'<br>')}<em>${tFmt(r.created)} ✓✓</em></div></div>`:''}
 <div class="sent-act"><button class="btn pri big" data-reset="cReq" data-p='${J({id:r.id})}'>تابع طلبك ${ic('chev')}</button><button class="btn ghost" data-reset="cHome">الرئيسية</button></div>
 <p class="fine">جرّب الحين: افتح «لوحة الشركة» من الزر اللي فوق وشوف الطلب وصل</p></div>`};
function waText(r){const sv=svcOf(r.svc);const sl=SLOTS.find(s=>s.id===r.slot);return `🔧 *طلب صيانة جديد #${r.no}*\n👤 ${r.name}\n📞 ${phoneFmt(r.phone)}\n🛠 ${sv.n}: ${r.issue}\n📝 ${r.notes||'بدون ملاحظات'}\n📍 ${r.loc.district}${r.loc.detail?' - '+r.loc.detail:''}\n🗺 https://maps.google.com/?q=${r.loc.lat.toFixed(5)},${r.loc.lng.toFixed(5)}\n🕒 ${sl?sl.t+' ('+sl.s+')':''}${r.photos.length?'\n🖼 '+r.photos.length+' صورة مرفقة':''}`}

/* ---------- my requests ---------- */
V.cReqs=(p)=>{const tab=p.tab||'now';const all=myReqs();const list=all.filter(r=>tab==='now'?!['done','cancel'].includes(r.status):['done','cancel'].includes(r.status));
 return `<div class="cbody"><header class="hh sm"><h1>طلباتي</h1></header>
 <div class="seg"><button class="${tab==='now'?'on':''}" data-t="now">الحالية</button><button class="${tab==='old'?'on':''}" data-t="old">السابقة</button></div>
 <div class="rlist">${list.length?list.map((r,k)=>reqRow(r,k)).join(''):`<div class="empty">${ic('inbox')}<b>${tab==='now'?'ما عندك طلبات حالية':'ما فيه طلبات سابقة'}</b><button class="btn pri" data-go="cNew">سجّل طلب صيانة</button></div>`}</div></div>${cNav('cReqs')}`};
V.cReqs.after=(p,el)=>{$$('.seg button',el).forEach(b=>b.onclick=()=>replace('cReqs',{tab:b.dataset.t}))};
function reqRow(r,k=0){const sv=svcOf(r.svc);return `<button class="rrow tap" style="animation-delay:${k*50}ms" data-go="cReq" data-p='${J({id:r.id})}'><span class="rr-img" style="background-image:url(${sv.img})"><i style="--c:${sv.col}">${ic(sv.i)}</i></span>
 <div class="rr-m"><b>${esc(sv.n)} · ${esc(r.issue)}</b><small><span class="ltr">#${r.no}</span> · ${ago(r.created)}</small>${stBadge(r.status)}</div>${r.unreadC?'<i class="nb">جديد</i>':''}${r.status==='done'&&!r.rating?'<i class="nb amber">قيّم</i>':''}</button>`}

V.cReq=(p)=>{const r=S.reqs.find(x=>x.id===p.id);if(!r)return topbar('الطلب');const sv=svcOf(r.svc),t=techOf(r.tech),k=ST[r.status].step;
 const tl=FLOW.map((s,i)=>{const e=r.tl.find(x=>x.s===s);return `<div class="tl-i ${i<=k?'on':''} ${i===k?'now':''}"><span>${ic(ST[s].i)}</span><div><b>${ST[s].t}</b><small>${e?dFmt(e.ts)+' · '+tFmt(e.ts):'—'}</small></div></div>`}).join('');
 return `<div class="rq-hero" style="background-image:url(${sv.img})"><div class="rq-ov"></div><div class="top glass">${'<button class="ib tap" data-back>'+ic('back')+'</button>'}<h2>طلب <span class="ltr">#${r.no}</span></h2><div class="top-x"></div></div>
 <div class="rq-h"><span class="lv-ic" style="--c:${sv.col}">${ic(sv.i)}</span><div><h1>${esc(sv.n)}</h1><p>${esc(r.issue)}</p></div>${stBadge(r.status)}</div></div>
 <div class="pad rq">
 ${r.status==='cancel'?`<div class="note-bad">${ic('x')} تم إلغاء هذا الطلب</div>`:`<div class="card"><h4>حالة الطلب</h4><div class="tl">${tl}</div></div>`}
 ${t?`<div class="card tech"><div class="av">${esc(t.n.split(' ').map(x=>x[0]).join(''))}</div><div><b>${esc(t.n)}</b><small>فني ${esc(svcOf(t.sp).n)} · ★ ${t.r} · ${t.jobs} زيارة</small></div><a class="ib tap" href="tel:${esc(t.ph)}">${ic('phone')}</a></div>`:''}
 ${r.status==='done'?(r.rating?`<div class="card myrate"><h4>تقييمك للزيارة</h4><div class="stars-s">${stars(r.rating.s)}</div>${r.rating.tags.length?`<div class="chips sm">${r.rating.tags.map(x=>`<span class="chip on">${esc(x)}</span>`).join('')}</div>`:''}${r.rating.c?`<p>“${esc(r.rating.c)}”</p>`:''}</div>`:`<button class="rate-card tap" data-go="cRate" data-p='${J({id:r.id})}'><div class="rc-stars">★★★★★</div><div><b>قيّم الزيارة</b><span>رأيك يساعدنا نحسّن الخدمة</span></div>${ic('chev')}</button>`):''}
 <button class="card chat-cta tap" data-go="cChat" data-p='${J({id:r.id})}'>${ic('chat')}<div><b>مراسلة الشركة</b><small>${r.msgs.length?esc(r.msgs[r.msgs.length-1].t).slice(0,48)+'…':'اسألنا أي شي عن طلبك'}</small></div>${r.unreadC?'<i class="nb">جديد</i>':ic('chev')}</button>
 <div class="card"><h4>تفاصيل الطلب</h4><div class="kv"><span>الملاحظات</span><p>${esc(r.notes||'بدون ملاحظات')}</p></div>
 ${r.photos.length?`<div class="kv"><span>الصور</span><div class="photos sm">${r.photos.map(x=>`<div class="ph" style="background-image:url(${x})"></div>`).join('')}</div></div>`:''}
 <div class="kv"><span>الموعد</span><p>${(SLOTS.find(s=>s.id===r.slot)||SLOTS[0]).t} · ${(SLOTS.find(s=>s.id===r.slot)||SLOTS[0]).s}</p></div>
 <div class="kv"><span>الموقع</span><p>${esc(r.loc.district)}${r.loc.detail?' · '+esc(r.loc.detail):''}</p></div><div id="rmap" class="map mini"></div></div>
 ${['new','conf'].includes(r.status)?`<button class="btn danger-o" id="cancel">إلغاء الطلب</button>`:''}
 </div>`};
V.cReq.after=(p,el)=>{const r=S.reqs.find(x=>x.id===p.id);if(!r)return;if(r.unreadC){r.unreadC=false;save()}S.notifs.forEach(n=>{if(n.rid===r.id)n.read=true});
 const m=mkMap($('#rmap',el),r.loc.lat,r.loc.lng,{zoom:15,marker:true,static:true});el._cleanup=()=>m&&m.remove();
 const c=$('#cancel',el);if(c)c.onclick=()=>{const sh=sheet(`<div class="pad"><h3>متأكد تبي تلغي الطلب؟</h3><p class="muted">تقدر تسجّل طلب جديد بأي وقت.</p><div class="row2"><button class="btn danger" id="y">نعم، ألغِ الطلب</button><button class="btn ghost" id="n">لا</button></div></div>`);
  $('#n',sh).onclick=closeSheet;$('#y',sh).onclick=()=>{r.status='cancel';r.tl.push({s:'cancel',ts:Date.now()});r.unreadA=true;save();closeSheet();replace('cReq',{id:r.id});toast('تم إلغاء الطلب')}}};
const stars=n=>[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}">★</i>`).join('');

/* ---------- chat ---------- */
function chatHtml(r,side){return r.msgs.map(m=>`<div class="msg ${m.f===side?'me':'them'}"><p>${esc(m.t)}</p><em>${tFmt(m.ts)}${m.f===side?' ✓✓':''}</em></div>`).join('')}
V.cChat=(p)=>{const r=S.reqs.find(x=>x.id===p.id);return `<div class="chat-scr">${topbar(`<span class="ch-t">${logoMark(30)}<span><b>${esc(S.settings.company)}</b><small>طلب <span class="ltr">#${r.no}</span> · نرد عادة خلال دقائق</small></span></span>`)}
 <div class="msgs" id="msgs"><div class="day">${esc(svcOf(r.svc).n)} · ${esc(r.issue)}</div>${chatHtml(r,'c')}</div>
 <div class="quick">${['متى يوصل الفني؟','أبي أغيّر الموعد','عندي صور إضافية'].map(q=>`<button class="chip" data-q="${q}">${q}</button>`).join('')}</div>
 <div class="composer"><input id="mi" placeholder="اكتب رسالتك…"><button class="send tap" id="ms">${ic('send')}</button></div></div>`};
V.cChat.after=(p,el)=>{const r=S.reqs.find(x=>x.id===p.id);r.unreadC=false;save();const box=$('#msgs',el);box.scrollTop=1e5;
 const send=t=>{t=t.trim();if(!t)return;r.msgs.push({f:'c',t,ts:Date.now()});r.unreadA=true;save();box.innerHTML=`<div class="day">${esc(svcOf(r.svc).n)} · ${esc(r.issue)}</div>`+chatHtml(r,'c');box.scrollTop=1e5;$('#mi',el).value='';
  clearTimeout(M.flags.rep);M.flags.rep=setTimeout(()=>{if(M.mode!=='c'||cur().v!=='cChat')return;const ty=document.createElement('div');ty.className='msg them typing';ty.innerHTML='<p><i></i><i></i><i></i></p>';box.appendChild(ty);box.scrollTop=1e5;
   setTimeout(()=>{ty.remove();const rep=autoReply(t,r);r.msgs.push({f:'a',t:rep,ts:Date.now()});save();box.innerHTML=`<div class="day">${esc(svcOf(r.svc).n)} · ${esc(r.issue)}</div>`+chatHtml(r,'c');box.scrollTop=1e5;ting()},1500)},1200)};
 $('#ms',el).onclick=()=>send($('#mi',el).value);$('#mi',el).onkeydown=e=>{if(e.key==='Enter')send(e.target.value)};$$('[data-q]',el).forEach(b=>b.onclick=()=>send(b.dataset.q))};
function autoReply(t,r){const tn=techOf(r.tech);if(/متى|يوصل|وين/.test(t))return tn?`الفني ${tn.n} بيكون عندك خلال 20 دقيقة تقريباً إن شاء الله 🚗`:'بنأكد لك الموعد واسم الفني خلال دقائق 🙏';if(/موعد|أغير|اغير/.test(t))return 'أكيد، وش الوقت اللي يناسبك؟ وبنعدل الموعد لك.';if(/صور/.test(t))return 'تمام، أرسلها هنا أو مع الفني وقت الزيارة 👍';return 'وصلت رسالتك، فريق خدمة العملاء بيرد عليك الحين 🙏'}

/* ---------- rating ---------- */
V.cRate=(p)=>{const r=S.reqs.find(x=>x.id===p.id);const t=techOf(r.tech);M.rate={s:0,tags:[]};return `${topbar('تقييم الزيارة')}<div class="pad rate">
 <div class="rt-av">${t?esc(t.n.split(' ').map(x=>x[0]).join('')):ic('user')}</div><h2>كيف كانت زيارة ${t?esc(t.n):'الفني'}؟</h2><p class="muted">${esc(svcOf(r.svc).n)} · طلب <span class="ltr">#${r.no}</span></p>
 <div class="big-stars">${[1,2,3,4,5].map(i=>`<button data-s="${i}">★</button>`).join('')}</div><p class="rt-word" id="rw">اضغط على النجوم</p>
 <div class="chips c" id="tags">${RTAGS.map(x=>`<button class="chip" data-tag="${x}">${x}</button>`).join('')}</div>
 <textarea class="in ta" id="rc" placeholder="اكتب ملاحظتك (اختياري)"></textarea></div>
 <div class="foot"><button class="btn pri big" id="rs" disabled>إرسال التقييم</button></div>`};
V.cRate.after=(p,el)=>{const r=S.reqs.find(x=>x.id===p.id);const W=['','سيئة 😞','مقبولة 😐','جيدة 🙂','ممتازة 😀','رهيبة 🤩'];
 $$('[data-s]',el).forEach(b=>b.onclick=()=>{M.rate.s=+b.dataset.s;$$('[data-s]',el).forEach((x,i)=>{x.classList.toggle('on',i<M.rate.s);x.style.transitionDelay=i*50+'ms'});$('#rw',el).textContent=W[M.rate.s];$('#rs',el).disabled=false});
 $$('[data-tag]',el).forEach(b=>b.onclick=()=>{b.classList.toggle('on');const t=b.dataset.tag;M.rate.tags=M.rate.tags.includes(t)?M.rate.tags.filter(x=>x!==t):[...M.rate.tags,t]});
 $('#rs',el).onclick=()=>{r.rating={s:M.rate.s,tags:M.rate.tags,c:$('#rc',el).value.trim(),ts:Date.now()};r.unreadA=true;save();confetti();ting();
  const sh=sheet(`<div class="pad c thanks"><div class="big">🙏</div><h3>شكراً على تقييمك!</h3><p class="muted">وصل تقييمك للشركة، وبيساعدنا نخدمك أحسن.</p><button class="btn pri big" id="ok">تم</button></div>`);$('#ok',sh).onclick=()=>{closeSheet();back()}}};

/* ---------- notifications / profile ---------- */
V.cNotifs=()=>`<div class="cbody"><header class="hh sm"><h1>التنبيهات</h1></header><div class="nlist">${S.notifs.length?S.notifs.map((n,k)=>`<button class="nrow tap ${n.read?'':'unread'}" style="animation-delay:${k*40}ms" ${n.rid?`data-go="cReq" data-p='${J({id:n.rid})}'`:''}><span class="n-ic">${logoMark(36)}</span><div><b>${esc(n.title)}</b><p>${esc(n.body)}</p><small>${ago(n.ts)}</small></div></button>`).join(''):`<div class="empty">${ic('bell')}<b>ما فيه تنبيهات</b></div>`}</div></div>${cNav('cNotifs')}`;
V.cNotifs.after=()=>{setTimeout(()=>{S.notifs.forEach(n=>n.read=true);save();updBadges()},1500)};
V.cMe=()=>`<div class="cbody"><header class="hh sm"><h1>حسابي</h1></header>
 <div class="me-card"><div class="av big">${esc(S.me.name.split(' ').map(x=>x[0]).slice(0,2).join(''))}</div><div><b>${esc(S.me.name)}</b><small class="ltr">${phoneFmt(S.me.phone)}</small></div></div>
 <div class="card"><h4>عناويني</h4>${S.me.addr.map(a=>`<div class="addr-row">${ic('home')}<div><b>${esc(a.label)} · ${esc(a.district)}</b><small>${esc(a.detail)}</small></div></div>`).join('')}<button class="btn ghost sm" id="addA">${ic('plus')} عنوان جديد</button></div>
 <div class="card menu">${[['list','طلباتي','cReqs'],['bell','التنبيهات','cNotifs'],['chat','تواصل معنا','cNew']].map(([i,t,v])=>`<button class="mrow tap" data-reset="${v}">${ic(i)}<span>${t}</span>${ic('chev')}</button>`).join('')}
 <button class="mrow tap" id="lo">${ic('logout')}<span>تسجيل الخروج</span></button></div>
 <p class="fine c">${esc(S.settings.company)} · نسخة تجريبية 1.0</p></div>${cNav('cMe')}`;
V.cMe.after=(p,el)=>{$('#lo',el).onclick=()=>{S.me.logged=false;save();reset('cLogin')};$('#addA',el).onclick=()=>{const sh=sheet(`<div class="pad"><h3>عنوان جديد</h3><label class="lbl">اسم العنوان</label><input class="in" id="al" placeholder="مثال: الاستراحة، بيت الأهل"><label class="lbl">الحي</label><select class="in" id="ad">${DISTRICTS.map(d=>`<option>${d.n}</option>`).join('')}</select><label class="lbl">التفاصيل</label><input class="in" id="adt" placeholder="الشارع ورقم المبنى"><button class="btn pri big" id="as">حفظ</button></div>`);
 $('#as',sh).onclick=()=>{const dn=$('#ad',sh).value,d=DISTRICTS.find(x=>x.n===dn);S.me.addr.push({id:uid(),label:$('#al',sh).value.trim()||'عنوان',district:dn,lat:d.lat,lng:d.lng,detail:$('#adt',sh).value.trim()});save();closeSheet();replace('cMe');toast('تم حفظ العنوان')}}};

/* ---------- maps ---------- */
function mkMap(node,lat,lng,o={}){if(!node||!window.L)return null;try{
 const m=L.map(node,{zoomControl:false,attributionControl:false,dragging:!o.static,scrollWheelZoom:!o.static,doubleClickZoom:!o.static,touchZoom:!o.static,boxZoom:false,keyboard:false}).setView([lat,lng],o.zoom||15);
 L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:19}).addTo(m);
 if(o.marker)L.marker([lat,lng],{icon:L.divIcon({className:'mk',html:`<div class="mk-pin">${ic('pin')}</div>`,iconSize:[40,48],iconAnchor:[20,46]})}).addTo(m);
 setTimeout(()=>m.invalidateSize(),250);return m}catch(e){return null}}
