(()=>{const $=i=>document.getElementById(i),Q=(s,r=document)=>[...r.querySelectorAll(s)];
const h=$('hdr'),sc=()=>h.classList.toggle('sc',scrollY>20);addEventListener('scroll',sc,{passive:true});sc();
const bg=$('bg'),nv=$('nav');bg.onclick=()=>{const o=nv.classList.toggle('op');bg.setAttribute('aria-expanded',o)};Q('#nav a').forEach(x=>x.addEventListener('click',()=>nv.classList.remove('op')));
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});Q('.rv').forEach(x=>io.observe(x));
const lb=$('lb');Q('.gal figure').forEach(f=>f.onclick=()=>{lb.querySelector('img').src=f.querySelector('img').src;lb.classList.add('op')});lb.onclick=()=>lb.classList.remove('op');addEventListener('keydown',e=>{if(e.key=='Escape')lb.classList.remove('op')});
/* forms: Formspree when configured, else open an email to Pat */
Q('form.fl').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();const d=new FormData(f);if(d.get('_gotcha'))return;const ok=f.nextElementSibling;
 if(f.action&&f.getAttribute('action')){try{const r=await fetch(f.action,{method:'POST',body:d,headers:{Accept:'application/json'}});if(r.ok){f.hidden=true;ok.style.display='block';window.gtag&&gtag('event','generate_lead',{form_location:location.pathname,project_location:d.get('location')});return}}catch(_){}}
 const b=`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nService: ${d.get('service')}\n\n${d.get('message')||''}`;location.href=`mailto:${f.dataset.mail}?subject=${encodeURIComponent('Quote request — '+d.get('service'))}&body=${encodeURIComponent(b)}`}));
/* 3D */
const cv=$('cv');if(!cv)return;const P=VC.proj;let v=null,busy=false,cur=0,loc='all',dis='all';
const load=s=>new Promise((ok,no)=>{const t=document.createElement('script');t.src=s;const k=setTimeout(()=>{t.remove();no(Error('timeout '+s))},9000);t.onload=()=>{clearTimeout(k);ok()};t.onerror=()=>{clearTimeout(k);t.remove();no(Error('failed '+s))};document.head.appendChild(t)});
const engine=async()=>{for(const s of['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js',VC.three]){if(window.THREE)break;try{await load(s)}catch(e){console.warn(e.message)}}if(!window.THREE)throw Error('3D engine could not load');if(!window.vcadViewer)await load(VC.rv)};
const onMode=(m,name,n,tot)=>{$('bw').setAttribute('aria-pressed',m=='walk');$('bw').textContent=m=='walk'?'Stop walk-through':'Walk through';if(name){$('ps').textContent=`Step ${n+1} of ${tot} — ${name}`;$('pg').style.width=((n+1)/tot*100)+'%'}};
const pick=i=>{cur=i;const p=P[i];Q('.pl button').forEach(b=>b.setAttribute('aria-selected',b.dataset.i==i));$('pt').textContent=`${p.t} — ${p.w}`;$('ps').textContent=p.s;$('px').textContent=p.x;$('po').style.backgroundImage=`url(${p.img})`;if(v)v.show(p.k)};
const start=async()=>{if(v||busy)return;busy=true;$('ld').textContent='Loading 3D model';try{await engine();v=window.VCV=vcadViewer(THREE,cv,onMode);v.show(P[cur].k);$('ld').hidden=true;setTimeout(()=>$('po').classList.add('off'),700)}catch(e){console.error(e);busy=false;$('ld').innerHTML='<button class="btn" id="rt" type="button">Load the 3D model</button>';$('rt').onclick=start}};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();start()}},{rootMargin:'300px'}).observe(cv);
Q('.pl button').forEach(b=>b.onclick=()=>pick(+b.dataset.i));
const filt=()=>{let first=-1;Q('.pl button').forEach(b=>{const s=(loc=='all'||b.dataset.loc==loc)&&(dis=='all'||b.dataset.dis==dis);b.hidden=!s;if(s&&first<0)first=+b.dataset.i});if(first>=0&&Q('.pl button')[cur].hidden)pick(first)};
Q('[data-loc]').forEach(b=>{if(b.closest('.pl'))return;b.onclick=()=>{loc=b.dataset.loc;Q('.flt [data-loc]').forEach(x=>x.setAttribute('aria-pressed',x===b));filt()}});
Q('.flt [data-dis]').forEach(b=>b.onclick=()=>{dis=b.dataset.dis;Q('.flt [data-dis]').forEach(x=>x.setAttribute('aria-pressed',x===b));filt()});
$('bw').onclick=()=>v&&v.walk();$('br').onclick=()=>v&&v.replay();$('bc').onclick=()=>{if(v)$('bc').setAttribute('aria-pressed',v.ghost())};
})();

{const b=document.getElementById('ckb');let c=null;try{c=localStorage.getItem('vc-consent')}catch(e){}
const eu=/^Europe\//.test(Intl.DateTimeFormat().resolvedOptions().timeZone||'');
if(b&&eu&&!c){b.hidden=false;b.addEventListener('click',e=>{const v=e.target.dataset&&e.target.dataset.c;if(!v)return;try{localStorage.setItem('vc-consent',v)}catch(_){}if(v==='yes'&&window.gtag)gtag('consent','update',{analytics_storage:'granted'});b.hidden=true})}}
