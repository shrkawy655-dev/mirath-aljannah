(function(){try{
if(window.__mPatch14)return;window.__mPatch14=1;
function g(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function s(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function ar(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
var st=el('style');st.textContent=
'#m14-back{position:fixed;bottom:92px;left:12px;z-index:10003;background:linear-gradient(145deg,#0e6b4f,#06231a);color:#ffe9a8;border:2px solid #b98a2f;border-radius:999px;padding:10px 18px;font-size:16px;font-weight:900;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35);font-family:sans-serif}'+
'#m14-back:active{transform:scale(.96)}'+
'.m14-row{display:flex;gap:8px;margin-top:10px}.m14-row button{flex:1}'+
'.m14-check{display:flex;gap:10px;align-items:flex-start;background:rgba(14,107,79,.07);border:1px solid rgba(185,138,47,.35);border-radius:14px;padding:12px;margin-top:10px;font-weight:700;line-height:1.8}'+
'.m14-check input{width:24px;height:24px;flex-shrink:0;accent-color:#0e6b4f}'+
'.m14-alarm{display:flex;gap:8px;align-items:center;border:1px solid rgba(185,138,47,.35);border-radius:14px;padding:10px 12px;margin-top:8px;font-weight:800}'+
'.m14-alarm span{flex:1}.m14-alarm button{background:#b3261e;color:#fff;border:0;border-radius:10px;padding:8px 14px;font-weight:900;cursor:pointer}';
document.head.appendChild(st);
/* ---------- زرار الرجوع ---------- */
function closeTop(){
 var sels=['.m13-overlay','.m12-overlay','.m11-overlay','.m10-overlay','.miro-overlay','.m78-sheet','.m5-banner'];
 for(var i=0;i<sels.length;i++){
  var els=document.querySelectorAll(sels[i]);
  if(els.length){els[els.length-1].remove();return true;}
 }
 return false;
}
function goBack(){
 if(closeTop())return;
 var btns=document.querySelectorAll('button');
 for(var i=0;i<btns.length;i++){
  var t=(btns[i].textContent||'').trim();
  if(t==='الرئيسية'||t==='🏠 الرئيسية'||t==='🏠'){btns[i].click();break;}
 }
 window.scrollTo({top:0,behavior:'smooth'});
 var sc=document.querySelectorAll('div');
 for(var j=0;j<sc.length;j++){if(sc[j].scrollTop>0)sc[j].scrollTo({top:0,behavior:'smooth'});}
}
function ensureBack(){
 if(document.getElementById('m14-back'))return;
 var b=el('button',null,'⬅ رجوع');b.id='m14-back';
 b.onclick=function(e){e.preventDefault();goBack();};
 document.body.appendChild(b);
}
ensureBack();setInterval(ensureBack,1500);
function trapBack(){
 try{history.pushState({m14:1},'',location.href);}catch(e){
  try{if(location.hash!=='#m14')location.hash='m14';}catch(e2){}
 }
}
trapBack();
window.addEventListener('popstate',function(){goBack();trapBack();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')goBack();});
/* ---------- المنبهات ---------- */
function hijriDay(date){
 try{
  var str=new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{day:'numeric'}).format(date);
  var digits=str.replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);}).replace(/[^0-9]/g,'');
  return parseInt(digits,10)||0;
 }catch(e){return 0;}
}
function extraEvents14(base){
 var out=[],cfg=g('mirath6_extra',{duha:true,qiyam:true,kahf:true,white:true}),now=Date.now();
 function add(id,at,title,text){if(at>now+5000)out.push({id:id,at:at,title:title,text:text,sound:''});}
 base.forEach(function(ev){
  if(ev.id&&ev.id.indexOf('adhan-')===0&&ev.id.indexOf('-fajr')>0){
   var key=ev.id.slice(6,-5);
   if(cfg.duha)add('duha-'+key,ev.at+100*60000,'☀️ صلاة الضحى','وقت صلاة الضحى، ركعتين تجزئ عن صدقات يومك كلها');
   if(cfg.qiyam)add('qiyam-'+key,ev.at-60*60000,'🌙 قيام الليل','قوم صل ولو ركعتين، ربنا ينزل في الثلث الأخير من الليل');
  }
 });
 for(var offset=0;offset<14;offset++){
  var d=new Date();d.setDate(d.getDate()+offset);
  var key2=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
  if(cfg.kahf&&d.getDay()===5)add('kahf-'+key2,new Date(d.getFullYear(),d.getMonth(),d.getDate(),9,0).getTime(),'📖 سورة الكهف','النهاردة الجمعة، اقرأ سورة الكهف نور ما بين الجمعتين');
  if(cfg.white){
   var hd=hijriDay(d);
   if(hd===12)add('white-eve-'+key2,new Date(d.getFullYear(),d.getMonth(),d.getDate(),20,0).getTime(),'🌕 بكرة الأيام البيض','بكرة ١٣ من الشهر الهجري، صيام الأيام البيض سنة عن النبي ﷺ');
   if(hd>=13&&hd<=15)add('white-'+key2,new Date(d.getFullYear(),d.getMonth(),d.getDate(),7,0).getTime(),'🌕 النهاردة من الأيام البيض','تقبل الله صيامك، وما تنساش الدعاء وانت صايم');
  }
 }
 return out;
}
function customEvents14(){
 var alarms=g('mirath14_alarms',[]),out=[],now=Date.now();
 alarms.forEach(function(a,idx){
  var parts=String(a.time||'').split(':');if(parts.length<2)return;
  for(var offset=0;offset<14;offset++){
   var d=new Date();d.setDate(d.getDate()+offset);
   d.setHours(parseInt(parts[0],10)||0,parseInt(parts[1],10)||0,0,0);
   if(d.getTime()>now+5000)out.push({id:'custom14-'+idx+'-'+offset,at:d.getTime(),title:'⏰ '+(a.label||'منبه'),text:a.label||'منبه ميراث الجنة',sound:''});
  }
 });
 return out;
}
function allEvents14(){
 var base=[];
 try{
  if(window.__mirath10&&window.__mirath10.buildEvents)base=window.__mirath10.buildEvents(14,Date.now()+5000)||[];
 }catch(e){}
 var events=base.concat(extraEvents14(base)).concat(customEvents14());
 events.sort(function(a,b){return a.at-b.at;});
 return events;
}
function scheduleAll14(testInSec){
 var events=allEvents14();
 if(testInSec)events.push({id:'test14-'+Date.now(),at:Date.now()+testInSec*1000,title:'🔔 تنبيه تجريبي من ميراث الجنة',text:'كده المنبهات شغالة عندك والتطبيق مقفول، الأذان هيوصلك في وقته.',sound:''});
 events.sort(function(a,b){return a.at-b.at;});
 var ok=false;
 try{
  if(window.MirathNative&&window.MirathNative.schedule){window.MirathNative.schedule(JSON.stringify(events));ok=true;}
 }catch(e){}
 s('mirath14_last_schedule',{at:Date.now(),count:events.length,ok:ok});
 return {events:events,ok:ok};
}
setTimeout(function(){scheduleAll14(0);},4000);
setTimeout(function(){scheduleAll14(0);},15000);
var lastVis=0;
document.addEventListener('visibilitychange',function(){
 if(document.visibilityState==='visible'&&Date.now()-lastVis>60000){lastVis=Date.now();scheduleAll14(0);}
});
function fmtTime14(ts){
 try{return new Date(ts).toLocaleString('ar-EG',{weekday:'long',hour:'numeric',minute:'2-digit'});}
 catch(e){return new Date(ts).toString();}
}
function overlay14(title){
 var old=document.querySelector('.m14-overlay');if(old)old.remove();
 var ov=el('div','miro-overlay m14-overlay'),panel=el('div','miro-panel'),head=el('div','miro-panel-head');
 head.appendChild(el('div','miro-panel-title',title));
 var close=el('button','miro-close','✕');close.onclick=function(){ov.remove();};head.appendChild(close);
 panel.appendChild(head);var body=el('div');panel.appendChild(body);ov.appendChild(panel);
 ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});
 document.body.appendChild(ov);return body;
}
function openAlarms14(){
 var body=overlay14('⏰ المنبهات والإشعارات');
 var diag=el('div','mirath8-note','');body.appendChild(diag);
 function refreshDiag(){
  var events=allEvents14();
  var native=!!(window.MirathNative&&window.MirathNative.schedule);
  var next=events.length?events[0]:null;
  diag.textContent=(native?'✅ النسخة دي تطبيق مثبت، المنبهات بتتظبط على الموبايل نفسه. ':'⚠️ النسخة دي مش تطبيق مثبت، المنبهات هتشتغل والتطبيق مفتوح بس. ')
   +'عدد المنبهات الجاهزة: '+ar(events.length)+' منبه (الأذان والتنبيهات لحد ١٤ يوم قدام).'
   +(next?' أقرب منبه: '+next.title+' — '+fmtTime14(next.at)+'.':' لسه مفيش منبهات جاهزة، اتأكد إن المدينة متظبطة في المواقيت.');
 }
 refreshDiag();
 var row1=el('div','m14-row');
 var permBtn=el('button','miro-row-btn','١) اسمح بالإشعارات');
 permBtn.onclick=function(){
  try{if(window.MirathNative&&window.MirathNative.requestNotifications)window.MirathNative.requestNotifications();}catch(e){}
  try{if(typeof Notification!=='undefined'&&Notification.permission==='default')Notification.requestPermission();}catch(e){}
  diag.textContent='لو ظهرلك طلب سماح بالإشعارات دوس سماح، وبعدين دوس زرار ٢.';
 };
 var setBtn=el('button','miro-row-btn','٢) ظبط المنبهات دلوقتي');
 setBtn.onclick=function(){
  var r=scheduleAll14(0);
  diag.textContent=r.ok?'✅ اتظبطت '+ar(r.events.length)+' منبه على الموبايل. أقرب منبه: '+(r.events[0]?r.events[0].title+' — '+fmtTime14(r.events[0].at):'—')
   :'⚠️ النسخة دي مفيهاش منبهات موبايل، افتح التطبيق المثبت نفسه.';
 };
 row1.appendChild(permBtn);row1.appendChild(setBtn);body.appendChild(row1);
 var testBtn=el('button','miro-row-btn','٣) ابعت تنبيه تجريبي بعد ١٥ ثانية');
 testBtn.style.width='100%';testBtn.style.marginTop='10px';
 testBtn.onclick=function(){
  var r=scheduleAll14(15);
  diag.textContent=r.ok?'🔔 اتبعت. اقفل التطبيق خالص دلوقتي واستنى ١٥ ثانية، هيوصلك التنبيه وانت قافله. لو موصلش، اعمل خطوات إعدادات الموبايل اللي تحت.'
   :'⚠️ التنبيه التجريبي محتاج التطبيق المثبت.';
 };
 body.appendChild(testBtn);
 body.appendChild(el('div','mirath8-note','خطوات إعدادات الموبايل، تتعمل مرة واحدة بس. علّم على اللي عملته:'));
 var checks=g('mirath14_checks',{});
 [['notif','إعدادات الموبايل ← التطبيقات ← ميراث الجنة ← الإشعارات ← سماح'],
  ['alarm','نفس المكان ← المنبهات والتذكيرات ← سماح (لو موجودة)'],
  ['battery','نفس المكان ← البطارية ← بدون قيود، عشان الموبايل ما يقفلش المنبهات'],
  ['lock','اقفل التطبيق من الشاشات المفتوحة وجرب التنبيه التجريبي تاني']
 ].forEach(function(item){
  var lab=el('label','m14-check');
  var cb=document.createElement('input');cb.type='checkbox';cb.checked=!!checks[item[0]];
  cb.onchange=function(){checks[item[0]]=cb.checked;s('mirath14_checks',checks);};
  lab.appendChild(cb);lab.appendChild(el('span',null,item[1]));
  body.appendChild(lab);
 });
 body.appendChild(el('div','mirath8-note','منبهك الخاص، بيكرر كل يوم:'));
 var timeIn=el('input','mirath8-input');timeIn.type='time';body.appendChild(timeIn);
 var labelIn=el('input','mirath8-input');labelIn.type='text';labelIn.placeholder='اسم المنبه، زي: أذكار الصباح';body.appendChild(labelIn);
 var addBtn=el('button','miro-row-btn','➕ ضيف المنبه');
 addBtn.style.width='100%';addBtn.style.marginTop='10px';
 var list=el('div');body.appendChild(addBtn);body.appendChild(list);
 function renderAlarms(){
  list.innerHTML='';
  var alarms=g('mirath14_alarms',[]);
  if(!alarms.length){list.appendChild(el('div','mirath8-note','لسه ما ضفتش منبهات خاصة.'));return;}
  alarms.forEach(function(a,idx){
   var row=el('div','m14-alarm');
   row.appendChild(el('span',null,'⏰ '+ar(a.time)+' — '+(a.label||'منبه')));
   var del=el('button',null,'امسح');
   del.onclick=function(){
    var arr=g('mirath14_alarms',[]);arr.splice(idx,1);s('mirath14_alarms',arr);
    scheduleAll14(0);renderAlarms();refreshDiag();
   };
   row.appendChild(del);list.appendChild(row);
  });
 }
 addBtn.onclick=function(){
  if(!timeIn.value){diag.textContent='اختار وقت المنبه الأول.';return;}
  var arr=g('mirath14_alarms',[]);
  arr.push({time:timeIn.value,label:labelIn.value.trim()||'منبه'});
  s('mirath14_alarms',arr);labelIn.value='';
  scheduleAll14(0);renderAlarms();refreshDiag();
  diag.textContent='✅ اتضاف المنبه واتظبط على الموبايل، هيكرر كل يوم في نفس الوقت.';
 };
 renderAlarms();
}
document.addEventListener('click',function(e){
 var b=e.target;
 while(b&&b.tagName!=='BUTTON')b=b.parentNode;
 if(!b)return;
 if(b.id==='mirath79-enable'||(b.textContent||'').indexOf('فعّل التنبيهات')>-1){
  e.preventDefault();e.stopPropagation();openAlarms14();
 }
},true);
function ensureAlarmBtn(){
 var tools=document.getElementById('miro-home-tools');if(!tools)return;
 if(document.getElementById('m14-alarms-btn'))return;
 var row=el('div','miro-row');
 var b=el('button','miro-row-btn','⏰ المنبهات والإشعارات');b.id='m14-alarms-btn';
 b.style.cssText='background:linear-gradient(145deg,#0e6b4f,#06231a);color:#ffe9a8;border:2px solid #b98a2f;font-size:17px;padding:14px 4px;width:100%';
 b.onclick=openAlarms14;
 row.appendChild(b);tools.appendChild(row);
}
ensureAlarmBtn();setInterval(ensureAlarmBtn,1500);
function badge14(){
 var els=document.querySelectorAll('div,span,p');
 for(var i=0;i<els.length;i++){
  var tx=(els[i].textContent||'').trim();
  if(tx==='ميراث الجنة 8.5'||tx==='ميراث الجنة 8.4')els[i].textContent='ميراث الجنة 8.6';
 }
}
badge14();setInterval(badge14,1500);
}catch(e){}})();
