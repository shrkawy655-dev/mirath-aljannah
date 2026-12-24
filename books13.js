(function(){try{
if(window.__mBooks13)return;window.__mBooks13=1;
function g(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function s(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function ar(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
function norm(x){return (x||'').replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');}
var st=el('style');st.textContent=
'.m13-toc{max-height:46vh;overflow:auto;border:1px solid rgba(185,138,47,.35);border-radius:14px;padding:8px;margin-top:10px}'+
'.m13-toc button{display:block;width:100%;text-align:right;background:transparent;border:0;border-bottom:1px solid rgba(0,0,0,.06);padding:10px 8px;font-size:16px;font-weight:700;cursor:pointer;color:inherit;line-height:1.7}'+
'.m13-toc button.m13-l1{font-size:18px;font-weight:900;color:#0e6b4f;background:rgba(14,107,79,.07);border-radius:10px}'+
'.m13-toc button.m13-l3{padding-right:26px;font-weight:500;font-size:15px}'+
'.m13-text{line-height:2.15;text-align:justify;margin-top:10px}.m13-text p{margin:0 0 14px}'+
'.m13-nav{display:flex;gap:8px;margin-top:14px}.m13-nav button{flex:1}'+
'.m13-tools{display:flex;gap:8px;margin-top:10px}.m13-tools button{flex:1}';
document.head.appendChild(st);
function overlay13(title){
 var old=document.querySelector('.m13-overlay');if(old)old.remove();
 var ov=el('div','miro-overlay m13-overlay'),panel=el('div','miro-panel'),head=el('div','miro-panel-head');
 head.appendChild(el('div','miro-panel-title',title));
 var close=el('button','miro-close','✕');close.onclick=function(){ov.remove();};head.appendChild(close);
 panel.appendChild(head);var body=el('div');panel.appendChild(body);ov.appendChild(panel);
 ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});
 document.body.appendChild(ov);return body;
}
function idbGet(key){return new Promise(function(res){try{var r=indexedDB.open('mirath-books',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv');};r.onsuccess=function(){var q=r.result.transaction('kv','readonly').objectStore('kv').get(key);q.onsuccess=function(){res(q.result||null);};q.onerror=function(){res(null);};};r.onerror=function(){res(null);};}catch(e){res(null);}});}
function idbSet(key,val){try{var r=indexedDB.open('mirath-books',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv');};r.onsuccess=function(){r.result.transaction('kv','readwrite').objectStore('kv').put(val,key);};}catch(e){}}
function jsonp(url,ms){
 return new Promise(function(resolve,reject){
  var cb='__m13cb'+Math.floor(Math.random()*1e9),done=false;
  var sc=document.createElement('script');
  var timer=setTimeout(function(){finish(new Error('timeout'));},ms||25000);
  function finish(err,val){if(done)return;done=true;clearTimeout(timer);try{delete window[cb];}catch(e){window[cb]=null;}if(sc.parentNode)sc.parentNode.removeChild(sc);if(err)reject(err);else resolve(val);}
  window[cb]=function(v){finish(null,v);};
  sc.onerror=function(){finish(new Error('script'));};
  sc.src=url.replace('CB',cb);
  document.head.appendChild(sc);
 });
}
function fetchText(url,ms){
 var opts={};
 if(window.AbortController){var ac=new AbortController();opts.signal=ac.signal;setTimeout(function(){try{ac.abort();}catch(e){}},ms||20000);}
 return fetch(url,opts).then(function(r){if(!r.ok)throw new Error('http');return r.text();});
}
function getText(url,ms,prog,label){
 var enc=encodeURIComponent(url);
 var tries=[
  function(){return fetchText(url,ms);},
  function(){return jsonp('https://api.allorigins.win/get?callback=CB&url='+enc,ms).then(function(j){
   if(!j||j.contents==null)throw new Error('empty');
   if(j.status&&j.status.http_code>=400)throw new Error('http');
   return j.contents;});},
  function(){return jsonp('https://proxy.corsfix.com/?url='+enc+'&callback=CB',ms).then(function(j){
   if(!j||j.body==null||j.status>=400)throw new Error('empty');
   return typeof j.body==='string'?j.body:JSON.stringify(j.body);});}
 ];
 var i=0;
 return new Promise(function(resolve,reject){
  (function next(){
   if(i>=tries.length){reject(new Error('all'));return;}
   if(prog)prog.textContent='جاري تحميل '+(label||'الكتاب')+'… محاولة '+ar(i+1)+' من '+ar(tries.length)+'، استنى شوية';
   tries[i++]().then(function(t){
    if(!t||t.length<50)throw new Error('short');
    resolve(t);
   }).catch(next);
  })();
 });
}
function reader13(body,opts){
 var sections=opts.sections,cur=g(opts.bmKey,0);if(cur<0||cur>=sections.length)cur=0;
 var font=g('mirath11_font',19);
 body.appendChild(el('div','mirath8-note',opts.note));
 var input=el('input','mirath8-input');input.type='text';input.placeholder='ابحث في فهرس الكتاب…';body.appendChild(input);
 var toc=el('div','m13-toc');body.appendChild(toc);
 var tools=el('div','m13-tools');
 var bmBtn=el('button','miro-row-btn','📌 أكمل من حيث وقفت');
 var plus=el('button','miro-row-btn','أ+');var minus=el('button','miro-row-btn','أ-');
 tools.appendChild(bmBtn);tools.appendChild(plus);tools.appendChild(minus);body.appendChild(tools);
 var holder=el('div');body.appendChild(holder);
 function renderToc(){
  var q=norm(input.value);toc.innerHTML='';
  sections.forEach(function(sec,i){
   if(q&&norm(sec.title).indexOf(q)===-1)return;
   var b=el('button','m13-l'+(sec.level||2),sec.title);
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
  var tx=el('div','m13-text');tx.style.fontSize=font+'px';
  card.appendChild(tx);holder.appendChild(card);
  function fill(paras){
   tx.innerHTML='';
   if(!paras||!paras.length){tx.appendChild(el('p',null,'النص غير متاح هنا، جرّب اللي بعده.'));return;}
   paras.forEach(function(p){if(p&&p.trim())tx.appendChild(el('p',null,p.trim()));});
  }
  if(sec.paras)fill(sec.paras);
  else{tx.appendChild(el('p',null,'جاري تحميل الفصل…'));opts.getParas(cur).then(fill).catch(function(){fill(null);});}
  var nav=el('div','m13-nav');
  var prev=el('button','miro-row-btn','⬅ السابق');prev.disabled=cur===0;prev.onclick=function(){show(cur-1);};
  var pos=el('button','miro-row-btn',ar(cur+1)+' / '+ar(sections.length));pos.onclick=function(){toc.scrollIntoView({behavior:'smooth'});};
  var next=el('button','miro-row-btn','التالي ➡');next.disabled=cur===sections.length-1;next.onclick=function(){show(cur+1);};
  nav.appendChild(next);nav.appendChild(pos);nav.appendChild(prev);holder.appendChild(nav);
  card.scrollIntoView({behavior:'smooth',block:'start'});
 }
 renderToc();show(cur);
}
function parseRiyad13(t){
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
var RIYAD_BOOKS=[[679,'كتاب المقدمات'],[726,'كتاب الأدب'],[777,'كتاب أدب الطعام'],[812,'كتاب اللباس'],[843,'كتاب آداب النوم'],[893,'كتاب السلام'],[955,'كتاب عيادة المريض وتشييع الميت'],[990,'كتاب آداب السفر'],[1267,'كتاب الفضائل'],[1270,'كتاب الاعتكاف'],[1284,'كتاب الحج'],[1375,'كتاب الجهاد'],[1392,'كتاب العلم'],[1396,'كتاب حمد الله تعالى وشكره'],[1407,'كتاب الصلاة على رسول الله ﷺ'],[1464,'كتاب الأذكار'],[1510,'كتاب الدعوات'],[1807,'كتاب الأمور المنهي عنها'],[1868,'كتاب المنثورات والملح'],[1896,'كتاب الاستغفار']];
function bookOf13(n){for(var i=0;i<RIYAD_BOOKS.length;i++){if(n<=RIYAD_BOOKS[i][0])return RIYAD_BOOKS[i][1];}return 'رياض الصالحين';}
function hadithSections13(text){
 var j=JSON.parse(text);
 var hs=Array.isArray(j)?j:(j.hadiths||j.data||null);
 if(!hs||hs.length<1000)return null;
 var out=[];
 hs.forEach(function(h){var t=h.arabic||h.text||'';if(t)out.push(t);});
 if(out.length<1000)return null;
 var k=-1;
 for(var i=0;i<out.length;i++){if(norm(out[i]).indexOf('انما الاعمال بالنيات')>-1){k=i;break;}}
 if(k>0)out=out.slice(k).concat(out.slice(0,k));
 var sections=[];
 for(var a=0;a<out.length;a+=50){
  var b=Math.min(out.length,a+50),paras=[];
  for(var n=a;n<b;n++)paras.push('الحديث '+ar(n+1)+': '+out[n]);
  sections.push({title:bookOf13(a+1)+' — الأحاديث '+ar(a+1)+' إلى '+ar(b),level:bookOf13(a+1)!==bookOf13(a)?1:2,paras:paras});
 }
 return sections;
}
function openRiyad13(){
 var body=overlay13('📚 رياض الصالحين');
 var holder=el('div');body.appendChild(holder);
 var prog=el('div','mirath8-note','جاري تحميل الكتاب مرتب زي الكتاب نفسه: كتاب المقدمات، باب الإخلاص…');
 holder.appendChild(prog);
 function done(sections,note){
  holder.innerHTML='';
  reader13(holder,{sections:sections,bmKey:'mirath13_riyad_bm',note:note});
 }
 function fail(){
  holder.innerHTML='';
  holder.appendChild(el('div','mirath8-note','الكتاب محتاج نت أول مرة عشان يتحمل ويتحفظ جوه التطبيق. اتأكد إن النت شغال وحاول تاني.'));
  var r=el('button','miro-row-btn','🔄 حاول تاني');r.style.width='100%';r.onclick=openRiyad13;holder.appendChild(r);
 }
 var base='data/0676Nawawi/0676Nawawi.RiyadSalihin/0676Nawawi.RiyadSalihin.Shamela0012014-ara1.mARkdown';
 var sources=[
  {url:'https://cdn.jsdelivr.net/gh/openiti/release@master/'+base,kind:'text'},
  {url:'https://raw.githubusercontent.com/openiti/release/master/'+base,kind:'text'},
  {url:'https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@v1.2.0/db/by_book/other_books/RyadSalihin.json',kind:'hadith'},
  {url:'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-riyadussalihin.min.json',kind:'hadith'}
 ];
 function use(kind,text){
  var sections=kind==='text'?parseRiyad13(text):hadithSections13(text);
  if(!sections)throw new Error('parse');
  done(sections,kind==='text'
   ?'رياض الصالحين للإمام النووي، مرتب بترتيب الكتاب نفسه: الكتب ثم الأبواب، وكل باب بآياته وأحاديثه. اختر من الفهرس أو امشِ بالسابق والتالي.'
   :'رياض الصالحين للإمام النووي كامل ومرتب من أوله: كتاب المقدمات وأول حديث إنما الأعمال بالنيات، وكتاب الأدب من الحديث ٦٨٠. اختر من الفهرس أو امشِ بالسابق والتالي.');
 }
 idbGet('riyad13').then(function(cached){
  if(cached){try{var c=JSON.parse(cached);use(c.kind,c.text);return;}catch(e){}}
  var i=0;
  (function next(){
   if(i>=sources.length){fail();return;}
   var src=sources[i++];
   getText(src.url,45000,prog,'رياض الصالحين').then(function(t){
    use(src.kind,t);
    idbSet('riyad13',JSON.stringify({kind:src.kind,text:t}));
   }).catch(next);
  })();
 });
}
function strip13(x){
 var d=document.createElement('div');
 d.innerHTML=String(x||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/p>/gi,'\n').replace(/<\/div>/gi,'\n');
 return (d.textContent||'').replace(/ /g,' ');
}
function heads13(node,out){
 if(!node)return out;
 if(Array.isArray(node)){node.forEach(function(n){heads13(n,out);});return out;}
 if(typeof node==='object'){
  var title=node.title||node.name||node.heading;
  var page=node.page!=null?node.page:(node.pg!=null?node.pg:node.page_number);
  if(title&&page!=null&&String(title).length<160)out.push({title:String(title).trim(),page:parseInt(page,10)});
  ['headings','indexes','index','children','data','items'].forEach(function(k){if(node[k])heads13(node[k],out);});
 }
 return out;
}
function longestText13(node,best){
 if(!node)return best;
 if(typeof node==='string')return node.length>best.length?node:best;
 if(Array.isArray(node)){node.forEach(function(n){best=longestText13(n,best);});return best;}
 if(typeof node==='object'){
  Object.keys(node).forEach(function(k){
   if(k==='name'||k==='title'||k==='author')return;
   best=longestText13(node[k],best);
  });
 }
 return best;
}
function getJson13(url,prog,label){
 return getText(url,30000,prog,label).then(function(t){return JSON.parse(t);});
}
function openRaheeq13(){
 var body=overlay13('🌙 الرحيق المختوم');
 var holder=el('div');body.appendChild(holder);
 var prog=el('div','mirath8-note','جاري تحميل الكتاب فصول مرتبة زي الكتاب نفسه…');
 holder.appendChild(prog);
 function fallback(){
  holder.innerHTML='';
  holder.appendChild(el('div','mirath8-note','الرحيق المختوم في السيرة النبوية، للشيخ صفي الرحمن المباركفوري. التطبيق بيحفظ آخر صفحة وقفت عندها.'));
  var page=g('mirath78_raheeq_page',1);
  var label=el('div','mirath8-note','');holder.appendChild(label);
  var frame=document.createElement('iframe');frame.className='m78-frame';holder.appendChild(frame);
  function go(p){page=Math.max(1,Math.min(459,p));s('mirath78_raheeq_page',page);label.textContent='صفحة '+ar(page)+' من '+ar(459);frame.src='https://shamela.ws/book/9820/'+page;}
  var nav=el('div','m13-nav');
  var prev=el('button','miro-row-btn','⬅ الصفحة اللي قبلها');prev.onclick=function(){go(page-1);};
  var next=el('button','miro-row-btn','الصفحة اللي بعدها ➡');next.onclick=function(){go(page+1);};
  nav.appendChild(next);nav.appendChild(prev);holder.appendChild(nav);
  go(page);
 }
 function showBook(id,uniq){
  var sections=uniq.map(function(h,i){
   return {title:h.title,level:2,start:h.page,end:uniq[i+1]?uniq[i+1].page-1:459};
  });
  var cache={};
  function getPage(p){
   if(cache[p])return Promise.resolve(cache[p]);
   return idbGet('raheeq13_p'+id+'_'+p).then(function(cached){
    if(cached){cache[p]=cached;return cached;}
    var urls=[
     'https://api.turath.io/page?book_id='+id+'&pg='+p,
     'https://api.turath.io/page?id='+id+'&pg='+p,
     'https://api.turath.io/page?book_id='+id+'&page='+p
    ];
    var i=0;
    return new Promise(function(resolve,reject){
     (function next(){
      if(i>=urls.length){reject(new Error('page'));return;}
      getJson13(urls[i++],null,'الفصل').then(function(j){
       var txt=longestText13(j,'');
       if(!txt||txt.length<80)throw new Error('empty');
       cache[p]=strip13(txt);
       idbSet('raheeq13_p'+id+'_'+p,cache[p]);
       resolve(cache[p]);
      }).catch(next);
     })();
    });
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
  reader13(holder,{sections:sections,bmKey:'mirath13_raheeq_bm',getParas:getParas,
   note:'الرحيق المختوم للشيخ صفي الرحمن المباركفوري، فصول مرتبة بترتيب الكتاب نفسه من أوله لآخره. اختر الفصل من الفهرس وامشِ بالسابق والتالي، والتطبيق بيحفظ مكانك.'});
 }
 function infoFor(id){
  return getJson13('https://api.turath.io/book?include=indexes&ver=3&id='+id,prog,'الرحيق المختوم').then(function(info){
   var heads=heads13(info,[]),seen={},uniq=[];
   heads.forEach(function(h){var k=h.page+'|'+h.title;if(!seen[k]&&h.page>0){seen[k]=1;uniq.push(h);}});
   uniq.sort(function(a,b){return a.page-b.page;});
   if(uniq.length<10)throw new Error('noindex');
   s('mirath13_raheeq_heads',{id:id,heads:uniq});
   return uniq;
  });
 }
 var cachedHeads=g('mirath13_raheeq_heads',null);
 if(cachedHeads&&cachedHeads.heads&&cachedHeads.heads.length>10){
  showBook(cachedHeads.id,cachedHeads.heads);
  return;
 }
 infoFor(9820).then(function(uniq){showBook(9820,uniq);}).catch(function(){
  var q=encodeURIComponent('الرحيق المختوم');
  var urls=['https://api.turath.io/search?query='+q,'https://api.turath.io/search?q='+q];
  var i=0;
  (function next(){
   if(i>=urls.length){fallback();return;}
   getJson13(urls[i++],prog,'الرحيق المختوم').then(function(j){
    var found=[];
    (function walk(node){
     if(!node)return;
     if(Array.isArray(node)){node.forEach(walk);return;}
     if(typeof node==='object'){
      var name=node.name||node.title||'';
      if(node.id&&String(name).indexOf('الرحيق المختوم')>-1&&String(name).indexOf('زيادات')===-1)found.push(node);
      Object.keys(node).forEach(function(k){walk(node[k]);});
     }
    })(j);
    if(!found.length)throw new Error('none');
    found.sort(function(a,b){
     var pa=a.pages||0,pb=b.pages||0;
     return Math.abs(pa-452)-Math.abs(pb-452);
    });
    var id=found[0].id;
    return infoFor(id).then(function(uniq){showBook(id,uniq);});
   }).catch(next);
  })();
 });
}
document.addEventListener('click',function(e){
 var b=e.target;
 while(b&&b.tagName!=='BUTTON')b=b.parentNode;
 if(!b||String(b.className).indexOf('miro-row-btn')===-1)return;
 var t=b.textContent||'';
 if(t.indexOf('رياض الصالحين')>-1){e.preventDefault();e.stopPropagation();openRiyad13();}
 else if(t.indexOf('الرحيق المختوم')>-1){e.preventDefault();e.stopPropagation();openRaheeq13();}
},true);
function badge13(){
 var els=document.querySelectorAll('div,span,p');
 for(var i=0;i<els.length;i++){
  var tx=(els[i].textContent||'').trim();
  if(tx==='ميراث الجنة 8.4'||tx==='ميراث الجنة 8.3')els[i].textContent='ميراث الجنة 8.5';
 }
}
badge13();setInterval(badge13,1500);
setTimeout(function(){
 var old=document.querySelector('.m12-overlay');
 if(!old)return;
 var title=old.querySelector('.miro-panel-title');
 var t=title?title.textContent:'';
 old.remove();
 if(t.indexOf('رياض')>-1)openRiyad13();
 else if(t.indexOf('الرحيق')>-1)openRaheeq13();
},600);
}catch(e){}})();
