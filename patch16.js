(function(){try{
if(window.__mirath16)return;window.__mirath16=1;
function g(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function s(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function ar(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
function pad3(n){n=String(n);while(n.length<3)n='0'+n;return n;}
function norm(x){return (x||'').replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');}
var st=el('style');st.textContent=
'.m16-acc{margin-top:12px;display:flex;flex-direction:column;gap:10px}'+
'.m16-sec{border:2px solid #b98a2f;border-radius:18px;overflow:hidden;background:linear-gradient(145deg,#0e6b4f,#06231a)}'+
'.m16-head{display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:transparent;border:0;padding:16px 14px;font-size:19px;font-weight:900;cursor:pointer;font-family:inherit;color:#ffe9a8;line-height:1.6}'+
'.m16-head small{display:block;font-size:13px;font-weight:700;color:#cfe8dc}'+
'.m16-num{background:#ffd76a;color:#123;border-radius:50%;width:34px;height:34px;flex:0 0 34px;display:flex;align-items:center;justify-content:center;font-size:17px}'+
'.m16-arrow{margin-inline-start:auto;font-size:20px;color:#ffd76a}'+
'.m16-body{display:none;background:var(--bg,#faf6ec);padding:4px 12px 14px}'+
'.m16-sec.open .m16-body{display:block}'+
'.m16-item{display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:#fffdf4;border:1px solid var(--line,#e5dcc3);border-radius:14px;padding:13px 12px;margin-top:10px;font-size:16px;font-weight:900;cursor:pointer;font-family:inherit;color:var(--emerald-deep,#07392a);line-height:1.7}'+
'.m16-item .m16-n{background:#0e6b4f;color:#ffe9a8;border-radius:50%;width:28px;height:28px;flex:0 0 28px;display:flex;align-items:center;justify-content:center;font-size:14px}'+
'.m16-ayah{cursor:pointer;border-radius:6px;padding:0 2px}'+
'.m16-sel{background:#ffe9a8;box-shadow:0 0 0 2px #b98a2f}'+
'.m16-playing{background:#bfe6d2;box-shadow:0 0 0 2px #0e6b4f}'+
'.m16-check{display:flex;gap:10px;align-items:flex-start;background:#fffdf4;border:1px solid var(--line,#e5dcc3);border-radius:14px;padding:12px;margin-top:10px;line-height:1.9}'+
'.m16-check input{width:24px;height:24px;flex:0 0 24px;margin-top:4px}'+
'.m16-check b{display:block;font-size:16px}.m16-check span{font-size:14px;opacity:.85}'+
'.m16-done b{text-decoration:line-through;opacity:.6}';
document.head.appendChild(st);
function overlay16(title){
 var old=document.querySelector('.m16-overlay');if(old)old.remove();
 var ov=el('div','miro-overlay m16-overlay'),panel=el('div','miro-panel'),head=el('div','miro-panel-head');
 head.appendChild(el('div','miro-panel-title',title));
 var close=el('button','miro-close','✕');close.onclick=function(){ov.remove();stop16();};head.appendChild(close);
 panel.appendChild(head);var body=el('div');panel.appendChild(body);ov.appendChild(panel);
 ov.addEventListener('click',function(e){if(e.target===ov){ov.remove();stop16();}});
 document.body.appendChild(ov);return body;
}
function note16(body,text){var n=el('div','mirath8-note',text);body.appendChild(n);return n;}
function big16(body,text,fn){var b=el('button','miro-row-btn',text);b.style.width='100%';b.style.marginTop='12px';b.onclick=fn;body.appendChild(b);return b;}
function item16(body,text,fn){var b=el('button','m15-item',text);b.onclick=fn;body.appendChild(b);return b;}
var audio16=null,playToken16=0;
function stop16(){playToken16++;try{if(audio16){audio16.pause();audio16=null;}}catch(e){}}
/* ---------- Mushaf with ayah range selection ---------- */
var SURAHS16='الفاتحة:7,البقرة:286,آل عمران:200,النساء:176,المائدة:120,الأنعام:165,الأعراف:206,الأنفال:75,التوبة:129,يونس:109,هود:123,يوسف:111,الرعد:43,إبراهيم:52,الحجر:99,النحل:128,الإسراء:111,الكهف:110,مريم:98,طه:135,الأنبياء:112,الحج:78,المؤمنون:118,النور:64,الفرقان:77,الشعراء:227,النمل:93,القصص:88,العنكبوت:69,الروم:60,لقمان:34,السجدة:30,الأحزاب:73,سبأ:54,فاطر:45,يس:83,الصافات:182,ص:88,الزمر:75,غافر:85,فصلت:54,الشورى:53,الزخرف:89,الدخان:59,الجاثية:37,الأحقاف:35,محمد:38,الفتح:29,الحجرات:18,ق:45,الذاريات:60,الطور:49,النجم:62,القمر:55,الرحمن:78,الواقعة:96,الحديد:29,المجادلة:22,الحشر:24,الممتحنة:13,الصف:14,الجمعة:11,المنافقون:11,التغابن:18,الطلاق:12,التحريم:12,الملك:30,القلم:52,الحاقة:52,المعارج:44,نوح:28,الجن:28,المزمل:20,المدثر:56,القيامة:40,الإنسان:31,المرسلات:50,النبأ:40,النازعات:46,عبس:42,التكوير:29,الانفطار:19,المطففين:36,الانشقاق:25,البروج:22,الطارق:17,الأعلى:19,الغاشية:26,الفجر:30,البلد:20,الشمس:15,الليل:21,الضحى:11,الشرح:8,التين:8,العلق:19,القدر:5,البينة:8,الزلزلة:8,العاديات:11,القارعة:11,التكاثر:8,العصر:3,الهمزة:9,الفيل:5,قريش:4,الماعون:7,الكوثر:3,الكافرون:6,النصر:3,المسد:5,الإخلاص:4,الفلق:5,الناس:6'.split(',').map(function(x){var p=x.split(':');return {name:p[0],count:parseInt(p[1],10)};});
function bm16(){return g('mirath16_mushaf_bm',null);}
function openMushaf16(){
 var body=overlay16('🔊 المصحف بالصوت وتحديد الآيات');
 note16(body,'اختر السورة، وبعدين دوس على أول آية ودوس على آخر آية عشان تحدد اللي انت عايزه، زي من الآية ٥ للآية ١٠، واسمعهم ورا بعض أو كررهم للحفظ.');
 var bm=bm16();
 if(bm&&SURAHS16[bm.s-1])big16(body,'📌 أكمل من حيث وقفت: سورة '+SURAHS16[bm.s-1].name+' آية '+ar(bm.a),function(){openSurah16(bm.s,bm.a);});
 var input=el('input','mirath8-input');input.type='text';input.placeholder='ابحث باسم السورة…';body.appendChild(input);
 var list=el('div');body.appendChild(list);
 function render(){
  var q=norm(input.value);list.innerHTML='';
  SURAHS16.forEach(function(su,i){
   if(q&&norm(su.name).indexOf(q)===-1)return;
   item16(list,ar(i+1)+'. سورة '+su.name+' ('+ar(su.count)+' آية)',function(){openSurah16(i+1,0);});
  });
 }
 input.oninput=render;render();
}
function openSurah16(n,focusAyah){
 var su=SURAHS16[n-1];if(!su)return;
 var body=overlay16('سورة '+su.name);
 var selStart=focusAyah||0,selEnd=0,loop=false;
 var info=note16(body,'دوس على أول آية، وبعدين دوس على آخر آية، كده حددت من كذا لكذا.');
 var sel=el('select','miro-select');
 [['محمود خليل الحصري','Husary_128kbps'],['محمد صديق المنشاوي','Minshawy_Murattal_128kbps'],['عبد الباسط عبد الصمد','Abdul_Basit_Murattal_192kbps'],['مشاري راشد العفاسي','Alafasy_128kbps']].forEach(function(r){
  var o=el('option',null,'بصوت: '+r[0]);o.value=r[1];
  if(r[1]===g('mirath78_reciter','Husary_128kbps'))o.selected=true;
  sel.appendChild(o);
 });
 sel.onchange=function(){s('mirath78_reciter',sel.value);};
 body.appendChild(sel);
 var row1=el('div','m15-nav');body.appendChild(row1);
 var playBtn=el('button','miro-row-btn','▶️ اسمع المحدد');
 var repBtn=el('button','miro-row-btn','🔁 كرر ٣ مرات');
 row1.appendChild(playBtn);row1.appendChild(repBtn);
 var row2=el('div','m15-nav');body.appendChild(row2);
 var loopBtn=el('button','miro-row-btn','🔁 تكرار مستمر: مقفول');
 var stopBtn=el('button','miro-row-btn','⏹️ إيقاف');
 row2.appendChild(loopBtn);row2.appendChild(stopBtn);
 var row3=el('div','m15-nav');body.appendChild(row3);
 var bmBtn=el('button','miro-row-btn','📌 وقفت هنا');
 var clearBtn=el('button','miro-row-btn','✖️ امسح التحديد');
 row3.appendChild(bmBtn);row3.appendChild(clearBtn);
 var holder=el('div');body.appendChild(holder);
 var spans={};
 function paint(){
  Object.keys(spans).forEach(function(k){
   var a=parseInt(k,10);
   var on=selStart&&a>=selStart&&a<=(selEnd||selStart);
   spans[k].classList.toggle('m16-sel',!!on);
  });
  if(!selStart)info.textContent='دوس على أول آية، وبعدين دوس على آخر آية، كده حددت من كذا لكذا.';
  else if(!selEnd)info.textContent='حددت البداية: الآية '+ar(selStart)+'، دوس دلوقتي على آخر آية عايزها.';
  else info.textContent='✅ محدد من الآية '+ar(selStart)+' إلى الآية '+ar(selEnd)+' ('+ar(selEnd-selStart+1)+' آيات). دوس اسمع المحدد.';
 }
 function playRange(reps){
  if(!selStart){info.textContent='حدد الأول: دوس على أول آية وبعدين آخر آية.';return;}
  var from=selStart,to=selEnd||selStart,token=++playToken16;
  var dir=g('mirath78_reciter','Husary_128kbps');
  function playOne(a,rep){
   if(token!==playToken16)return;
   if(a>to){
    if(loop){playOne(from,rep);return;}
    if(rep>1){playOne(from,rep-1);return;}
    Object.keys(spans).forEach(function(k){spans[k].classList.remove('m16-playing');});
    return;
   }
   Object.keys(spans).forEach(function(k){spans[k].classList.toggle('m16-playing',parseInt(k,10)===a);});
   if(spans[a])spans[a].scrollIntoView({behavior:'smooth',block:'center'});
   audio16=new Audio('https://everyayah.com/data/'+dir+'/'+pad3(n)+pad3(a)+'.mp3');
   audio16.onended=function(){playOne(a+1,rep);};
   audio16.onerror=function(){playOne(a+1,rep);};
   var p=audio16.play();if(p&&p.catch)p.catch(function(){});
  }
  playOne(from,reps);
 }
 playBtn.onclick=function(){playRange(1);};
 repBtn.onclick=function(){playRange(3);};
 loopBtn.onclick=function(){loop=!loop;loopBtn.textContent='🔁 تكرار مستمر: '+(loop?'شغال':'مقفول');if(loop)playRange(1);else stop16();};
 stopBtn.onclick=function(){stop16();Object.keys(spans).forEach(function(k){spans[k].classList.remove('m16-playing');});};
 bmBtn.onclick=function(){
  var a=selStart||focusAyah||1;
  s('mirath16_mushaf_bm',{s:n,a:a});
  info.textContent='📌 اتحفظت: وقفت هنا عند سورة '+su.name+' آية '+ar(a)+'. هتلاقيها في أول قسم القرآن.';
 };
 clearBtn.onclick=function(){stop16();selStart=0;selEnd=0;paint();};
 function render(data){
  holder.innerHTML='';spans={};
  var card=el('div','mirath7-reader-card');
  card.appendChild(el('h3',null,'سورة '+su.name));
  var tx=el('div','m15-text');tx.style.fontSize='21px';card.appendChild(tx);
  holder.appendChild(card);
  (data.ayahs||[]).forEach(function(a){
   var t=String(a.text||'');
   if(a.numberInSurah===1&&n!==1&&n!==9)t=t.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ\s*/,'');
   var span=el('span','m16-ayah',t+' ');
   span.appendChild(el('span','m15-num','﴿'+ar(a.numberInSurah)+'﴾ '));
   spans[a.numberInSurah]=span;
   (function(an){span.onclick=function(){
    if(!selStart||selEnd){selStart=an;selEnd=0;}
    else if(an>=selStart){selEnd=an;}
    else{selEnd=selStart;selStart=an;}
    paint();
   };})(a.numberInSurah);
   tx.appendChild(span);
  });
  paint();
  if(focusAyah&&spans[focusAyah])setTimeout(function(){spans[focusAyah].scrollIntoView({behavior:'smooth',block:'center'});},350);
 }
 var key='mirath_surah_v64_'+n,cached=g(key,null);
 if(cached&&cached.ayahs){render(cached);return;}
 note16(holder,'جاري تحميل السورة…');
 fetch('https://api.alquran.cloud/v1/surah/'+n+'/quran-simple')
  .then(function(r){return r.json();})
  .then(function(j){if(j&&j.data){try{s(key,j.data);}catch(e){}render(j.data);}else{holder.innerHTML='';note16(holder,'حصلت مشكلة، حاول تاني.');}})
  .catch(function(){holder.innerHTML='';note16(holder,'السورة محتاجة نت أول مرة عشان تتحمل وتتحفظ.');});
}
