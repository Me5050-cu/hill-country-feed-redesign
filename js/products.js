{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=window.CATALOG;
const slug=n=>n.replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'');
const purl=it=>`${C.store}#!/${slug(it[0])}/p/${it[2]}`;
const curl=c=>`${C.store}#!/${c.slug}/c/${c.c}`;
const card=it=>`<article class="card"><div class="ph">${it[3]?`<img src="${C.img+esc(it[3])}" alt="" loading="lazy">`:`<span class="none">Hill Country<br>Feed &amp; Supply</span>`}</div><div class="bd"><h3>${esc(it[0])}</h3><span class="ok">In stock at last check</span><a class="buy" href="${purl(it)}">See price &amp; buy</a></div></article>`;
const section=(c,items,all)=>`<section class="sec" id="s-${c.id}"><div class="sec-h"><h2>${esc(c.n)}</h2><a href="${curl(c)}">${all?`See all ${c.total}`:'See more'} in the online store &rarr;</a></div>${c.sub&&all?`<div class="subs">${c.sub.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}<div class="grid">${items.map(card).join('')}</div></section>`;
let cur='all';
$('#chips').innerHTML=`<button type="button" data-id="all">All departments</button>`+C.cats.map(c=>`<button type="button" data-id="${c.id}">${esc(c.n)}</button>`).join('');
$('#tiles').innerHTML=C.cats.map(c=>`<a class="tile" href="#${c.id}"><img src="${C.img+c.im}" alt="" loading="lazy"><span>${esc(c.n)}<small>${c.total} items</small></span></a>`).join('');
const draw=()=>{
 const q=$('#q').value.trim().toLowerCase();
 document.querySelectorAll('#chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===cur));
 const showTiles=cur==='all'&&!q;
 $('#tiles').hidden=!showTiles;$('#note2').hidden=!showTiles;
 let out='';
 for(const c of C.cats){
  if(cur!=='all'&&c.id!==cur)continue;
  const items=c.items.filter(it=>!q||it[0].toLowerCase().includes(q)||c.n.toLowerCase().includes(q));
  if(items.length)out+=section(c,cur==='all'&&!q?items.slice(0,10):items,true);
 }
 $('#results').innerHTML=out||`<p class="empty">Nothing here matches "${esc(q)}". We carry a lot more than fits on this page, so <a href="${C.store}">search the full store</a> or call us at (512) 259-1658.</p>`;
};
const route=()=>{const h=location.hash.slice(1);cur=C.cats.some(c=>c.id===h)?h:'all';draw();if(cur!=='all')window.scrollTo({top:$('#chips').offsetTop-60,behavior:'smooth'})};
$('#chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.dataset.id;if(id==='all'){history.replaceState(null,'',location.pathname);route()}else location.hash=id});
$('#q').addEventListener('input',draw);
addEventListener('hashchange',route);route();
const mb=$('#menuBtn'),nl=$('#navLinks');
mb.addEventListener('click',()=>{mb.setAttribute('aria-expanded',nl.classList.toggle('show'))});
}
