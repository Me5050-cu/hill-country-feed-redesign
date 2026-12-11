{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* photos: file names in img/ once added; empty uses the drawn fallback */
const PHOTO={hero:'hcfs-11.jpg',horse:'hcfs-16.jpg',cattle:'hcfs-61.jpg',hay:'hcfs-23.jpg',show:'hcfs-12.jpg',deer:'hcfs-62.jpg',poultry:'hcfs-70.jpg',garden:'hcfs-66.jpg',pet:'',story:'hcfs-58.jpg'};
const GALLERY=[['hcfs-06.jpg','The sign out front'],['hcfs-01.jpg','Round bales'],['hcfs-28.jpg','Purina Equine Senior, stacked high'],['hcfs-72.jpg','Treats for the flock'],['hcfs-64.jpg','Layer feed'],['hcfs-76.jpg','Horseshoes on the shelf'],['hcfs-63.jpg','Scratch grains'],['hcfs-81.jpg','Est. 1978'],['hcfs-86.jpg','Store caps'],['hcfs-83.jpg','The badge, stitched']];

let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
$('#cedars').innerHTML=Array.from({length:26},(_,i)=>{const x=20+i*54+rnd()*24,y=548+rnd()*26,s=.4+rnd()*.5;return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"><path d="M0 0c-14 0-22-12-18-26 4-16 12-26 18-36 6 10 14 20 18 36 4 14-4 26-18 26z" fill="var(--h4)"/></g>`}).join('');
$('#bales').innerHTML=[[180,705],[250,710],[215,662]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="34" fill="#d9a83a"/><circle r="22" fill="none" stroke="#b9862a" stroke-width="3"/><circle r="10" fill="none" stroke="#b9862a" stroke-width="3"/></g>`).join('');
if(PHOTO.hero){const h=$('#hphoto');h.hidden=false;h.style.backgroundImage=`url("img/${PHOTO.hero}")`;document.querySelectorAll('.layer').forEach(l=>l.remove())}
if(matchMedia('(prefers-reduced-motion: reduce)').matches){const v=$('#hvid');v.removeAttribute('autoplay');v.pause()}

const mb=$('#menuBtn'),nl=$('#navLinks');
mb.addEventListener('click',()=>{mb.setAttribute('aria-expanded',nl.classList.toggle('show'))});
nl.addEventListener('click',e=>{if(e.target.tagName==='A'){nl.classList.remove('show');mb.setAttribute('aria-expanded','false')}});

const ic={
horse:'<path d="M14 44V28c0-10 8-16 18-16 6-6 14-6 18 0l2 10-6 4-4-4-6 10v12" fill="none" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/><path d="M8 50h44" stroke="#ffffff" stroke-width="3"/>',
cattle:'<path d="M10 20c4 2 8 2 12 0h20c4 2 8 2 12 0M18 20v16c0 8 6 14 14 14s14-6 14-14V20" fill="none" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/>',
show:'<path d="M32 8l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="none" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/>',
deer:'<path d="M32 56V30M32 30c-8-2-14-10-14-20M18 18l-8-4M32 30c8-2 14-10 14-20M46 18l8-4" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>',
poultry:'<path d="M20 50c-8-6-10-20 0-28 6-4 10-12 18-12 6 0 8 6 6 10l8 2-8 4c4 8 2 20-8 24z" fill="none" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/>',
hay:'<rect x="8" y="22" width="48" height="28" rx="4" fill="none" stroke="#ffffff" stroke-width="3"/>',
garden:'<path d="M32 56V28M32 36c-10 0-16-8-16-18 10 0 16 8 16 18zM32 30c0-10 6-18 16-18 0 10-6 18-16 18z" fill="none" stroke="#ffffff" stroke-width="3"/>',
pet:'<circle cx="18" cy="24" r="5" fill="#ffffff"/><circle cx="30" cy="16" r="5" fill="#ffffff"/><circle cx="42" cy="18" r="5" fill="#ffffff"/><circle cx="50" cy="30" r="5" fill="#e6b43c"/><path d="M22 46c0-10 8-16 14-16s14 8 12 16-20 10-26 0z" fill="#e6b43c"/>'};
const carry=[
['horse','Horses',"Feed, forage, cubes, bedding and tack. Tell us your horse's age and workload, and we'll help you match a feed to it.",'Purina, Triple Crown, RF Total Equine, Standlee, Weaver Leather'],
['cattle','Cattle, goats and sheep','Range cubes, mineral and sweet feed, whether you run a few head or a working ranch.','Purina, Nutrena, Bluebonnet, H&H, Producers Coop'],
['hay','Hay and bedding','Square bales, round bales, cubes and shavings. We can load it for you, or bring it out to your place.','CubeIt, Standlee, Queen, Klassen'],
['show','Show season','Show feed and supplies for ag kids and their families, from the first weigh-in to the county show.',"Moorman's Showtex, Show-Rite, Purina Honor Show, Sullivan Supply, Sunglo"],
['deer','Deer and wildlife','Protein, corn and attractant to get your feeders ready before the season.','Record Rack, Rax+Max'],
['poultry','Chickens and chicks','Chicks in the spring, plus starter, grower and layer feed, grit, scratch and treats for the flock out back.','Purina, Nutrena, Happy Hen Treats'],
['garden','Garden','Vegetable and flower seed, fertilizer and lawn care for Hill Country dirt.','Jacoby Feed & Seed, Hi-Yield'],
['pet','Dogs, cats and small pets','Pet food by the bag, plus hay and pellets for rabbits and the other little guys.','Victor, Diamond, Exclusive Signature, Oxbow']];
const art=k=>PHOTO[k]?`<img src="img/${esc(PHOTO[k])}" alt="" loading="lazy">`:`<img src="img/hcfs-03.jpg" alt="" loading="lazy" style="filter:brightness(.35)"><div class="art"><svg viewBox="0 0 64 64">${ic[k]}</svg></div>`;
$('#stage').innerHTML=carry.map((c,i)=>`<div class="frame${i?'':' on'}" data-i="${i}">${art(c[0])}<span class="tag">${c[1]}</span></div>`).join('');
$('#steps').innerHTML=carry.map((c,i)=>`<div class="step${i?'':' on'}" data-i="${i}"><div class="mimg">${art(c[0])}</div><h3>${c[1]}</h3><p>${c[2]}</p><p class="br"><b>Brands:</b> ${esc(c[3])}</p></div>`).join('');
const frames=[...document.querySelectorAll('.frame')],steps=[...document.querySelectorAll('.step')];
const stepObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const i=+e.target.dataset.i;steps.forEach(s=>s.classList.toggle('on',s===e.target));frames.forEach(f=>f.classList.toggle('on',+f.dataset.i===i))}},{rootMargin:'-45% 0px -45% 0px'});
steps.forEach(s=>stepObs.observe(s));

const brands=['Purina','Nutrena','Bluebonnet Feed','MG','Alfa Force','CubeIt Hay','RF Total Equine','Triple Crown','Standlee','Queen Bedding','H&H Feed','E3 Agriculture','Happy Hen','Mazuri','Rax+Max','Record Rack','Klassen Woodco','Sullivan Supply','Weaver Leather','Lindner','Primo Feeds','Purina Honor Show','Sunglo','Jacoby Feed & Seed',"Moorman's Showtex",'Show-Rite','Producers Coop','High Noon','Victor','Valu Pak','Hi-Point','Diamond','Exclusive Signature','Vetericyn','Hi-Yield','Tomcat','Oxbow'];
const half=Math.ceil(brands.length/2),pill=a=>a.map(b=>`<span>${esc(b)}</span>`).join(''),dup=a=>pill(a)+pill(a).replace(/<span>/g,'<span aria-hidden="true">');
if(reduce){$('#r1').innerHTML=pill(brands)}else{$('#r1').innerHTML=dup(brands.slice(0,half));$('#r2').innerHTML=dup(brands.slice(half))}

const sp=$('#say p');sp.innerHTML=sp.textContent.split(' ').map(w=>`<span>${esc(w)}</span>`).join(' ');
const words=[...sp.children];

{const g=$('#gal'),go=d=>g.scrollBy({left:d*g.clientWidth*.8,behavior:'smooth'});$('#gPrev').addEventListener('click',()=>go(-1));$('#gNext').addEventListener('click',()=>go(1));g.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)})}
if(GALLERY.length){$('#galSec').hidden=false;$('#gal').innerHTML=GALLERY.map(([f,c])=>`<figure><img src="img/${esc(f)}" alt="${esc(c)}" loading="lazy"><figcaption>${esc(c)}</figcaption></figure>`).join('')}
$('#storyPic').insertAdjacentHTML('afterbegin',PHOTO.story?`<img src="img/${esc(PHOTO.story)}" alt="A Hill Country Feed & Supply employee carrying a bag of feed out of the barn">`:`<div class="art"><svg viewBox="0 0 64 64">${ic.cattle}</svg></div>`);

const rvObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');rvObs.unobserve(e.target)}},{rootMargin:'0px 0px -10% 0px'});
document.querySelectorAll('.rv').forEach(el=>rvObs.observe(el));

const hero=$('#hero'),layers=[...document.querySelectorAll('.layer')],hdr=$('#hdr'),say=$('#say'),road=$('#road'),truck=$('#truck'),pic=$('#storyPic');
let ticking=false;
const tick=()=>{ticking=false;const vh=innerHeight,y=scrollY;
 hdr.classList.toggle('solid',y>40);
 if(reduce){words.forEach(w=>w.classList.add('on'));return}
 const p=Math.min(1,y/hero.offsetHeight);hero.style.setProperty('--p',p.toFixed(3));
 layers.forEach(l=>l.style.transform=`translateY(${(Math.min(y,hero.offsetHeight)*+l.dataset.s).toFixed(1)}px)`);
 const r=say.getBoundingClientRect(),sprog=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));
 const n=Math.round(sprog*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<n));
 const rr=road.getBoundingClientRect(),tp=Math.min(1,Math.max(0,(vh-rr.top)/(vh+rr.height)));
 truck.style.setProperty('--tx',((road.clientWidth+260)*tp-260).toFixed(0)+'px');
 const im=pic.querySelector('img');if(im){const pr=pic.getBoundingClientRect(),pp=(pr.top+pr.height/2-vh/2)/vh;im.style.setProperty('--py',(-pp*40-20).toFixed(1)+'px')}
};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(tick)}},{passive:true});
addEventListener('resize',tick);tick();

const hrs=[['Sunday',10,15],['Monday',8,18],['Tuesday',8,18],['Wednesday',8,18],['Thursday',8,18],['Friday',8,18],['Saturday',9,17]];
const fmt=h=>(h%12||12)+(h<12?'am':'pm');
let now;try{const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'long',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());const g=t=>parts.find(q=>q.type===t).value;now={day:hrs.findIndex(h=>h[0]===g('weekday')),t:(+g('hour')%24)+(+g('minute'))/60}}catch(e){const d=new Date();now={day:d.getDay(),t:d.getHours()+d.getMinutes()/60}}
$('#hours').innerHTML=[1,2,3,4,5,6,0].map(i=>`<tr class="${i===now.day?'today':''}"><td>${hrs[i][0]}${i===now.day?' (today)':''}</td><td>${fmt(hrs[i][1])} to ${fmt(hrs[i][2])}</td></tr>`).join('');
const td=hrs[now.day],open=now.t>=td[1]&&now.t<td[2];
$('#dot').classList.toggle('on',open);
if(open)$('#openTxt').textContent=`Open till ${fmt(td[2])} today`;
else{const n=now.t<td[1]?now.day:(now.day+1)%7;$('#openTxt').textContent=`Closed, opens ${n===now.day?'today':hrs[n][0]} at ${fmt(hrs[n][1])}`}

$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,need=['fName','fEmail','fMsg'].find(id=>!f.querySelector('#'+id).value.trim());
 if(need){f.querySelector('#'+need).focus();$('#formNote').textContent='Please add your name, email and a message.';return}
 const ok=document.createElement('p');ok.className='sent';ok.textContent=`Thanks, ${f.querySelector('#fName').value.trim()}. This is a preview, so nothing was sent.`;f.replaceChildren(ok)});
}
