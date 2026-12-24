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

/* ---------- Qasas al-Anbiya Ibn Kathir, full book ---------- */
function idbGet15(key){return new Promise(function(res){try{var r=indexedDB.open('mirath-books',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv');};r.onsuccess=function(){var q=r.result.transaction('kv','readonly').objectStore('kv').get(key);q.onsuccess=function(){res(q.result||null);};q.onerror=function(){res(null);};};r.onerror=function(){res(null);};}catch(e){res(null);}});}
function idbSet15(key,val){try{var r=indexedDB.open('mirath-books',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv');};r.onsuccess=function(){r.result.transaction('kv','readwrite').objectStore('kv').put(val,key);};}catch(e){}}
function jsonp15(url,ms){return new Promise(function(resolve,reject){var cb='__m15cb'+Math.floor(Math.random()*1e9),done=false;var sc=document.createElement('script');var timer=setTimeout(function(){finish(new Error('timeout'));},ms||25000);function finish(err,val){if(done)return;done=true;clearTimeout(timer);try{delete window[cb];}catch(e){window[cb]=null;}if(sc.parentNode)sc.parentNode.removeChild(sc);if(err)reject(err);else resolve(val);}window[cb]=function(v){finish(null,v);};sc.onerror=function(){finish(new Error('script'));};sc.src=url.replace('CB',cb);document.head.appendChild(sc);});}
function fetchText15(url,ms){var opts={};if(window.AbortController){var ac=new AbortController();opts.signal=ac.signal;setTimeout(function(){try{ac.abort();}catch(e){}},ms||20000);}return fetch(url,opts).then(function(r){if(!r.ok)throw new Error('http');return r.text();});}
function getText15(url,prog,label){
 var enc=encodeURIComponent(url);
 var tries=[
  function(){return fetchText15(url,30000);},
  function(){return jsonp15('https://api.allorigins.win/get?callback=CB&url='+enc,30000).then(function(j){if(!j||j.contents==null)throw new Error('empty');if(j.status&&j.status.http_code>=400)throw new Error('http');return j.contents;});},
  function(){return jsonp15('https://proxy.corsfix.com/?url='+enc+'&callback=CB',30000).then(function(j){if(!j||j.body==null||j.status>=400)throw new Error('empty');return typeof j.body==='string'?j.body:JSON.stringify(j.body);});}
 ];
 var i=0;
 return new Promise(function(resolve,reject){
  (function next(){
   if(i>=tries.length){reject(new Error('all'));return;}
   if(prog)prog.textContent='جاري تحميل '+(label||'الكتاب')+'… محاولة '+ar(i+1)+' من '+ar(tries.length)+'، استنى شوية';
   tries[i++]().then(function(t){if(!t||t.length<50)throw new Error('short');resolve(t);}).catch(next);
  })();
 });
}
function heads15(node,out){
 if(!node)return out;
 if(Array.isArray(node)){node.forEach(function(n){heads15(n,out);});return out;}
 if(typeof node==='object'){
  var title=node.title||node.name||node.heading;
  var page=node.page!=null?node.page:(node.pg!=null?node.pg:node.page_number);
  if(title&&page!=null&&String(title).length<160)out.push({title:String(title).trim(),page:parseInt(page,10)});
  ['headings','indexes','index','children','data','items'].forEach(function(k){if(node[k])heads15(node[k],out);});
 }
 return out;
}
function longest15(node,best){
 if(!node)return best;
 if(typeof node==='string')return node.length>best.length?node:best;
 if(Array.isArray(node)){node.forEach(function(n){best=longest15(n,best);});return best;}
 if(typeof node==='object'){Object.keys(node).forEach(function(k){if(k==='name'||k==='title'||k==='author')return;best=longest15(node[k],best);});}
 return best;
}
function strip15(x){var d=document.createElement('div');d.innerHTML=String(x||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/p>/gi,'\n').replace(/<\/div>/gi,'\n');return (d.textContent||'').replace(/ /g,' ');}
function openProphetsLong(){
 var body=overlay15('📜 قصص الأنبياء');
 var holder=el('div');body.appendChild(holder);
 var prog=note15(holder,'جاري تحميل كتاب قصص الأنبياء لابن كثير كامل بفصوله…');
 function fallback(){
  holder.innerHTML='';
  note15(holder,'قصص الأنبياء للحافظ ابن كثير، القراءة من المكتبة الشاملة، والتطبيق بيحفظ آخر صفحة وقفت عندها.');
  var page=g('mirath15_prophets_page',1);
  var label=note15(holder,'');
  var frame=document.createElement('iframe');frame.className='m78-frame';holder.appendChild(frame);
  function go(p){page=Math.max(1,p);s('mirath15_prophets_page',page);label.textContent='صفحة '+ar(page);frame.src='https://shamela.ws/book/932/'+page;}
  var nav=el('div','m15-nav');holder.appendChild(nav);
  var prev=el('button','miro-row-btn','◀ الصفحة اللي قبلها');prev.onclick=function(){go(page-1);};
  var next=el('button','miro-row-btn','الصفحة اللي بعدها ▶');next.onclick=function(){go(page+1);};
  nav.appendChild(prev);nav.appendChild(next);
  big15(holder,'📑 فهرس الكتاب',function(){frame.src='https://shamela.ws/book/932';label.textContent='فهرس موضوعات الكتاب، اختر القصة ودوس عليها';});
  go(page);
 }
 function showBook(heads){
  var sections=heads.map(function(h,i){return {title:h.title,start:h.page,end:heads[i+1]?heads[i+1].page-1:h.page+29};});
  holder.innerHTML='';
  note15(holder,'كتاب قصص الأنبياء للحافظ ابن كثير كامل، كل قصة طويلة بفصولها زي الكتاب نفسه. اختر من الفهرس أو ابحث باسم النبي، والتطبيق بيحفظ مكان ما وقفت.');
  var input=el('input','mirath8-input');input.type='text';input.placeholder='ابحث في فهرس القصص…';holder.appendChild(input);
  var toc=el('div','m15-toc');holder.appendChild(toc);
  var tools=el('div','m15-nav');holder.appendChild(tools);
  var bmBtn=el('button','miro-row-btn','📌 أكمل من حيث وقفت');
  var plus=el('button','miro-row-btn','أ+'),minus=el('button','miro-row-btn','أ-');
  tools.appendChild(bmBtn);tools.appendChild(plus);tools.appendChild(minus);
  var read=el('div');holder.appendChild(read);
  var cur=g('mirath15_prophets_bm',0);if(cur<0||cur>=sections.length)cur=0;
  var font=g('mirath11_font',19);
  function getPage(p){
   return idbGet15('prophets15_p'+p).then(function(cached){
    if(cached)return cached;
    return getText15('https://api.turath.io/page?book_id=932&pg='+p,null,'القصة').then(function(t){
     var txt=strip15(longest15(JSON.parse(t),''));
     if(!txt||txt.length<80)throw new Error('empty');
     idbSet15('prophets15_p'+p,txt);return txt;
    });
   });
  }
  function show(i){
   cur=Math.max(0,Math.min(sections.length-1,i));s('mirath15_prophets_bm',cur);
   var sec=sections[cur];read.innerHTML='';
   var card=el('div','mirath7-reader-card');card.appendChild(el('h3',null,sec.title));
   var tx=el('div','m15-text');tx.style.fontSize=font+'px';card.appendChild(tx);read.appendChild(card);
   tx.appendChild(el('p',null,'جاري تحميل القصة…'));
   var pages=[];for(var p=sec.start;p<=Math.min(sec.end,sec.start+29);p++)pages.push(p);
   var out=[];
   pages.reduce(function(chain,p){return chain.then(function(){return getPage(p).then(function(t){t.split(/\n+/).forEach(function(par){if(par.trim())out.push(par.trim());});}).catch(function(){});});},Promise.resolve())
    .then(function(){
     tx.innerHTML='';
     if(!out.length){tx.appendChild(el('p',null,'النص محتاج نت أول مرة، اتأكد من النت وجرّب اللي بعده.'));return;}
     out.forEach(function(par){tx.appendChild(el('p',null,par));});
    });
   var nav=el('div','m15-nav');read.appendChild(nav);
   var prev=el('button','miro-row-btn','⬅ السابق');prev.disabled=cur===0;prev.onclick=function(){show(cur-1);};
   var pos=el('button','miro-row-btn',ar(cur+1)+' / '+ar(sections.length));pos.onclick=function(){toc.scrollIntoView({behavior:'smooth'});};
   var next=el('button','miro-row-btn','التالي ➡');next.disabled=cur===sections.length-1;next.onclick=function(){show(cur+1);};
   nav.appendChild(next);nav.appendChild(pos);nav.appendChild(prev);
   card.scrollIntoView({behavior:'smooth',block:'start'});
  }
  function renderToc(){
   var q=norm(input.value);toc.innerHTML='';
   sections.forEach(function(sec,i){
    if(q&&norm(sec.title).indexOf(q)===-1)return;
    var b=el('button',null,sec.title);b.onclick=function(){show(i);};toc.appendChild(b);
   });
   if(!toc.children.length)toc.appendChild(el('div','mirath8-note','لا توجد نتائج في الفهرس.'));
  }
  input.oninput=renderToc;
  bmBtn.onclick=function(){show(g('mirath15_prophets_bm',0));};
  plus.onclick=function(){font=Math.min(28,font+1);s('mirath11_font',font);show(cur);};
  minus.onclick=function(){font=Math.max(15,font-1);s('mirath11_font',font);show(cur);};
  renderToc();show(cur);
 }
 var cached=g('mirath15_prophets_heads',null);
 if(cached&&cached.length>10){showBook(cached);return;}
 getText15('https://api.turath.io/book?include=indexes&ver=3&id=932',prog,'قصص الأنبياء')
  .then(function(t){
   var heads=heads15(JSON.parse(t),[]),seen={},uniq=[];
   heads.forEach(function(h){var k=h.page+'|'+h.title;if(!seen[k]&&h.page>0){seen[k]=1;uniq.push(h);}});
   uniq.sort(function(a,b){return a.page-b.page;});
   if(uniq.length<10)throw new Error('noindex');
   s('mirath15_prophets_heads',uniq);
   showBook(uniq);
  })
  .catch(function(){fallback();});
}

/* ---------- More content ---------- */
var STORIES_Q=[
['أصحاب الكهف','فتية آمنوا بربهم في مدينة يعبد أهلها الأصنام، فخافوا على دينهم وخرجوا هاربين بدينهم إلى كهف في الجبل، ومعهم كلبهم. دعوا الله: ربنا آتنا من لدنك رحمة وهيئ لنا من أمرنا رشدا، فضرب الله على آذانهم في الكهف سنين عددا، ناموا ثلاثمائة سنين وازدادوا تسعا، والشمس تميل عن كهفهم يمينا وشمالا وهم في فجوة منه، وقلبهم الله ذات اليمين وذات الشمال حتى لا تأكل الأرض أجسادهم. ثم بعثهم الله ليتساءلوا بينهم، فظنوا أنهم لبثوا يوما أو بعض يوم، وبعثوا أحدهم بورقهم إلى المدينة ليشتري طعاما وليتلطف ولا يشعرن بهم أحدا، فإذا بالمدينة قد تغيرت، والناس قد آمنوا، والعملة التي معه من زمن بعيد، فعرف الناس خبرهم وأن وعد الله حق وأن الساعة لا ريب فيها. فقالوا ابنوا عليهم بنيانا، وغلب الذين على أمرهم فقالوا لنتخذن عليهم مسجدا. والعبرة أن من حفظ دينه حفظه الله، وأن الفرار بالدين عند الفتنة نجاة.'],
['أصحاب الأخدود','ملك ظالم كان له ساحر، فلما كبر الساحر طلب غلاما يعلمه السحر، فكان الغلام يمر في طريقه براهب صالح يعبد الله، فجلس إليه وأعجبه كلامه وآمن. رأى الغلام يوما دابة عظيمة حبست الناس، فأخذ حجرا وقال: اللهم إن كان أمر الراهب أحب إليك من أمر الساحر فاقتل هذه الدابة حتى يمضي الناس، فرماها فقتلها ومضى الناس، فعلم الراهب أن الغلام صار أفضل منه وقال له: إنك ستبتلى فلا تدل علي. وكان الغلام يبرئ الأكمه والأبرص ويداوي الناس بإذن الله، فآمن جليس الملك، فعذبه الملك حتى دل على الغلام، وعذب الغلام حتى دل على الراهب، فقتل الراهب وجليس الملك بالمنشار. ثم أراد الملك قتل الغلام فعجز، مرة من فوق جبل ومرة في البحر، والغلام يقول: اللهم اكفنيهم بما شئت، فينجو. فقال الغلام للملك: إنك لن تقتلني حتى تفعل ما آمرك به، تجمع الناس في صعيد واحد وتصلبني على جذع وتأخذ سهما من كنانتي وتقول: بسم الله رب الغلام، ثم ترميني. ففعل الملك، فوقع السهم في صدغ الغلام فمات، فقال الناس: آمنا برب الغلام. فغضب الملك وأمر بالأخاديد تحفر وتوقد فيها النار، ومن لم يرجع عن دينه ألقي فيها، حتى جاءت امرأة معها صبي فتقاعست أن تقع فيها، فقال الصبي: يا أمه اصبري فإنك على الحق. فخلد الله ذكرهم في سورة البروج.'],
['صاحب الجنتين','رجل آتاه الله جنتين من أعناب وحففهما بنخل وجعل بينهما زرعا، وفجر خلالهما نهرا، فكانتا تؤتيان أكلهما ولا تظلمان منه شيئا. فاغتر بماله وقال لصاحبه وهو يحاوره: أنا أكثر منك مالا وأعز نفرا، ودخل جنته وهو ظالم لنفسه قال: ما أظن أن تبيد هذه أبدا، وما أظن الساعة قائمة ولئن رددت إلى ربي لأجدن خيرا منها منقلبا. فوعظه صاحبه المؤمن وذكره بالذي خلقه من تراب ثم من نطفة ثم سواه رجلا، وقال له: لولا إذ دخلت جنتك قلت ما شاء الله لا قوة إلا بالله. فأحيط بثمره، فأصبح يقلب كفيه على ما أنفق فيها وهي خاوية على عروشها، ويقول: يا ليتني لم أشرك بربي أحدا. ولم تكن له فئة ينصرونه من دون الله. فالمال نعمة إن شكرت، ونقمة إن أطغت.'],
['قارون','كان قارون من قوم موسى فبغى عليهم، وآتاه الله من الكنوز ما إن مفاتحه لتنوء بالعصبة أولي القوة. فقال له قومه: لا تفرح إن الله لا يحب الفرحين، وابتغ فيما آتاك الله الدار الآخرة ولا تنس نصيبك من الدنيا وأحسن كما أحسن الله إليك. فقال: إنما أوتيته على علم عندي. فخرج على قومه في زينته، فقال الذين يريدون الحياة الدنيا: يا ليت لنا مثل ما أوتي قارون إنه لذو حظ عظيم، وقال الذين أوتوا العلم: ويلكم ثواب الله خير لمن آمن وعمل صالحا. فخسف الله به وبداره الأرض، فما كان له من فئة ينصرونه من دون الله وما كان من المنتصرين. وأصبح الذين تمنوا مكانه بالأمس يقولون: ويكأن الله يبسط الرزق لمن يشاء من عباده ويقدر، لولا أن من الله علينا لخسف بنا.'],
['أصحاب الفيل','أبرهة ملك اليمن بنى كنيسة عظيمة في صنعاء وأراد أن يصرف حج العرب إليها عن الكعبة، فغضب رجل من العرب فأحدث فيها، فحلف أبرهة ليهدمن الكعبة. خرج بجيش عظيم فيه فيلة، فلما وصل مكة أخذ إبلا لعبد المطلب جد النبي ﷺ، فجاءه عبد المطلب يطلب إبله، فقال أبرهة: أتكلمني في إبلك وتترك البيت الذي هو دينك ودين آبائك جئت لهدمه؟ فقال عبد المطلب: أنا رب الإبل، وإن للبيت ربا سيمنعه. ثم أخذ بحلقة باب الكعبة ودعا الله. فلما هم الجيش بدخول مكة برك الفيل الأكبر وأبى أن يتقدم نحو الكعبة، فأرسل الله عليهم طيرا أبابيل ترميهم بحجارة من سجيل، فجعلهم كعصف مأكول، وهلك أبرهة وجيشه. وكان ذلك عام مولد النبي ﷺ، فسمي عام الفيل.'],
['مريم عليها السلام','نذرت امرأة عمران ما في بطنها محررا لله، فلما وضعتها أنثى سمتها مريم، فتقبلها الله بقبول حسن وأنبتها نباتا حسنا وكفلها زكريا. كلما دخل عليها زكريا المحراب وجد عندها رزقا، قال: يا مريم أنى لك هذا، قالت: هو من عند الله إن الله يرزق من يشاء بغير حساب. ثم أرسل الله إليها جبريل في صورة بشر، فاستعاذت بالرحمن منه، فقال: إنما أنا رسول ربك لأهب لك غلاما زكيا. قالت: أنى يكون لي غلام ولم يمسسني بشر ولم أك بغيا، قال: كذلك قال ربك هو علي هين. فحملت بعيسى واعتزلت أهلها مكانا قصيا، فأجاءها المخاض إلى جذع النخلة، فناداها من تحتها: ألا تحزني قد جعل ربك تحتك سريا، وهزي إليك بجذع النخلة تساقط عليك رطبا جنيا. فأتت به قومها تحمله، فقالوا: يا مريم لقد جئت شيئا فريا، فأشارت إليه، فتكلم في المهد: إني عبد الله آتاني الكتاب وجعلني نبيا. فبرأها الله مما قالوا، وصارت مثلا للعفة والطهر.'],
['لقمان الحكيم','آتى الله لقمان الحكمة، فوعظ ابنه وهو يعظه: يا بني لا تشرك بالله إن الشرك لظلم عظيم. ووصاه بوالديه حملته أمه وهنا على وهن وفصاله في عامين أن اشكر لي ولوالديك. وقال: يا بني إنها إن تك مثقال حبة من خردل فتكن في صخرة أو في السماوات أو في الأرض يأت بها الله إن الله لطيف خبير. يا بني أقم الصلاة وأمر بالمعروف وانه عن المنكر واصبر على ما أصابك إن ذلك من عزم الأمور. ولا تصعر خدك للناس ولا تمش في الأرض مرحا إن الله لا يحب كل مختال فخور. واقصد في مشيك واغضض من صوتك إن أنكر الأصوات لصوت الحمير. فجمع في وصيته أصول الدين والأخلاق.'],
['ذو القرنين','ملك صالح مكن الله له في الأرض وآتاه من كل شيء سببا، فأتبع سببا حتى بلغ مغرب الشمس فوجدها تغرب في عين حمئة ووجد عندها قوما، فخيره الله أن يعذب أو يتخذ فيهم حسنا، فقال: أما من ظلم فسوف نعذبه ثم يرد إلى ربه فيعذبه عذابا نكرا، وأما من آمن وعمل صالحا فله جزاء الحسنى وسنقول له من أمرنا يسرا. ثم أتبع سببا حتى بلغ مطلع الشمس فوجدها تطلع على قوم لم يجعل لهم من دونها سترا. ثم أتبع سببا حتى بلغ بين السدين فوجد من دونهما قوما لا يكادون يفقهون قولا، قالوا: يا ذا القرنين إن يأجوج ومأجوج مفسدون في الأرض فهل نجعل لك خرجا على أن تجعل بيننا وبينهم سدا. قال: ما مكني فيه ربي خير فأعينوني بقوة أجعل بينكم وبينهم ردما. فبنى السد من زبر الحديد والنحاس المذاب، فما اسطاعوا أن يظهروه وما استطاعوا له نقبا. وقال: هذا رحمة من ربي فإذا جاء وعد ربي جعله دكاء وكان وعد ربي حقا.']
];
var SAHABA=[
['أبو بكر الصديق رضي الله عنه','أول من آمن من الرجال، وصاحب النبي ﷺ في الغار، قال الله فيه: إذ يقول لصاحبه لا تحزن إن الله معنا. أنفق ماله كله في سبيل الله، واشترى بلالا وغيره من المستضعفين فأعتقهم. لما مات النبي ﷺ ثبت الناس وقال: من كان يعبد محمدا فإن محمدا قد مات، ومن كان يعبد الله فإن الله حي لا يموت. تولى الخلافة فحارب المرتدين ومانعي الزكاة وقال: والله لو منعوني عقالا كانوا يؤدونه إلى رسول الله ﷺ لقاتلتهم عليه. وجمع القرآن في مصحف واحد. قال النبي ﷺ: ما نفعني مال قط ما نفعني مال أبي بكر.'],
['عمر بن الخطاب رضي الله عنه','كان شديدا على المسلمين قبل إسلامه، خرج يوما يريد قتل النبي ﷺ فدله رجل على إسلام أخته فاطمة، فذهب إليها وضربها فسال الدم، فلما رأى الدم ندم وطلب الصحيفة فقرأ أول سورة طه فشرح الله صدره وأسلم، ففرح المسلمون وكبروا. صار فاروقا يفرق الله به بين الحق والباطل، ووافق القرآن رأيه في مواضع. في خلافته فتحت الشام ومصر والعراق وفارس، ووضع الدواوين وأرخ بالتاريخ الهجري. كان يطوف بالليل يتفقد الرعية ويحمل الدقيق على ظهره للفقراء ويقول: لو عثرت بغلة بالعراق لسألني الله عنها. قتله أبو لؤلؤة المجوسي وهو يصلي الفجر.'],
['عثمان بن عفان رضي الله عنه','ذو النورين لأنه تزوج ابنتي النبي ﷺ رقية ثم أم كلثوم. كان غنيا سخيا، جهز جيش العسرة في غزوة تبوك بتسعمائة وخمسين بعيرا وخمسين فرسا، فقال النبي ﷺ: ما ضر عثمان ما عمل بعد اليوم. واشترى بئر رومة وجعلها للمسلمين. في خلافته جمع الناس على مصحف واحد فسمي المصحف العثماني، وفتحت إفريقية وأرمينية، وأنشأ أول أسطول بحري. كان حييا تستحي منه الملائكة، كثير الصيام والقيام، يختم القرآن في ركعة. قتل شهيدا في داره وهو يقرأ القرآن.'],
['علي بن أبي طالب رضي الله عنه','ابن عم النبي ﷺ وأول من آمن من الصبيان، نام في فراش النبي ﷺ ليلة الهجرة ففداه بنفسه. كان بطل خيبر، أعطاه النبي ﷺ الراية وقال: لأعطين الراية غدا رجلا يحب الله ورسوله ويحبه الله ورسوله، ففتح الله على يديه. تزوج فاطمة رضي الله عنها، وكان من أعلم الصحابة وأقضاهم، قال النبي ﷺ: أنت مني بمنزلة هارون من موسى إلا أنه لا نبي بعدي. تولى الخلافة في زمن الفتنة فصبر واجتهد، وقتل شهيدا على يد عبد الرحمن بن ملجم وهو خارج لصلاة الفجر.'],
['بلال بن رباح رضي الله عنه','عبد حبشي أسلم فعذبه سيده أمية بن خلف، يخرجه في حر مكة ويضع الصخرة العظيمة على صدره ويقول: لا تزال هكذا حتى تموت أو تكفر بمحمد، وبلال يقول: أحد أحد. فاشتراه أبو بكر وأعتقه. صار مؤذن النبي ﷺ، وأول من أذن في الإسلام، وأذن يوم فتح مكة فوق ظهر الكعبة. كان النبي ﷺ يقول له: أرحنا بها يا بلال. وبشره النبي ﷺ أنه سمع خشخشة نعليه في الجنة. بعد وفاة النبي ﷺ لم يؤذن لأحد إلا مرة بالشام فبكى الناس بكاء شديدا.'],
['خالد بن الوليد رضي الله عنه','سيف الله المسلول، كان قائد المشركين يوم أحد ثم أسلم فصار سيفا للإسلام. في غزوة مؤتة تولى القيادة بعد استشهاد القادة الثلاثة فأنقذ الجيش بحيلة عسكرية عظيمة، فسماه النبي ﷺ سيفا من سيوف الله. قاد جيوش المسلمين في حروب الردة وفتح العراق والشام، وانتصر في اليرموك على الروم. قال: لقد شهدت مائة زحف أو زهاءها، وما في بدني موضع شبر إلا وفيه ضربة أو طعنة أو رمية، وها أنا ذا أموت على فراشي حتف أنفي كما يموت البعير، فلا نامت أعين الجبناء.'],
['سلمان الفارسي رضي الله عنه','خرج من فارس يطلب الدين الحق، تنقل بين الرهبان في الشام والموصل ونصيبين وعمورية، فدله آخرهم على نبي يبعث بأرض العرب بين حرتين، من علاماته أنه يقبل الهدية ولا يأكل الصدقة وبين كتفيه خاتم النبوة. فباعه قوم في الطريق عبدا ليهودي بالمدينة، فلما قدم النبي ﷺ تحقق من العلامات فأسلم، وكاتبه النبي ﷺ على ثلاثمائة نخلة وأربعين أوقية، فأعانه الصحابة حتى أعتق. هو صاحب فكرة حفر الخندق يوم الأحزاب، قال: يا رسول الله إنا كنا بفارس إذا حوصرنا خندقنا علينا. قال النبي ﷺ: سلمان منا أهل البيت.'],
['مصعب بن عمير رضي الله عنه','كان أنعم فتى بمكة وأحسنهم لباسا، فلما أسلم حبسته أمه وقطعت عنه النعيم، فصبر وهاجر إلى الحبشة ثم المدينة. بعثه النبي ﷺ إلى المدينة قبل الهجرة يعلم الناس الإسلام، فأسلم على يديه سعد بن معاذ وأسيد بن حضير، ودخل الإسلام كل بيت من بيوت الأنصار. كان سفير الإسلام الأول. يوم أحد حمل لواء المسلمين، فلما قتل مصعب أخذ اللواء ملك في صورته، ولم يجدوا له كفنا يغطيه كله، إذا غطوا رأسه بدت رجلاه وإذا غطوا رجليه بدا رأسه، فقال النبي ﷺ: غطوا بها رأسه واجعلوا على رجليه من الإذخر.']
];
var DUAS_A=[
['دعاء آدم عليه السلام','ربنا ظلمنا أنفسنا وإن لم تغفر لنا وترحمنا لنكونن من الخاسرين','الأعراف ٢٣'],
['دعاء نوح عليه السلام','رب إني أعوذ بك أن أسألك ما ليس لي به علم وإلا تغفر لي وترحمني أكن من الخاسرين','هود ٤٧'],
['دعاء إبراهيم عليه السلام','رب اجعلني مقيم الصلاة ومن ذريتي ربنا وتقبل دعاء، ربنا اغفر لي ولوالدي وللمؤمنين يوم يقوم الحساب','إبراهيم ٤٠-٤١'],
['دعاء إبراهيم وإسماعيل','ربنا تقبل منا إنك أنت السميع العليم، ربنا واجعلنا مسلمين لك ومن ذريتنا أمة مسلمة لك وأرنا مناسكنا وتب علينا إنك أنت التواب الرحيم','البقرة ١٢٧-١٢٨'],
['دعاء يوسف عليه السلام','فاطر السماوات والأرض أنت وليي في الدنيا والآخرة توفني مسلما وألحقني بالصالحين','يوسف ١٠١'],
['دعاء أيوب عليه السلام','أني مسني الضر وأنت أرحم الراحمين','الأنبياء ٨٣'],
['دعاء موسى عليه السلام','رب اشرح لي صدري ويسر لي أمري واحلل عقدة من لساني يفقهوا قولي','طه ٢٥-٢٨'],
['دعاء موسى عليه السلام','رب إني ظلمت نفسي فاغفر لي','القصص ١٦'],
['دعاء يونس عليه السلام','لا إله إلا أنت سبحانك إني كنت من الظالمين','الأنبياء ٨٧'],
['دعاء زكريا عليه السلام','رب هب لي من لدنك ذرية طيبة إنك سميع الدعاء','آل عمران ٣٨'],
['دعاء سليمان عليه السلام','رب اغفر لي وهب لي ملكا لا ينبغي لأحد من بعدي إنك أنت الوهاب','ص ٣٥'],
['دعاء عيسى عليه السلام','اللهم ربنا أنزل علينا مائدة من السماء تكون لنا عيدا لأولنا وآخرنا وآية منك وارزقنا وأنت خير الرازقين','المائدة ١١٤']
];
function openList15(title,noteText,items){
 var body=overlay15(title);
 note15(body,noteText);
 items.forEach(function(it){
  item15(body,it[0],function(){
   var b2=overlay15(it[0]);
   card15(b2,it[0],it[1]);
   if(it[2])note15(b2,'المصدر: '+it[2]);
   big15(b2,'⬅ ارجع للقائمة',function(){openList15(title,noteText,items);});
  });
 });
}

/* ---------- Organized sections hub ---------- */
var collected15=[],chainBtn15=null;
var CATS15=[
 {id:'quran',title:'📖 القرآن والمصحف',sub:'المصحف والتفسير والختمة',kw:['مصحف','ختمة','تفسير','تحفيظ'],
  fixed:[['🕌 مصحف المسجد الأقصى',function(){openAqsa();}]],
  chain:['صفحات المصحف','خطة الختمة']},
 {id:'dhikr',title:'🤲 الأذكار والدعاء',sub:'أذكار وأدعية ورقية',kw:['أذكار','أدعية','رقية','أسماء الله','سبحة','دعاء','استغفار'],
  fixed:[['🤲 أدعية الأنبياء في القرآن',function(){openList15('🤲 أدعية الأنبياء في القرآن','أدعية الأنبياء عليهم السلام كما جاءت في كتاب الله، ادع بها وانت موقن بالإجابة.',DUAS_A);}]],
  chain:['أسماء الله الحسنى','أدعية حسب الحال','الرقية الشرعية']},
 {id:'books',title:'📚 القصص والكتب',sub:'قصص وكتب وسيرة',kw:['رياض','رحيق','قصص','سيرة','فقه','حديث','كتاب'],
  fixed:[
   ['📜 قصص الأنبياء كاملة لابن كثير',function(){openProphetsLong();}],
   ['🌙 قصص من القرآن',function(){openList15('🌙 قصص من القرآن','قصص عظيمة من كتاب الله للعبرة والاعتبار.',STORIES_Q);}],
   ['⭐ قصص الصحابة رضي الله عنهم',function(){openList15('⭐ قصص الصحابة','سير وقصص أصحاب النبي ﷺ، خير القرون.',SAHABA);}]
  ],
  chain:['فقه مبسط']},
 {id:'settings',title:'⚙️ المواقيت والمنبهات',sub:'أذان وتنبيهات وأدوات',kw:['أذان','تنبيهات','منبهات','مدن','زكاة','مواقيت','إشعارات'],
  fixed:[],chain:['حاسبة الزكاة','مدن بره مصر','تنبيهات زيادة']}
];
function catOf15(text){
 for(var i=0;i<CATS15.length;i++){
  for(var j=0;j<CATS15[i].kw.length;j++){if(text.indexOf(CATS15[i].kw[j])>-1)return CATS15[i].id;}
 }
 return 'settings';
}
function chainOpen15(text){
 if(!chainBtn15)return;
 chainBtn15.click();
 var tries=0;
 (function find(){
  var btns=document.querySelectorAll('.m6-overlay button');
  for(var i=0;i<btns.length;i++){
   if((btns[i].textContent||'').indexOf(text)>-1){btns[i].click();return;}
  }
  if(++tries<6)setTimeout(find,300);
 })();
}
function openCat15(cat){
 var body=overlay15(cat.title);
 note15(body,'اختر اللي تحبه، كل حاجة في مكانها.');
 cat.fixed.forEach(function(it){item15(body,it[0],it[1]);});
 cat.chain.forEach(function(text){
  item15(body,text,function(){
   var ov=document.querySelector('.m15-overlay');if(ov)ov.remove();
   chainOpen15(text);
  });
 });
 var seen={};
 cat.fixed.forEach(function(it){seen[it[0]]=1;});
 cat.chain.forEach(function(t){seen[t]=1;});
 collected15.forEach(function(c){
  if(c.cat!==cat.id)return;
  if(seen[c.text])return;
  if(c.text.indexOf('قصص الأنبياء')>-1)return;
  seen[c.text]=1;
  item15(body,c.text,function(){
   var ov=document.querySelector('.m15-overlay');if(ov)ov.remove();
   c.btn.click();
  });
 });
}
function organize15(){
 try{
  var tools=document.getElementById('miro-home-tools');if(!tools)return;
  if(!document.getElementById('mirath15-hub-row')){
   var row=el('div');row.id='mirath15-hub-row';
   var hub=el('div','m15-hub');
   CATS15.forEach(function(cat){
    var b=el('button','m15-cat');
    b.appendChild(document.createTextNode(cat.title));
    b.appendChild(el('small',null,cat.sub));
    b.onclick=function(){openCat15(cat);};
    hub.appendChild(b);
   });
   row.appendChild(hub);
   if(tools.firstChild)tools.insertBefore(row,tools.firstChild);else tools.appendChild(row);
  }
  var btns=tools.querySelectorAll('button');
  for(var i=0;i<btns.length;i++){
   var btn=btns[i];
   if(btn.closest&&btn.closest('#mirath15-hub-row'))continue;
   if(btn.dataset.m15done)continue;
   var text=(btn.textContent||'').trim();
   if(!text)continue;
   if(text.indexOf('شارك')>-1||text.indexOf('مشاركة')>-1){btn.dataset.m15done='1';continue;}
   btn.dataset.m15done='1';
   var node=btn;
   while(node.parentNode&&node.parentNode!==tools)node=node.parentNode;
   if(text.indexOf('أقسام جديدة')>-1){chainBtn15=btn;node.style.display='none';continue;}
   var cat=catOf15(text);
   var found=null;
   collected15.forEach(function(c){if(c.text===text)found=c;});
   if(found){found.btn=btn;found.cat=cat;}
   else collected15.push({text:text,btn:btn,cat:cat});
   node.style.display='none';
  }
 }catch(e){}
}
document.addEventListener('click',function(e){
 var b=e.target;
 while(b&&b.tagName!=='BUTTON')b=b.parentNode;
 if(!b)return;
 var t=b.textContent||'';
 if(t.indexOf('قصص الأنبياء')>-1&&t.indexOf('أدعية')===-1){
  e.preventDefault();e.stopPropagation();
  openProphetsLong();
 }
},true);
function badge15(){
 try{
  var els=document.querySelectorAll('div,span,p');
  for(var i=0;i<els.length;i++){
   var t=(els[i].textContent||'').trim();
   if(t==='ميراث الجنة 8.6'||t==='ميراث الجنة 8.5')els[i].textContent='ميراث الجنة 8.7';
  }
 }catch(e){}
}
function banner15(){
 if(g('mirath15_seen',0))return;
 s('mirath15_seen',1);
 var b=el('div');b.style.cssText='position:fixed;top:14px;left:12px;right:12px;z-index:10002;max-width:600px;margin:0 auto;background:linear-gradient(145deg,#0e6b4f,#06231a);color:#fff;border:2px solid #b98a2f;border-radius:18px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.35);font-family:sans-serif;direction:rtl;text-align:center';
 b.appendChild(el('div',null,'✅ الأقسام اترتبت ووصل جديد'));
 b.children[0].style.cssText='font-size:19px;font-weight:900;color:#ffe9a8';
 var tx=el('div',null,'بقى عندك ٤ أقسام كبار بس في الرئيسية: القرآن والمصحف، الأذكار والدعاء، القصص والكتب، المواقيت والمنبهات. وجوه هتلاقي مصحف المسجد الأقصى، وقصص الأنبياء كاملة لابن كثير طويلة، وقصص من القرآن وقصص الصحابة وأدعية الأنبياء.');
 tx.style.cssText='margin-top:6px;font-size:15px;line-height:1.8;font-weight:700';b.appendChild(tx);
 var ok=el('button',null,'تمام');ok.style.cssText='margin-top:12px;width:100%;background:#ffd76a;color:#123;border:0;border-radius:12px;padding:11px 6px;font-size:16px;font-weight:900;cursor:pointer;font-family:inherit';
 ok.onclick=function(){b.remove();};b.appendChild(ok);
 document.body.appendChild(b);
}
function start15(){
 organize15();badge15();
 setInterval(function(){organize15();badge15();},2500);
 setTimeout(banner15,3500);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start15);else start15();
}catch(e){}})();
