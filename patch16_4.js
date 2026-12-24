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
var screenStack16=[],currentScreen16=null;
function overlay16(title){
 var ov=document.querySelector('.m16-overlay');
 if(ov&&currentScreen16){
  screenStack16.push(currentScreen16);
  ov.innerHTML='';
 }else{
  screenStack16=[];
  ov=el('div','miro-overlay m16-overlay');
  ov.addEventListener('click',function(e){if(e.target===ov)closeOverlay16();});
  document.body.appendChild(ov);
 }
 var panel=el('div','miro-panel'),head=el('div','miro-panel-head');
 var back=el('button','miro-close','⬅ رجوع');
 back.style.cssText='width:auto;padding:0 12px;font-size:15px;font-weight:900';
 back.onclick=function(){if(screenStack16.length)goBack16();else closeOverlay16();};
 head.appendChild(back);
 head.appendChild(el('div','miro-panel-title',title));
 var close=el('button','miro-close','✕');close.onclick=function(){closeOverlay16();};head.appendChild(close);
 panel.appendChild(head);var body=el('div');panel.appendChild(body);ov.appendChild(panel);
 currentScreen16={title:title,body:body};
 return body;
}
function goBack16(){
 stop16();
 var prev=screenStack16.pop();
 var ov=document.querySelector('.m16-overlay');
 if(!prev||!ov){closeOverlay16();return;}
 ov.innerHTML='';
 var panel=el('div','miro-panel'),head=el('div','miro-panel-head');
 var back=el('button','miro-close','⬅ رجوع');
 back.style.cssText='width:auto;padding:0 12px;font-size:15px;font-weight:900';
 back.onclick=function(){if(screenStack16.length)goBack16();else closeOverlay16();};
 head.appendChild(back);
 head.appendChild(el('div','miro-panel-title',prev.title));
 var close=el('button','miro-close','✕');close.onclick=function(){closeOverlay16();};head.appendChild(close);
 panel.appendChild(head);panel.appendChild(prev.body);ov.appendChild(panel);
 currentScreen16=prev;
}
function closeOverlay16(){
 stop16();screenStack16=[];currentScreen16=null;
 var ov=document.querySelector('.m16-overlay');if(ov)ov.remove();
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

/* ---------- Friday section ---------- */
var FRIDAY16=[
['قراءة سورة الكهف','من قرأ سورة الكهف يوم الجمعة أضاء له من النور ما بين الجمعتين.'],
['الغسل','غسل يوم الجمعة واجب على كل محتلم، وهو من آكد السنن قبل الذهاب للصلاة.'],
['التطيب والسواك','يتطيب بأطيب ما يجد، ويستاك، ويقص أظفاره ويحسن هيئته.'],
['لبس أحسن الثياب','يلبس أحسن ثيابه، والأبيض أفضل، ويتزين للجمعة.'],
['التبكير إلى المسجد','من راح في الساعة الأولى فكأنما قرب بدنة، وكلما بكر كان أجره أعظم.'],
['المشي إلى المسجد','من غسل واغتسل وبكر وابتكر ومشى ولم يركب ودنا من الإمام فاستمع ولم يلغ كان له بكل خطوة أجر سنة صيامها وقيامها.'],
['الدنو من الإمام','يجلس قريبا من الإمام ولا يتخطى رقاب الناس ولا يفرق بين اثنين.'],
['الإنصات للخطبة','إذا قلت لصاحبك يوم الجمعة أنصت والإمام يخطب فقد لغوت، فلا كلام ولا عبث بالحصى أو الهاتف.'],
['صلاة ركعتين تحية المسجد','إذا جاء أحدكم يوم الجمعة والإمام يخطب فليركع ركعتين وليتجوز فيهما.'],
['الإكثار من الصلاة على النبي ﷺ','أكثروا من الصلاة علي يوم الجمعة وليلة الجمعة، فإن صلاتكم معروضة علي.'],
['تحري ساعة الإجابة','في الجمعة ساعة لا يوافقها عبد مسلم وهو قائم يصلي يسأل الله شيئا إلا أعطاه إياه، وأرجاها آخر ساعة بعد العصر.'],
['الإكثار من الدعاء','ادع لنفسك ولوالديك ولأهلك وللمسلمين، خاصة في آخر ساعة قبل المغرب.'],
['قراءة السجدة والإنسان في فجر الجمعة','كان النبي ﷺ يقرأ في فجر يوم الجمعة الم تنزيل السجدة وهل أتى على الإنسان.'],
['صلاة أربع ركعات بعد الجمعة','إذا صلى أحدكم الجمعة فليصل بعدها أربعا، أو ركعتين في بيته.'],
['قراءة سورة الجمعة والمنافقون','كان النبي ﷺ يقرأ بهما في صلاة الجمعة أحيانا، والأعلى والغاشية أحيانا.']
];
function fridayKey16(){
 var d=new Date(),day=d.getDay();
 var diff=(5-day+7)%7;
 var f=new Date(d.getFullYear(),d.getMonth(),d.getDate()+diff);
 return 'mirath16_friday_'+f.getFullYear()+'-'+(f.getMonth()+1)+'-'+f.getDate();
}
function openFridaySunan16(){
 var body=overlay16('🌙 سنن يوم الجمعة');
 var isFri=new Date().getDay()===5;
 note16(body,isFri?'النهارده الجمعة، علّم على كل سنة تعملها وربنا يتقبل.':'علّم على السنن وانت بتحضر ليوم الجمعة، وبتتصفر لوحدها كل جمعة جديدة.');
 var key=fridayKey16(),done=g(key,{});
 var prog=note16(body,'');
 function paintProg(){
  var c=0;FRIDAY16.forEach(function(it,i){if(done[i])c++;});
  prog.textContent='عملت '+ar(c)+' من '+ar(FRIDAY16.length)+' سنة'+(c===FRIDAY16.length?' 🎉 ما شاء الله، كملتهم كلهم':'');
 }
 FRIDAY16.forEach(function(it,i){
  var row=el('label','m16-check'+(done[i]?' m16-done':''));
  var cb=document.createElement('input');cb.type='checkbox';cb.checked=!!done[i];
  var tx=el('div');
  tx.appendChild(el('b',null,ar(i+1)+'. '+it[0]));
  tx.appendChild(el('span',null,it[1]));
  cb.onchange=function(){done[i]=cb.checked?1:0;s(key,done);row.classList.toggle('m16-done',cb.checked);paintProg();};
  row.appendChild(cb);row.appendChild(tx);body.appendChild(row);
 });
 paintProg();
 big16(body,'📖 اقرأ سورة الكهف دلوقتي',function(){openSurah16(18,0);});
}
function openSalawat16(){
 var body=overlay16('🤲 الصلاة على النبي ﷺ');
 note16(body,'دوس على الزرار الكبير كل مرة تصلي على النبي ﷺ، وخاصة يوم الجمعة وليلة الجمعة.');
 var count=g('mirath16_salawat',0);
 var big=el('button','miro-row-btn','اللهم صل وسلم على نبينا محمد ﷺ');
 big.style.cssText='width:100%;margin-top:14px;padding:26px 10px;font-size:21px;line-height:1.8';
 body.appendChild(big);
 var label=note16(body,'صليت '+ar(count)+' مرة');
 big.onclick=function(){count++;s('mirath16_salawat',count);label.textContent='صليت '+ar(count)+' مرة';try{if(navigator.vibrate)navigator.vibrate(15);}catch(e){}};
 big16(body,'↺ صفّر العداد',function(){count=0;s('mirath16_salawat',0);label.textContent='صليت ٠ مرة';});
}
function openFridayHour16(){
 var body=overlay16('⏰ ساعة الإجابة يوم الجمعة');
 var card=el('div','mirath7-reader-card');
 card.appendChild(el('h3',null,'ساعة لا يرد فيها الدعاء'));
 var p=el('p',null,'قال النبي ﷺ: فيه ساعة لا يوافقها عبد مسلم وهو قائم يصلي يسأل الله تعالى شيئا إلا أعطاه إياه. وأرجح الأقوال أنها آخر ساعة من يوم الجمعة بعد صلاة العصر إلى غروب الشمس. فاجلس في مكانك بعد العصر، استقبل القبلة، وادع بإلحاح ويقين: لنفسك ولوالديك ولأهلك ولأموات المسلمين، وكرر: يا حي يا قيوم برحمتك أستغيث، اللهم إني أسألك من الخير كله عاجله وآجله، وأعوذ بك من الشر كله عاجله وآجله.');
 p.style.lineHeight='2.1';p.style.textAlign='justify';card.appendChild(p);body.appendChild(card);
 big16(body,'🤲 صل على النبي ﷺ وانت بتدعي',function(){openSalawat16();});
}
/* ---------- Dhikr reminder while app is closed ---------- */
var PHRASES16=[
{t:'اللهم صل وسلم على نبينا محمد ﷺ',u:'https://archive.org/download/108SratAlKautherARiverInParadiseAbdulAzizNada/Salawat%20Ibrahimiyyah%20Recited%201%20Time.mp3'},
{t:'سبحان الله وبحمده، سبحان الله العظيم',u:'https://www.hisnmuslim.com/audio/ar/256.mp3'},
{t:'سبحان الله والحمد لله ولا إله إلا الله والله أكبر',u:'https://www.hisnmuslim.com/audio/ar/257.mp3'}
];
var testAt16=0;
function dhikrCfg16(){return g('mirath16_dhikr',{on:1,mins:30});}
function dhikrEvents16(){
 var cfg=dhikrCfg16();if(!cfg.on)return [];
 var step=(cfg.mins||30)*60000,now=Date.now();
 var start=Math.ceil((now+60000)/step)*step,out=[];
 for(var t=start;t<now+48*3600000;t+=step){
  var ph=PHRASES16[Math.floor(t/step)%PHRASES16.length];
  out.push({id:'dhikr16-'+t,at:t,title:ph.t,text:'ذكر يذكّرك بالله، ردده معاه',sound:ph.u});
 }
 return out;
}
function wrapSchedule16(){
 try{
  if(!window.MirathNative||!window.MirathNative.schedule)return false;
  if(window.MirathNative.__m16wrapped)return true;
  var orig=window.MirathNative.schedule.bind(window.MirathNative);
  window.MirathNative.schedule=function(json){
   try{
    var ev=JSON.parse(json);
    if(Array.isArray(ev)){
     ev=ev.filter(function(e){return !(e&&String(e.id||'').indexOf('dhikr16-')===0);});
     ev=ev.concat(dhikrEvents16());
     if(testAt16>Date.now()){
      var ph=PHRASES16[0];
      ev.push({id:'dhikr16-test',at:testAt16,title:ph.t,text:'دي تجربة الذكر والتطبيق مقفول، لو سمعتها يبقى شغال تمام',sound:ph.u});
     }
     return orig(JSON.stringify(ev));
    }
   }catch(e){}
   return orig(json);
  };
  window.MirathNative.__m16wrapped=1;
  return true;
 }catch(e){return false;}
}
function reschedule16(){
 wrapSchedule16();
 try{if(window.__mirathSchedule6)window.__mirathSchedule6();}catch(e){}
}
function openDhikr16(){
 var body=overlay16('🔔 ذكر كل نص ساعة والتطبيق مقفول');
 var cfg=dhikrCfg16();
 note16(body,'التطبيق هيقولك بصوت كل نص ساعة: اللهم صل وسلم على نبينا محمد، وسبحان الله وبحمده، وسبحان الله والحمد لله ولا إله إلا الله والله أكبر، بالتناوب، حتى والتطبيق مقفول.');
 var status=note16(body,'');
 function paint(){
  status.textContent=cfg.on?('✅ شغال: كل '+ar(cfg.mins)+' دقيقة'):'⛔ مقفول دلوقتي';
 }
 paint();
 var toggle=big16(body,cfg.on?'⛔ اقفل الذكر':'✅ شغّل الذكر',function(){
  cfg.on=cfg.on?0:1;s('mirath16_dhikr',cfg);
  toggle.textContent=cfg.on?'⛔ اقفل الذكر':'✅ شغّل الذكر';
  paint();reschedule16();
 });
 var sel=el('select','miro-select');
 [[15,'كل ربع ساعة'],[30,'كل نص ساعة'],[60,'كل ساعة']].forEach(function(r){
  var o=el('option',null,r[1]);o.value=r[0];if(r[0]===cfg.mins)o.selected=true;sel.appendChild(o);
 });
 sel.onchange=function(){cfg.mins=parseInt(sel.value,10);s('mirath16_dhikr',cfg);paint();reschedule16();};
 body.appendChild(sel);
 big16(body,'🧪 جرّب بعد دقيقة واقفل التطبيق',function(){
  testAt16=Date.now()+60000;
  cfg.on=1;s('mirath16_dhikr',cfg);paint();reschedule16();
  status.textContent='🧪 تمام، اقفل التطبيق دلوقتي خالص واستنى دقيقة، هتسمع: اللهم صل وسلم على نبينا محمد ﷺ';
 });
 big16(body,'▶️ اسمع الصوت دلوقتي',function(){
  stop16();audio16=new Audio(PHRASES16[0].u);
  var p=audio16.play();if(p&&p.catch)p.catch(function(){status.textContent='الصوت محتاج نت أول مرة.';});
 });
 note16(body,'مهم عشان يشتغل والتطبيق مقفول: ما تقفلش التطبيق بالقوة من إعدادات الهاتف، واسمح له بالإشعارات والتشغيل في الخلفية، وشيل عنه تقييد البطارية من إعدادات البطارية. وافتح التطبيق مرة كل يومين عشان يجدد مواعيد الذكر والأذان.');
}

/* ---------- Top header: clock, dates, prayer times, search ---------- */
var st2=el('style');st2.textContent=
'.m16-top{margin-top:12px;border:2px solid #b98a2f;border-radius:20px;padding:16px 14px;background:linear-gradient(145deg,#0e6b4f,#06231a);color:#fff;text-align:center}'+
'.m16-clock{font-size:40px;font-weight:900;color:#ffe9a8;line-height:1.3}'+
'.m16-date{font-size:16px;font-weight:800;line-height:1.9;color:#eafff3}'+
'.m16-next{margin-top:8px;font-size:17px;font-weight:900;color:#ffd76a;line-height:1.8}'+
'.m16-prayers{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px}'+
'.m16-prayer{background:rgba(255,255,255,.12);border:1px solid rgba(255,233,168,.55);border-radius:12px;padding:7px 10px;font-size:14px;font-weight:900;line-height:1.7}'+
'.m16-prayer.next{background:#ffd76a;color:#123}'+
'.m16-search{margin-top:12px}'+
'.m16-search input{width:100%;box-sizing:border-box;border:2px solid #b98a2f;border-radius:16px;padding:15px 14px;font-size:17px;font-weight:800;font-family:inherit;background:#fffdf4;color:#07392a}'+
'.m16-results{margin-top:4px}';
document.head.appendChild(st2);
var searchIndex16=[];
function prayerEvents16(){
 try{
  if(window.__mirath10&&window.__mirath10.buildEvents){
   var ev=window.__mirath10.buildEvents(3)||[];
   return ev.filter(function(e){return e&&e.sound&&e.at>Date.now()-12*3600000;}).sort(function(a,b){return a.at-b.at;});
  }
 }catch(e){}
 return [];
}
function fmtTime16(t){
 var d=new Date(t),h=d.getHours(),m=d.getMinutes();
 var ap=h<12?'صباحا':'مساء';var hh=h%12;if(hh===0)hh=12;
 return ar(hh)+':'+ar(m<10?'0'+m:m)+' '+ap;
}
function buildTop16(tools){
 if(document.getElementById('mirath16-top'))return;
 var top=el('div','m16-top');top.id='mirath16-top';
 var clock=el('div','m16-clock','--:--');
 var date=el('div','m16-date','');
 var next=el('div','m16-next','');
 var prayers=el('div','m16-prayers');
 top.appendChild(clock);top.appendChild(date);top.appendChild(next);top.appendChild(prayers);
 var searchWrap=el('div','m16-search');searchWrap.id='mirath16-search';
 var input=document.createElement('input');input.type='text';
 input.placeholder='🔍 ابحث عن أي حاجة في التطبيق…';
 var results=el('div','m16-results');
 searchWrap.appendChild(input);searchWrap.appendChild(results);
 if(tools.firstChild){tools.insertBefore(searchWrap,tools.firstChild);tools.insertBefore(top,searchWrap);}
 else{tools.appendChild(top);tools.appendChild(searchWrap);}
 function tick(){
  var now=new Date();
  var h=now.getHours(),hh=h%12;if(hh===0)hh=12;
  clock.textContent=ar(hh)+':'+ar(now.getMinutes()<10?'0'+now.getMinutes():now.getMinutes())+':'+ar(now.getSeconds()<10?'0'+now.getSeconds():now.getSeconds())+' '+(h<12?'صباحا':'مساء');
  var mil='',hij='';
  try{mil=new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);}catch(e){mil=now.toLocaleDateString();}
  try{hij=new Intl.DateTimeFormat('ar-EG-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(now);}catch(e){}
  date.innerHTML='';
  date.appendChild(el('div',null,'📅 '+mil));
  if(hij)date.appendChild(el('div',null,'🌙 '+hij));
 }
 tick();setInterval(tick,1000);
 function paintPrayers(){
  var ev=prayerEvents16(),now=Date.now();
  var today=ev.filter(function(e){var d=new Date(e.at),n=new Date();return d.getDate()===n.getDate()&&d.getMonth()===n.getMonth()&&d.getFullYear()===n.getFullYear();});
  var upcoming=ev.filter(function(e){return e.at>now;})[0];
  prayers.innerHTML='';
  if(!today.length&&!upcoming){next.textContent='🕌 مواعيد الصلاة هتظهر هنا بعد ما تظبط المدينة والأذان من قسم المواقيت.';return;}
  today.forEach(function(e){
   var name=String(e.title||'صلاة').replace('أذان ','').replace('اذان ','');
   var chip=el('div','m16-prayer'+(upcoming&&e.at===upcoming.at?' next':''),name+' '+fmtTime16(e.at));
   prayers.appendChild(chip);
  });
  if(upcoming){
   var diff=upcoming.at-now,hh2=Math.floor(diff/3600000),mm=Math.floor(diff%3600000/60000);
   var nm=String(upcoming.title||'الصلاة').replace('أذان ','').replace('اذان ','');
   next.textContent='🕌 الصلاة الجاية: '+nm+' الساعة '+fmtTime16(upcoming.at)+' (بعد '+ar(hh2)+' ساعة و'+ar(mm)+' دقيقة)';
  }
 }
 paintPrayers();setInterval(paintPrayers,30000);
 input.oninput=function(){
  var q=norm(input.value.trim());results.innerHTML='';
  if(q.length<2)return;
  var found=searchIndex16.filter(function(it){return norm(it.text).indexOf(q)>-1||norm(it.kw||'').indexOf(q)>-1;}).slice(0,12);
  if(!found.length){results.appendChild(el('div','mirath8-note','لا توجد نتائج، جرّب كلمة تانية.'));return;}
  found.forEach(function(it){
   var b=el('button','m16-item');
   b.appendChild(el('span','m16-n','🔍'));
   b.appendChild(document.createTextNode(it.text));
   b.onclick=function(){input.value='';results.innerHTML='';it.fn();};
   results.appendChild(b);
  });
 };
}
/* ---------- Vertical accordion sections ---------- */
function harvest16(){
 var hub=document.getElementById('mirath15-hub-row');
 if(!hub)return null;
 var cats=hub.querySelectorAll('.m15-cat');
 if(cats.length<4)return null;
 var out=[];
 for(var i=0;i<cats.length;i++){
  cats[i].click();
  var ov=document.querySelector('.m15-overlay');
  var items=[];
  if(ov){
   var btns=ov.querySelectorAll('.m15-item');
   for(var j=0;j<btns.length;j++){
    (function(btn){items.push({text:(btn.textContent||'').trim(),fn:function(){btn.click();}});})(btns[j]);
   }
   ov.remove();
  }
  out.push(items);
 }
 return out;
}
var built16=false;
function buildSections16(){
 if(built16)return true;
 var tools=document.getElementById('miro-home-tools');
 var hub=document.getElementById('mirath15-hub-row');
 if(!tools||!hub)return false;
 var harvested=harvest16();
 if(!harvested)return false;
 buildTop16(tools);
 hub.style.display='none';
 var bm=bm16();
 var quranFixed=[
  {text:'📌 أكمل من حيث وقفت في المصحف'+(bm&&SURAHS16[bm.s-1]?' ('+SURAHS16[bm.s-1].name+' '+ar(bm.a)+')':''),fn:function(){var b=bm16();if(b)openSurah16(b.s,b.a);else openMushaf16();},kw:'وقفت هنا علامة حفظ مكان'},
  {text:'🔊 المصحف بالصوت وتحديد الآيات',fn:function(){openMushaf16();},kw:'تحديد ايات من الى سماع تحفيظ تكرار'}
 ];
 var quran=quranFixed.concat(harvested[0].filter(function(it){return it.text.indexOf('المصحف بالصوت')===-1;}));
 var friday=[
  {text:'📖 سورة الكهف',fn:function(){openSurah16(18,0);},kw:'الكهف جمعة نور'},
  {text:'🌙 سنن يوم الجمعة كلها',fn:function(){openFridaySunan16();},kw:'سنن الجمعة غسل تبكير خطبة'},
  {text:'🤲 الصلاة على النبي ﷺ',fn:function(){openSalawat16();},kw:'صلاة على النبي عداد'},
  {text:'⏰ ساعة الإجابة يوم الجمعة',fn:function(){openFridayHour16();},kw:'ساعة الاجابة دعاء عصر'}
 ];
 var settings=[{text:'🔔 ذكر كل نص ساعة والتطبيق مقفول',fn:function(){openDhikr16();},kw:'ذكر نص ساعة مقفول اشعارات صوت اللهم صل سبحان الله الله اكبر'}].concat(harvested[3]);
 var sections=[
  {title:'📖 القرآن والمصحف',sub:'المصحف والتفسير والختمة ووقفت هنا',items:quran},
  {title:'🌙 يوم الجمعة',sub:'سورة الكهف وسنن الجمعة وساعة الإجابة',items:friday},
  {title:'🤲 الأذكار والدعاء',sub:'أذكار وأدعية ورقية',items:harvested[1]},
  {title:'📚 القصص والكتب',sub:'قصص الأنبياء والصحابة والكتب',items:harvested[2]},
  {title:'⚙️ المواقيت والأذان والمنبهات',sub:'أذان وذكر وتنبيهات وأدوات',items:settings}
 ];
 searchIndex16=[];
 sections.forEach(function(sec){sec.items.forEach(function(it){searchIndex16.push(it);});});
 SURAHS16.forEach(function(su,i){
  searchIndex16.push({text:'📖 سورة '+su.name,fn:(function(n){return function(){openSurah16(n,0);};})(i+1),kw:'سورة قران مصحف'});
 });
 FRIDAY16.forEach(function(it){
  searchIndex16.push({text:'🌙 '+it[0],fn:function(){openFridaySunan16();},kw:'جمعة سنن'});
 });
 var acc=el('div','m16-acc');acc.id='mirath16-acc';
 sections.forEach(function(sec,si){
  var box=el('div','m16-sec');
  var head=el('button','m16-head');
  head.appendChild(el('span','m16-num',ar(si+1)));
  var ht=el('span');
  ht.appendChild(document.createTextNode(sec.title));
  ht.appendChild(el('small',null,sec.sub));
  head.appendChild(ht);
  var arrow=el('span','m16-arrow','◀');head.appendChild(arrow);
  var bodyEl=el('div','m16-body');
  sec.items.forEach(function(it,ii){
   var b=el('button','m16-item');
   b.appendChild(el('span','m16-n',ar(ii+1)));
   b.appendChild(document.createTextNode(it.text));
   b.onclick=it.fn;
   bodyEl.appendChild(b);
  });
  head.onclick=function(){
   var wasOpen=box.classList.contains('open');
   var all=acc.querySelectorAll('.m16-sec');
   for(var k=0;k<all.length;k++){all[k].classList.remove('open');}
   var arrows=acc.querySelectorAll('.m16-arrow');
   for(var k2=0;k2<arrows.length;k2++){arrows[k2].textContent='◀';}
   if(!wasOpen){box.classList.add('open');arrow.textContent='▼';}
  };
  box.appendChild(head);box.appendChild(bodyEl);acc.appendChild(box);
 });
 tools.insertBefore(acc,hub);
 built16=true;
 return true;
}
document.addEventListener('click',function(e){
 var b=e.target;
 while(b&&b.tagName!=='BUTTON')b=b.parentNode;
 if(!b)return;
 var t=b.textContent||'';
 if(t.indexOf('المصحف بالصوت')>-1&&!b.closest('#mirath16-acc')&&!b.closest('.m16-results')){
  e.preventDefault();e.stopPropagation();openMushaf16();
 }
},true);

/* ---------- Natural back navigation everywhere ---------- */
function topOverlay16(){
 var ovs=document.querySelectorAll('.miro-overlay,.m15-overlay,.m16-overlay');
 return ovs.length?ovs[ovs.length-1]:null;
}
function closeTopOverlay16(){
 var ov=topOverlay16();if(!ov)return false;
 if(ov.classList.contains('m16-overlay')&&screenStack16.length){goBack16();return true;}
 if(ov.classList.contains('m16-overlay')){closeOverlay16();return true;}
 stop16();ov.remove();return true;
}
function decorateOverlay16(ov){
 if(!ov||ov.dataset.m16nav)return;
 ov.dataset.m16nav='1';
 try{history.pushState({mirath16:1},'');}catch(e){}
 var head=ov.querySelector('.miro-panel-head');
 if(head&&!head.querySelector('.m16-backbtn')&&(head.textContent||'').indexOf('رجوع')===-1){
  var back=el('button','miro-close m16-backbtn','⬅ رجوع');
  back.style.cssText='width:auto;padding:0 12px;font-size:15px;font-weight:900;order:-1';
  back.onclick=function(){closeTopOverlay16();};
  head.insertBefore(back,head.firstChild);
 }
}
function watchOverlays16(){
 document.querySelectorAll('.miro-overlay,.m15-overlay').forEach(decorateOverlay16);
 try{
  var mo=new MutationObserver(function(){
   document.querySelectorAll('.miro-overlay,.m15-overlay').forEach(decorateOverlay16);
  });
  mo.observe(document.body,{childList:true,subtree:true});
 }catch(e){}
 window.addEventListener('popstate',function(){
  if(topOverlay16()){
   closeTopOverlay16();
   if(topOverlay16()){try{history.pushState({mirath16:1},'');}catch(e){}}
  }
 });
}
function badge16(){
 try{
  var els=document.querySelectorAll('div,span,p');
  for(var i=0;i<els.length;i++){
   var t=(els[i].textContent||'').trim();
   if(t==='ميراث الجنة 8.7'||t==='ميراث الجنة 8.6'||t==='ميراث الجنة 8.5')els[i].textContent='ميراث الجنة 8.8';
  }
 }catch(e){}
}
function banner16(){
 if(g('mirath16_seen',0))return;
 s('mirath16_seen',1);
 var b=el('div');b.style.cssText='position:fixed;top:14px;left:12px;right:12px;z-index:10003;max-width:600px;margin:0 auto;background:linear-gradient(145deg,#0e6b4f,#06231a);color:#fff;border:2px solid #b98a2f;border-radius:18px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.35);font-family:sans-serif;direction:rtl;text-align:center';
 var h=el('div',null,'✅ التطبيق اترتب من الأول');
 h.style.cssText='font-size:19px;font-weight:900;color:#ffe9a8';b.appendChild(h);
 var tx=el('div',null,'فوق خالص الساعة والتاريخ الميلادي والهجري ومواعيد الصلاة، وتحتها بحث عام عن أي حاجة، وبعدين الأقسام تحت بعضها: القرآن، يوم الجمعة، الأذكار، القصص، المواقيت. وفي المصحف بالصوت تقدر تحدد من آية لآية، ورجعت وقفت هنا، والذكر كل نص ساعة والتطبيق مقفول من قسم المواقيت.');
 tx.style.cssText='margin-top:6px;font-size:15px;line-height:1.8;font-weight:700';b.appendChild(tx);
 var ok=el('button',null,'تمام');ok.style.cssText='margin-top:12px;width:100%;background:#ffd76a;color:#123;border:0;border-radius:12px;padding:11px 6px;font-size:16px;font-weight:900;cursor:pointer;font-family:inherit';
 ok.onclick=function(){b.remove();};b.appendChild(ok);
 document.body.appendChild(b);
}
function start16(){
 wrapSchedule16();
 watchOverlays16();
 var tries=0;
 var iv=setInterval(function(){
  tries++;
  var hub=document.getElementById('mirath15-hub-row');
  if(hub&&built16)hub.style.display='none';
  if(buildSections16()||tries>40)clearInterval(iv);
 },700);
 badge16();setInterval(badge16,2500);
 setTimeout(reschedule16,2500);
 setInterval(reschedule16,300000);
 setTimeout(banner16,4000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start16);else start16();
}catch(e){}})();
