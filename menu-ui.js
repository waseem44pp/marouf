// المنيو: خمس بيوت، وكل بيت أقسام. البيانات في menu.js، وأسماء الفروع في data.js.
{
const $ = id => document.getElementById(id);
const BR = { c:'فروع الكافيه', b:'فروع البن', k:'فروع المخبز', s:'فرع الشوكولاتة' };
const HERO = { cafe:'3-21', coffee:'2-37', bakery:'3-106', choco:'5-21', healthy:'1-9' };
const N = { steam:4, ice:5, fizz:7, bean:5, leaf:5, warm:6, cocoa:6, gift:7, shine:1 };
const esc = s => s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const cell = id => { const [f,n] = PICS[id]; return { u:`url(img/menu/${f}.webp)`, p:`${n%4/3*100}% ${(n>>2)/2*100}%` }; };
const jd = p => (p % 1 ? p.toFixed(2) : String(p));
const all = [];
MENU.forEach(h => h.secs.forEach(s => s.items.forEach(([img,ar,en,p,old,d,c,tag]) => all.push({ key:`${s.id}-${img}`, n:all.length, h, s, img, ar, en, p, old, d:d||s.d, c, tag }))));
const spots = MAP.branches.map((b,i) => ({ i, n:b[0], k:b[1] }));
const at = k => !k ? [] : window.NEAR(k) || spots.filter(s => s.k.includes(k));
const where = h => { const l = at(h.br); return !l.length ? 'اسأل عن أقرب فرع' : l[0].d < 150 ? `الأقرب: ${l[0].n}، ${distText(l[0].d)}` : l.length === 1 ? `فرع ${l[0].n}` : `${BR[h.br]} (${l.length})`; };

// حركة كل صنف: نفس النظام للكل، والأرقام بتختلف من صنف لصنف.
const rnd = (n,i,a,b) => { const x = Math.sin(n*91.7+i*47.3+1)*9301; return +(a+(x-Math.floor(x))*(b-a)).toFixed(2); };
const fx = (it,more=1) => {
  const f = it.s.fx, steam = f === 'steam', k = f === 'shine' ? 1 : N[f]*more;
  const bits = Array.from({ length:k }, (_,i) => `<i style="--x:${rnd(it.n,i,steam?34:8,steam?64:92)}%;--t:${rnd(it.n,i+9,5,9)}s;--w:${rnd(it.n,i+20,-9,0)}s;--s:${rnd(it.n,i+31,.6,1.25)};--r:${rnd(it.n,i+44,-160,160)}deg"></i>`).join('');
  const m = f === 'shine' ? ` style="-webkit-mask-image:${cell(it.img).u};mask-image:${cell(it.img).u}"` : '';
  return `<span class="fx ${f}" aria-hidden="true"${f === 'shine' ? ` style="--mp:${cell(it.img).p}"` : ''}>${m ? `<i${m}></i>` : bits}</span>`;
};
const pic = id => `<span class="ph" style="background-image:${cell(id).u};background-position:${cell(id).p}"></span>`;
const price = it => `<span class="price"><b>${jd(it.p)}</b> د.أ${it.old ? ` <s>${jd(it.old)}</s>` : ''}</span>`;
const card = (it,i) => `<li style="--c:#${it.c};--i:${i%8};--f:${rnd(it.n,3,5.5,8)}s;--d:${rnd(it.n,5,-7,0)}s"><button class="it" data-key="${it.key}" aria-haspopup="dialog"><span class="pane">${fx(it)}<span class="lift">${pic(it.img)}</span>${it.tag ? `<em>عرض ${it.tag}</em>` : it.old ? '<em>خصم 40%</em>' : ''}</span><span class="nm">${esc(it.ar)}</span><span class="ds">${esc(it.d)}</span>${price(it)}<span class="br">${where(it.h)}</span></button></li>`;

const live = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)), { rootMargin:'0px 0px -4% 0px' });
const STEP = 12; let house = MENU[0], sec = house.secs[0], shown = STEP, list = [];
const paint = (from=0) => {
  if (!from) { live.disconnect(); $('items').innerHTML = ''; }
  $('items').insertAdjacentHTML('beforeend', list.slice(from,shown).map(card).join(''));
  [...$('items').children].slice(from).forEach(e => live.observe(e));
  $('moreitems').hidden = shown >= list.length;
};
const center = () => { const w = $('secs'), b = w.querySelector('[aria-pressed=true]'); if (!b) return; const r = b.getBoundingClientRect(), q = w.getBoundingClientRect(); w.scrollBy({ left:r.left+r.width/2-q.left-q.width/2, behavior:'smooth' }); };
const show = (h,s,jump) => {
  if ($('secs').dataset.h !== h.id) { $('secs').dataset.h = h.id; $('secs').innerHTML = h.secs.map(x => `<button data-s="${x.id}">${x.ar}</button>`).join(''); $('secs').scrollLeft = 0; }
  house = h; sec = s; shown = STEP; list = all.filter(i => i.s === s); $('find').value = '';
  $('houses').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.h === h.id));
  $('secs').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s.id));
  $('secs').hidden = false; $('st').textContent = s.ar; $('sd').textContent = s.d; paint(); center();
  if (jump && $('bench').getBoundingClientRect().top < 0) $('bench').scrollIntoView({ behavior:'instant' });
};
$('houses').innerHTML = MENU.map(h => `<button data-h="${h.id}">${pic(HERO[h.id])}<b>${h.ar}</b></button>`).join('');
show(house, sec);
$('houses').onclick = e => { const b = e.target.closest('button'); if (b) { const h = MENU.find(x => x.id === b.dataset.h); show(h, h.secs[0], true); } };
$('secs').onclick = e => { const b = e.target.closest('button'); if (b) show(house, house.secs.find(x => x.id === b.dataset.s), true); };
$('moreitems').onclick = () => { const f = shown; shown += STEP; paint(f); $('items').children[f]?.querySelector('button').focus({ preventScroll:true }); };

// بحث بالعربي والإنجليزي
const norm = t => t.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْ’']/g,'').replace(/(^|\s)ال/g,'$1').trim();
all.forEach(i => i.q = norm(`${i.ar} ${i.en} ${i.s.ar} ${i.d}`));
$('find').oninput = () => {
  const w = norm($('find').value).split(/\s+/).filter(Boolean); if (!w.length) return show(house, sec);
  const rank = i => { const a = norm(i.ar); return a.startsWith(w[0]) ? 0 : a.includes(w[0]) ? 1 : 2; };
  list = all.filter(i => w.every(x => i.q.includes(x))).sort((a,b) => rank(a)-rank(b)); shown = STEP;
  $('secs').hidden = true; $('st').textContent = list.length ? 'نتائج البحث' : 'ما لقينا هالصنف'; $('sd').textContent = list.length ? '' : 'جرّب كلمة أقصر، مثل: لاتيه أو فستق.'; paint();
};

// لما نعرف مكان الزبون، كل صنف بيبيّن أقرب فرع إله
addEventListener('here', () => $('items').querySelectorAll('[data-key]').forEach(b => { b.querySelector('.br').textContent = where(all.find(i => i.key === b.dataset.key).h); }));

// روابط الطلب: كل بيت إله صفحته على طلبات. هيلثي ما لقينا إله صفحة.
const TAL = { cafe:'https://www.talabat.com/ar/jordan/marouf-cafe', coffee:'https://www.talabat.com/ar/jordan/bon-marouf', bakery:'https://www.talabat.com/ar/jordan/marouf-bakery', choco:'https://www.talabat.com/ar/jordan/marouf-chocolate' };
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), droid = /Android/.test(navigator.userAgent);
const CAREEM = ios ? 'https://apps.apple.com/us/app/careem-rides-food-grocery/id592978487' : droid ? 'https://play.google.com/store/apps/details?id=com.careem.acma' : 'https://www.careem.com/';
const APP = droid ? 'https://play.google.com/store/apps/details?id=tech.evokey.marouf' : 'https://apps.apple.com/jo/app/marouf/id6446931832';
document.querySelectorAll('[data-app=careem]').forEach(a => { a.href = CAREEM; });
const buy = h => `<h4>اطلبه من</h4><div class="buy">${[TAL[h.id] && ['tal',TAL[h.id],'طلبات'],['car',CAREEM,'كريم'],['mar',APP,'تطبيق معروف']].filter(Boolean).map(([c,u,t]) => `<a class="${c}" href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</div>`;

// صفحة الصنف
const dlg = $('sheet'); let cur = null, run = [];
const open = (key,from) => {
  const it = all.find(i => i.key === key); if (!it) return; cur = it; run = from || all.filter(i => i.s === it.s);
  const l = at(it.h.br);
  const places = l.length ? `<p class="note">${l.length === 1 ? 'متوفر بفرع الشوكولاتة.' : `متوفر بـ${BR[it.h.br]}.`} اضغط اسم الفرع وشوفه على الخريطة.</p><ul class="brs">${l.map((b,j) => `<li><button data-b="${b.i}"${b.d < 150 && !j ? ' class="closest"' : ''}>${b.n}${b.d < 150 ? ` <small>${distText(b.d)}</small>` : ''}</button></li>`).join('')}</ul>` : '<p class="note">اتصل واسأل عن أقرب فرع بيقدّم أصناف هيلثي: <a href="tel:+962790791111"><bdi>079 079 1111</bdi></a></p>';
  $('sheetin').innerHTML = `<div class="big" style="--c:#${it.c};--f:7s;--d:0s">${fx(it,2)}<span class="lift">${pic(it.img)}</span></div><div class="info"><p class="crumb">${it.h.ar}، ${it.s.ar}</p><h3 id="sheett">${esc(it.ar)}</h3><p class="en" lang="en" dir="ltr">${esc(it.en)}</p>${price(it)}<p>${esc(it.d)}</p>${it.tag ? '<p class="deal">عليه عرض 1+1 بتطبيق معروف.</p>' : ''}${buy(it.h)}<h4>الفروع</h4>${places}</div>`;
  dlg.classList.remove('in'); if (!dlg.open) dlg.showModal(); $('sheetin').scrollTop = 0; void dlg.offsetWidth; dlg.classList.add('in');
  $('prev').disabled = run.indexOf(it) <= 0; $('next').disabled = run.indexOf(it) >= run.length-1;
};
const step = d => { const n = run[run.indexOf(cur)+d]; if (n) open(n.key, run); };
$('items').onclick = e => { const b = e.target.closest('[data-key]'); if (b) open(b.dataset.key, list); };
document.addEventListener('click', e => { const b = e.target.closest('[data-item]'); if (b) open(b.dataset.item); });
$('prev').onclick = () => step(-1); $('next').onclick = () => step(1); $('shut').onclick = () => dlg.close();
dlg.addEventListener('click', e => {
  if (e.target === dlg) return dlg.close();
  const b = e.target.closest('[data-b]'); if (!b) return;
  dlg.close(); $('map').scrollIntoView({ behavior:'instant', block:'center' }); window.pickBranch(+b.dataset.b);
});
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(1); if (e.key === 'ArrowRight') step(-1); });
let sx = 0, sy = 0;
dlg.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive:true });
dlg.addEventListener('touchend', e => { const x = e.changedTouches[0].clientX-sx, y = e.changedTouches[0].clientY-sy; if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y)*2) step(x > 0 ? 1 : -1); }, { passive:true });
}
