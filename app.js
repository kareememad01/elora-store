const S=window.STORE,$=id=>document.getElementById(id),A=$('app');
document.documentElement.style.setProperty('--a',S.accent);
document.title=S.name;$('name').textContent=S.name;$('dn').textContent=S.name;$('foot').textContent='© '+S.name;
if(S.instagram){$('ig').hidden=false;$('ig').href=S.instagram}
$('wa').href='https://wa.me/'+S.whatsapp;
let P=[],cart=[];try{cart=JSON.parse(localStorage.getItem('cart')||'[]')}catch(e){}
const money=n=>Number(n).toLocaleString('ar-EG')+' '+S.currency;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function parseCSV(t){const r=[];let row=[],c='',q=false;for(let i=0;i<t.length;i++){const ch=t[i];
 if(q){if(ch=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=ch}
 else if(ch=='"')q=true;else if(ch==','){row.push(c);c=''}
 else if(ch=='\n'||ch=='\r'){if(ch=='\r'&&t[i+1]=='\n')i++;row.push(c);c='';if(row.some(x=>x.trim()))r.push(row);row=[]}else c+=ch}
 if(c||row.length){row.push(c);r.push(row)}
 const h=r.shift().map(x=>x.trim().replace(/^\uFEFF/,''));return r.map(x=>Object.fromEntries(h.map((k,i)=>[k,(x[i]||'').trim()])))}
async function load(){
 let txt;
 try{const r=await fetch(S.sheetCsvUrl||'products.csv',{cache:'no-store'});if(!r.ok)throw 0;txt=await r.text()}
 catch(e){txt=await (await fetch('products.csv')).text()}
 const rows=parseCSV(txt),sw=rows.find(r=>String(r.id).trim().toUpperCase()=='OFFERS');
 if(sw&&S.offers)S.offers.enabled=!/^(no|لا|0|false|off)$/i.test(sw.available||'yes');
 P=rows.filter(p=>p.name&&p.price&&String(p.id).toUpperCase()!='OFFERS').map(p=>({...p,price:+p.price,old:+p.old_price||0,opts:p.options?p.options.split('|').map(s=>s.trim()).filter(Boolean):[],ok:!/^(no|لا|0|false)$/i.test(p.available||'yes')}));
 $('dnav').innerHTML='<a href="#/">الرئيسية</a>'+cats().map(c=>`<a href="#/c/${encodeURIComponent(c)}">${esc(c)}</a>`).join('')+'<a href="#/cart">السلة</a>';
 route()}
const ICON={'Lip gloss':'💋','Highlighter':'✨','Blusher':'🌸'};const ic=p=>ICON[p.category]||'💄';
const cats=()=>[...new Set(P.map(p=>p.category).filter(Boolean))];
function card(p){const d=p.old>p.price?Math.round((1-p.price/p.old)*100):0;
 return `<a class="card" href="#/p/${encodeURIComponent(p.id)}"><div class="im"${p.image?` style="background-image:url('${encodeURI(p.image)}')"`:''}>${p.image?'':ic(p)}</div>${!p.ok?'<span class="tag">خلصت</span>':d?`<span class="tag d">-${d}%</span>`:''}<h4>${esc(p.name)}</h4>${p.opts.length?`<div class="opt">${p.opts.length} اختيارات</div>`:''}<div class="price">${money(p.price)}${d?`<s>${money(p.old)}</s>`:''}</div></a>`}
let tm;
function home(list){
 const q=$('q').value.trim().toLowerCase();
 if(q){const L=P.filter(p=>(p.name+' '+p.description).toLowerCase().includes(q));
  A.innerHTML=`<section><h3>نتائج البحث</h3>${L.length?`<div class="grid">${L.map(card).join('')}</div>`:'<p class="empty">مفيش منتجات مطابقة</p>'}</section>`;return}
 const B=S.banners||[];
 const shop=`<a class="btn" href="#/c/${encodeURIComponent(cats()[0]||'')}">تسوقي الآن</a>`;
 A.innerHTML=(B.length?`<div class="hero">${B.map((b,i)=>b.type=='logo'?`<div class="slide lg${i?'':' on'}"><div class="logo"><b>${esc(S.name)}</b><i>${esc(S.tagline)}</i></div>${shop}</div>`:`<div class="slide d${i?'':' on'}"${b.image?` style="background-image:url('${encodeURI(b.image)}')"`:''}><div class="box"><h2>${esc(b.title)}</h2><p>${esc(b.sub||'')}</p>${shop}</div></div>`).join('')}<div class="dots">${B.map((b,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div></div>`:'')+
 offersHTML()+cats().map(c=>{const L=P.filter(p=>p.category==c);return `<section><h3>${esc(c)}<a href="#/c/${encodeURIComponent(c)}">عرض الكل</a></h3><div class="grid">${L.slice(0,4).map(card).join('')}</div></section>`}).join('');
 clearInterval(tm);let n=0;const s=A.querySelectorAll('.slide'),d=A.querySelectorAll('.dots i');
 if(s.length>1)tm=setInterval(()=>{s[n].classList.remove('on');d[n].classList.remove('on');n=(n+1)%s.length;s[n].classList.add('on');d[n].classList.add('on')},3500)}
function offersOn(){return S.offers&&S.offers.enabled}
function offersHTML(){if(!offersOn())return '';const O=S.offers;
 return `<div class="offers"><h3>${esc(O.title)}<span>${esc(O.badge)}</span></h3>${O.items.map(i=>`<div class="offer"><span class="ic">${i.icon}</span><div><b>${esc(i.ar)}</b><small>${esc(i.en)}</small></div></div>`).join('')}</div>`}
function catOf(i){const p=P.find(x=>String(x.id)==String(i.k.split('|')[0]));return p?p.category:''}
function calc(){let t=0,free=0,ship=false;cart.forEach(i=>t+=i.p*i.q);
 if(offersOn()){const O=S.offers,has=c=>cart.some(i=>catOf(i)==c);
  if(has(O.gloss)&&has(O.blusher)&&has(O.highlighter)){const h=cart.filter(i=>catOf(i)==O.highlighter).sort((x,y)=>x.p-y.p)[0];free=h.p;ship=true}}
 return {sub:t,free,ship,total:t-free}}
function catPage(c){const L=P.filter(p=>p.category==c);
 A.innerHTML=`<section><div class="crumb"><a href="#/">الرئيسية</a> / ${esc(c)}</div><h3>${esc(c)}</h3>${L.length?`<div class="grid">${L.map(card).join('')}</div>`:'<p class="empty">مفيش منتجات</p>'}</section>`}
function prodPage(id){const p=P.find(x=>String(x.id)==id);if(!p){A.innerHTML='<p class="empty">المنتج مش موجود</p>';return}
 let sel=p.opts[0]||'',qty=1;const d=p.old>p.price?Math.round((1-p.price/p.old)*100):0;
 A.innerHTML=`<div class="pg"><div class="crumb"><a href="#/">الرئيسية</a> / <a href="#/c/${encodeURIComponent(p.category)}">${esc(p.category)}</a></div>
 <div class="im"${p.image?` style="background-image:url('${encodeURI(p.image)}')"`:''}>${p.image?'':ic(p)}</div>
 <h1>${esc(p.name)}</h1><div class="price">${money(p.price)}${d?`<s>${money(p.old)}</s><span class="d">-${d}%</span>`:''}</div>
 <p>${esc(p.description)}</p><div class="chips" id="ch"></div>
 <div class="qty"><button id="mi">−</button><b id="qn">1</b><button id="pl">+</button></div>
 <button class="main" id="add"${p.ok?'':' disabled'}>${p.ok?'أضف للسلة':'غير متاح حالياً'}</button></div>`;
 const ch=$('ch');p.opts.forEach(o=>{const b=document.createElement('button');b.textContent=o;if(o==sel)b.className='on';b.onclick=()=>{sel=o;[...ch.children].forEach(x=>x.className=x==b?'on':'')};ch.append(b)});
 $('mi').onclick=()=>{qty=Math.max(1,qty-1);$('qn').textContent=qty};$('pl').onclick=()=>{qty++;$('qn').textContent=qty};
 $('add').onclick=()=>{const k=p.id+'|'+sel,e=cart.find(i=>i.k==k);e?e.q+=qty:cart.push({k,n:p.name,o:sel,p:p.price,q:qty});save();location.hash='#/cart'}}
function save(){localStorage.setItem('cart',JSON.stringify(cart));$('cnt').textContent=cart.reduce((s,i)=>s+i.q,0)}
function cartPage(){
 const draw=()=>{let t=0;const cc=calc();const items=cart.map((i,ix)=>{t+=i.p*i.q;return `<div class="row"><span>${esc(i.n)}${i.o?' ('+esc(i.o)+')':''}<br><small>${money(i.p)}</small></span><span><button data-i="${ix}" data-d="-1">−</button> <b>${i.q}</b> <button data-i="${ix}" data-d="1">+</button></span></div>`}).join('');
 A.innerHTML=`<section><h3>سلتك</h3>${cart.length?items+`${cc.free?`<div class="perk">🎁 هايلايتر هدية: -${money(cc.free)}</div>`:''}${cc.ship?'<div class="perk">🚚 الشحن مجاناً</div>':''}${offersOn()&&!cc.ship?'<div class="perk">أضيفي ليب جلوس + بلاشر + هايلايتر واستفيدي بالعروض 🎁🚚</div>':''}<div class="total"><span>الإجمالي</span><span>${money(cc.total)}</span></div>
 <div class="f"><input id="cn" placeholder="الاسم"><input id="cph" type="tel" placeholder="رقم الموبايل"><input id="ca" placeholder="العنوان بالتفصيل"><input id="cno" placeholder="ملاحظات (اختياري)"></div>
 <button class="main" id="send">إرسال الطلب على واتساب</button>`:'<p class="empty">السلة فاضية</p><a class="btn" href="#/">كملي تسوق</a>'}</section>`;
 A.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=cart[+b.dataset.i];i.q+=+b.dataset.d;if(i.q<1)cart.splice(+b.dataset.i,1);save();draw()});
 const s=$('send');if(s)s.onclick=()=>{
  if(!$('cn').value.trim()||!$('cph').value.trim()||!$('ca').value.trim())return alert('اكتبي الاسم والموبايل والعنوان');
  const cc=calc();let m=`طلب جديد من ${S.name}\n\n`;cart.forEach(i=>{m+=`- ${i.n}${i.o?' ('+i.o+')':''} × ${i.q} = ${money(i.p*i.q)}\n`});
  if(cc.free)m+=`هدية: هايلايتر مجاناً (-${money(cc.free)})\n`;if(cc.ship)m+=`الشحن: مجاناً\n`;
  m+=`\nالإجمالي: ${money(cc.total)}\nالاسم: ${$('cn').value}\nالموبايل: ${$('cph').value}\nالعنوان: ${$('ca').value}`;
  if($('cno').value)m+=`\nملاحظات: ${$('cno').value}`;
  window.open('https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent(m),'_blank')}};
 draw()}
function route(){clearInterval(tm);$('drawer').hidden=true;const h=location.hash.slice(2).split('/'),a=h[0],v=decodeURIComponent(h.slice(1).join('/')||'');
 if(!P.length&&!A.innerHTML){A.innerHTML='<p class="empty">جاري التحميل...</p>'}
 if(a=='c')catPage(v);else if(a=='p')prodPage(v);else if(a=='cart')cartPage();else home();
 if(a!='')window.scrollTo(0,0)}
$('searchBtn').onclick=()=>{const b=$('sbar');b.hidden=!b.hidden;if(!b.hidden)$('q').focus()};
$('q').oninput=()=>{if(location.hash&&location.hash!='#/'&&location.hash!='#'){history.replaceState(null,'','#/')}home()};
$('menuBtn').onclick=()=>$('drawer').hidden=false;
$('drawer').onclick=e=>{if(e.target.id=='drawer'||e.target.tagName=='A')$('drawer').hidden=true};
window.addEventListener('hashchange',route);
save();load();
