(function(){try{
if(window.__mirathPatch6)return;window.__mirathPatch6=1;
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
var style=el('style');style.textContent='.m5-banner{position:fixed;top:14px;left:12px;right:12px;z-index:10002;max-width:600px;margin:0 auto;background:linear-gradient(145deg,#0e6b4f,#06231a);color:#fff;border:2px solid #b98a2f;border-radius:18px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.35);font-family:sans-serif;direction:rtl;text-align:center}.m5-title{font-size:19px;font-weight:900;color:#ffe9a8}.m5-text{margin-top:6px;font-size:15px;line-height:1.8;font-weight:700}.m5-row{display:flex;gap:8px;margin-top:12px}.m5-btn{flex:1;background:#ffd76a;color:#123;border:0;border-radius:12px;padding:11px 6px;font-size:16px;font-weight:900;cursor:pointer}.m5-btn2{background:rgba(255,255,255,.16);color:#fff}';
document.head.appendChild(style);
function banner(title,text,btnText,btnFn){
  var old=document.querySelector('.m5-banner');if(old)old.remove();
  var b=el('div','m5-banner');
  b.appendChild(el('div','m5-title',title));
  b.appendChild(el('div','m5-text',text));
  var row=el('div','m5-row');
  if(btnText){var ok=el('button','m5-btn',btnText);ok.onclick=function(){b.remove();if(btnFn)btnFn();};row.appendChild(ok);}
  var close=el('button','m5-btn m5-btn2','تمام');close.onclick=function(){b.remove();};row.appendChild(close);
  b.appendChild(row);document.body.appendChild(b);
}
function hijriDay(date){
  try{
    var s=new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{day:'numeric'}).format(date);
    var digits=s.replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);}).replace(/[^0-9]/g,'');
    return parseInt(digits,10)||0;
  }catch(e){return 0;}
}
function extraEvents(baseEvents){
  var out=[];
  try{
    var cfg=lsGet('mirath6_extra',{duha:true,qiyam:true,kahf:true,white:true});
    var now=Date.now();
    function add(id,at,title,text){
      if(at>now+5000)out.push({id:id,at:at,title:title,text:text,sound:''});
    }
    baseEvents.forEach(function(ev){
      if(ev.id.indexOf('adhan-')===0&&ev.id.indexOf('-fajr')>0){
        var key=ev.id.slice(6,-5);
        if(cfg.duha)add('duha-'+key,ev.at+100*60000,'☀️ صلاة الضحى','وقت صلاة الضحى، ركعتين تجزئ عن صدقات يومك كلها');
        if(cfg.qiyam)add('qiyam-'+key,ev.at-60*60000,'🌙 قيام الليل','قوم صل ولو ركعتين، ربنا ينزل في الثلث الأخير من الليل');
      }
    });
    for(var offset=0;offset<14;offset++){
      var d=new Date();d.setDate(d.getDate()+offset);
      var key2=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
      if(cfg.kahf&&d.getDay()===5){
        var kahf=new Date(d.getFullYear(),d.getMonth(),d.getDate(),9,0);
        add('kahf-'+key2,kahf.getTime(),'📖 سورة الكهف','النهاردة الجمعة، اقرأ سورة الكهف نور ما بين الجمعتين');
      }
      if(cfg.white){
        var hd=hijriDay(d);
        if(hd===12){
          var eve=new Date(d.getFullYear(),d.getMonth(),d.getDate(),20,0);
          add('white-eve-'+key2,eve.getTime(),'🌕 بكرة الأيام البيض','بكرة ١٣ من الشهر الهجري، صيام الأيام البيض سنة عن النبي ﷺ');
        }
        if(hd>=13&&hd<=15){
          var morning=new Date(d.getFullYear(),d.getMonth(),d.getDate(),7,0);
          add('white-'+key2,morning.getTime(),'🌕 النهاردة من الأيام البيض','تقبل الله صيامك، وما تنساش الدعاء وانت صايم');
        }
      }
    }
  }catch(e){}
  return out;
}
function schedule6(){
  try{
    if(window.MirathNative&&window.MirathNative.schedule&&window.__mirath10&&window.__mirath10.buildEvents){
      var events=window.__mirath10.buildEvents(14,Date.now()+5000);
      events=events.concat(extraEvents(events));
      events.sort(function(a,b){return a.at-b.at;});
      window.MirathNative.schedule(JSON.stringify(events));
    }
  }catch(e){}
}
window.__mirathSchedule6=schedule6;
function enableNative(){
  try{if(window.MirathNative&&window.MirathNative.requestNotifications)window.MirathNative.requestNotifications();}catch(e){}
  schedule6();
  setTimeout(function(){
    try{if(window.MirathNative&&window.MirathNative.testNotification)window.MirathNative.testNotification();}catch(e){}
  },1200);
  banner('🔔 التنبيهات اتفعلت','وافق على إذن الإشعارات لو ظهرلك، وبعدين اقفل التطبيق واستنى حوالي ١٥ ثانية، هيوصلك تنبيه تجريبي والتطبيق مقفول. كده الأذان والتنبيهات هيوصلوك في وقتهم.');
}
function ensureButton(){
  try{
    var tools=document.getElementById('miro-home-tools');if(!tools)return;
    var b=document.getElementById('mirath79-enable');
    if(!b){
      if(document.getElementById('mirath5-row'))return;
      var row=el('div','miro-row');row.id='mirath5-row';
      b=el('button','miro-row-btn','🔔 فعّل التنبيهات والأذان');
      b.id='mirath79-enable';
      b.style.cssText='background:linear-gradient(145deg,#0e6b4f,#06231a);color:#ffe9a8;border:2px solid #b98a2f;font-size:17px;padding:14px 4px;width:100%';
      row.appendChild(b);tools.appendChild(row);
    }
    if(!b.__m6){b.__m6=1;b.onclick=enableNative;b.textContent='🔔 فعّل التنبيهات والأذان';}
  }catch(e){}
}
function badge(){
  try{
    var els=document.querySelectorAll('div,span,p');
    for(var i=0;i<els.length;i++){
      var t=(els[i].textContent||'').trim();
      if(t==='ميراث الجنة 7.6'||t==='ميراث الجنة 8.0'||t==='ميراث الجنة 8.1'){els[i].textContent='ميراث الجنة 8.2';}
    }
  }catch(e){}
}
function start(){
  ensureButton();badge();schedule6();
  setInterval(function(){ensureButton();badge();},3000);
  setInterval(schedule6,300000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden){ensureButton();schedule6();}});
  if(!lsGet('mirath_patch6_seen',0)){
    lsSet('mirath_patch6_seen',1);
    setTimeout(function(){
      banner('✅ وصل تحديث كبير لوحده','بقى عندك رياض الصالحين والرحيق المختوم والمصحف بالصوت، وأقسام جديدة: صفحات المصحف من ١ لـ ٦٠٤ والتفسير الميسر وخطة ختمة وأسماء الله الحسنى وأدعية حسب الحال والرقية وفقه مبسط وحاسبة زكاة وقصص الأنبياء ومدن بره مصر. دوس زرار أقسام جديدة في الرئيسية.');
    },3500);
  }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
}catch(e){}})();

(function(){try{if(document.getElementById('mirath78-row'))return;var st=document.createElement('style');st.textContent="\n.m78-ayah{cursor:pointer;border-radius:8px;padding:0 2px}\n.m78-ayah:active{background:rgba(185,138,47,.18)}\n.m78-playing{background:rgba(46,163,124,.22)!important;border-radius:8px}\n.m78-sheet{position:fixed;left:0;right:0;bottom:0;z-index:10000;background:var(--surface,#fffdf6);border-top:3px solid var(--gold,#b98a2f);border-radius:22px 22px 0 0;padding:16px;box-shadow:0 -8px 30px rgba(0,0,0,.25);max-width:640px;margin:0 auto;box-sizing:border-box}\n.m78-sheet-title{font-size:19px;font-weight:900;color:var(--emerald-deep,#07392a);text-align:center}\n.m78-sheet-sub{margin-top:8px;font-size:15px;font-weight:800;color:var(--muted,#718078);text-align:center}\n.m78-rec-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}\n.m78-rec{flex:1 1 42%;padding:12px 4px;border-radius:14px;border:1px solid var(--line,#e5dcc3);background:var(--bg,#faf6ec);font-size:16px;font-weight:900;cursor:pointer;font-family:inherit;color:var(--emerald-deep,#07392a)}\n.m78-rec.on{background:linear-gradient(145deg,#0e6b4f,#06231a);color:#ffe9a8;border-color:var(--gold,#b98a2f)}\n.m78-frame{width:100%;height:68vh;border:1px solid var(--line,#e5dcc3);border-radius:16px;margin-top:12px;background:#fff}\n";document.head.appendChild(st);}catch(e){}})();
if(!document.getElementById('mirath78-row')){

(function(){
'use strict';
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function toAr(s){return String(s).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
function pad3(n){n=String(n);while(n.length<3)n='0'+n;return n;}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function normAr(s){return String(s||'').replace(/[\u064B-\u065F\u0670]/g,'').replace(/[إأآا]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim();}

var overlay78=null, ayahAudio=null, adhanAudio78=null, playState=null;
function stopAyah(){if(ayahAudio){try{ayahAudio.pause();}catch(e){}ayahAudio=null;}playState=null;clearPlaying();}
function stopAdhan78(){if(adhanAudio78){try{adhanAudio78.pause();}catch(e){}adhanAudio78=null;}}
function clearPlaying(){var old=document.querySelectorAll('.m78-playing');for(var i=0;i<old.length;i++)old[i].classList.remove('m78-playing');}
function closeOverlay78(){stopAyah();stopAdhan78();closeSheet();if(overlay78){overlay78.remove();overlay78=null;}}
function openOverlay78(title){
  closeOverlay78();
  overlay78=el('div','miro-overlay');
  var panel=el('div','miro-panel');
  var head=el('div','miro-panel-head');
  head.appendChild(el('div','miro-panel-title',title));
  var close=el('button','miro-close','✕');close.onclick=closeOverlay78;head.appendChild(close);
  panel.appendChild(head);
  var body=el('div');panel.appendChild(body);
  overlay78.appendChild(panel);
  overlay78.addEventListener('click',function(e){if(e.target===overlay78)closeOverlay78();});
  document.body.appendChild(overlay78);
  return body;
}
function note(body,text){var n=el('div','mirath8-note',text);body.appendChild(n);return n;}
function bigBtn(body,text,fn){var b=el('button','miro-row-btn',text);b.style.width='100%';b.style.marginTop='12px';b.onclick=fn;body.appendChild(b);return b;}

/* ---------- Adhan: Naqshbandi + Muhammad Rifaat ---------- */
var ADHAN_NAQSH='https://archive.org/download/Httpsarchive.orgdetailsozkorallh_20181129_2144/'+encodeURIComponent('[2014-05-24] رحم الله صاحب هذا الصوت الرخيم الذي قلما يتكرر . اذان النقشبندي.mp4');
var ADHAN_RIFAAT='https://www.ashefaa.com/ruqia/Azan/7.mp3';
var ADHAN_RIFAAT_FB='https://archive.org/download/Httpsarchive.orgdetailsozkorallh_20181129_2144/'+encodeURIComponent('[2013-02-23] اذان القاهره بصوت الشيخ محمد رفعت.رحمه الله.mp4');
var ADHANS78=[
  {name:'الشيخ سيد النقشبندي',url:ADHAN_NAQSH,fallback:null},
  {name:'الشيخ محمد رفعت',url:ADHAN_RIFAAT,fallback:ADHAN_RIFAAT_FB}
];
function currentAdhan(){var s=lsGet('mirath_alert_v1',{});return s.adhan||'';}
function chooseAdhan(url){
  var s=lsGet('mirath_alert_v1',{pre:true,preMinutes:10,autoDark:false});
  s.adhan=url;s.adhanChosen=true;lsSet('mirath_alert_v1',s);
  try{window.__mirath10&&window.__mirath10.nativeSchedule();}catch(e){}
}
function playAdhan78(item,btn){
  if(adhanAudio78){stopAdhan78();if(btn)btn.textContent='▶️ اسمع الأذان';return;}
  adhanAudio78=new Audio(item.url);
  if(btn)btn.textContent='⏹️ إيقاف';
  adhanAudio78.onended=function(){adhanAudio78=null;if(btn)btn.textContent='▶️ اسمع الأذان';};
  adhanAudio78.onerror=function(){
    if(item.fallback&&adhanAudio78){adhanAudio78.src=item.fallback;adhanAudio78.play().catch(function(){});}
    else{if(btn)btn.textContent='▶️ اسمع الأذان';alert('صوت الأذان محتاج نت، اتأكد من النت وجرّب تاني');}
  };
  var p=adhanAudio78.play();
  if(p&&p.catch)p.catch(function(){if(btn)btn.textContent='▶️ اسمع الأذان';});
}
function openAdhan(){
  var body=openOverlay78('🕌 الأذان');
  note(body,'اختار صوت المؤذن اللي تحب تسمعه عند دخول وقت الصلاة، ودوس «اسمع الأذان» عشان تجربه دلوقتي. الأذان بيشتغل بالنت أول مرة.');
  ADHANS78.forEach(function(item){
    var card=el('div','mirath7-reader-card');
    var h=el('h3',null,'🕌 أذان '+item.name);card.appendChild(h);
    var chosen=el('div','mirath8-note',currentAdhan()===item.url?'✅ ده صوت الأذان المختار عندك دلوقتي':'');
    card.appendChild(chosen);
    var row=el('div','miro-row');row.style.marginTop='10px';
    var listen=el('button','miro-row-btn','▶️ اسمع الأذان');
    listen.onclick=function(){playAdhan78(item,listen);};
    var pick=el('button','miro-row-btn','✅ اختره للصلاة');
    pick.onclick=function(){chooseAdhan(item.url);openAdhan();};
    row.appendChild(listen);row.appendChild(pick);card.appendChild(row);
    body.appendChild(card);
  });
  note(body,'تقدر تغيّر صوت الأذان في أي وقت من هنا، أو من ⚙️ المواقيت والتنبيهات في الصفحة الرئيسية، هتلاقي النقشبندي ومحمد رفعت في نفس القائمة.');
}
function injectAdhanOptions(){
  var section=document.getElementById('mirath7-alert-section');
  if(!section)return;
  var sels=section.querySelectorAll('select');
  for(var i=0;i<sels.length;i++){
    var sel=sels[i],has=false;
    for(var j=0;j<sel.options.length;j++){if(sel.options[j].value===ADHAN_NAQSH)has=true;}
    if(has)continue;
    var isAdhanSel=false;
    for(var k=0;k<sel.options.length;k++){if(String(sel.options[k].value).indexOf('aladhan')>-1)isAdhanSel=true;}
    if(!isAdhanSel)continue;
    ADHANS78.forEach(function(item){
      var opt=el('option',null,'الأذان بصوت: '+item.name);
      opt.value=item.url;sel.appendChild(opt);
    });
    if(currentAdhan()===ADHAN_NAQSH||currentAdhan()===ADHAN_RIFAAT)sel.value=currentAdhan();
  }
}

/* ---------- Mushaf with ayah audio ---------- */
var SURAHS78=[['الفاتحة',7],['البقرة',286],['آل عمران',200],['النساء',176],['المائدة',120],['الأنعام',165],['الأعراف',206],['الأنفال',75],['التوبة',129],['يونس',109],['هود',123],['يوسف',111],['الرعد',43],['إبراهيم',52],['الحجر',99],['النحل',128],['الإسراء',111],['الكهف',110],['مريم',98],['طه',135],['الأنبياء',112],['الحج',78],['المؤمنون',118],['النور',64],['الفرقان',77],['الشعراء',227],['النمل',93],['القصص',88],['العنكبوت',69],['الروم',60],['لقمان',34],['السجدة',30],['الأحزاب',73],['سبأ',54],['فاطر',45],['يس',83],['الصافات',182],['ص',88],['الزمر',75],['غافر',85],['فصلت',54],['الشورى',53],['الزخرف',89],['الدخان',59],['الجاثية',37],['الأحقاف',35],['محمد',38],['الفتح',29],['الحجرات',18],['ق',45],['الذاريات',60],['الطور',49],['النجم',62],['القمر',55],['الرحمن',78],['الواقعة',96],['الحديد',29],['المجادلة',22],['الحشر',24],['الممتحنة',13],['الصف',14],['الجمعة',11],['المنافقون',11],['التغابن',18],['الطلاق',12],['التحريم',12],['الملك',30],['القلم',52],['الحاقة',52],['المعارج',44],['نوح',28],['الجن',28],['المزمل',20],['المدثر',56],['القيامة',40],['الإنسان',31],['المرسلات',50],['النبأ',40],['النازعات',46],['عبس',42],['التكوير',29],['الانفطار',19],['المطففين',36],['الانشقاق',25],['البروج',22],['الطارق',17],['الأعلى',19],['الغاشية',26],['الفجر',30],['البلد',20],['الشمس',15],['الليل',21],['الضحى',11],['الشرح',8],['التين',8],['العلق',19],['القدر',5],['البينة',8],['الزلزلة',8],['العاديات',11],['القارعة',11],['التكاثر',8],['العصر',3],['الهمزة',9],['الفيل',5],['قريش',4],['الماعون',7],['الكوثر',3],['الكافرون',6],['النصر',3],['المسد',5],['الإخلاص',4],['الفلق',5],['الناس',6]];
var RECITERS=[
  {name:'محمود خليل الحصري',dir:'Husary_128kbps'},
  {name:'محمد صديق المنشاوي',dir:'Minshawy_Murattal_128kbps'},
  {name:'عبد الباسط عبد الصمد',dir:'Abdul_Basit_Murattal_192kbps'},
  {name:'مشاري راشد العفاسي',dir:'Alafasy_128kbps'}
];
var sheet78=null;
function closeSheet(){if(sheet78){sheet78.remove();sheet78=null;}}
function ayahUrl(dir,surah,ayah){return 'https://everyayah.com/data/'+dir+'/'+pad3(surah)+pad3(ayah)+'.mp3';}
function markPlaying(surah,ayah){
  clearPlaying();
  var t=document.getElementById('m78-ayah-'+surah+'-'+ayah);
  if(t){t.classList.add('m78-playing');t.scrollIntoView({behavior:'smooth',block:'center'});}
}
function playAyah(surah,ayah,mode,repeatLeft){
  var dir=lsGet('mirath78_reciter','Husary_128kbps');
  stopAyah();
  playState={surah:surah,ayah:ayah,mode:mode,repeatLeft:repeatLeft||0};
  markPlaying(surah,ayah);
  ayahAudio=new Audio(ayahUrl(dir,surah,ayah));
  ayahAudio.onended=function(){
    if(!playState)return;
    if(playState.mode==='repeat'&&playState.repeatLeft>1){playAyah(surah,ayah,'repeat',playState.repeatLeft-1);return;}
    if(playState.mode==='continue'&&ayah<SURAHS78[surah-1][1]){playAyah(surah,ayah+1,'continue',0);return;}
    stopAyah();
  };
  ayahAudio.onerror=function(){stopAyah();alert('الصوت محتاج نت، اتأكد من النت وجرّب تاني');};
  var p=ayahAudio.play();
  if(p&&p.catch)p.catch(function(){});
}
function openAyahSheet(surah,ayah){
  closeSheet();
  var dir=lsGet('mirath78_reciter','Husary_128kbps');
  sheet78=el('div','m78-sheet');
  var title=el('div','m78-sheet-title','🔊 الآية '+toAr(ayah)+' من سورة '+SURAHS78[surah-1][0]);
  sheet78.appendChild(title);
  sheet78.appendChild(el('div','m78-sheet-sub','اختار الشيخ اللي يقراها لك:'));
  var recRow=el('div','m78-rec-row');
  RECITERS.forEach(function(r){
    var b=el('button','m78-rec'+(r.dir===dir?' on':''),r.name);
    b.onclick=function(){lsSet('mirath78_reciter',r.dir);openAyahSheet(surah,ayah);};
    recRow.appendChild(b);
  });
  sheet78.appendChild(recRow);
  var row=el('div','miro-row');row.style.marginTop='12px';
  var b1=el('button','miro-row-btn','▶️ اسمع الآية');
  b1.onclick=function(){playAyah(surah,ayah,'once',0);};
  var b2=el('button','miro-row-btn','🔁 كررها ٣ مرات');
  b2.onclick=function(){playAyah(surah,ayah,'repeat',3);};
  var b3=el('button','miro-row-btn','⏩ اسمع وكمل');
  b3.onclick=function(){playAyah(surah,ayah,'continue',0);};
  row.appendChild(b1);row.appendChild(b2);row.appendChild(b3);
  sheet78.appendChild(row);
  var row2=el('div','miro-row');row2.style.marginTop='10px';
  var stop=el('button','miro-row-btn','⏹️ إيقاف الصوت');
  stop.onclick=function(){stopAyah();};
  var mark=el('button','miro-row-btn','📌 وقفت هنا');
  mark.onclick=function(){lsSet('mirath_mushaf_bm',{surah:surah,ayah:ayah});mark.textContent='✅ اتحفظت علامتك';};
  var close=el('button','miro-row-btn','✕ اقفل');
  close.onclick=closeSheet;
  row2.appendChild(stop);row2.appendChild(mark);row2.appendChild(close);
  sheet78.appendChild(row2);
  document.body.appendChild(sheet78);
}
function openMushaf78(){
  var body=openOverlay78('📖 المصحف بالصوت');
  note(body,'افتح أي سورة، ودوس على الآية أو دوس عليها مطوّل، هيطلع لك اختيار الشيخ اللي يقراها لك بصوته.');
  var bm=lsGet('mirath_mushaf_bm',null);
  if(bm&&bm.surah){
    bigBtn(body,'📌 أكمل من حيث وقفت: سورة '+SURAHS78[bm.surah-1][0]+' آية '+toAr(bm.ayah||1),function(){openSurah78(bm.surah,bm.ayah||1);});
  }
  var input=el('input','mirath8-input');input.placeholder='ابحث باسم السورة…';input.type='text';
  body.appendChild(input);
  var list=el('div');body.appendChild(list);
  function renderList(){
    list.innerHTML='';
    var q=normAr(input.value);
    for(var i=0;i<114;i++){
      if(q&&normAr(SURAHS78[i][0]).indexOf(q)===-1&&String(i+1)!==input.value.trim())continue;
      (function(n){
        var b=el('button','mirath8-surah');
        var right=el('span');
        right.appendChild(el('span','no',toAr(n)));
        right.appendChild(el('span','nm','سورة '+SURAHS78[n-1][0]));
        b.appendChild(right);
        b.appendChild(el('span','ct',toAr(SURAHS78[n-1][1])+' آية'));
        b.onclick=function(){openSurah78(n,1);};
        list.appendChild(b);
      })(i+1);
    }
    if(!list.children.length)list.appendChild(el('div','mirath8-note','مفيش سورة بالاسم ده.'));
  }
  input.oninput=renderList;
  renderList();
}
function openSurah78(n,focusAyah){
  stopAyah();closeSheet();
  var body=openOverlay78('سورة '+SURAHS78[n-1][0]);
  var font=lsGet('mirath_mushaf_font',23);
  var bar=el('div','mirath7-fsbar');
  var minus=el('button',null,'أ-');var plus=el('button',null,'أ+');
  var prev=el('button',null,'◀ السابقة');var next=el('button',null,'التالية ▶');
  if(n<=1)prev.disabled=true;if(n>=114)next.disabled=true;
  prev.onclick=function(){if(n>1)openSurah78(n-1,1);};
  next.onclick=function(){if(n<114)openSurah78(n+1,1);};
  bar.appendChild(prev);bar.appendChild(minus);bar.appendChild(plus);bar.appendChild(next);
  body.appendChild(bar);
  note(body,'🔊 دوس على أي آية أو دوس عليها مطوّل، واختار الشيخ يقراها لك.');
  var holder=el('div');body.appendChild(holder);
  holder.appendChild(el('div','mirath8-note','جاري تحميل السورة…'));
  function show(ayahs){
    holder.innerHTML='';
    ayahs=ayahs.map(function(t){return t.replace(/ٱ/g,'ا').replace(/[\u0640\u0653\u0654\u0655\u0670\u06D6-\u06ED]/g,'');});
    var basmalaShown=false;
    if(n!==1&&n!==9&&ayahs.length){
      var plain=ayahs[0].replace(/[\u064B-\u0652]/g,'');
      if(plain.indexOf('بسم الله الرحمن الرحيم')===0){
        ayahs=ayahs.slice();
        ayahs[0]=ayahs[0].split(' ').slice(4).join(' ');
        basmalaShown=true;
      }
    }
    if(basmalaShown){
      var bc=el('div','mirath7-reader-card');
      var bp=el('p','mirath8-ayah','بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ');
      bp.style.fontSize=font+'px';bp.style.textAlign='center';
      bc.appendChild(bp);holder.appendChild(bc);
    }
    var card=el('div','mirath7-reader-card');
    var p=el('p','mirath8-ayah');p.style.fontSize=font+'px';
    ayahs.forEach(function(t,i){
      var ayahNum=i+1;
      var span=el('span','m78-ayah',t+' ');
      span.id='m78-ayah-'+n+'-'+ayahNum;
      var num=el('span','num','('+toAr(ayahNum)+') ');
      span.appendChild(num);
      var timer=null;
      span.addEventListener('pointerdown',function(){
        timer=setTimeout(function(){openAyahSheet(n,ayahNum);try{if(navigator.vibrate)navigator.vibrate(50);}catch(e){}},550);
      });
      ['pointerup','pointerleave','pointercancel'].forEach(function(ev){
        span.addEventListener(ev,function(){if(timer){clearTimeout(timer);timer=null;}});
      });
      span.addEventListener('contextmenu',function(e){e.preventDefault();openAyahSheet(n,ayahNum);});
      span.addEventListener('click',function(){openAyahSheet(n,ayahNum);});
      p.appendChild(span);
    });
    card.appendChild(p);
    holder.appendChild(card);
    minus.onclick=function(){font=Math.max(17,font-2);lsSet('mirath_mushaf_font',font);show(ayahs);};
    plus.onclick=function(){font=Math.min(34,font+2);lsSet('mirath_mushaf_font',font);show(ayahs);};
    if(focusAyah&&focusAyah>1){
      setTimeout(function(){
        var t=document.getElementById('m78-ayah-'+n+'-'+focusAyah);
        if(t){t.classList.add('m78-playing');t.scrollIntoView({behavior:'smooth',block:'center'});}
      },200);
    }
  }
  var cacheKey='mirath_surah_v64_'+n;
  var cached=lsGet(cacheKey,null);
  if(cached&&cached.length){show(cached);return;}
  fetch('https://api.alquran.cloud/v1/surah/'+n+'/quran-simple')
    .then(function(r){return r.json();})
    .then(function(j){
      var ayahs=(j.data.ayahs||[]).map(function(a){return a.text;});
      if(!ayahs.length)throw new Error('empty');
      lsSet(cacheKey,ayahs);
      show(ayahs);
    })
    .catch(function(){
      holder.innerHTML='';
      holder.appendChild(el('div','mirath8-note','السورة دي لسه ما اتحملتش ومحتاجة نت أول مرة. اتأكد من النت وحاول تاني.'));
      var retry=el('button','miro-row-btn','🔄 حاول تاني');retry.style.width='100%';retry.style.marginTop='12px';
      retry.onclick=function(){openSurah78(n,focusAyah);};
      holder.appendChild(retry);
    });
}

/* ---------- Riyad as-Salihin ---------- */
function idbGet(key){
  return new Promise(function(resolve){
    try{
      var req=indexedDB.open('mirath-books',1);
      req.onupgradeneeded=function(){req.result.createObjectStore('kv');};
      req.onsuccess=function(){
        var tx=req.result.transaction('kv','readonly');
        var get=tx.objectStore('kv').get(key);
        get.onsuccess=function(){resolve(get.result||null);};
        get.onerror=function(){resolve(null);};
      };
      req.onerror=function(){resolve(null);};
    }catch(e){resolve(null);}
  });
}
function idbSet(key,val){
  try{
    var req=indexedDB.open('mirath-books',1);
    req.onupgradeneeded=function(){req.result.createObjectStore('kv');};
    req.onsuccess=function(){
      var tx=req.result.transaction('kv','readwrite');
      tx.objectStore('kv').put(val,key);
    };
  }catch(e){}
}
var RIYAD_URLS=[
  'https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@v1.2.0/db/by_book/other_books/RyadSalihin.json',
  'https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@main/db/by_book/other_books/RyadSalihin.json',
  'https://raw.githubusercontent.com/AhmedBaset/hadith-json/v1.2.0/db/by_book/other_books/RyadSalihin.json',
  'https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@v1.2.0/db/by_book/other_books/riyad_assalihin.json',
  'https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@v1.2.0/db/by_book/other_books/RiyadSalihin.json'
];
function parseRiyad(j){
  var hadiths=null,chapters={};
  if(Array.isArray(j))hadiths=j;
  else if(j&&Array.isArray(j.hadiths))hadiths=j.hadiths;
  else if(j&&Array.isArray(j.data))hadiths=j.data;
  if(j&&Array.isArray(j.chapters)){
    j.chapters.forEach(function(c){chapters[c.id]=c.arabic||c.name||c.title||'';});
  }
  if(!hadiths)return null;
  var out=[];
  hadiths.forEach(function(h,i){
    var text=h.arabic||h.text||'';
    if(!text)return;
    out.push({n:h.idInBook||(i+1),chapter:chapters[h.chapterId]||'',text:text});
  });
  out.sort(function(a,b){return a.n-b.n;});
  return out.length>100?out:null;
}
function openRiyad(){
  var body=openOverlay78('📚 رياض الصالحين');
  note(body,'كتاب رياض الصالحين للإمام النووي كامل، أحاديثه مرتبة ومرقمة. أول مرة هيتحمل بالنت وبعدين هيتحفظ في التطبيق.');
  var holder=el('div');body.appendChild(holder);
  holder.appendChild(el('div','mirath8-note','جاري تحميل الكتاب…'));
  function show(items){
    holder.innerHTML='';
    var bm=lsGet('mirath78_riyad_bm',null);
    if(bm!=null&&items[bm]){
      bigBtn(holder,'📌 أكمل من حيث وقفت: الحديث '+toAr(items[bm].n),function(){
        var t=document.getElementById('m78-riyad-'+bm);
        if(t)t.scrollIntoView({behavior:'smooth',block:'start'});
        else{shown=Math.min(items.length,bm+25);render();}
      });
    }
    var input=el('input','mirath8-input');input.placeholder='ابحث في رياض الصالحين…';input.type='text';
    holder.appendChild(input);
    var count=el('div','mirath8-note','');holder.appendChild(count);
    var list=el('div');holder.appendChild(list);
    var shown=25,filtered=items;
    function render(){
      list.innerHTML='';
      count.textContent='عدد الأحاديث: '+toAr(filtered.length);
      filtered.slice(0,shown).forEach(function(h){
        var idx=items.indexOf(h);
        var card=el('div','mirath7-reader-card');card.id='m78-riyad-'+idx;
        card.appendChild(el('h3',null,'الحديث '+toAr(h.n)+(h.chapter?' : '+h.chapter:'')));
        card.appendChild(el('p',null,h.text));
        var mark=el('button','mirath7-mark',lsGet('mirath78_riyad_bm',null)===idx?'📌 وقفت هنا':'📌 علّم مكان ما وقفت');
        mark.onclick=function(){lsSet('mirath78_riyad_bm',idx);mark.textContent='📌 وقفت هنا';};
        card.appendChild(mark);
        list.appendChild(card);
      });
      if(shown<filtered.length){
        var more=el('button','miro-row-btn','عرض أحاديث أكتر');more.style.width='100%';more.style.marginTop='12px';
        more.onclick=function(){shown+=25;render();};
        list.appendChild(more);
      }
    }
    input.oninput=function(){
      var q=normAr(input.value);
      filtered=q?items.filter(function(h){return normAr(h.text).indexOf(q)>-1||normAr(h.chapter).indexOf(q)>-1;}):items;
      shown=25;render();
    };
    render();
  }
  function fail(){
    holder.innerHTML='';
    holder.appendChild(el('div','mirath8-note','الكتاب محتاج نت أول مرة عشان يتحمل ويتحفظ. اتأكد من النت وحاول تاني.'));
    var retry=el('button','miro-row-btn','🔄 حاول تاني');retry.style.width='100%';retry.style.marginTop='12px';
    retry.onclick=openRiyad;holder.appendChild(retry);
  }
  idbGet('riyad78').then(function(cached){
    if(cached){
      try{var items=parseRiyad(JSON.parse(cached));if(items){show(items);return;}}catch(e){}
    }
    var i=0;
    function tryNext(){
      if(i>=RIYAD_URLS.length){fail();return;}
      fetch(RIYAD_URLS[i++]).then(function(r){
        if(!r.ok)throw new Error('bad');
        return r.text();
      }).then(function(text){
        var items=parseRiyad(JSON.parse(text));
        if(!items)throw new Error('parse');
        idbSet('riyad78',text);
        show(items);
      }).catch(function(){tryNext();});
    }
    tryNext();
  });
}

/* ---------- Ar-Raheeq Al-Makhtum ---------- */
function openRaheeq(){
  var body=openOverlay78('🌙 الرحيق المختوم');
  note(body,'كتاب الرحيق المختوم في السيرة النبوية، للشيخ صفي الرحمن المباركفوري. القراءة من المكتبة الشاملة، والتطبيق بيحفظ آخر صفحة وقفت عندها.');
  var page=lsGet('mirath78_raheeq_page',1);
  var label=el('div','mirath8-note','');body.appendChild(label);
  var frame=document.createElement('iframe');
  frame.className='m78-frame';
  frame.setAttribute('loading','lazy');
  body.appendChild(frame);
  function go(p){
    page=Math.max(1,Math.min(459,p));
    lsSet('mirath78_raheeq_page',page);
    label.textContent='صفحة '+toAr(page)+' من '+toAr(459);
    frame.src='https://shamela.ws/book/9820/'+page;
  }
  var row=el('div','miro-row');row.style.marginTop='12px';
  var prev=el('button','miro-row-btn','◀ الصفحة اللي قبلها');
  prev.onclick=function(){go(page-1);};
  var next=el('button','miro-row-btn','الصفحة اللي بعدها ▶');
  next.onclick=function(){go(page+1);};
  row.appendChild(prev);row.appendChild(next);body.appendChild(row);
  var row2=el('div','miro-row');row2.style.marginTop='10px';
  var toc=el('button','miro-row-btn','📑 فهرس الكتاب');
  toc.onclick=function(){frame.src='https://shamela.ws/book/9820';label.textContent='فهرس موضوعات الكتاب';};
  var start=el('button','miro-row-btn','⏮️ من أول الكتاب');
  start.onclick=function(){go(1);};
  var ext=el('button','miro-row-btn','↗️ فتح في الشاملة');
  ext.onclick=function(){window.open('https://shamela.ws/book/9820/'+page,'_blank');};
  row2.appendChild(toc);row2.appendChild(start);row2.appendChild(ext);body.appendChild(row2);
  note(body,'لو الصفحة مظهرتش جوه التطبيق، دوس «فتح في الشاملة» وهتفتح على طول. الكتاب محتاج نت للقراءة.');
  go(page);
}

/* ---------- Home buttons ---------- */
function ensureHome78(){
  try{injectAdhanOptions();}catch(e){}
  var tools=document.getElementById('miro-home-tools');
  if(!tools)return;
  var r8=document.getElementById('mirath8-row');
  if(r8){
    var btns=r8.querySelectorAll('button');
    for(var i=0;i<btns.length;i++){
      if(btns[i].textContent.indexOf('المصحف')>-1&&btns[i].textContent.indexOf('بحث')===-1&&!btns[i].dataset.m78){
        btns[i].dataset.m78='1';
        btns[i].textContent='📖 المصحف بالصوت';
        btns[i].onclick=openMushaf78;
      }
    }
  }
  if(document.getElementById('mirath78-row'))return;
  var row=el('div','miro-row');row.id='mirath78-row';
  var b1=el('button','miro-row-btn','📚 رياض الصالحين');b1.onclick=openRiyad;
  var b2=el('button','miro-row-btn','🌙 الرحيق المختوم');b2.onclick=openRaheeq;
  var b3=el('button','miro-row-btn','🕌 الأذان');b3.onclick=openAdhan;
  row.appendChild(b1);row.appendChild(b2);row.appendChild(b3);
  var share=document.getElementById('mirath9-share-row');
  if(share&&share.nextSibling)tools.insertBefore(row,share.nextSibling);
  else if(share)tools.appendChild(row);
  else if(r8&&r8.nextSibling)tools.insertBefore(row,r8.nextSibling);
  else tools.appendChild(row);
}
var observer78=new MutationObserver(function(){try{ensureHome78();}catch(e){}});
function start78(){
  try{ensureHome78();}catch(e){}
  observer78.observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start78);
else start78();
})();

}

(function(){try{
if(window.__mirathNew6)return;window.__mirathNew6=1;
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function toAr(s){return String(s).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
function pad3(n){n=String(n);while(n.length<3)n='0'+n;return n;}
var style=el('style');style.textContent='.m6-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.m6-card{background:var(--bg,#faf6ec);border:1px solid var(--line,#e5dcc3);border-radius:16px;padding:16px 8px;font-size:17px;font-weight:900;cursor:pointer;font-family:inherit;color:var(--emerald-deep,#07392a)}.m6-ayah{cursor:pointer;border-radius:8px;padding:2px}.m6-ayah:active{background:#ffe9a8}.m6-hide{filter:blur(7px)}.m6-names{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:12px}.m6-name{background:linear-gradient(145deg,#0e6b4f,#06231a);color:#ffe9a8;border:1px solid #b98a2f;border-radius:14px;padding:12px 4px;font-size:16px;font-weight:900;cursor:pointer;font-family:inherit}.m6-prog{height:16px;background:#e5dcc3;border-radius:99px;overflow:hidden;margin-top:10px}.m6-prog>div{height:100%;background:linear-gradient(90deg,#0e6b4f,#b98a2f)}';
document.head.appendChild(style);
function openOverlay(title){
  var old=document.querySelector('.m6-overlay');if(old)old.remove();
  var overlay=el('div','miro-overlay m6-overlay');
  var panel=el('div','miro-panel');
  var head=el('div','miro-panel-head');
  head.appendChild(el('div','miro-panel-title',title));
  var close=el('button','miro-close','✕');close.onclick=function(){overlay.remove();stopAudio();};
  head.appendChild(close);panel.appendChild(head);
  var body=el('div');panel.appendChild(body);
  overlay.appendChild(panel);
  overlay.addEventListener('click',function(e){if(e.target===overlay){overlay.remove();stopAudio();}});
  document.body.appendChild(overlay);
  return body;
}
function note(body,text){var n=el('div','mirath8-note',text);body.appendChild(n);return n;}
function bigBtn(body,text,fn){var b=el('button','miro-row-btn',text);b.style.width='100%';b.style.marginTop='12px';b.onclick=fn;body.appendChild(b);return b;}
function card(body,title,text){
  var c=el('div','mirath7-reader-card');
  if(title)c.appendChild(el('h3',null,title));
  if(text)c.appendChild(el('p',null,text));
  body.appendChild(c);return c;
}
var audio6=null;
function stopAudio(){try{if(audio6){audio6.pause();audio6=null;}}catch(e){}}
var RECITERS6=[['محمود خليل الحصري','Husary_128kbps'],['محمد صديق المنشاوي','Minshawy_Murattal_128kbps'],['عبد الباسط عبد الصمد','Abdul_Basit_Murattal_192kbps'],['مشاري راشد العفاسي','Alafasy_128kbps']];
function ayahAudioUrl(surah,ayah){
  var dir=lsGet('mirath78_reciter','Husary_128kbps');
  return 'https://everyayah.com/data/'+dir+'/'+pad3(surah)+pad3(ayah)+'.mp3';
}
function playAyah6(surah,ayah,repeatLeft,onDone){
  stopAudio();
  audio6=new Audio(ayahAudioUrl(surah,ayah));
  audio6.onended=function(){
    if(repeatLeft>1){playAyah6(surah,ayah,repeatLeft-1,onDone);}
    else if(onDone)onDone();
  };
  var p=audio6.play();if(p&&p.catch)p.catch(function(){});
}
/* ---------- Mushaf pages 1-604 + tafsir + memorization ---------- */
function openPages(startPage){
  var body=openOverlay('📖 صفحات المصحف');
  note(body,'المصحف بالصفحات المرقمة من ١ لـ ٦٠٤ زي المصحف الورقي. دوس على الآية عشان تسمعها وتشوف تفسيرها.');
  var page=lsGet('mirath6_page',1);
  if(startPage)page=startPage;
  var edition=lsGet('mirath6_edition','quran-uthmani');
  var hide=lsGet('mirath6_hide',0);
  var row=el('div','miro-row');row.style.marginTop='12px';
  var uth=el('button','miro-row-btn','رسم عثماني');
  var sim=el('button','miro-row-btn','رسم إملائي');
  var hid=el('button','miro-row-btn',hide?'👁️ إظهار النص':'🙈 تحفيظ: إخفاء النص');
  row.appendChild(uth);row.appendChild(sim);body.appendChild(row);
  var rowH=el('div','miro-row');rowH.style.marginTop='10px';rowH.appendChild(hid);body.appendChild(rowH);
  var label=note(body,'');
  var holder=el('div');body.appendChild(holder);
  var nav=el('div','miro-row');nav.style.marginTop='12px';
  var prev=el('button','miro-row-btn','◀ الصفحة اللي قبلها');
  var next=el('button','miro-row-btn','الصفحة اللي بعدها ▶');
  nav.appendChild(prev);nav.appendChild(next);body.appendChild(nav);
  var jumpRow=el('div','miro-row');jumpRow.style.marginTop='10px';
  var jump=el('input','mirath8-input');jump.type='number';jump.placeholder='رقم الصفحة من ١ لـ ٦٠٤';jump.style.flex='2';
  var goBtn=el('button','miro-row-btn','روح للصفحة');
  jumpRow.appendChild(jump);jumpRow.appendChild(goBtn);body.appendChild(jumpRow);
  function markEdition(){
    uth.style.opacity=edition==='quran-uthmani'?'1':'0.55';
    sim.style.opacity=edition==='quran-simple'?'1':'0.55';
  }
  function render(data){
    holder.innerHTML='';
    var ayahs=data.ayahs||[];
    var juz=ayahs.length?ayahs[0].juz:'';
    label.textContent='صفحة '+toAr(page)+' من '+toAr(604)+(juz?' • الجزء '+toAr(juz):'');
    var lastSurah=0,para=null;
    ayahs.forEach(function(a){
      if(a.surah.number!==lastSurah){
        lastSurah=a.surah.number;
        var h=card(holder,'سورة '+a.surah.name.replace('سورة ',''),'');
        para=el('p','mirath8-ayah');para.style.fontSize='24px';para.style.lineHeight='2.1';
        h.appendChild(para);
      }
      var span=el('span','m6-ayah'+(hide?' m6-hide':''),a.text+' ');
      var num=el('span','num','('+toAr(a.numberInSurah)+') ');
      span.appendChild(num);
      (function(surah,ayah,spanEl){
        spanEl.onclick=function(){
          if(hide&&spanEl.classList.contains('m6-hide')){spanEl.classList.remove('m6-hide');return;}
          openAyahSheet6(surah,ayah);
        };
      })(a.surah.number,a.numberInSurah,span);
      para.appendChild(span);
    });
  }
  function load(p){
    page=Math.max(1,Math.min(604,p));
    lsSet('mirath6_page',page);
    markEdition();
    label.textContent='جاري تحميل صفحة '+toAr(page)+'…';
    var cacheKey='mirath6_pg_'+edition+'_'+page;
    var cached=lsGet(cacheKey,null);
    if(cached){render(cached);return;}
    fetch('https://api.alquran.cloud/v1/page/'+page+'/'+edition)
      .then(function(r){return r.json();})
      .then(function(j){
        if(j&&j.data){try{lsSet(cacheKey,j.data);}catch(e){}render(j.data);}
        else label.textContent='حصلت مشكلة، حاول تاني.';
      })
      .catch(function(){label.textContent='الصفحة محتاجة نت أول مرة عشان تتحمل وتتحفظ.';});
  }
  uth.onclick=function(){edition='quran-uthmani';lsSet('mirath6_edition',edition);load(page);};
  sim.onclick=function(){edition='quran-simple';lsSet('mirath6_edition',edition);load(page);};
  hid.onclick=function(){hide=hide?0:1;lsSet('mirath6_hide',hide);hid.textContent=hide?'👁️ إظهار النص':'🙈 تحفيظ: إخفاء النص';load(page);};
  prev.onclick=function(){load(page-1);};
  next.onclick=function(){load(page+1);};
  goBtn.onclick=function(){var p=parseInt(jump.value,10);if(p)load(p);};
  load(page);
}
function openAyahSheet6(surah,ayah){
  var body=openOverlay('الآية '+toAr(ayah));
  note(body,'اختر الشيخ واسمع الآية، أو شوف تفسيرها الميسر.');
  var sel=el('select','miro-select');
  RECITERS6.forEach(function(r){
    var opt=el('option',null,'بصوت: '+r[0]);opt.value=r[1];
    if(r[1]===lsGet('mirath78_reciter','Husary_128kbps'))opt.selected=true;
    sel.appendChild(opt);
  });
  sel.onchange=function(){lsSet('mirath78_reciter',sel.value);};
  body.appendChild(sel);
  bigBtn(body,'▶️ اسمع الآية',function(){playAyah6(surah,ayah,1);});
  bigBtn(body,'🔁 كرر الآية ٣ مرات للتحفيظ',function(){playAyah6(surah,ayah,3);});
  bigBtn(body,'⏭️ اسمع وكمل اللي بعدها',function(){
    (function nextA(s,a){
      playAyah6(s,a,1,function(){nextA(s,a+1);});
    })(surah,ayah);
  });
  bigBtn(body,'⏹️ وقف الصوت',function(){stopAudio();});
  var tafsirHolder=el('div');body.appendChild(tafsirHolder);
  bigBtn(body,'📚 التفسير الميسر',function(){
    tafsirHolder.innerHTML='';
    note(tafsirHolder,'جاري تحميل التفسير…');
    fetch('https://api.alquran.cloud/v1/ayah/'+surah+':'+ayah+'/ar.muyassar')
      .then(function(r){return r.json();})
      .then(function(j){
        tafsirHolder.innerHTML='';
        if(j&&j.data&&j.data.text)card(tafsirHolder,'التفسير الميسر',j.data.text);
        else note(tafsirHolder,'التفسير مش متاح دلوقتي، حاول تاني.');
      })
      .catch(function(){tafsirHolder.innerHTML='';note(tafsirHolder,'التفسير محتاج نت.');});
  });
}
/* ---------- Khatma plan ---------- */
function openKhatma(){
  var body=openOverlay('🏁 خطة الختمة');
  note(body,'اختر تختم في قد ايه، والتطبيق يحسبلك تقرأ كام صفحة كل يوم ويتابعك.');
  var plan=lsGet('mirath6_khatma',null);
  var info=el('div');body.appendChild(info);
  function show(){
    info.innerHTML='';
    if(!plan){note(info,'لسه مفيش خطة. اختر من تحت وابدأ.');return;}
    var perDay=Math.ceil(604/plan.days);
    var start=new Date(plan.start);start.setHours(0,0,0,0);
    var today=new Date();today.setHours(0,0,0,0);
    var dayNum=Math.floor((today-start)/86400000)+1;
    var target=Math.min(604,dayNum*perDay);
    var current=lsGet('mirath6_page',1);
    var pct=Math.min(100,Math.round(current/604*100));
    card(info,'خطتك','تختم في '+toAr(plan.days)+' يوم، يعني '+toAr(perDay)+' صفحة كل يوم. النهاردة اليوم '+toAr(Math.max(1,dayNum))+'، والمفروض تكون وصلت لصفحة '+toAr(target)+'. انت واقف عند صفحة '+toAr(current)+' ('+toAr(pct)+'٪).');
    var prog=el('div','m6-prog');var fill=el('div');fill.style.width=pct+'%';prog.appendChild(fill);info.appendChild(prog);
    bigBtn(info,'📖 أكمل من صفحتي '+toAr(current),function(){openPages(current);});
  }
  [30,60,90].forEach(function(d){
    bigBtn(body,'أختم في '+toAr(d)+' يوم ('+toAr(Math.ceil(604/d))+' صفحة في اليوم)',function(){
      plan={days:d,start:Date.now()};
      lsSet('mirath6_khatma',plan);
      show();
    });
  });
  show();
}
/* ---------- Asma Allah ---------- */
var ASMA='الرحمن|واسع الرحمة بكل خلقه|الرحيم|المنعم على عباده المؤمنين|الملك|المتصرف في ملكه كيف يشاء|القدوس|المنزه عن كل نقص|السلام|السالم من كل عيب ومسلم عباده|المؤمن|المصدق وعده والمؤمن عباده من الخوف|المهيمن|الرقيب على كل شيء|العزيز|الغالب الذي لا يقهر|الجبار|العالي الذي يجبر الكسير|المتكبر|المتعالي عن صفات الخلق|الخالق|المبدع لكل شيء|البارئ|المنشئ الخلق بلا مثال|المصور|المصور خلقه كيف يشاء|الغفار|كثير المغفرة لعباده|القهار|الغالب لكل شيء|الوهاب|كثير العطاء بلا عوض|الرزاق|المتكفل بأرزاق العباد|الفتاح|الحاكم بين عباده وفاتح أبواب الرحمة|العليم|المحيط علمه بكل شيء|القابض|القابض الرزق بحكمته|الباسط|الباسط الرزق لمن يشاء|الخافض|الخافض للجبارين|الرافع|الرافع لأوليائه|المعز|المعز لمن أطاعه|المذل|المذل لمن عصاه|السميع|الذي يسمع كل شيء|البصير|الذي يبصر كل شيء|الحكم|العدل في حكمه|العدل|المنزه عن الظلم|اللطيف|البر بعباده الرفيق بهم|الخبير|العالم ببواطن الأمور|الحليم|الذي لا يعجل بالعقوبة|العظيم|ذو العظمة والجلال|الغفور|الساتر ذنوب عباده|الشكور|المجازي على العمل القليل بالكثير|العلي|المتعالي فوق خلقه|الكبير|الأكبر من كل شيء|الحفيظ|الحافظ لكل شيء|المقيت|الموصل لكل مخلوق رزقه|الحسيب|الكافي عباده والمحاسبهم|الجليل|ذو الجلال والعظمة|الكريم|كثير الخير والعطاء|الرقيب|المطلع على كل شيء|المجيب|المجيب دعاء من دعاه|الواسع|الواسع علمه ورحمته ورزقه|الحكيم|المحكم خلقه وأمره|الودود|المحب لعباده الصالحين|المجيد|الواسع الكرم والشرف|الباعث|الباعث الخلق يوم القيامة|الشهيد|الحاضر الذي لا يغيب عنه شيء|الحق|الثابت الذي لا يزول|الوكيل|المتكفل بأمور عباده|القوي|كامل القدرة|المتين|شديد القوة|الولي|المتولي أمور عباده|الحميد|المستحق للحمد|المحصي|المحيط بكل شيء عددا|المبدئ|المنشئ الخلق ابتداء|المعيد|المعيد الخلق بعد الموت|المحيي|المعطي الحياة|المميت|المقدر الموت على خلقه|الحي|كامل الحياة لا يموت|القيوم|القائم بنفسه المقيم لغيره|الواجد|الغني الذي لا يفتقر|الماجد|الواسع الكرم والشرف|الواحد|المتفرد بالألوهية|الأحد|المتفرد بالكمال لا شريك له|الصمد|السيد الذي تصمد إليه الخلائق|القادر|كامل القدرة|المقتدر|التام القدرة|المقدم|المقدم من يشاء بفضله|المؤخر|المؤخر من يشاء بعدله|الأول|الذي ليس قبله شيء|الآخر|الذي ليس بعده شيء|الظاهر|الذي ليس فوقه شيء|الباطن|الذي ليس دونه شيء|الوالي|المالك المتصرف|المتعالي|المنزه عن كل نقص|البر|اللطيف بعباده المحسن إليهم|التواب|القابل توبة عباده|المنتقم|المنتقم ممن عصاه بعدله|العفو|المتجاوز عن الذنوب|الرؤوف|شديد الرحمة بعباده|مالك الملك|المتصرف في ملكه|ذو الجلال والإكرام|المستحق للإجلال والإكرام|المقسط|العدل في حكمه|الجامع|الجامع الخلق ليوم لا ريب فيه|الغني|المستغني عن كل ما سواه|المغني|المغني من يشاء من عباده|المانع|المانع عطاءه عمن يشاء بحكمته|الضار|المقدر الضر بحكمته|النافع|المقدر النفع لمن يشاء|النور|نور السماوات والأرض|الهادي|الهادي عباده إلى الحق|البديع|المبدع خلقه بلا مثال|الباقي|الدائم الذي لا يفنى|الوارث|الباقي بعد فناء خلقه|الرشيد|المرشد خلقه لمصالحهم|الصبور|الذي لا يعجل بالعقوبة';
function openAsma(){
  var body=openOverlay('🌿 أسماء الله الحسنى');
  note(body,'دوس على الاسم عشان تشوف معناه. قال النبي ﷺ: إن لله تسعة وتسعين اسما، من أحصاها دخل الجنة.');
  var parts=ASMA.split('|');
  var grid=el('div','m6-names');body.appendChild(grid);
  var meaning=el('div');body.appendChild(meaning);
  for(var i=0;i+1<parts.length;i+=2){
    (function(name,mean){
      var b=el('button','m6-name',name);
      b.onclick=function(){
        meaning.innerHTML='';
        card(meaning,name,mean);
        meaning.scrollIntoView({behavior:'smooth',block:'center'});
      };
      grid.appendChild(b);
    })(parts[i],parts[i+1]);
  }
}
/* ---------- Duas by situation ---------- */
var DUAS=[
['😔 هم وحزن','اللهم إني أعوذ بك من الهم والحزن، والعجز والكسل، والبخل والجبن، وضلع الدين وغلبة الرجال.','متفق عليه'],
['😔 هم وحزن','لا إله إلا أنت سبحانك إني كنت من الظالمين.','دعاء يونس عليه السلام، الترمذي'],
['💸 دين وضيق','اللهم اكفني بحلالك عن حرامك، وأغنني بفضلك عمن سواك.','الترمذي'],
['💸 دين وضيق','اللهم إني أعوذ بك من غلبة الدين وقهر الرجال.','النسائي'],
['🤲 كرب شديد','لا إله إلا الله العظيم الحليم، لا إله إلا الله رب العرش العظيم، لا إله إلا الله رب السماوات ورب الأرض ورب العرش الكريم.','متفق عليه'],
['🤲 كرب شديد','يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله، ولا تكلني إلى نفسي طرفة عين.','الترمذي'],
['🏥 مرض','اللهم رب الناس، أذهب الباس، اشف أنت الشافي، لا شفاء إلا شفاؤك، شفاء لا يغادر سقما.','متفق عليه'],

['🏥 مرض','أسأل الله العظيم رب العرش العظيم أن يشفيك.','الترمذي، تقال سبع مرات'],
['✈️ سفر','الله أكبر، الله أكبر، الله أكبر، سبحان الذي سخر لنا هذا وما كنا له مقرنين، وإنا إلى ربنا لمنقلبون. اللهم إنا نسألك في سفرنا هذا البر والتقوى، ومن العمل ما ترضى.','مسلم'],
['🌧️ رزق','اللهم ارزقني رزقا حلالا طيبا واسعا من غير تعب ولا مشقة، وبارك لي فيه.','دعاء عام'],
['🌙 قبل النوم','باسمك اللهم أموت وأحيا.','البخاري'],
['🧭 استخارة','اللهم إني أستخيرك بعلمك، وأستقدرك بقدرتك، وأسألك من فضلك العظيم، فإنك تقدر ولا أقدر، وتعلم ولا أعلم، وأنت علام الغيوب. اللهم إن كنت تعلم أن هذا الأمر خير لي في ديني ومعاشي وعاقبة أمري فاقدره لي ويسره لي ثم بارك لي فيه، وإن كنت تعلم أن هذا الأمر شر لي في ديني ومعاشي وعاقبة أمري فاصرفه عني واصرفني عنه، واقدر لي الخير حيث كان ثم أرضني به.','البخاري، وتسمي حاجتك مكان هذا الأمر'],
['👨‍👩‍👧 للوالدين','رب ارحمهما كما ربياني صغيرا.','الإسراء ٢٤'],
['🕌 دخول المسجد','اللهم افتح لي أبواب رحمتك.','مسلم'],
['🕌 الخروج من المسجد','اللهم إني أسألك من فضلك.','مسلم']
];
function openDuas(){
  var body=openOverlay('🤲 أدعية حسب الحال');
  note(body,'اختار حالتك وادعي بيقين، ربنا قريب مجيب.');
  var cats={};
  DUAS.forEach(function(d){cats[d[0]]=1;});
  var holder=el('div');body.appendChild(holder);
  function show(cat){
    holder.innerHTML='';
    DUAS.forEach(function(d){
      if(cat&&d[0]!==cat)return;
      card(holder,d[0],d[1]+'\n('+d[2]+')');
    });
  }
  var grid=el('div','m6-grid');body.insertBefore(grid,holder);
  Object.keys(cats).forEach(function(cat){
    var b=el('button','m6-card',cat);
    b.onclick=function(){show(cat);};
    grid.appendChild(b);
  });
  show(null);
}
/* ---------- Ruqyah ---------- */
function openRuqyah(){
  var body=openOverlay('🛡️ الرقية الشرعية');
  note(body,'الرقية من القرآن والسنة، تقرأ بيقين وتوكل على الله وحده.');
  card(body,'الفاتحة','بسم الله الرحمن الرحيم، الحمد لله رب العالمين، الرحمن الرحيم، مالك يوم الدين، إياك نعبد وإياك نستعين، اهدنا الصراط المستقيم، صراط الذين أنعمت عليهم غير المغضوب عليهم ولا الضالين.');
  card(body,'آية الكرسي','الله لا إله إلا هو الحي القيوم، لا تأخذه سنة ولا نوم، له ما في السماوات وما في الأرض، من ذا الذي يشفع عنده إلا بإذنه، يعلم ما بين أيديهم وما خلفهم، ولا يحيطون بشيء من علمه إلا بما شاء، وسع كرسيه السماوات والأرض، ولا يؤوده حفظهما، وهو العلي العظيم. (البقرة ٢٥٥)');
  card(body,'المعوذات','قل هو الله أحد، الله الصمد، لم يلد ولم يولد، ولم يكن له كفوا أحد. وقل أعوذ برب الفلق، من شر ما خلق، ومن شر غاسق إذا وقب، ومن شر النفاثات في العقد، ومن شر حاسد إذا حسد. وقل أعوذ برب الناس، ملك الناس، إله الناس، من شر الوسواس الخناس، الذي يوسوس في صدور الناس، من الجنة والناس. تقرأ ثلاث مرات.');
  card(body,'دعاء الرقية','بسم الله أرقيك، من كل شيء يؤذيك، من شر كل نفس أو عين حاسد، الله يشفيك، بسم الله أرقيك. (مسلم)');
  card(body,'دعاء الشفاء','اللهم رب الناس، أذهب الباس، اشف أنت الشافي، لا شفاء إلا شفاؤك، شفاء لا يغادر سقما. (متفق عليه)');
  bigBtn(body,'▶️ اسمع الفاتحة والمعوذات',function(){
    var seq=[[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[112,1],[112,2],[112,3],[112,4],[113,1],[113,2],[113,3],[113,4],[113,5],[114,1],[114,2],[114,3],[114,4],[114,5],[114,6]];
    var i=0;
    (function next(){
      if(i>=seq.length)return;
      var s=seq[i++];playAyah6(s[0],s[1],1,next);
    })();
  });
  bigBtn(body,'⏹️ وقف الصوت',function(){stopAudio();});
}
/* ---------- Fiqh basics ---------- */
function openFiqh(){
  var body=openOverlay('📿 فقه مبسط');
  note(body,'الأساسيات اللي كل مسلم محتاجها، ببساطة ومن غير تعقيد.');
  card(body,'الوضوء خطوة خطوة','١- النية والتسمية: بسم الله.\n٢- غسل الكفين ثلاث مرات.\n٣- المضمضة والاستنشاق ثلاث مرات.\n٤- غسل الوجه ثلاث مرات.\n٥- غسل اليدين إلى المرفقين ثلاث مرات، اليمنى ثم اليسرى.\n٦- مسح الرأس والأذنين مرة واحدة.\n٧- غسل الرجلين إلى الكعبين ثلاث مرات، اليمنى ثم اليسرى.\n٨- تقول: أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمدا عبده ورسوله.');
  card(body,'الصلاة خطوة خطوة','١- استقبال القبلة والنية.\n٢- تكبيرة الإحرام: الله أكبر.\n٣- دعاء الاستفتاح ثم الفاتحة وسورة.\n٤- الركوع: سبحان ربي العظيم ثلاثا.\n٥- الرفع: سمع الله لمن حمده، ربنا ولك الحمد.\n٦- السجود: سبحان ربي الأعلى ثلاثا.\n٧- الجلوس بين السجدتين ثم السجدة الثانية.\n٨- التشهد في آخر الصلاة ثم التسليم يمينا ويسارا.');

  card(body,'الصيام','الصيام من الفجر إلى المغرب عن الأكل والشرب والجماع بنية. رمضان فرض، والاثنين والخميس والأيام البيض سنة. من أفطر في رمضان بعذر كمرض أو سفر يقضي، والحائض تقضي الصيام ولا تقضي الصلاة.');
  card(body,'الزكاة','زكاة المال ٢.٥٪ إذا بلغ النصاب، وهو ما يعادل ٨٥ جرام ذهب، ومر عليه سنة هجرية. زكاة الفطر صاع من طعام عن كل فرد قبل صلاة العيد.');
  card(body,'الغسل','الغسل واجب بعد الجنابة والحيض والنفاس. صورته المجزئة: النية ثم تعميم الجسد بالماء مع المضمضة والاستنشاق. والكاملة: الوضوء أولا ثم غسل الرأس ثلاثا ثم سائر الجسد.');
  card(body,'التيمم','عند فقد الماء أو العجز عن استعماله: النية، ثم ضرب التراب الطاهر بالكفين ضربة واحدة ومسح الوجه والكفين.');
}
/* ---------- Zakat calculator ---------- */
function openZakat(){
  var body=openOverlay('🧮 حاسبة الزكاة');
  note(body,'اكتب اللي عندك وسعر جرام الذهب النهاردة، والتطبيق يحسبلك زكاتك. النصاب ٨٥ جرام ذهب، والزكاة ٢.٥٪.');
  function field(labelText){
    note(body,labelText);
    var input=el('input','mirath8-input');input.type='number';input.placeholder='٠';
    body.appendChild(input);return input;
  }
  var money=field('فلوس كاش وفي البنك');
  var gold=field('ذهب بالجرام');
  var goldPrice=field('سعر جرام الذهب النهاردة');
  var trade=field('بضاعة تجارة بسعر البيع');
  var debts=field('ديون عليك تخصمها');
  var result=el('div');body.appendChild(result);
  bigBtn(body,'احسب الزكاة',function(){
    function n(x){return parseFloat(x.value)||0;}
    var total=n(money)+n(gold)*n(goldPrice)+n(trade)-n(debts);
    var nisab=85*n(goldPrice);
    result.innerHTML='';
    if(n(goldPrice)<=0){note(result,'اكتب سعر جرام الذهب الأول عشان نحسب النصاب.');return;}
    if(total<nisab){
      card(result,'النتيجة','اللي عندك '+toAr(Math.round(total).toLocaleString('en'))+'، والنصاب '+toAr(Math.round(nisab).toLocaleString('en'))+'. لسه مبلغتش النصاب، مفيش زكاة واجبة، والصدقة بابها مفتوح.');
    }else{
      card(result,'زكاتك','اللي عندك '+toAr(Math.round(total).toLocaleString('en'))+'، وزكاته '+toAr(Math.round(total*0.025).toLocaleString('en'))+'، بشرط يكون مر عليه سنة هجرية. تقبل الله منك.');
    }
  });
}
/* ---------- Prophets stories ---------- */
var PROPHETS=[
['آدم عليه السلام','أبو البشر، خلقه الله بيده وعلمه الأسماء، وأسكنه الجنة ثم أهبطه إلى الأرض بعد أكله من الشجرة، فتاب الله عليه.'],
['نوح عليه السلام','لبث في قومه ألف سنة إلا خمسين عاما يدعوهم إلى التوحيد، فكذبوه، فأنجاه الله ومن آمن معه في السفينة وأغرق الكافرين.'],
['إبراهيم عليه السلام','خليل الرحمن، حطم الأصنام ودعا قومه، وألقي في النار فكانت بردا وسلاما، ورفع قواعد الكعبة مع ابنه إسماعيل.'],
['إسماعيل عليه السلام','الذبيح الذي صبر على أمر الله، وفداه الله بذبح عظيم، وهو أبو العرب وباني الكعبة مع أبيه.'],
['يوسف عليه السلام','رأى الرؤيا صغيرا، وألقي في الجب وبِيع عبدا وسجن ظلما، ثم مكنه الله في الأرض فصار على خزائن مصر، وعفا عن إخوته.'],
['أيوب عليه السلام','مثال الصبر، ابتلي في ماله وأهله وصحته سنين طويلة فما زاد على أن قال: مسني الضر وأنت أرحم الراحمين، فكشف الله ضره.'],
['موسى عليه السلام','كليم الله، أرسل إلى فرعون، وشق الله له البحر فنجا وقومه وغرق فرعون، وأنزل عليه التوراة.'],
['داود عليه السلام','آتاه الله الملك والحكمة، وألان له الحديد، وعلمه صنعة الدروع، وكان يسبح الجبال والطير معه.'],
['سليمان عليه السلام','سخر الله له الريح والجن والطير، وعلمه منطق الطير، وآتاه ملكا لا ينبغي لأحد من بعده.'],
['يونس عليه السلام','خرج مغاضبا فالتقمه الحوت، فنادى في الظلمات: لا إله إلا أنت سبحانك إني كنت من الظالمين، فنجاه الله.'],
['زكريا ويحيى عليهما السلام','دعا زكريا ربه وهو شيخ وامرأته عاقر فبشره الله بيحيى، وكان يحيى سيدا وحصورا ونبيا من الصالحين.'],
['عيسى عليه السلام','ولد من مريم البتول بمعجزة، وتكلم في المهد، وأحيا الموتى وأبرأ الأكمه والأبرص بإذن الله، ورفعه الله إليه.'],
['محمد ﷺ','خاتم الأنبياء، بعث رحمة للعالمين، أنزل عليه القرآن، وهاجر إلى المدينة وأقام دولة الإسلام، وبلغ الرسالة وأدى الأمانة.']
];
function openProphets(){
  var body=openOverlay('📜 قصص الأنبياء');
  note(body,'قصص مختصرة للعبرة، والتفاصيل في كتاب الرحيق المختوم وكتب السيرة.');
  PROPHETS.forEach(function(p){card(body,p[0],p[1]);});
}
/* ---------- Cities outside Egypt ---------- */
var WORLD_CITIES=[
['مكة المكرمة',21.422,39.826],['المدينة المنورة',24.467,39.611],['الرياض',24.714,46.675],['جدة',21.543,39.173],

['القدس',31.768,35.214],['عمان',31.954,35.935],['دمشق',33.513,36.292],['بيروت',33.894,35.502],
['بغداد',33.315,44.366],['الكويت',29.376,47.977],['الدوحة',25.285,51.531],['دبي',25.205,55.271],
['أبوظبي',24.453,54.377],['مسقط',23.588,58.383],['المنامة',26.228,50.586],['صنعاء',15.369,44.191],
['الخرطوم',15.501,32.560],['طرابلس ليبيا',32.896,13.193],['تونس',36.807,10.181],['الجزائر',36.737,3.087],
['الرباط',34.021,-6.842],['نواكشوط',18.086,-15.978],['إسطنبول',41.008,28.978],['لندن',51.507,-0.128],
['باريس',48.857,2.352],['برلين',52.520,13.405],['روما',41.903,12.496],['مدريد',40.417,-3.704],
['نيويورك',40.713,-74.006],['تورونتو',43.653,-79.383]
];
function openWorldCities(){
  var body=openOverlay('🌍 مدن بره مصر');
  note(body,'لو عايش أو مسافر بره مصر اختر مدينتك والمواقيت تتظبط عليها. طريقة الحساب تفضل المصرية، فممكن فرق دقايق بسيطة عن تقويم البلد.');
  var grid=el('div','m6-grid');body.appendChild(grid);
  WORLD_CITIES.forEach(function(c){
    var b=el('button','m6-card',c[0]);
    b.onclick=function(){
      var s=lsGet('miro_settings_v1',{});
      s.useLocation=true;s.lat=c[1];s.lon=c[2];s.locationName=c[0];
      if(!s.city)s.city='القاهرة';
      lsSet('miro_settings_v1',s);
      note(body,'اتظبطت المواقيت على '+c[0]+'، جاري إعادة فتح التطبيق…');
      setTimeout(function(){location.reload();},900);
    };
    grid.appendChild(b);
  });
  bigBtn(body,'🇪🇬 رجوع لمدن مصر',function(){
    var s=lsGet('miro_settings_v1',{});
    s.useLocation=false;lsSet('miro_settings_v1',s);
    setTimeout(function(){location.reload();},400);
  });
}
/* ---------- Extra alerts toggles ---------- */
function openExtraAlerts(){
  var body=openOverlay('⏰ تنبيهات زيادة');
  note(body,'شغل أو اقفل التنبيهات الزيادة، وبتتجدول مع تنبيهات الصلاة لوحدها.');
  var cfg=lsGet('mirath6_extra',{duha:true,qiyam:true,kahf:true,white:true});
  [['duha','☀️ صلاة الضحى'],['qiyam','🌙 قيام الليل قبل الفجر بساعة'],['kahf','📖 سورة الكهف يوم الجمعة'],['white','🌕 صيام الأيام البيض ١٣ و١٤ و١٥']].forEach(function(item){
    var b=bigBtn(body,(cfg[item[0]]?'✅ ':'⬜ ')+item[1],function(){
      cfg[item[0]]=!cfg[item[0]];
      lsSet('mirath6_extra',cfg);
      b.textContent=(cfg[item[0]]?'✅ ':'⬜ ')+item[1];
      if(window.__mirathSchedule6)window.__mirathSchedule6();
    });
  });
}
/* ---------- Menu ---------- */
function openMenu6(){
  var body=openOverlay('✨ أقسام جديدة');
  note(body,'أقسام وصلتلك في التحديث الجديد، اختر اللي تحبه.');
  var items=[
    ['📖 صفحات المصحف',function(){openPages();}],
    ['🏁 خطة الختمة',openKhatma],
    ['🌿 أسماء الله الحسنى',openAsma],
    ['🤲 أدعية حسب الحال',openDuas],
    ['🛡️ الرقية الشرعية',openRuqyah],
    ['📿 فقه مبسط',openFiqh],
    ['🧮 حاسبة الزكاة',openZakat],
    ['📜 قصص الأنبياء',openProphets],
    ['🌍 مدن بره مصر',openWorldCities],
    ['⏰ تنبيهات زيادة',openExtraAlerts]
  ];
  var grid=el('div','m6-grid');body.appendChild(grid);
  items.forEach(function(item){
    var b=el('button','m6-card',item[0]);
    b.onclick=item[1];
    grid.appendChild(b);
  });
}
function ensureMenuBtn(){
  try{
    var tools=document.getElementById('miro-home-tools');if(!tools)return;
    if(document.getElementById('mirath6-row'))return;
    var row=el('div','miro-row');row.id='mirath6-row';
    var b=el('button','miro-row-btn','✨ أقسام جديدة: مصحف بالصفحات وتفسير وختمة وأكتر');
    b.style.cssText='background:linear-gradient(145deg,#7a4d00,#3d2700);color:#ffe9a8;border:2px solid #b98a2f;font-size:16px;padding:14px 4px;width:100%';
    b.onclick=openMenu6;
    row.appendChild(b);tools.appendChild(row);
  }catch(e){}
}
function start6(){
  ensureMenuBtn();
  setInterval(ensureMenuBtn,3000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start6);else start6();
}catch(e){}})();

(function(){try{
if(window.__mirathFix7)return;
var row=document.getElementById('mirath78-row');
if(!row)return;
window.__mirathFix7=1;
row.remove();
var c=JSON.parse(localStorage.getItem('mirath_patch_v1')||'null');
if(c&&c.code)(0,eval)(c.code);
}catch(e){}})();
(function(){try{
if(window.__mirathPages8)return;window.__mirathPages8=1;
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function toAr(s){return String(s).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
function pad3(n){n=String(n);while(n.length<3)n='0'+n;return n;}
var link=el('link');link.rel='stylesheet';link.href='https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Scheherazade+New:wght@400;700&display=swap';document.head.appendChild(link);
var st=el('style');st.textContent='.m8-wrap{margin-top:12px;transition:transform .25s,opacity .25s;touch-action:pan-y}.m8-page{background:#fffdf4;border:3px double #b98a2f;border-radius:10px;padding:18px 16px 12px;min-height:62vh;box-shadow:inset 0 0 0 6px #fffdf4,inset 0 0 0 8px #e5dcc3}.m8-head{display:flex;justify-content:space-between;color:#7a4d00;font-weight:900;font-size:14px;border-bottom:1px solid #e5dcc3;padding-bottom:8px;margin-bottom:10px}.m8-text{font-family:"Amiri Quran","Scheherazade New",serif;font-size:25px;line-height:2.35;text-align:justify;color:#1c1a14}.m8-ayah{cursor:pointer}.m8-num{color:#b98a2f;font-size:19px}.m8-surah{text-align:center;background:linear-gradient(145deg,#0e6b4f,#06231a);color:#ffe9a8;border:1px solid #b98a2f;border-radius:10px;padding:6px;margin:12px 0 8px;font-family:"Amiri Quran",serif;font-size:22px}.m8-basmala{text-align:center;font-family:"Amiri Quran",serif;font-size:24px;margin:4px 0 8px}.m8-foot{text-align:center;color:#7a4d00;font-weight:900;margin-top:10px;border-top:1px solid #e5dcc3;padding-top:8px}.m8-hide{filter:blur(7px)}';
document.head.appendChild(st);
var audio8=null;
function stop8(){try{if(audio8){audio8.pause();audio8=null;}}catch(e){}}
function play8(s,a,rep){stop8();var dir=lsGet('mirath78_reciter','Husary_128kbps');audio8=new Audio('https://everyayah.com/data/'+dir+'/'+pad3(s)+pad3(a)+'.mp3');audio8.onended=function(){if(rep>1)play8(s,a,rep-1);};var p=audio8.play();if(p&&p.catch)p.catch(function(){});}
function overlay8(title){var old=document.querySelector('.m8-overlay');if(old)old.remove();var ov=el('div','miro-overlay m8-overlay');var panel=el('div','miro-panel');var head=el('div','miro-panel-head');head.appendChild(el('div','miro-panel-title',title));var close=el('button','miro-close','✕');close.onclick=function(){ov.remove();stop8();};head.appendChild(close);panel.appendChild(head);var body=el('div');panel.appendChild(body);ov.appendChild(panel);ov.addEventListener('click',function(e){if(e.target===ov){ov.remove();stop8();}});document.body.appendChild(ov);return body;}
function note8(body,text){var n=el('div','mirath8-note',text);body.appendChild(n);return n;}
function big8(body,text,fn){var b=el('button','miro-row-btn',text);b.style.width='100%';b.style.marginTop='12px';b.onclick=fn;body.appendChild(b);return b;}
function sheet8(s,a){var body=overlay8('الآية '+toAr(a));note8(body,'اسمع الآية أو شوف تفسيرها الميسر.');big8(body,'▶️ اسمع الآية',function(){play8(s,a,1);});big8(body,'🔁 كررها ٣ مرات',function(){play8(s,a,3);});big8(body,'⏹️ وقف الصوت',stop8);var holder=el('div');body.appendChild(holder);big8(body,'📚 التفسير الميسر',function(){holder.innerHTML='';note8(holder,'جاري تحميل التفسير…');fetch('https://api.alquran.cloud/v1/ayah/'+s+':'+a+'/ar.muyassar').then(function(r){return r.json();}).then(function(j){holder.innerHTML='';if(j&&j.data&&j.data.text){var c=el('div','mirath7-reader-card');c.appendChild(el('h3',null,'التفسير الميسر'));c.appendChild(el('p',null,j.data.text));holder.appendChild(c);}else note8(holder,'التفسير مش متاح دلوقتي.');}).catch(function(){holder.innerHTML='';note8(holder,'التفسير محتاج نت.');});});}
function openPages8(start){
 var body=overlay8('📖 المصحف');
 note8(body,'قلّب الصفحات بصابعك يمين وشمال، ودوس على الآية تسمعها وتشوف تفسيرها.');
 var page=start||lsGet('mirath6_page',1);
 var edition=lsGet('mirath6_edition','quran-uthmani');
 var hide=lsGet('mirath6_hide',0);
 var row=el('div','miro-row');row.style.marginTop='12px';
 var uth=el('button','miro-row-btn','رسم عثماني');var sim=el('button','miro-row-btn','رسم إملائي');
 var hid=el('button','miro-row-btn',hide?'👁️ إظهار النص':'🙈 إخفاء للتحفيظ');
 row.appendChild(uth);row.appendChild(sim);row.appendChild(hid);body.appendChild(row);
 var wrap=el('div','m8-wrap');body.appendChild(wrap);
 var nav=el('div','miro-row');nav.style.marginTop='12px';
 var next=el('button','miro-row-btn','الصفحة اللي بعدها ◀');var prev=el('button','miro-row-btn','▶ الصفحة اللي قبلها');
 nav.appendChild(next);nav.appendChild(prev);body.appendChild(nav);
 var jr=el('div','miro-row');jr.style.marginTop='10px';
 var jump=el('input','mirath8-input');jump.type='number';jump.placeholder='رقم الصفحة ١ - ٦٠٤';jump.style.flex='2';
 var go=el('button','miro-row-btn','روح');jr.appendChild(jump);jr.appendChild(go);body.appendChild(jr);
 function mark(){uth.style.opacity=edition==='quran-uthmani'?'1':'0.55';sim.style.opacity=edition==='quran-simple'?'1':'0.55';}
 function render(data){
  wrap.innerHTML='';
  var ayahs=data.ayahs||[];
  var pg=el('div','m8-page');
  var head=el('div','m8-head');
  head.appendChild(el('span',null,ayahs.length?ayahs[0].surah.name:''));
  head.appendChild(el('span',null,'الجزء '+toAr(ayahs.length?ayahs[0].juz:'')));
  pg.appendChild(head);
  var text=el('div','m8-text');pg.appendChild(text);
  var last=0;
  ayahs.forEach(function(a){
   if(a.surah.number!==last){
    last=a.surah.number;
    if(a.numberInSurah===1){
     text.appendChild(el('div','m8-surah','سورة '+a.surah.name.replace('سورة ','')));
     if(a.surah.number!==1&&a.surah.number!==9)text.appendChild(el('div','m8-basmala','بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ'));
    }
   }
   var t=a.text.replace(/﻿/g,'');
   if(a.numberInSurah===1&&a.surah.number!==1&&a.surah.number!==9){t=t.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ\s*/,'').replace(/^بسم الله الرحمن الرحيم\s*/,'');}
   var span=el('span','m8-ayah'+(hide?' m8-hide':''),t+' ');
   span.appendChild(el('span','m8-num','﴿'+toAr(a.numberInSurah)+'﴾ '));
   (function(s,n,sp){sp.onclick=function(){if(hide&&sp.classList.contains('m8-hide')){sp.classList.remove('m8-hide');return;}sheet8(s,n);};})(a.surah.number,a.numberInSurah,span);
   text.appendChild(span);
  });
  pg.appendChild(el('div','m8-foot',toAr(page)));
  wrap.appendChild(pg);
 }
 function load(p,anim){
  page=Math.max(1,Math.min(604,p));lsSet('mirath6_page',page);mark();
  if(anim){wrap.style.transform='translateX('+(anim>0?'-40px':'40px')+')';wrap.style.opacity='0.3';}
  var key='mirath6_pg_'+edition+'_'+page;
  var cached=lsGet(key,null);
  function done(data){render(data);requestAnimationFrame(function(){wrap.style.transform='';wrap.style.opacity='';});preload(page+1);preload(page-1);}
  if(cached){done(cached);return;}
  wrap.innerHTML='';note8(wrap,'جاري تحميل صفحة '+toAr(page)+'…');
  fetch('https://api.alquran.cloud/v1/page/'+page+'/'+edition).then(function(r){return r.json();}).then(function(j){if(j&&j.data){try{lsSet(key,j.data);}catch(e){}done(j.data);}else wrap.innerHTML='حصلت مشكلة، حاول تاني.';}).catch(function(){wrap.innerHTML='الصفحة محتاجة نت أول مرة.';});
 }
 function preload(p){if(p<1||p>604)return;var key='mirath6_pg_'+edition+'_'+p;if(lsGet(key,null))return;fetch('https://api.alquran.cloud/v1/page/'+p+'/'+edition).then(function(r){return r.json();}).then(function(j){if(j&&j.data)try{lsSet(key,j.data);}catch(e){}}).catch(function(){});}
 uth.onclick=function(){edition='quran-uthmani';lsSet('mirath6_edition',edition);load(page);};
 sim.onclick=function(){edition='quran-simple';lsSet('mirath6_edition',edition);load(page);};
 hid.onclick=function(){hide=hide?0:1;lsSet('mirath6_hide',hide);hid.textContent=hide?'👁️ إظهار النص':'🙈 إخفاء للتحفيظ';load(page);};
 next.onclick=function(){load(page+1,1);};
 prev.onclick=function(){load(page-1,-1);};
 go.onclick=function(){var p=parseInt(jump.value,10);if(p)load(p);};
 var sx=0,sy=0;
 wrap.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY;},{passive:true});
 wrap.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;var dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4){if(dx>0)load(page+1,1);else load(page-1,-1);}},{passive:true});
 load(page);
}
function hook(){
 var btns=document.querySelectorAll('button');
 for(var i=0;i<btns.length;i++){
  var t=btns[i].textContent||'';
  if(!btns[i].dataset.m8&&(t.indexOf('صفحات المصحف')>-1||t.indexOf('أكمل من صفحتي')>-1)){
   btns[i].dataset.m8='1';
   btns[i].onclick=function(){openPages8();};
  }
 }
}
hook();setInterval(hook,1200);
}catch(e){}})();
(function(){try{
if(window.__mirathRiyad9)return;window.__mirathRiyad9=1;
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function toAr(s){return String(s).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
function norm(s){return (s||'').replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');}
var BOOKS=[[679,'كتاب المقدمات'],[726,'كتاب الأدب'],[777,'كتاب أدب الطعام'],[812,'كتاب اللباس'],[843,'كتاب آداب النوم'],[893,'كتاب السلام'],[955,'كتاب عيادة المريض وتشييع الميت'],[990,'كتاب آداب السفر'],[1267,'كتاب الفضائل'],[1270,'كتاب الاعتكاف'],[1284,'كتاب الحج'],[1375,'كتاب الجهاد'],[1392,'كتاب العلم'],[1396,'كتاب حمد الله تعالى وشكره'],[1407,'كتاب الصلاة على رسول الله ﷺ'],[1464,'كتاب الأذكار'],[1510,'كتاب الدعوات'],[1807,'كتاب الأمور المنهي عنها'],[1868,'كتاب المنثورات والملح'],[1896,'كتاب الاستغفار']];
function bookOf(n){for(var i=0;i<BOOKS.length;i++){if(n<=BOOKS[i][0])return BOOKS[i][1];}return '';}
function overlay9(title){var old=document.querySelector('.m9-overlay');if(old)old.remove();var ov=el('div','miro-overlay m9-overlay');var panel=el('div','miro-panel');var head=el('div','miro-panel-head');head.appendChild(el('div','miro-panel-title',title));var close=el('button','miro-close','✕');close.onclick=function(){ov.remove();};head.appendChild(close);panel.appendChild(head);var body=el('div');panel.appendChild(body);ov.appendChild(panel);ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});document.body.appendChild(ov);return body;}
function note9(body,text){var n=el('div','mirath8-note',text);body.appendChild(n);return n;}
function big9(body,text,fn){var b=el('button','miro-row-btn',text);b.style.width='100%';b.style.marginTop='12px';b.onclick=fn;body.appendChild(b);return b;}
function idbGet9(key){return new Promise(function(resolve){try{var req=indexedDB.open('mirath-books',1);req.onupgradeneeded=function(){req.result.createObjectStore('kv');};req.onsuccess=function(){var get=req.result.transaction('kv','readonly').objectStore('kv').get(key);get.onsuccess=function(){resolve(get.result||null);};get.onerror=function(){resolve(null);};};req.onerror=function(){resolve(null);};}catch(e){resolve(null);}});}
function idbSet9(key,val){try{var req=indexedDB.open('mirath-books',1);req.onupgradeneeded=function(){req.result.createObjectStore('kv');};req.onsuccess=function(){req.result.transaction('kv','readwrite').objectStore('kv').put(val,key);};}catch(e){}}
function parse9(j){var hadiths=null;if(Array.isArray(j))hadiths=j;else if(j&&Array.isArray(j.hadiths))hadiths=j.hadiths;else if(j&&Array.isArray(j.data))hadiths=j.data;if(!hadiths)return null;var out=[];hadiths.forEach(function(h,i){var text=h.arabic||h.text||'';if(!text)return;var n=h.idInBook||(i+1);out.push({n:n,chapter:bookOf(n),text:text});});out.sort(function(a,b){return a.n-b.n;});return out.length>100?out:null;}
var URLS9=['https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@v1.2.0/db/by_book/other_books/RyadSalihin.json','https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@main/db/by_book/other_books/RyadSalihin.json','https://raw.githubusercontent.com/AhmedBaset/hadith-json/v1.2.0/db/by_book/other_books/RyadSalihin.json'];
function openRiyad9(){
 var body=overlay9('📚 رياض الصالحين');
 note9(body,'كتاب رياض الصالحين للإمام النووي كامل ومرتب. بيبدأ بكتاب المقدمات، وأول باب فيه باب الإخلاص وإحضار النية، وكتاب الأدب بيبدأ من الحديث ٦٨٠.');
 var holder=el('div');body.appendChild(holder);
 holder.appendChild(el('div','mirath8-note','جاري تحميل الكتاب…'));
 function show(items){
  holder.innerHTML='';
  var bm=lsGet('mirath78_riyad_bm',null);
  var input=el('input','mirath8-input');input.placeholder='ابحث في رياض الصالحين…';input.type='text';holder.appendChild(input);
  var count=el('div','mirath8-note','');holder.appendChild(count);
  var list=el('div');holder.appendChild(list);
  var shown=25,filtered=items;
  function render(){
   list.innerHTML='';count.textContent='عدد الأحاديث: '+toAr(filtered.length);
   filtered.slice(0,shown).forEach(function(h){
    var idx=items.indexOf(h);
    var card=el('div','mirath7-reader-card');card.id='m9-riyad-'+idx;
    card.appendChild(el('h3',null,'الحديث '+toAr(h.n)+' : '+h.chapter));
    card.appendChild(el('p',null,h.text));
    var mark=el('button','mirath7-mark',lsGet('mirath78_riyad_bm',null)===idx?'📌 وقفت هنا':'📌 علّم مكان ما وقفت');
    mark.onclick=function(){lsSet('mirath78_riyad_bm',idx);mark.textContent='📌 وقفت هنا';};
    card.appendChild(mark);list.appendChild(card);
   });
   if(shown<filtered.length){var more=el('button','miro-row-btn','عرض أحاديث أكتر');more.style.width='100%';more.style.marginTop='12px';more.onclick=function(){shown+=25;render();};list.appendChild(more);}
  }
  if(bm!=null&&items[bm]){big9(holder,'📌 أكمل من حيث وقفت: الحديث '+toAr(items[bm].n),function(){shown=Math.min(items.length,bm+25);render();var t=document.getElementById('m9-riyad-'+bm);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});});}
  input.oninput=function(){var q=norm(input.value);filtered=q?items.filter(function(h){return norm(h.text).indexOf(q)>-1||norm(h.chapter).indexOf(q)>-1;}):items;shown=25;render();};
  render();
 }
 function fail(){holder.innerHTML='';holder.appendChild(el('div','mirath8-note','الكتاب محتاج نت أول مرة عشان يتحمل ويتحفظ.'));var retry=el('button','miro-row-btn','🔄 حاول تاني');retry.style.width='100%';retry.style.marginTop='12px';retry.onclick=openRiyad9;holder.appendChild(retry);}
 idbGet9('riyad78').then(function(cached){
  if(cached){try{var items=parse9(JSON.parse(cached));if(items){show(items);return;}}catch(e){}}
  var i=0;
  (function tryNext(){
   if(i>=URLS9.length){fail();return;}
   fetch(URLS9[i++]).then(function(r){if(!r.ok)throw new Error('bad');return r.text();}).then(function(text){var items=parse9(JSON.parse(text));if(!items)throw new Error('parse');idbSet9('riyad78',text);show(items);}).catch(function(){tryNext();});
  })();
 });
}
function hook9(){
 var btns=document.querySelectorAll('button');
 for(var i=0;i<btns.length;i++){
  var t=btns[i].textContent||'';
  if(!btns[i].dataset.m9&&t.indexOf('رياض الصالحين')>-1&&btns[i].className.indexOf('miro-row-btn')>-1){
   btns[i].dataset.m9='1';btns[i].onclick=function(){openRiyad9();};
  }
 }
}
hook9();setInterval(hook9,1200);
}catch(e){}})();
(function(){try{
if(window.__mR10)return;window.__mR10=1;
function g(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function s(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function ar(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
function norm(x){return (x||'').replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');}
var B=[[679,'كتاب المقدمات'],[726,'كتاب الأدب'],[777,'كتاب أدب الطعام'],[812,'كتاب اللباس'],[843,'كتاب آداب النوم'],[893,'كتاب السلام'],[955,'كتاب عيادة المريض وتشييع الميت'],[990,'كتاب آداب السفر'],[1267,'كتاب الفضائل'],[1270,'كتاب الاعتكاف'],[1284,'كتاب الحج'],[1375,'كتاب الجهاد'],[1392,'كتاب العلم'],[1396,'كتاب حمد الله تعالى وشكره'],[1407,'كتاب الصلاة على رسول الله ﷺ'],[1464,'كتاب الأذكار'],[1510,'كتاب الدعوات'],[1807,'كتاب الأمور المنهي عنها'],[1868,'كتاب المنثورات والملح'],[1896,'كتاب الاستغفار']];
function bookOf(n){for(var i=0;i<B.length;i++){if(n<=B[i][0])return B[i][1];}return '';}
function parse10(j){
 var hs=Array.isArray(j)?j:(j&&j.hadiths)||(j&&j.data)||null;if(!hs)return null;
 var out=[];hs.forEach(function(h){var t=h.arabic||h.text||'';if(t)out.push(t);});
 if(out.length<100)return null;
 var k=-1;for(var i=0;i<out.length;i++){if(norm(out[i]).indexOf('انما الاعمال بالنيات')>-1){k=i;break;}}
 if(k>0)out=out.slice(k).concat(out.slice(0,k));
 return out.map(function(t,i){return{n:i+1,chapter:bookOf(i+1),text:t};});
}
function idbGet(key){return new Promise(function(res){try{var r=indexedDB.open('mirath-books',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv');};r.onsuccess=function(){var q=r.result.transaction('kv','readonly').objectStore('kv').get(key);q.onsuccess=function(){res(q.result||null);};q.onerror=function(){res(null);};};r.onerror=function(){res(null);};}catch(e){res(null);}});}
function idbSet(key,val){try{var r=indexedDB.open('mirath-books',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv');};r.onsuccess=function(){r.result.transaction('kv','readwrite').objectStore('kv').put(val,key);};}catch(e){}}
var URLS=['https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@v1.2.0/db/by_book/other_books/RyadSalihin.json','https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@main/db/by_book/other_books/RyadSalihin.json'];
function open10(){
 var old=document.querySelector('.m10-overlay');if(old)old.remove();
 var ov=el('div','miro-overlay m10-overlay'),panel=el('div','miro-panel'),head=el('div','miro-panel-head');
 head.appendChild(el('div','miro-panel-title','📚 رياض الصالحين'));
 var close=el('button','miro-close','✕');close.onclick=function(){ov.remove();};head.appendChild(close);
 panel.appendChild(head);var body=el('div');panel.appendChild(body);ov.appendChild(panel);
 ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});document.body.appendChild(ov);
 body.appendChild(el('div','mirath8-note','كتاب رياض الصالحين للإمام النووي كامل ومرتب من أوله: كتاب المقدمات، وأول باب باب الإخلاص وإحضار النية، وكتاب الأدب من الحديث ٦٨٠.'));
 var holder=el('div');body.appendChild(holder);
 holder.appendChild(el('div','mirath8-note','جاري تحميل الكتاب…'));
 function show(items){
  holder.innerHTML='';
  var input=el('input','mirath8-input');input.placeholder='ابحث في رياض الصالحين…';input.type='text';holder.appendChild(input);
  var count=el('div','mirath8-note','');holder.appendChild(count);
  var list=el('div');holder.appendChild(list);
  var shown=25,filtered=items;
  function render(){
   list.innerHTML='';count.textContent='عدد الأحاديث: '+ar(filtered.length);
   filtered.slice(0,shown).forEach(function(h){
    var idx=h.n-1,card=el('div','mirath7-reader-card');card.id='m10-riyad-'+idx;
    card.appendChild(el('h3',null,'الحديث '+ar(h.n)+' : '+h.chapter));
    card.appendChild(el('p',null,h.text));
    var mark=el('button','mirath7-mark',g('mirath78_riyad_bm',null)===idx?'📌 وقفت هنا':'📌 علّم مكان ما وقفت');
    mark.onclick=function(){s('mirath78_riyad_bm',idx);mark.textContent='📌 وقفت هنا';};
    card.appendChild(mark);list.appendChild(card);
   });
   if(shown<filtered.length){var more=el('button','miro-row-btn','عرض أحاديث أكتر');more.style.width='100%';more.style.marginTop='12px';more.onclick=function(){shown+=25;render();};list.appendChild(more);}
  }
  var bm=g('mirath78_riyad_bm',null);
  if(bm!=null&&items[bm]){var bb=el('button','miro-row-btn','📌 أكمل من حيث وقفت: الحديث '+ar(items[bm].n));bb.style.width='100%';bb.style.marginTop='12px';bb.onclick=function(){shown=Math.min(items.length,bm+25);render();var t=document.getElementById('m10-riyad-'+bm);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});};holder.appendChild(bb);}
  input.oninput=function(){var q=norm(input.value);filtered=q?items.filter(function(h){return norm(h.text).indexOf(q)>-1||norm(h.chapter).indexOf(q)>-1;}):items;shown=25;render();};
  render();
 }
 function fail(){holder.innerHTML='';holder.appendChild(el('div','mirath8-note','الكتاب محتاج نت أول مرة عشان يتحمل ويتحفظ.'));var r=el('button','miro-row-btn','🔄 حاول تاني');r.style.width='100%';r.style.marginTop='12px';r.onclick=open10;holder.appendChild(r);}
 idbGet('riyad78').then(function(cached){
  if(cached){try{var items=parse10(JSON.parse(cached));if(items){show(items);return;}}catch(e){}}
  var i=0;(function next(){
   if(i>=URLS.length){fail();return;}
   fetch(URLS[i++]).then(function(r){if(!r.ok)throw new Error('bad');return r.text();}).then(function(t){var items=parse10(JSON.parse(t));if(!items)throw new Error('parse');idbSet('riyad78',t);show(items);}).catch(function(){next();});
  })();
 });
}
function hook10(){
 var btns=document.querySelectorAll('button');
 for(var i=0;i<btns.length;i++){
  var t=btns[i].textContent||'';
  if(!btns[i].dataset.m10&&t.indexOf('رياض الصالحين')>-1&&btns[i].className.indexOf('miro-row-btn')>-1){
   btns[i].dataset.m10='1';btns[i].onclick=function(){open10();};
  }
 }
}
hook10();setInterval(hook10,1200);
}catch(e){}})();

(function(){try{
if(window.__mBooks11)return;window.__mBooks11=1;
function g(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function s(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function ar(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
function norm(x){return (x||'').replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ﷺ/g,'');}
var st=el('style');st.textContent=
'.m11-toc{max-height:46vh;overflow:auto;border:1px solid rgba(185,138,47,.35);border-radius:14px;padding:8px;margin-top:10px}'+
'.m11-toc button{display:block;width:100%;text-align:right;background:transparent;border:0;border-bottom:1px solid rgba(0,0,0,.06);padding:10px 8px;font-size:16px;font-weight:700;cursor:pointer;color:inherit;line-height:1.7}'+
'.m11-toc button.m11-l1{font-size:18px;font-weight:900;color:#0e6b4f;background:rgba(14,107,79,.07);border-radius:10px}'+
'.m11-toc button.m11-l3{padding-right:26px;font-weight:500;font-size:15px}'+
'.m11-text{line-height:2.15;text-align:justify;margin-top:10px}'+
'.m11-text p{margin:0 0 14px}'+
'.m11-nav{display:flex;gap:8px;margin-top:14px}.m11-nav button{flex:1}'+
'.m11-tools{display:flex;gap:8px;margin-top:10px}.m11-tools button{flex:1}';
document.head.appendChild(st);
function overlay(title){
 var old=document.querySelector('.m11-overlay');if(old)old.remove();
 var ov=el('div','miro-overlay m11-overlay'),panel=el('div','miro-panel'),head=el('div','miro-panel-head');
 head.appendChild(el('div','miro-panel-title',title));
 var close=el('button','miro-close','✕');close.onclick=function(){ov.remove();};head.appendChild(close);
 panel.appendChild(head);var body=el('div');panel.appendChild(body);ov.appendChild(panel);
 ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});
 document.body.appendChild(ov);return body;
}
function idbGet(key){return new Promise(function(res){try{var r=indexedDB.open('mirath-books',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv');};r.onsuccess=function(){var q=r.result.transaction('kv','readonly').objectStore('kv').get(key);q.onsuccess=function(){res(q.result||null);};q.onerror=function(){res(null);};};r.onerror=function(){res(null);};}catch(e){res(null);}});}
function idbSet(key,val){try{var r=indexedDB.open('mirath-books',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv');};r.onsuccess=function(){r.result.transaction('kv','readwrite').objectStore('kv').put(val,key);};}catch(e){}}
function fetchFirst(urls){
 return new Promise(function(resolve,reject){
  var i=0;(function next(){
   if(i>=urls.length){reject(new Error('all'));return;}
   fetch(urls[i++]).then(function(r){if(!r.ok)throw new Error('bad');return r.text();}).then(function(t){if(!t||t.length<200)throw new Error('short');resolve(t);}).catch(next);
  })();
 });
}
/* Generic smooth book reader: sections=[{title,level,paras:[..]}] or lazy getParas(i) */
function reader(body,opts){
 var sections=opts.sections,cur=g(opts.bmKey,0);if(cur<0||cur>=sections.length)cur=0;
 var font=g('mirath11_font',19);
 body.appendChild(el('div','mirath8-note',opts.note));
 var input=el('input','mirath8-input');input.type='text';input.placeholder='ابحث في فهرس الكتاب…';body.appendChild(input);
 var toc=el('div','m11-toc');body.appendChild(toc);
 var tools=el('div','m11-tools');
 var bmBtn=el('button','miro-row-btn','📌 أكمل من حيث وقفت');
 var plus=el('button','miro-row-btn','أ+');var minus=el('button','miro-row-btn','أ-');
 tools.appendChild(bmBtn);tools.appendChild(plus);tools.appendChild(minus);body.appendChild(tools);
 var holder=el('div');body.appendChild(holder);
 function renderToc(){
  var q=norm(input.value);toc.innerHTML='';
  sections.forEach(function(sec,i){
   if(q&&norm(sec.title).indexOf(q)===-1)return;
   var b=el('button','m11-l'+(sec.level||2),sec.title);
   b.onclick=function(){show(i);};
   toc.appendChild(b);
  });
  if(!toc.children.length)toc.appendChild(el('div','mirath8-note','لا توجد نتائج في الفهرس.'));
 }
 input.oninput=renderToc;
 plus.onclick=function(){font=Math.min(28,font+1);s('mirath11_font',font);show(cur);};
 minus.onclick=function(){font=Math.max(15,font-1);s('mirath11_font',font);show(cur);};
 bmBtn.onclick=function(){show(g(opts.bmKey,0));};
 function show(i){
  cur=Math.max(0,Math.min(sections.length-1,i));s(opts.bmKey,cur);
  var sec=sections[cur];holder.innerHTML='';
  var card=el('div','mirath7-reader-card');
  card.appendChild(el('h3',null,sec.title));
  var tx=el('div','m11-text');tx.style.fontSize=font+'px';
  card.appendChild(tx);holder.appendChild(card);
  function fill(paras){
   tx.innerHTML='';
   if(!paras||!paras.length){tx.appendChild(el('p',null,'النص غير متاح هنا، جرّب الفصل اللي بعده.'));return;}
   paras.forEach(function(p){if(p&&p.trim())tx.appendChild(el('p',null,p.trim()));});
  }
  if(sec.paras)fill(sec.paras);
  else{tx.appendChild(el('p',null,'جاري تحميل الفصل…'));opts.getParas(cur).then(fill).catch(function(){fill(null);});}
  var nav=el('div','m11-nav');
  var prev=el('button','miro-row-btn','⬅ السابق');prev.disabled=cur===0;prev.onclick=function(){show(cur-1);};
  var pos=el('button','miro-row-btn',ar(cur+1)+' / '+ar(sections.length));pos.onclick=function(){toc.scrollIntoView({behavior:'smooth'});};
  var next=el('button','miro-row-btn','التالي ➡');next.disabled=cur===sections.length-1;next.onclick=function(){show(cur+1);};
  nav.appendChild(next);nav.appendChild(pos);nav.appendChild(prev);holder.appendChild(nav);
  card.scrollIntoView({behavior:'smooth',block:'start'});
 }
 renderToc();show(cur);
}
/* ---------- Riyad as-Salihin: exact book order (OpenITI / Shamela text) ---------- */
function parseRiyadText(t){
 var end=t.indexOf('#META#Header#End#');if(end>-1)t=t.slice(end+16);
 var lines=t.split(/\n/),sections=[],cur=null;
 function clean(x){
  return x.replace(/PageV\d+P\d+/g,' ').replace(/ms\d+/g,' ').replace(/@\w+@/g,' ')
   .replace(/\$\$?/g,' ').replace(/~~/g,' ').replace(/\s+/g,' ').trim();
 }
 lines.forEach(function(line){
  var h=line.match(/^#{2,}\s*(\|+)\s*(.*)$/);
  if(h){
   var title=clean(h[2].replace(/\|+$/,''));
   if(!title)return;
   var level=/^كتاب/.test(title)?1:(/^باب/.test(title)||/^[٠-٩0-9]+\s*[-–]?\s*باب/.test(title)?2:3);
   cur={title:title,level:level,paras:[]};sections.push(cur);return;
  }
  var txt=line.replace(/^#\s?/,'');
  txt=clean(txt);
  if(!txt)return;
  if(!cur){cur={title:'مقدمة المؤلف',level:1,paras:[]};sections.push(cur);}
  cur.paras.push(txt);
 });
 sections=sections.filter(function(sec){return sec.paras.length||sec.level<3;});
 return sections.length>50?sections:null;
}
function openRiyad11(){
 var body=overlay('📚 رياض الصالحين');
 var holder=el('div');body.appendChild(holder);
 holder.appendChild(el('div','mirath8-note','جاري تحميل الكتاب مرتب زي الكتاب نفسه: كتاب المقدمات، باب الإخلاص…'));
 var urls=[
  'https://cdn.jsdelivr.net/gh/openiti/release@master/data/0676Nawawi/0676Nawawi.RiyadSalihin/0676Nawawi.RiyadSalihin.Shamela0012014-ara1.mARkdown',
  'https://raw.githubusercontent.com/openiti/release/master/data/0676Nawawi/0676Nawawi.RiyadSalihin/0676Nawawi.RiyadSalihin.Shamela0012014-ara1.mARkdown'
 ];
 function done(text){
  var sections=parseRiyadText(text);
  if(!sections)throw new Error('parse');
  holder.innerHTML='';
  reader(holder,{sections:sections,bmKey:'mirath11_riyad_bm',
   note:'رياض الصالحين للإمام النووي، مرتب بترتيب الكتاب نفسه: الكتب ثم الأبواب، وكل باب بآياته وأحاديثه. اختر من الفهرس أو امشِ بالسابق والتالي.'});
 }
 idbGet('riyad11').then(function(cached){
  if(cached){try{done(cached);return;}catch(e){}}
  fetchFirst(urls).then(function(t){idbSet('riyad11',t);done(t);}).catch(function(){
   holder.innerHTML='';
   holder.appendChild(el('div','mirath8-note','الكتاب محتاج نت أول مرة عشان يتحمل ويتحفظ جوه التطبيق.'));
   var r=el('button','miro-row-btn','🔄 حاول تاني');r.style.width='100%';r.onclick=openRiyad11;holder.appendChild(r);
  });
 });
}
/* ---------- Ar-Raheeq Al-Makhtum: chapters in book order (Turath text) ---------- */
function stripHtml(x){
 var d=document.createElement('div');d.innerHTML=String(x||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/p>/gi,'\n');
 return (d.textContent||'').replace(/\u00a0/g,' ');
}
function collectHeadings(node,out){
 if(!node)return out;
 if(Array.isArray(node)){node.forEach(function(n){collectHeadings(n,out);});return out;}
 if(typeof node==='object'){
  var title=node.title||node.name||node.heading||node.text;
  var page=node.page!=null?node.page:(node.pg!=null?node.pg:node.page_number);
  if(title&&page!=null&&String(title).length<160)out.push({title:String(title).trim(),page:parseInt(page,10)});
  ['headings','indexes','index','children','data','items'].forEach(function(k){if(node[k])collectHeadings(node[k],out);});
 }
 return out;
}
function turathJson(url){
 return fetch(url).then(function(r){if(!r.ok)throw new Error('bad');return r.json();});
}
function findRaheeqId(){
 var candidates=[9820];
 function check(id){
  return turathJson('https://api.turath.io/book?include=indexes&ver=3&id='+id).then(function(j){
   var name=JSON.stringify(j).slice(0,4000);
   if(name.indexOf('الرحيق المختوم')>-1)return {id:id,info:j};
   throw new Error('not');
  });
 }
 return check(candidates[0]).catch(function(){
  var q=encodeURIComponent('الرحيق المختوم');
  return turathJson('https://api.turath.io/search?query='+q).catch(function(){
   return turathJson('https://api.turath.io/search?q='+q);
  }).then(function(j){
   var arr=j.data||j.results||j.books||j||[];
   if(!Array.isArray(arr))arr=[];
   var best=null;
   arr.forEach(function(b){
    var name=b.name||b.title||'';
    if(name.indexOf('الرحيق المختوم')===-1)return;
    if(name.indexOf('زيادات')>-1)return;
    var pages=b.pages||(b.meta&&b.meta.pages)||0;
    var score=(pages===452?10:0)+(name.trim()==='الرحيق المختوم'?5:0);
    if(!best||score>best.score)best={id:b.id,score:score};
   });
   if(!best)throw new Error('none');
   return check(best.id);
  });
 });
}
function openRaheeq11(){
 var body=overlay('🌙 الرحيق المختوم');
 var holder=el('div');body.appendChild(holder);
 holder.appendChild(el('div','mirath8-note','جاري تحميل الكتاب فصول مرتبة زي الكتاب نفسه…'));
 findRaheeqId().then(function(found){
  var id=found.id;
  var heads=collectHeadings(found.info,[]);
  var seen={},uniq=[];
  heads.forEach(function(h){var k=h.page+'|'+h.title;if(!seen[k]&&h.page>0){seen[k]=1;uniq.push(h);}});
  uniq.sort(function(a,b){return a.page-b.page;});
  if(uniq.length<10)throw new Error('noindex');
  var maxPage=459;
  var sections=uniq.map(function(h,i){
   return {title:h.title,level:2,start:h.page,end:(uniq[i+1]?uniq[i+1].page-1:maxPage)};
  });
  var cache={};
  function getPage(p){
   if(cache[p])return Promise.resolve(cache[p]);
   var urls=[
    'https://api.turath.io/page?book_id='+id+'&pg='+p,
    'https://api.turath.io/page?id='+id+'&pg='+p,
    'https://api.turath.io/page?book_id='+id+'&page='+p
   ];
   var i=0;
   return new Promise(function(resolve,reject){
    (function next(){
     if(i>=urls.length){reject(new Error('page'));return;}
     turathJson(urls[i++]).then(function(j){
      var txt=j.text||j.content||(j.page&&j.page.text)||(j.data&&j.data.text)||'';
      if(!txt)throw new Error('empty');
      cache[p]=stripHtml(txt);resolve(cache[p]);
     }).catch(next);
    })();
   });
  }
  function getParas(idx){
   var sec=sections[idx],pages=[];
   for(var p=sec.start;p<=Math.min(sec.end,sec.start+24);p++)pages.push(p);
   var out=[];
   return pages.reduce(function(chain,p){
    return chain.then(function(){return getPage(p).then(function(t){
     t.split(/\n+/).forEach(function(par){if(par.trim())out.push(par.trim());});
    }).catch(function(){});});
   },Promise.resolve()).then(function(){return out;});
  }
  holder.innerHTML='';
  reader(holder,{sections:sections,bmKey:'mirath11_raheeq_bm',getParas:getParas,
   note:'الرحيق المختوم للشيخ صفي الرحمن المباركفوري، فصول مرتبة بترتيب الكتاب نفسه من أوله لآخره. اختر الفصل من الفهرس وامشِ بالسابق والتالي، والتطبيق بيحفظ مكانك.'});
 }).catch(function(){
  holder.innerHTML='';
  holder.appendChild(el('div','mirath8-note','تعذر تحميل فصول الكتاب دلوقتي، اتأكد من النت وحاول تاني.'));
  var r=el('button','miro-row-btn','🔄 حاول تاني');r.style.width='100%';r.onclick=openRaheeq11;holder.appendChild(r);
 });
}
function hook11(){
 var btns=document.querySelectorAll('button');
 for(var i=0;i<btns.length;i++){
  var t=btns[i].textContent||'';
  if(btns[i].className.indexOf('miro-row-btn')===-1)continue;
  if(!btns[i].dataset.m11r&&t.indexOf('رياض الصالحين')>-1){btns[i].dataset.m11r='1';btns[i].onclick=openRiyad11;}
  if(!btns[i].dataset.m11q&&t.indexOf('الرحيق المختوم')>-1){btns[i].dataset.m11q='1';btns[i].onclick=openRaheeq11;}
 }
}
hook11();setInterval(hook11,1200);
}catch(e){}})();
