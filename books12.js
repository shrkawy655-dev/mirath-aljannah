(function(){try{
if(window.__mBooks12)return;window.__mBooks12=1;
function g(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function s(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function ar(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
function norm(x){return (x||'').replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');}
function overlay12(title){
 var old=document.querySelector('.m12-overlay');if(old)old.remove();
 var ov=el('div','miro-overlay m12-overlay'),panel=el('div','miro-panel'),head=el('div','miro-panel-head');
 head.appendChild(el('div','miro-panel-title',title));
 var close=el('button','miro-close','✕');close.onclick=function(){ov.remove();};head.appendChild(close);
 panel.appendChild(head);var body=el('div');panel.appendChild(body);ov.appendChild(panel);
 ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});
 document.body.appendChild(ov);return body;
}
function idbGet(key){return new Promise(function(res){try{var r=indexedDB.open('mirath-books',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv');};r.onsuccess=function(){var q=r.result.transaction('kv','readonly').objectStore('kv').get(key);q.onsuccess=function(){res(q.result||null);};q.onerror=function(){res(null);};};r.onerror=function(){res(null);};}catch(e){res(null);}});}
function idbSet(key,val){try{var r=indexedDB.open('mirath-books',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv');};r.onsuccess=function(){r.result.transaction('kv','readwrite').objectStore('kv').put(val,key);};}catch(e){}}
function reader12(body,opts){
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
   if(!paras||!paras.length){tx.appendChild(el('p',null,'النص غير متاح هنا، جرّب اللي بعده.'));return;}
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
function parseRiyad12(t){
 var end=t.indexOf('#META#Header#End#');if(end>-1)t=t.slice(end+16);
 var sections=[],cur=null;
 function clean(x){return x.replace(/PageV\d+P\d+/g,' ').replace(/ms\d+/g,' ').replace(/@\w+@/g,' ').replace(/\$\$?/g,' ').replace(/~~/g,' ').replace(/\s+/g,' ').trim();}
 t.split(/\n/).forEach(function(line){
  var h=line.match(/^#{2,}\s*(\|+)\s*(.*)$/);
  if(h){
   var title=clean(h[2].replace(/\|+$/,''));
   if(!title)return;
   var level=/^كتاب/.test(title)?1:(/^باب/.test(title)||/^[٠-٩0-9]+\s*[-–]?\s*باب/.test(title)?2:3);
   cur={title:title,level:level,paras:[]};sections.push(cur);return;
  }
  var txt=clean(line.replace(/^#\s?/,''));
  if(!txt)return;
  if(!cur){cur={title:'مقدمة المؤلف',level:1,paras:[]};sections.push(cur);}
  cur.paras.push(txt);
 });
 sections=sections.filter(function(sec){return sec.paras.length||sec.level<3;});
 return sections.length>50?sections:null;
}
function openRiyad12(){
 var body=overlay12('📚 رياض الصالحين');
 var holder=el('div');body.appendChild(holder);
 holder.appendChild(el('div','mirath8-note','جاري تحميل الكتاب مرتب زي الكتاب نفسه: كتاب المقدمات، باب الإخلاص…'));
 var base='data/0676Nawawi/0676Nawawi.RiyadSalihin/0676Nawawi.RiyadSalihin.Shamela0012014-ara1';
 var urls=['https://cdn.jsdelivr.net/gh/openiti/release@master/'+base,'https://raw.githubusercontent.com/openiti/release/master/'+base];
 function done(text){
  var sections=parseRiyad12(text);
  if(!sections)throw new Error('parse');
  holder.innerHTML='';
  reader12(holder,{sections:sections,bmKey:'mirath11_riyad_bm',note:'رياض الصالحين للإمام النووي، مرتب بترتيب الكتاب نفسه: الكتب ثم الأبواب، وكل باب بآياته وأحاديثه. اختر من الفهرس أو امشِ بالسابق والتالي.'});
 }
 function fail(){
  holder.innerHTML='';
  holder.appendChild(el('div','mirath8-note','الكتاب محتاج نت أول مرة عشان يتحمل ويتحفظ جوه التطبيق.'));
  var r=el('button','miro-row-btn','🔄 حاول تاني');r.style.width='100%';r.onclick=openRiyad12;holder.appendChild(r);
 }
 idbGet('riyad12').then(function(cached){
  if(cached){try{done(cached);return;}catch(e){}}
  var i=0;(function next(){
   if(i>=urls.length){fail();return;}
   fetch(urls[i++]).then(function(r){if(!r.ok)throw new Error('bad');return r.text();}).then(function(t){
    if(!t||t.length<100000)throw new Error('short');
    idbSet('riyad12',t);done(t);
   }).catch(next);
  })();
 });
}
function strip12(x){
 var d=document.createElement('div');d.innerHTML=String(x||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/p>/gi,'\n');
 return (d.textContent||'').replace(/ /g,' ');
}
function heads12(node,out){
 if(!node)return out;
 if(Array.isArray(node)){node.forEach(function(n){heads12(n,out);});return out;}
 if(typeof node==='object'){
  var title=node.title||node.name||node.heading;
  var page=node.page!=null?node.page:(node.pg!=null?node.pg:node.page_number);
  if(title&&page!=null&&String(title).length<160)out.push({title:String(title).trim(),page:parseInt(page,10)});
  ['headings','indexes','index','children','data','items'].forEach(function(k){if(node[k])heads12(node[k],out);});
 }
 return out;
}
function openRaheeq12(){
 var body=overlay12('🌙 الرحيق المختوم');
 var holder=el('div');body.appendChild(holder);
 holder.appendChild(el('div','mirath8-note','جاري تحميل الكتاب فصول مرتبة زي الكتاب نفسه…'));
 function fallback(){
  holder.innerHTML='';
  holder.appendChild(el('div','mirath8-note','الرحيق المختوم في السيرة النبوية، للشيخ صفي الرحمن المباركفوري. التطبيق بيحفظ آخر صفحة وقفت عندها.'));
  var page=g('mirath78_raheeq_page',1);
  var label=el('div','mirath8-note','');holder.appendChild(label);
  var frame=document.createElement('iframe');frame.className='m78-frame';holder.appendChild(frame);
  function go(p){page=Math.max(1,Math.min(459,p));s('mirath78_raheeq_page',page);label.textContent='صفحة '+ar(page)+' من '+ar(459);frame.src='https://shamela.ws/book/9820/'+page;}
  var nav=el('div','m11-nav');
  var prev=el('button','miro-row-btn','⬅ الصفحة اللي قبلها');prev.onclick=function(){go(page-1);};
  var next=el('button','miro-row-btn','الصفحة اللي بعدها ➡');next.onclick=function(){go(page+1);};
  nav.appendChild(next);nav.appendChild(prev);holder.appendChild(nav);
  go(page);
 }
 fetch('https://api.turath.io/book?include=indexes&ver=3&id=9820').then(function(r){if(!r.ok)throw new Error('bad');return r.json();}).then(function(info){
  var heads=heads12(info,[]),seen={},uniq=[];
  heads.forEach(function(h){var k=h.page+'|'+h.title;if(!seen[k]&&h.page>0){seen[k]=1;uniq.push(h);}});
  uniq.sort(function(a,b){return a.page-b.page;});
  if(uniq.length<10)throw new Error('noindex');
  var sections=uniq.map(function(h,i){return {title:h.title,level:2,start:h.page,end:(uniq[i+1]?uniq[i+1].page-1:459)};});
  var cache={};
  function getPage(p){
   if(cache[p])return Promise.resolve(cache[p]);
   return fetch('https://api.turath.io/page?book_id=9820&pg='+p).then(function(r){if(!r.ok)throw new Error('bad');return r.json();}).then(function(j){
    var txt=j.text||j.content||(j.page&&j.page.text)||(j.data&&j.data.text)||'';
    if(!txt)throw new Error('empty');
    cache[p]=strip12(txt);return cache[p];
   });
  }
  function getParas(idx){
   var sec=sections[idx],pages=[],out=[];
   for(var p=sec.start;p<=Math.min(sec.end,sec.start+24);p++)pages.push(p);
   return pages.reduce(function(chain,p){
    return chain.then(function(){return getPage(p).then(function(t){
     t.split(/\n+/).forEach(function(par){if(par.trim())out.push(par.trim());});
    }).catch(function(){});});
   },Promise.resolve()).then(function(){return out;});
  }
  holder.innerHTML='';
  reader12(holder,{sections:sections,bmKey:'mirath11_raheeq_bm',getParas:getParas,note:'الرحيق المختوم للشيخ صفي الرحمن المباركفوري، فصول مرتبة بترتيب الكتاب نفسه من أوله لآخره. اختر الفصل من الفهرس وامشِ بالسابق والتالي، والتطبيق بيحفظ مكانك.'});
 }).catch(fallback);
}
function hook12(){
 var btns=document.querySelectorAll('button');
 for(var i=0;i<btns.length;i++){
  var t=btns[i].textContent||'';
  if(btns[i].className.indexOf('miro-row-btn')===-1)continue;
  if(t.indexOf('رياض الصالحين')>-1){btns[i].onclick=openRiyad12;if(t.indexOf('مرتب')===-1)btns[i].textContent='📚 رياض الصالحين (مرتب بالكتب والأبواب)';}
  if(t.indexOf('الرحيق المختوم')>-1){btns[i].onclick=openRaheeq12;if(t.indexOf('فصول')===-1)btns[i].textContent='🌙 الرحيق المختوم (فصول مرتبة)';}
 }
 var els=document.querySelectorAll('div,span,p');
 for(var j=0;j<els.length;j++){var tx=(els[j].textContent||'').trim();if(tx==='ميراث الجنة 8.3'||tx==='ميراث الجنة 8.2')els[j].textContent='ميراث الجنة 8.4';}
}
hook12();setInterval(hook12,800);
}catch(e){}})();
