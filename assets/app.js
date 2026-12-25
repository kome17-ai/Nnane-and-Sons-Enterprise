(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const wa=m=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(m)}`;
let lang=get('lang');
const tr=k=>(I18N[lang]||I18N.en)[k];
function apply(l){
  lang=I18N[l]?l:'en';document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  $$('[data-i18n]').forEach(e=>e.textContent=tr(e.dataset.i18n));
  $$('[data-ph]').forEach(e=>e.placeholder=tr(e.dataset.ph));
  $$('.lang').forEach(s=>s.value=lang);
}
apply(lang||'en');
$$('.lang option').forEach(o=>{const b=document.createElement('button');b.textContent=o.textContent;b.onclick=()=>{set('lang',o.value);apply(o.value);$('#langModal').classList.remove('open');render()};$('#langGrid').append(b)});
if(!lang||!get('lang'))$('#langModal').classList.add('open');
$$('.lang').forEach(s=>s.onchange=()=>{set('lang',s.value);apply(s.value);render()});
$$('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
$$('.year').forEach(e=>e.textContent=new Date().getFullYear());
$('.burger').onclick=()=>$('.menu').classList.toggle('open');
if($('#ceoName'))$('#ceoName').textContent=CONFIG.ceoName;
if('IntersectionObserver'in window){document.documentElement.classList.add('js');const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.08});$$('.reveal').forEach(e=>o.observe(e))}
const lb=$('.lightbox');
$$('.gallery img').forEach(i=>i.onclick=()=>{$('img',lb).src=i.dataset.full;lb.classList.add('open')});
lb.onclick=()=>lb.classList.remove('open');
$$('.waform').forEach(f=>f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
  const m=`Hello Nnane & Sons.\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nProject: ${d.get('type')}\nLocation: ${d.get('location')}\n${d.get('message')}`;
  location.href=wa(m)});
const form=$('#reviewForm');let reviews=[],rating=0,failed=false;
const url=()=>CONFIG.firebaseUrl.replace(/\/$/,'')+'/reviews.json';
function render(){
  const list=$('#reviewList');if(!list)return;list.textContent='';
  if(!reviews.length){list.textContent=tr('noreview');$('#summary').textContent='';return}
  const avg=reviews.reduce((s,r)=>s+r.rating,0)/reviews.length;
  $('#summary').textContent=`★ ${avg.toFixed(1)} / 5 (${reviews.length})`;
  reviews.slice().sort((a,b)=>b.date-a.date).forEach(r=>{const d=document.createElement('div');d.className='review';const n=document.createElement('b');n.textContent=r.name;const s=document.createElement('i');s.textContent='★'.repeat(r.rating);const p=document.createElement('p');p.textContent=r.text;d.append(n,s,p);list.append(d)});
}
const clean=a=>a.filter(r=>r&&r.name&&r.text&&r.rating>=1&&r.rating<=5).map(r=>({...r,rating:Math.round(r.rating)}));
if(form){
  if(CONFIG.firebaseUrl)fetch(url()).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{reviews=clean(Object.values(d||{}));render()}).catch(()=>render());
  else{try{reviews=clean(JSON.parse(get('reviews')||'[]'))}catch(e){}}
  render();
  $$('#stars button').forEach(b=>b.onclick=()=>{rating=+b.dataset.v;$$('#stars button').forEach(x=>x.classList.toggle('on',+x.dataset.v<=rating))});
  form.onsubmit=async e=>{e.preventDefault();if(!rating){$('#stars').scrollIntoView({block:'center'});$('#stars').animate([{transform:'scale(1.15)'},{transform:'none'}],400);return}
    const r={name:form.elements.name.value.trim(),text:form.elements.text.value.trim(),rating,date:Date.now()};
    if(!r.name||!r.text)return;
    let shared=false;
    if(CONFIG.firebaseUrl){try{shared=(await fetch(url(),{method:'POST',body:JSON.stringify(r)})).ok}catch(x){}}
    reviews.push(r);if(!shared){let old=[];try{old=JSON.parse(get('reviews')||'[]')}catch(x){}set('reviews',JSON.stringify([...old,r]))}
    render();$('#after').hidden=false;$('#localNote').hidden=shared;
    $('#revWa').href=wa(`Review from ${r.name} (${r.rating}/5): ${r.text}`);
    form.reset();rating=0;$$('#stars button').forEach(x=>x.classList.remove('on'))};
}
})();
