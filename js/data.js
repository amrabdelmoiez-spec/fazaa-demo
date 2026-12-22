/* Fazaa demo — seed data */
const DISTRICTS=[
 {n:'حي النرجس',lat:24.8265,lng:46.6560},{n:'حي الملقا',lat:24.8070,lng:46.6110},{n:'حي الياسمين',lat:24.8230,lng:46.6420},
 {n:'حي العليا',lat:24.6950,lng:46.6850},{n:'حي الروضة',lat:24.7350,lng:46.7660},{n:'حي السليمانية',lat:24.7020,lng:46.7020},
 {n:'حي قرطبة',lat:24.8000,lng:46.7400},{n:'حي الصحافة',lat:24.8000,lng:46.6400},{n:'حي النخيل',lat:24.7600,lng:46.6300},
 {n:'حي حطين',lat:24.7650,lng:46.5950},{n:'حي الربوة',lat:24.6900,lng:46.7600},{n:'حي العقيق',lat:24.7750,lng:46.6250}
];
function nearestDistrict(lat,lng){let b=null,bd=1e9;DISTRICTS.forEach(d=>{const x=(d.lat-lat)**2+(d.lng-lng)**2;if(x<bd){bd=x;b=d}});return bd<0.004?b.n:'موقع محدد على الخريطة'}
const SLOTS=[{id:'asap',t:'أقرب وقت',s:'طارئ خلال ساعتين',i:'bolt'},{id:'m',t:'صباحاً',s:'9 ص - 12 م',i:'spark'},{id:'a',t:'بعد الظهر',s:'1 م - 5 م',i:'clock'},{id:'e',t:'مساءً',s:'6 م - 10 م',i:'moon'}];
const RTAGS=['الفني محترم','وصل في الوقت','شغل نظيف','حل المشكلة','سعر مناسب','يحتاج تحسين'];

function seed(){
 const now=Date.now();
 S={v:1,
  me:{name:'عبدالله السبيعي',phone:'0507788123',logged:false,onb:false,addr:[{id:'a1',label:'البيت',district:'حي النرجس',lat:24.8251,lng:46.6584,detail:'شارع الأمير سعود، فيلا 14'}]},
  admin:{logged:false,name:'مدير العمليات'},
  settings:{company:'فزعة للصيانة',wa:'966500000000',chWa:true,chDash:true,fee:50,mute:false,autoAck:true},
  svcs:[
   {id:'ac',n:'تكييف',i:'snow',img:'img/ac.jpg',col:'#2f7cf6',sub:['المكيف لا يبرد','تسريب مياه','صوت مزعج','غسيل وتنظيف','تركيب مكيف جديد','تعبئة فريون']},
   {id:'pl',n:'سباكة',i:'drop',img:'img/plumb.jpg',col:'#12a5c2',sub:['تسريب مياه','انسداد مجاري','السخان لا يعمل','تركيب أدوات صحية','ضعف ضغط المياه']},
   {id:'el',n:'كهرباء',i:'bolt',img:'img/elec.jpg',col:'#f5a300',sub:['انقطاع الكهرباء','القاطع يفصل','فيش أو مفاتيح','تركيب إنارة','التماس كهربائي']},
   {id:'ap',n:'أجهزة منزلية',i:'washer',img:'img/appl.jpg',col:'#7c5cff',sub:['الغسالة','الثلاجة','الفرن','النشافة','غسالة الصحون']},
   {id:'pa',n:'دهانات',i:'brush',img:'img/paint.jpg',col:'#ff5a1f',sub:['غرفة واحدة','شقة كاملة','ترميم شقوق','ورق جدران']},
   {id:'ca',n:'نجارة',i:'hammer',img:'img/hero.jpg',col:'#a1662f',sub:['أبواب','دواليب','تركيب أثاث','أقفال']}
  ],
  techs:[
   {id:'t1',n:'أحمد سمير',sp:'ac',r:4.9,jobs:312,ph:'0551002001'},
   {id:'t2',n:'محمد رفيق',sp:'pl',r:4.8,jobs:254,ph:'0551002002'},
   {id:'t3',n:'عمران خان',sp:'el',r:4.7,jobs:198,ph:'0551002003'},
   {id:'t4',n:'ياسر علي',sp:'ap',r:4.8,jobs:221,ph:'0551002004'},
   {id:'t5',n:'سعيد منصور',sp:'pa',r:4.6,jobs:143,ph:'0551002005'},
   {id:'t6',n:'حسن جمال',sp:'ca',r:4.7,jobs:167,ph:'0551002006'}
  ],
  reqs:[],notifs:[],seq:1040};
 const mk=(o)=>{const no=++S.seq;const d=DISTRICTS.find(x=>x.n===o.d)||DISTRICTS[0];
  const r={id:'r'+no,no,svc:o.svc,issue:o.issue,notes:o.notes||'',photos:o.photos||[],name:o.name,phone:o.phone,
   loc:{district:d.n,lat:d.lat+(o.dl||0.0012),lng:d.lng+(o.dg||-0.0015),detail:o.detail||''},slot:o.slot||'m',created:now-o.ago,
   status:o.st,tl:[],tech:o.tech||null,msgs:o.msgs||[],rating:o.rating||null,unreadA:!!o.unA,unreadC:!!o.unC,via:o.via||['dash','wa']};
  const steps=FLOW.slice(0,FLOW.indexOf(o.st)+1);if(o.st==='cancel')steps.splice(1,9,'cancel');
  steps.forEach((s,i)=>r.tl.push({s,ts:r.created+i*(o.gap||40*60e3)}));
  r.msgs.forEach((m,i)=>{if(!m.ts)m.ts=r.created+(i+1)*7*60e3});
  S.reqs.push(r);return r};
 // other customers (dashboard)
 mk({svc:'ac',issue:'المكيف لا يبرد',notes:'مكيف سبليت في المجلس، شغال بس الهواء حار. الوحدة الخارجية فوق السطح.',name:'محمد القحطاني',phone:'0533401122',d:'حي الملقا',st:'done',ago:6*D,tech:'t1',detail:'فيلا 7، بجوار مسجد الملقا',rating:{s:5,tags:['الفني محترم','وصل في الوقت','حل المشكلة'],c:'شغل ممتاز والفني شرح لي المشكلة. شكراً لكم',ts:now-6*D+5*H}});
 mk({svc:'pl',issue:'تسريب مياه',notes:'تسريب تحت مغسلة المطبخ والخشب بدأ يتلف.',name:'سارة العتيبي',phone:'0544719033',d:'حي الياسمين',st:'done',ago:5*D,tech:'t2',rating:{s:4,tags:['شغل نظيف','حل المشكلة'],c:'تأخر نص ساعة بس الشغل ممتاز',ts:now-5*D+6*H}});
 mk({svc:'el',issue:'القاطع يفصل',notes:'القاطع الرئيسي يفصل كل ما نشغل الفرن والمكيف مع بعض.',name:'فهد الدوسري',phone:'0569920114',d:'حي قرطبة',st:'done',ago:4*D,tech:'t3',rating:{s:5,tags:['وصل في الوقت','سعر مناسب'],c:'',ts:now-4*D+3*H}});
 mk({svc:'ap',issue:'الغسالة',notes:'الغسالة ما تصرف المويه، نوعها LG فوق أوتوماتيك.',name:'نورة الشمري',phone:'0551873320',d:'حي الصحافة',st:'done',ago:3*D,tech:'t4',rating:{s:5,tags:['الفني محترم','شغل نظيف'],c:'الله يعطيكم العافية',ts:now-3*D+4*H}});
 mk({svc:'pa',issue:'غرفة واحدة',notes:'غرفة نوم أطفال، تقريباً 4×4، نبي لون فاتح.',name:'خالد الحربي',phone:'0507230991',d:'حي العليا',st:'done',ago:2*D,tech:'t5',rating:{s:3,tags:['يحتاج تحسين'],c:'فيه بقع بسيطة بالسقف',ts:now-2*D+8*H}});
 mk({svc:'ac',issue:'غسيل وتنظيف',notes:'3 مكيفات سبليت نبي غسيل كامل قبل الصيف.',name:'ريم الزهراني',phone:'0538812207',d:'حي حطين',st:'work',ago:5*H,tech:'t1',gap:70*60e3});
 mk({svc:'ca',issue:'أبواب',notes:'باب الحمام ما يتسكر زين ومفصلته طايحة.',name:'تركي المطيري',phone:'0542290018',d:'حي الروضة',st:'conf',ago:3*H,tech:'t6'});
 mk({svc:'el',issue:'تركيب إنارة',notes:'',name:'منيرة القحطاني',phone:'0566012345',d:'حي الربوة',st:'cancel',ago:26*H});
 // my requests (customer app)
 const me=S.me;
 mk({svc:'ac',issue:'تسريب مياه',notes:'المكيف في غرفة النوم ينقط مويه على الجدار.',name:me.name,phone:me.phone,d:'حي النرجس',detail:me.addr[0].detail,st:'done',ago:2*D+3*H,tech:'t1',dl:-0.0014,dg:0.0024,
  msgs:[{f:'a',t:'هلا أستاذ عبدالله، استلمنا طلبك وبنرسل لك فني التكييف بكرة الصبح إن شاء الله.'},{f:'c',t:'تمام، أنا موجود من الساعة 9'},{f:'a',t:'الفني أحمد سمير بيكون عندك 9:30 ✅'}]});
 mk({svc:'pl',issue:'السخان لا يعمل',notes:'سخان الحمام الرئيسي ما يسخن من أمس. الحمام في الدور الثاني.',name:me.name,phone:me.phone,d:'حي النرجس',detail:me.addr[0].detail,st:'way',ago:80*60e3,tech:'t2',gap:20*60e3,dl:-0.0014,dg:0.0024,
  msgs:[{f:'a',t:'السلام عليكم، تم تأكيد طلبك وتعيين الفني محمد رفيق.'},{f:'c',t:'وعليكم السلام، متى يوصل تقريباً؟'},{f:'a',t:'الفني في الطريق لك الحين، تقريباً 20 دقيقة 🚗'}],unC:true});
 // two fresh requests for the dashboard
 mk({svc:'ap',issue:'الثلاجة',notes:'الثلاجة تبرد بس الفريزر ما يجمد، وتطلع صوت عالي بالليل.',name:'بندر العنزي',phone:'0559012783',d:'حي النخيل',st:'new',ago:24*60e3,unA:true,photos:['img/appl.jpg']});
 mk({svc:'pl',issue:'انسداد مجاري',notes:'انسداد في مغسلة المطبخ والمويه ترجع.',name:'هيفاء الغامدي',phone:'0541188392',d:'حي السليمانية',st:'new',ago:9*60e3,unA:true,slot:'asap'});
 S.notifs=[
  {id:uid(),title:'الفني في الطريق 🚗',body:'محمد رفيق متجه لك الحين، طلب رقم #'+(S.seq-2),rid:'r'+(S.seq-2),ts:now-20*60e3,read:false},
  {id:uid(),title:'قيّم زيارتك ⭐',body:'كيف كانت زيارة فني التكييف؟ رأيك يهمنا',rid:'r'+(S.seq-3),ts:now-2*D,read:true},
  {id:uid(),title:'تمت الصيانة ✅',body:'تم إغلاق طلب التكييف رقم #'+(S.seq-3),rid:'r'+(S.seq-3),ts:now-2*D,read:true}
 ];
}
