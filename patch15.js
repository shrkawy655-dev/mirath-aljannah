(function(){try{
if(window.__mirath15)return;window.__mirath15=1;
function g(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function s(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function ar(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
function pad3(n){n=String(n);while(n.length<3)n='0'+n;return n;}
function norm(x){return (x||'').replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');}
var link=el('link');link.rel='stylesheet';link.href='https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Scheherazade+New:wght@400;700&display=swap';document.head.appendChild(link);
var st=el('style');st.textContent=
'.m15-hub{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}'+
'.m15-cat{border:2px solid #b98a2f;border-radius:18px;padding:18px 6px;font-size:18px;font-weight:900;cursor:pointer;font-family:inherit;color:#ffe9a8;background:linear-gradient(145deg,#0e6b4f,#06231a);line-height:1.6}'+
'.m15-cat small{display:block;font-size:13px;font-weight:700;color:#cfe8dc}'+
'.m15-item{display:block;width:100%;text-align:right;background:var(--bg,#faf6ec);border:1px solid var(--line,#e5dcc3);border-radius:14px;padding:14px 12px;margin-top:10px;font-size:17px;font-weight:900;cursor:pointer;font-family:inherit;color:var(--emerald-deep,#07392a)}'+
'.m15-aqsa{background:#fffdf4;border:4px double #0e6b4f;border-radius:12px;padding:18px 16px 12px;min-height:60vh;box-shadow:inset 0 0 0 6px #fffdf4,inset 0 0 0 8px #b98a2f;margin-top:12px}'+
'.m15-aqsa-head{text-align:center;color:#06231a;font-weight:900;font-size:17px;border-bottom:2px solid #b98a2f;padding-bottom:8px;margin-bottom:10px;line-height:1.8}'+
'.m15-aqsa-text{font-family:"Amiri Quran","Scheherazade New",serif;line-height:2.35;text-align:justify;color:#1c1a14}'+
'.m15-ayah{cursor:pointer}.m15-num{color:#0e6b4f;font-size:19px}.m15-hide{filter:blur(7px)}'+
'.m15-surah{text-align:center;background:linear-gradient(145deg,#0e6b4f,#06231a);color:#ffe9a8;border:1px solid #b98a2f;border-radius:10px;padding:6px;margin:12px 0 8px;font-family:"Amiri Quran",serif;font-size:22px}'+
'.m15-basmala{text-align:center;font-family:"Amiri Quran",serif;font-size:24px;margin:4px 0 8px}'+
'.m15-foot{text-align:center;color:#0e6b4f;font-weight:900;margin-top:10px;border-top:1px solid #e5dcc3;padding-top:8px}'+
'.m15-toc{max-height:44vh;overflow:auto;border:1px solid rgba(185,138,47,.35);border-radius:14px;padding:8px;margin-top:10px}'+
'.m15-toc button{display:block;width:100%;text-align:right;background:transparent;border:0;border-bottom:1px solid rgba(0,0,0,.06);padding:10px 8px;font-size:16px;font-weight:700;cursor:pointer;color:inherit;line-height:1.7;font-family:inherit}'+
'.m15-text{line-height:2.15;text-align:justify;margin-top:10px}.m15-text p{margin:0 0 14px}'+
'.m15-nav{display:flex;gap:8px;margin-top:14px}.m15-nav button{flex:1}';
document.head.appendChild(st);
function overlay15(title){
 var old=document.querySelector('.m15-overlay');if(old)old.remove();
 var ov=el('div','miro-overlay m15-overlay'),panel=el('div','miro-panel'),head=el('div','miro-panel-head');
 head.appendChild(el('div','miro-panel-title',title));
 var close=el('button','miro-close','✕');close.onclick=function(){ov.remove();stop15();};head.appendChild(close);
 panel.appendChild(head);var body=el('div');panel.appendChild(body);ov.appendChild(panel);
 ov.addEventListener('click',function(e){if(e.target===ov){ov.remove();stop15();}});
 document.body.appendChild(ov);return body;
}
function note15(body,text){var n=el('div','mirath8-note',text);body.appendChild(n);return n;}
function big15(body,text,fn){var b=el('button','miro-row-btn',text);b.style.width='100%';b.style.marginTop='12px';b.onclick=fn;body.appendChild(b);return b;}
function item15(body,text,fn){var b=el('button','m15-item',text);b.onclick=fn;body.appendChild(b);return b;}
function card15(body,title,text){var c=el('div','mirath7-reader-card');if(title)c.appendChild(el('h3',null,title));if(text){var p=el('p',null,text);p.style.lineHeight='2.1';p.style.textAlign='justify';c.appendChild(p);}body.appendChild(c);return c;}
var audio15=null;
function stop15(){try{if(audio15){audio15.pause();audio15=null;}}catch(e){}}
function play15(surah,ayah,rep){
 stop15();
 var dir=g('mirath78_reciter','Husary_128kbps');
 audio15=new Audio('https://everyayah.com/data/'+dir+'/'+pad3(surah)+pad3(ayah)+'.mp3');
 audio15.onended=function(){if(rep>1)play15(surah,ayah,rep-1);};
 var p=audio15.play();if(p&&p.catch)p.catch(function(){});
}
/* ---------- Mushaf Al-Aqsa ---------- */
function ayahSheet15(surah,ayah){
 var body=overlay15('الآية '+ar(ayah));
 note15(body,'اسمع الآية بصوت الشيخ اللي اخترته، أو شوف تفسيرها الميسر.');
 var sel=el('select','miro-select');
 [['محمود خليل الحصري','Husary_128kbps'],['محمد صديق المنشاوي','Minshawy_Murattal_128kbps'],['عبد الباسط عبد الصمد','Abdul_Basit_Murattal_192kbps'],['مشاري راشد العفاسي','Alafasy_128kbps']].forEach(function(r){
  var o=el('option',null,'بصوت: '+r[0]);o.value=r[1];
  if(r[1]===g('mirath78_reciter','Husary_128kbps'))o.selected=true;
  sel.appendChild(o);
 });
 sel.onchange=function(){s('mirath78_reciter',sel.value);};
 body.appendChild(sel);
 big15(body,'▶️ اسمع الآية',function(){play15(surah,ayah,1);});
 big15(body,'🔁 كررها ٣ مرات للتحفيظ',function(){play15(surah,ayah,3);});
 big15(body,'⏹️ وقف الصوت',function(){stop15();});
 var holder=el('div');body.appendChild(holder);
 big15(body,'📚 التفسير الميسر',function(){
  holder.innerHTML='';note15(holder,'جاري تحميل التفسير…');
  fetch('https://api.alquran.cloud/v1/ayah/'+surah+':'+ayah+'/ar.muyassar')
   .then(function(r){return r.json();})
   .then(function(j){holder.innerHTML='';if(j&&j.data&&j.data.text)card15(holder,'التفسير الميسر',j.data.text);else note15(holder,'التفسير مش متاح دلوقتي، حاول تاني.');})
   .catch(function(){holder.innerHTML='';note15(holder,'التفسير محتاج نت.');});
 });
 big15(body,'🕌 ارجع لمصحف الأقصى',function(){openAqsa();});
}
function openAqsa(){
 var body=overlay15('🕌 مصحف المسجد الأقصى');
 note15(body,'نسخة مصحف المسجد الأقصى الفلسطينية، بخط الخطاط ساهر الكعبي، بالرسم العثماني، ٦٠٤ صفحة وكل صفحة ١٥ سطر زي المصحف المطبوع. دوس على أي آية عشان تسمعها وتشوف تفسيرها، واسحب يمين وشمال عشان تقلب الصفحات.');
 var page=g('mirath15_aqsa_page',1),hide=g('mirath15_aqsa_hide',0),font=g('mirath15_aqsa_font',25);
 var tools=el('div','m15-nav');body.appendChild(tools);
 var minus=el('button','miro-row-btn','أ-'),plus=el('button','miro-row-btn','أ+');
 var hid=el('button','miro-row-btn',hide?'👁️ إظهار النص':'🙈 إخفاء للتحفيظ');
 tools.appendChild(minus);tools.appendChild(plus);tools.appendChild(hid);
 var wrap=el('div');body.appendChild(wrap);
 var nav=el('div','m15-nav');body.appendChild(nav);
 var prev=el('button','miro-row-btn','◀ الصفحة اللي قبلها'),next=el('button','miro-row-btn','الصفحة اللي بعدها ▶');
 nav.appendChild(prev);nav.appendChild(next);
 var jumpRow=el('div','m15-nav');body.appendChild(jumpRow);
 var jump=el('input','mirath8-input');jump.type='number';jump.placeholder='رقم الصفحة من ١ لـ ٦٠٤';jump.style.flex='2';
 var go=el('button','miro-row-btn','روح للصفحة');
 jumpRow.appendChild(jump);jumpRow.appendChild(go);
 function render(data){
  wrap.innerHTML='';
  var ayahs=data.ayahs||[];
  var pg=el('div','m15-aqsa');
  pg.appendChild(el('div','m15-aqsa-head','🕌 مصحف المسجد الأقصى<br>الجزء '+ar(ayahs.length?ayahs[0].juz:'')+' • صفحة '+ar(page)+' من '+ar(604)));
  var text=el('div','m15-aqsa-text');text.style.fontSize=font+'px';pg.appendChild(text);
  var last=0;
  ayahs.forEach(function(a){
   if(a.surah.number!==last){
    last=a.surah.number;
    if(a.numberInSurah===1){
     text.appendChild(el('div','m15-surah','سورة '+a.surah.name.replace('سورة ','')));
     if(a.surah.number!==1&&a.surah.number!==9)text.appendChild(el('div','m15-basmala','بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ'));
    }
   }
   var t=String(a.text||'').replace(/﻿/g,'');
   if(a.numberInSurah===1&&a.surah.number!==1&&a.surah.number!==9)t=t.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ\s*/,'');
   var span=el('span','m15-ayah'+(hide?' m15-hide':''),t+' ');
   span.appendChild(el('span','m15-num','﴿'+ar(a.numberInSurah)+'﴾ '));
   (function(sn,an,sp){sp.onclick=function(){if(hide&&sp.classList.contains('m15-hide')){sp.classList.remove('m15-hide');return;}ayahSheet15(sn,an);};})(a.surah.number,a.numberInSurah,span);
   text.appendChild(span);
  });
  pg.appendChild(el('div','m15-foot','🕌 '+ar(page)));
  wrap.appendChild(pg);
 }
 function load(p){
  page=Math.max(1,Math.min(604,p));s('mirath15_aqsa_page',page);
  var key='mirath6_pg_quran-uthmani_'+page,cached=g(key,null);
  if(cached){render(cached);preload(page+1);preload(page-1);return;}
  wrap.innerHTML='';note15(wrap,'جاري تحميل صفحة '+ar(page)+'…');
  fetch('https://api.alquran.cloud/v1/page/'+page+'/quran-uthmani')
   .then(function(r){return r.json();})
   .then(function(j){if(j&&j.data){try{s(key,j.data);}catch(e){}render(j.data);}else wrap.innerHTML='حصلت مشكلة، حاول تاني.';})
   .catch(function(){wrap.innerHTML='';note15(wrap,'الصفحة محتاجة نت أول مرة عشان تتحمل وتتحفظ.');});
 }
 function preload(p){
  if(p<1||p>604)return;var key='mirath6_pg_quran-uthmani_'+p;if(g(key,null))return;
  fetch('https://api.alquran.cloud/v1/page/'+p+'/quran-uthmani').then(function(r){return r.json();}).then(function(j){if(j&&j.data)try{s(key,j.data);}catch(e){}}).catch(function(){});
 }
 minus.onclick=function(){font=Math.max(19,font-2);s('mirath15_aqsa_font',font);load(page);};
 plus.onclick=function(){font=Math.min(34,font+2);s('mirath15_aqsa_font',font);load(page);};
 hid.onclick=function(){hide=hide?0:1;s('mirath15_aqsa_hide',hide);hid.textContent=hide?'👁️ إظهار النص':'🙈 إخفاء للتحفيظ';load(page);};
 prev.onclick=function(){load(page-1);};
 next.onclick=function(){load(page+1);};
 go.onclick=function(){var p=parseInt(jump.value,10);if(p)load(p);};
 var sx=0,sy=0;
 wrap.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY;},{passive:true});
 wrap.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4){if(dx>0)load(page+1);else load(page-1);}},{passive:true});
 load(page);
}
