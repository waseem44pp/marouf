// المنيو: خمس بيوت، وكل بيت أقسام. البيانات في menu.js، وأسماء الفروع في data.js.
{
const $ = id => document.getElementById(id);
const BR = { c:'فروع الكافيه', b:'فروع البن', k:'فروع المخبز', s:'فرع الشوكولاتة' };
// ما في ولا صورة صنف قبل ما الزبون يكبس على قسم (طلب صاحب الموقع، 31 كانون الأول 2026). أزرار الأقسام رسمات بخط واحد.
const ICON = { cafe:'M11 17h23l-3 24H14zM9 17h27M12 17l2-6h17l2 6M12.600 27h20', coffee:'M34 10c8 8 4 21-6 26S9 40 8 32 14 15 22 10s9-3 12 0zM35 11c-4 9-12 7-14 14S15 35 10 37', bakery:'M5 33c1-14 9-21 19-21s18 7 19 21c-5 2-9 0-10-4-3 3-15 3-18 0-1 4-5 6-10 4zM15 29c-1-6 1-12 4-16M33 29c1-6-1-12-4-16', choco:'M11 7h26v34H11zM11 18.300h26M11 29.600h26M24 7v34', healthy:'M6 25h36c0 9-7 16-18 16S6 34 6 25zM13 25c-2-7 3-12 9-10M22 25c0-10 6-15 14-15 1 7-2 12-6 15' };
const icon = id => `<svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><path d="${ICON[id]}"/></svg>`;
const esc = s => s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const mine = f => ((LIVE.t || {})[f] || {}).ph || (f.startsWith('n-') ? f : ''), own = f => /^n-[a-z0-9]+$/.test(mine(f)); // صنف انضاف من لوحة التحكم
const url = f => own(f) ? (LIVE.pics || {})[mine(f)] || `img/live/${mine(f)}.jpg` : `img/menu/${f}.webp?v=8`;
const jd = p => (p % 1 ? p.toFixed(2) : String(p));
const all = []; (LIVE.add || []).forEach(a => { PICS[a.id] = [0,50,50,25,50,50]; });
// الاسم الإنجليزي كما هو بتطبيق معروف، مع ترتيب الاختصارات
const tidy = e => e.replace(/Star Mix\s*-\s*/,'Star Mix ').replace(/ [—-]+ ?(?=\d)/,', ').replace(/ (\d+) TB$/,', $1 tea bags').replace('Caps.','capsules').replace('-Espresso Capsules',' Espresso Capsules').replace(/^American$/,'American Coffee');
const NM = it => EN ? it.en : it.ar;
MENU.forEach(h => h.secs.forEach(s => s.items.forEach(([img,ar,en,p,old,d,c,tag,sz]) => all.push({ key:`${s.id}-${img}`, n:all.length, h, s, img, ar, en:tidy(en), p, old, d:d||s.d, c, tag, sz }))));
const spots = MAP.branches.map((b,i) => ({ i, n:b[0], k:b[1] }));
const at = k => !k ? [] : window.NEAR(k) || spots.filter(s => s.k.includes(k));
const where = h => { const l = at(h.br); return !l.length ? 'اسأل عن أقرب فرع' : l[0].d < 150 ? `الأقرب: ${l[0].n}، ${distText(l[0].d)}` : l.length === 1 ? `فرع ${l[0].n}` : `${BR[h.br]} (${l.length})`; };

// مسرح واحد لكل الأصناف: نفس الخلفية والإضاءة والظل والانعكاس. البخار للساخن، والضباب البارد للمثلّج.
const HOT = { hot:1, sig:1, choc:1, trad:1, tea:1, pizza:.6, manq:.6, calz:.6, mini:.5, past:.5, crois:.5, sour:.5, plates:.6 };
// طبقتين: الصورة الواضحة، وتحتها نسختها المصغّرة (ملف كل قسم 2 لـ8 كيلوبايت)، فما في بطاقة فاضية أبدًا
const at0 = id => { if (own(id)) return `--u:url(${new URL(url(id), location.href)});--m:none;--th:100%;--t:0 0`; const n = PICS[id][0], s = PICS[id][6], r = ROWS[s]; return `--u:url(${new URL(url(id), location.href)});--m:url(${new URL(url(`t-${s}`), location.href)});--th:${r*100}%;--t:${n%6*20}% ${r > 1 ? (Math.floor(n/6)/(r-1)*100).toFixed(3) : 0}%`; };
const pic = id => `<span class="ph" style="${at0(id)}"></span>`;
// الصورة الأصلية على أبيض، بدون قص. بتندمج مع البطاقة بـ multiply، فما إلها أطراف.
const actor = it => `<span class="actor"><span class="spin"><span class="ph" style="${at0(it.img)}"></span><span class="glint"></span></span></span>`;
const vapour = it => HOT[it.s.id] ? `<canvas class="vap" data-v="${it.img}" data-k="${HOT[it.s.id]}" aria-hidden="true"></canvas>` : '';
const stage = it => `${actor(it)}${vapour(it)}`;

// رسم البخار: 60 صورة من محاكاة حقيقية (img/steam.webp)، بترسمها كل الكاسات الظاهرة على الشاشة.
const puff = new Image(), calmly = matchMedia('(prefers-reduced-motion:reduce)').matches, air = new Set(); let ticking = 0, lastDraw = 0;
// البخار بينرسم مرة وحدة باللون الرمادي بدل فلتر CSS، وبيوقف وقت التمرير، وعلى أكثر من 4 بطاقات بالتلفون ما بيشتغل
let ink = null, still = 0; const FEW = innerWidth < 821 ? 4 : 10;
puff.onload = () => { ink = document.createElement('canvas'); ink.width = puff.naturalWidth; ink.height = puff.naturalHeight; const g = ink.getContext('2d'); g.drawImage(puff,0,0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#2b2420'; g.fillRect(0,0,ink.width,ink.height); };

addEventListener('scroll', () => { still = performance.now()+140; }, { passive:true });
const drawAir = now => {
  ticking = air.size ? requestAnimationFrame(drawAir) : 0; if (now-lastDraw < 40 || !ink || now < still || document.hidden) return; lastDraw = now; let done = 0;
  air.forEach(c => {
    if (!c.isConnected) return air.delete(c); if (done++ >= FEW) return;
    const w = c.clientWidth, h = c.clientHeight, q = .75; if (!w) return;
    if (c.width !== Math.round(w*q)) { c.width = Math.round(w*q); c.height = Math.round(h*q); }
    const g = c.getContext('2d'), k = +c.dataset.k, [,bw,bx,top,tw,tx] = PICS[c.dataset.v], P = +getComputedStyle(c).getPropertyValue('--pw') * w, L = (w-P)/2, base = +getComputedStyle(c).getPropertyValue('--fl') * h;
    c.t0 ??= now - (parseInt(c.dataset.v.split('-')[1])*917 % 4000); const age = Math.min(1, (now-(c.born ??= now))/1400);
    const f = (now-c.t0)/1000*17 % 60, i = Math.floor(f), m = f-i;
    g.setTransform(q,0,0,q,0,0); g.clearRect(0,0,w,h);
    const put = (x,y,sw,sh,al,flip) => [[i,1-m],[(i+1)%60,m]].forEach(([n,a]) => { g.globalAlpha = al*a*age; g.save(); g.translate(x,y); g.scale(flip?-1:1, k<0?-1:1); g.drawImage(ink, n%10*144, Math.floor(n/10)*192, 144, 192, -sw/2, -sh, sw, sh); g.restore(); });
    { const y = base-(88.3-top)/100*P, sw = Math.max(tw/100*P*1.55, P*.62), sh = Math.max(y*1.08, P*.62); put(L+tx/100*P, y+P*.085, sw, sh, .95*k); }
  });
};
const breathe = (c,on) => { if (!c || calmly) return; if (on) { if (!puff.src) puff.src = 'img/steam.webp'; c.born = null; air.add(c); if (!ticking) ticking = requestAnimationFrame(drawAir); } else air.delete(c); };
// صنف بحجمين: «من» السعر الصغير على البطاقة، والحجمين بصفحة الصنف (tools/sizes.py)
const sizes = it => `<ul class="szs" aria-label="الأحجام">${it.sz.map(([,p],i) => `<li><span>${i ? 'كبير' : 'صغير'}</span><b>${jd(p)} <i>د.أ</i></b></li>`).join('')}</ul>`;
const price = it => `<span class="price">${it.sz ? '<small>من</small> ' : ''}<b>${jd(it.p)}</b> د.أ${it.old ? ` <s>${jd(it.old)}</s>` : ''}</span>`;
const have = new Set(); // الصور اللي نزلت: بطاقتها بتطلع واضحة من أول لحظة
const card = (it,i,wide) => `<li class="${wide ? 'wide' : ''}${have.has(it.img) ? ' load' : ''}" data-i="${it.img}" style="--i:${i%4}"><button class="it" data-key="${it.key}" aria-haspopup="dialog"><span class="pane">${stage(it)}${it.tag ? `<em>عرض ${it.tag}</em>` : it.old ? `<em>خصم ${Math.round((1-it.p/it.old)*100)}%</em>` : ''}</span><span class="nm">${esc(NM(it))}</span><span class="ds">${esc(it.d)}</span>${price(it)}<span class="br">${where(it.h)}</span></button></li>`;

const live = new IntersectionObserver(es => es.forEach(e => { e.target.classList.toggle('live', e.isIntersecting); if (e.isIntersecting) e.target.classList.add('seen'); breathe(e.target.querySelector('.vap'), e.isIntersecting); }), { rootMargin:'0px 0px -4% 0px' });
// ولا صورة بتنزل قبل كبسة الزبون. fetchPic بيبلّش من لحظة ما إصبعه يلمس الزر، وready بيستنى أول 6 قبل ما يبينوا.
const got = new Map();
const fetchPic = id => { if (got.has(id)) return got.get(id); const im = new Image(); im.decoding = 'async'; im.fetchPriority = 'high'; const p = new Promise((y,n) => { let k = 0; im.onload = y; im.onerror = () => k++ < 4 ? setTimeout(() => { im.src = `${url(id)}${url(id).includes('?') ? '&' : '?'}r=${k}`; }, 400*2**k) : n(); }).then(() => { have.add(id); document.querySelectorAll(`li[data-i="${id}"]`).forEach(e => { if (im.src !== new URL(url(id), location.href).href) e.querySelectorAll('.ph').forEach(p => p.style.setProperty('--u', `url(${im.src})`)); e.classList.add('load'); }); }, () => { got.delete(id); }); im.src = url(id); p.im = im; got.set(id, p); return p; };
const want = items => items.forEach(i => fetchPic(i.img));
const ready = (items, ms) => { const l = items.slice(0,6); return Promise.race([Promise.all(l.map(i => { const p = fetchPic(i.img); return p.then(() => p.im.decode()).catch(() => {}); })), new Promise(r => setTimeout(r, ms))]); };
const soon = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('load'); soon.unobserve(e.target); } }), { rootMargin:'500px 400px' });
const STEP = 12; let house = MENU[0], sec = house.secs[0], shown = STEP, list = [];
const paint = (from=0) => {
  if (!from) { [...$('items').children].forEach(li => { live.unobserve(li); air.delete(li.querySelector('.vap')); }); $('items').innerHTML = ''; }
  $('items').insertAdjacentHTML('beforeend', list.slice(from,shown).map((it,i) => card(it, from+i, !from && !i && list.length%2 === 1 && list.length > 2)).join(''));
  [...$('items').children].slice(from).forEach(e => { live.observe(e); soon.observe(e); });
  $('moreitems').hidden = shown >= list.length;
};
const center = () => { const w = $('secs'), b = w.querySelector('[aria-pressed=true]'); if (!b) return; const r = b.getBoundingClientRect(), q = w.getBoundingClientRect(); w.scrollBy({ left:r.left+r.width/2-q.left-q.width/2, behavior:'smooth' }); };
// ---------- التنقل بين الخانات ----------
// glide: العلامة الذهبية بتنزلق من زر لزر. deal: الأصناف بتدخل وحدة ورا الثانية من جهة الحركة. pour: القهوة بتعبّي الخانة وبتنزل.
const glide = box => {
  const b = box.querySelector('[aria-pressed=true]'); let k = box.querySelector(':scope > .ink'); if (!b) return k && k.remove();
  const put = () => { k.style.width = `${b.offsetWidth}px`; k.style.height = `${b.offsetHeight}px`; k.style.transform = `translate(${b.offsetLeft}px,${b.offsetTop}px)`; };
  requestAnimationFrame(() => { if (k.isConnected && b.isConnected) put(); }); // بعد الترجمة بيتغير عرض الزر
  if (k) return put();
  k = document.createElement('i'); k.className = 'ink still'; k.setAttribute('aria-hidden','true'); box.append(k); put(); void k.offsetWidth; k.classList.remove('still');
};
const deal = (box, dir, wait=0) => { if (calmly) return; const L = box.getBoundingClientRect(); let n = 0;
  [...box.children].forEach(li => { const r = li.getBoundingClientRect(); if (n > 9 || r.right < -40 || r.left > innerWidth+40 || r.top > innerHeight+80 || r.bottom < 0) return;
    li.animate([{ opacity:0, transform:`perspective(900px) translateX(${dir*SG*120}px) rotateY(${dir*SG*-22}deg) scale(.9)` },{ opacity:1, offset:.6 },{ opacity:1, transform:'perspective(900px) translateX(0) rotateY(0) scale(1)' }], { duration:850, delay:wait+n++*75, easing:'cubic-bezier(.16,1,.3,1)', fill:'backwards' }); }); };
const POURS = new Map(), LIQ = { cafe:['#7b4a26','#d9b88a','CAFE'], coffee:['#3d2212','#b98348','COFFEE'], bakery:['#935720','#ecca8e','BAKERY'], choco:['#371a10','#8f5a3c','CHOCOLATE'], healthy:['#56642f','#b9c486','HEALTHY'], spec:['#5a3a2c','#cda078','SPECIALTY'], academy:['#8d6a30','#ecd9ae','ACADEMY'] };
const pour = (host, id, need, swap) => {
  if (calmly || document.hidden) return swap(0);
  // القهوة بتغطي الخانة كلها. قسم المنيو طويل كثير، فبتغطي شاشة وربع منه. الطول بينقاس كل لقطة، لأن الصفحة بتتحرك والمحتوى بيتغير تحتها.
  const r = host.getBoundingClientRect(), tall = r.height > innerHeight*1.4, top = tall ? Math.max(0,-r.top) : 0, W = r.width; if (r.bottom < 0) return swap(0);
  const size = () => tall ? Math.min(host.offsetHeight-top, innerHeight*1.25) : host.offsetHeight; let H = size();
  let p = POURS.get(host);
  if (!p) { const el = document.createElement('div'); el.className = 'flood'; el.setAttribute('aria-hidden','true'); el.innerHTML = `<svg preserveAspectRatio="none"><defs><linearGradient id="liq${POURS.size}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0"><stop/><stop offset=".3"/><stop offset="1"/></linearGradient></defs><path/><path/></svg><div><i class="emblem"></i><b>MAROUF</b><span></span></div>`; host.append(el); p = { el, lvl:0 }; POURS.set(host, p); }
  const { el } = p, [dark,foam,name] = LIQ[id], [a,b] = el.querySelectorAll('path'), tag = el.lastChild;
  const fit = () => { el.style.height = `${H}px`; el.firstChild.setAttribute('viewBox', `0 0 ${W} ${H}`); tag.style.height = `${Math.min(H, innerHeight*.8)}px`; }; el.style.top = `${top}px`; fit(); a.setAttribute('fill', foam); const gr = el.querySelector('linearGradient'); b.setAttribute('fill', `url(#${gr.id})`); [`color-mix(in srgb,${foam} 34%,${dark})`, dark, `color-mix(in srgb,#000 42%,${dark})`].forEach((v,i) => { gr.children[i].style.stopColor = v; }); el.querySelector('span').textContent = name; el.style.setProperty('--foam', foam);
  let ok = false; ready(need, 1500).then(() => { ok = true; }); // القهوة بتنزل لما الصور اللي وراها تكون جاهزة
  Object.assign(p, { swap, from:p.lvl, phase:'up', t0:performance.now() }); el.classList.add('on'); tag.style.opacity = 0;
  const dx = Math.max(8, W/70), wave = (y,amp,ph,lip) => { let d = `M0 ${H+4}`; for (let x = 0; x <= W+dx; x += dx) { const u = x/W; d += `L${x.toFixed(1)} ${(y + Math.sin(u*6+ph)*amp + Math.sin(u*11-ph*1.4)*amp*.3 - lip*(1+.45*Math.sin(u*15+ph*1.9))).toFixed(1)}`; } return `${d}L${W+dx} ${H+4}Z`; };
  p.draw = now => {
    const t = now-p.t0, h2 = size(); if (Math.abs(h2-H) > 1) { H = h2; fit(); }
    if (p.phase === 'up') { const T = Math.max(1, 560*(1-p.from)), k = Math.min(1, t/T); p.lvl = p.from+(1-p.from)*(k<.5 ? 2*k*k : 1-(-2*k+2)**2/2); if (k === 1) { p.phase = 'hold'; p.t0 = now; p.swap(330); } }
    else if (p.phase === 'hold') { if (t > 300 && ok) { p.phase = 'down'; p.t0 = now;  } }
    else { const k = Math.min(1, t/680); p.lvl = 1-k*k*(3-2*k); if (k === 1) { p.lvl = 0; p.live = 0; el.classList.remove('on'); return; } }
    // الاسم بيطلع مع القهوة، مش قبلها
    const seen = Math.min(1, Math.max(0, (p.lvl-.68)/.26)); tag.style.opacity = seen; tag.style.transform = `translateY(${((1-seen)*34).toFixed(1)}px)`;
    const amp = Math.min(24, W*.045)*(.35+Math.sin(Math.PI*Math.min(1,Math.max(0,p.lvl)))), y = H+34-p.lvl*(H+90); a.setAttribute('d', wave(y,amp,now/210,13)); b.setAttribute('d', wave(y,amp,now/210,0)); gr.setAttribute('y1', y-amp); gr.setAttribute('y2', H+amp); p.live = requestAnimationFrame(p.draw);
  };
  if (!p.live) p.live = requestAnimationFrame(p.draw); else { cancelAnimationFrame(p.live); p.live = requestAnimationFrame(p.draw); }
};
// المنيو بحالتين: مسكّر (قائمة الأقسام، كلام ورسمات بس) ومفتوح على قسم (الأصناف وصورها).
let opened = false, tap = 0;
const state = on => { opened = on; $('menu').classList.toggle('asleep', !on); };
const show = (h,s,jump) => {
  if ($('secs').dataset.h !== h.id) { $('secs').dataset.h = h.id; $('secs').innerHTML = h.secs.map(x => `<button data-s="${x.id}">${x.ar}</button>`).join(''); $('secs').scrollLeft = 0; }
  house = h; sec = s; shown = STEP + s.items.length%2; list = all.filter(i => i.s === s); $('find').value = ''; state(true);
  $('houses').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.h === h.id));
  $('secs').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s.id));
  $('secs').hidden = false; $('st').textContent = s.ar; $('sd').textContent = s.d; paint(); requestAnimationFrame(center); glide($('secs')); glide($('houses'));
  if (jump && $('bench').getBoundingClientRect().top < 0) $('bench').scrollIntoView({ behavior:'instant' });
};
const shut = () => { tap++; $('find').value = ''; list = []; shown = STEP; paint(); state(false); if ($('index').getBoundingClientRect().top < 0) $('find').scrollIntoView({ behavior:'instant', block:'center' }); };
const inSec = s => all.filter(i => i.s === s);
$('houses').innerHTML = MENU.map(h => `<button data-h="${h.id}">${icon(h.id)}<b>${h.ar}</b></button>`).join('');
$('index').innerHTML = MENU.map(h => `<li><button class="ih" data-h="${h.id}">${icon(h.id)}<b>${h.ar}</b></button><div class="is">${h.secs.map(s => `<button data-h="${h.id}" data-s="${s.id}">${s.ar}</button>`).join('')}</div></li>`).join('');
state(false);
const pick = b => { const h = MENU.find(x => x.id === (b.dataset.h || house.id)); return [h, h.secs.find(s => s.id === b.dataset.s) || h.secs[0]]; };
['houses','secs','index'].forEach(id => $(id).addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b) ready(inSec(pick(b)[1]), 0); }, { passive:true }));
// من القائمة المسكّرة أو من بيت لبيت: القهوة بتعبّي الخانة وبتنزل على الأصناف
const enterHouse = (h,s,dir) => { const bench = $('bench'); tap++; if (bench.getBoundingClientRect().top < 0) bench.scrollIntoView({ behavior:'instant' });
  pour(bench, h.id, inSec(s), wait => { const first = !opened; show(h, s, true); if (first && $('houses').getBoundingClientRect().top < 0) $('houses').scrollIntoView({ behavior:'instant' }); deal($('items'), dir, wait); }); };
$('index').onclick = e => { const b = e.target.closest('button'); if (b) enterHouse(...pick(b), -1); };
$('houses').onclick = e => { const b = e.target.closest('button'); if (!b) return; const [h,s] = pick(b);
  $('houses').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); glide($('houses'));
  if (h === house && !$('find').value) return; enterHouse(h, s, MENU.indexOf(h) > MENU.indexOf(house) ? -1 : 1); };
$('secs').onclick = e => { const b = e.target.closest('button'); if (!b) return; const s = pick(b)[1], dir = house.secs.indexOf(s) > house.secs.indexOf(sec) ? -1 : 1, me = ++tap;
  $('secs').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); glide($('secs')); ready(inSec(s), 700).then(() => { if (me !== tap) return; show(house, s, true); deal($('items'), dir); }); };
$('allsecs').onclick = shut;
$('moreitems').onclick = () => { const f = shown; shown += STEP; paint(f); $('items').children[f]?.querySelector('button').focus({ preventScroll:true }); };

// بحث بالعربي والإنجليزي
const norm = t => t.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْ’']/g,'').replace(/(^|\s)ال/g,'$1').trim();
const index = () => { if (!all[0].q) all.forEach(i => i.q = norm(`${i.ar} ${i.en} ${i.s.ar} ${i.d}${EN ? ` ${T(i.s.ar)} ${T(i.d)}` : ''}`)); };
let was = false; // كان في قسم مفتوح قبل البحث
$('find').oninput = () => {
  index();
  const w = norm($('find').value).split(/\s+/).filter(Boolean); tap++; if (!w.length) return $('secs').hidden && was ? show(house, sec) : shut(); if (!opened) was = false; else if (!$('secs').hidden) was = true; state(true);
  const rank = i => { const a = norm(NM(i)); return a.startsWith(w[0]) ? 0 : a.includes(w[0]) ? 1 : 2; };
  list = all.filter(i => w.every(x => i.q.includes(x))).sort((a,b) => rank(a)-rank(b)); shown = STEP + list.length%2;
  $('secs').hidden = true; $('st').textContent = list.length ? 'نتائج البحث' : 'ما لقينا هالصنف'; $('sd').textContent = list.length ? '' : 'جرّب كلمة أقصر، مثل: لاتيه أو فستق.'; paint();
};

// لما نعرف مكان الزبون، كل صنف بيبيّن أقرب فرع إله
addEventListener('here', () => document.documentElement.classList.add('near'));
addEventListener('here', () => document.querySelectorAll('#items [data-key], #moodl [data-key], #unitl [data-key]').forEach(b => { b.querySelector('.br').textContent = where(all.find(i => i.key === b.dataset.key).h); }));

// روابط الطلب: كل بيت إله صفحته على طلبات. هيلثي ما لقينا إله صفحة.
const TAL = { cafe:'https://www.talabat.com/ar/jordan/marouf-cafe', coffee:'https://www.talabat.com/ar/jordan/bon-marouf', bakery:'https://www.talabat.com/ar/jordan/marouf-bakery', choco:'https://www.talabat.com/ar/jordan/marouf-chocolate' };
const droid = /Android/.test(navigator.userAgent);
const APP = droid ? 'https://play.google.com/store/apps/details?id=tech.evokey.marouf' : 'https://apps.apple.com/jo/app/marouf/id6446931832';
const buy = h => `<h4>اطلبه من</h4><div class="buy">${[TAL[h.id] && ['tal',TAL[h.id],'طلبات'],['mar',APP,'تطبيق معروف']].filter(Boolean).map(([c,u,t]) => `<a class="${c}" href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</div>`;

// المفضلة: أصناف بيحفظها الزبون على جهازه. مش سلة وما فيها طلب (الموقع للتصفح بس).
let favs = []; try { favs = JSON.parse(localStorage.getItem('fav') || '[]').filter(k => all.some(i => i.key === k)); } catch {}
const favPage = $('fav'), favSave = () => { try { localStorage.setItem('fav', JSON.stringify(favs)); } catch {} paintFav(); };
const paintFav = () => { const l = favs.map(k => all.find(i => i.key === k)); $('favc').textContent = l.length ? (EN ? `${l.length} saved` : `عندك ${l.length}`) : EN ? 'Save what you like' : 'احفظ اللي بيعجبك';
  $('favn').hidden = !!l.length; $('favrow').hidden = !l.length; if (!favPage.open) return; $('favl').innerHTML = l.map((it,i) => card(it,i)).join(''); [...$('favl').children].forEach(e => { live.observe(e); soon.observe(e); }); want(l); };
const openFav = () => { favPage.showModal(); favPage.scrollTop = 0; paintFav(); try { history.pushState({ fav:1 }, ''); } catch {} };
document.addEventListener('click', e => { const b = e.target.closest('[data-fav]'); if (!b) return; const k = b.dataset.fav, on = !favs.includes(k); favs = on ? [k,...favs] : favs.filter(x => x !== k); favSave(); b.setAttribute('aria-pressed', on); b.classList.remove('beat'); void b.offsetWidth; if (on) b.classList.add('beat'); });
$('favo').onclick = () => setTimeout(openFav, 0); $('favx').onclick = () => favPage.close();
$('favl').onclick = e => { const b = e.target.closest('[data-key]'); if (b) open(b.dataset.key, favs.map(k => all.find(i => i.key === k))); };
$('favs').onclick = async e => { const b = e.currentTarget, text = favs.map(k => all.find(i => i.key === k)).map(i => `${NM(i)}: ${jd(i.p)}${EN ? ' JD' : ' د.أ'}`).join('\n'), title = EN ? 'My Marouf favourites' : 'مفضلتي من معروف';
  try { if (navigator.share) return await navigator.share({ title, text:`${title}\n${text}` }); await navigator.clipboard.writeText(`${title}\n${text}`); b.textContent = 'انتسخت القائمة'; } catch (x) { if (x && x.name === 'AbortError') return; b.textContent = 'ما قدرنا ننسخ القائمة'; } setTimeout(() => { b.textContent = 'ابعث القائمة'; }, 2200); };
favPage.addEventListener('close', () => { if (history.state && history.state.fav) history.back(); });

// صفحة الصنف
const dlg = $('sheet'); let cur = null, run = [];
const open = (key,from,dir=0) => {
  const it = all.find(i => i.key === key); if (!it) return; cur = it; run = from || all.filter(i => i.s === it.s);
  const l = at(it.h.br);
  const places = l.length ? `<p class="note">${l.length === 1 ? 'متوفر بفرع الشوكولاتة.' : `متوفر بـ${BR[it.h.br]}.`} اضغط اسم الفرع وشوفه على الخريطة.</p><ul class="brs">${l.map((b,j) => `<li><button data-b="${b.i}"${b.d < 150 && !j ? ' class="closest"' : ''}>${b.n}${b.d < 150 ? ` <small>${distText(b.d)}</small>` : ''}</button></li>`).join('')}</ul>` : '<p class="note">اتصل واسأل عن أقرب فرع بيقدّم أصناف هيلثي: <a href="tel:+962790791111"><bdi>079 079 1111</bdi></a></p>';
  const old = dir && !calmly && $('sheetin').querySelector('.actor');
  $('sheetin').innerHTML = `<div class="big">${stage(it)}</div><div class="info"><p class="crumb">${it.h.ar}، ${it.s.ar}</p><div class="ttl"><h3 id="sheett">${esc(NM(it))}</h3><button class="fav" data-fav="${it.key}" aria-pressed="${favs.includes(it.key)}" aria-label="المفضلة"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20z"/></svg></button></div>${EN ? `<p class="en" lang="ar" dir="rtl" data-ar>${esc(it.ar)}</p>` : `<p class="en" lang="en" dir="ltr">${esc(it.en)}</p>`}${it.sz ? sizes(it) : price(it)}<p>${esc(it.d)}</p>${it.tag ? '<p class="deal">عليه عرض 1+1 بتطبيق معروف.</p>' : ''}${buy(it.h)}<button class="send" data-send>ابعث هالصنف لصاحبك</button><h4>الفروع</h4>${places}</div>`;
  dlg.classList.remove('in'); if (!dlg.open) { dlg.showModal(); try { history.pushState({ sheet:1 }, ''); } catch {} } $('sheetin').scrollTop = 0; void dlg.offsetWidth; dlg.classList.add('in');
  const big = $('sheetin').querySelector('.big'); big.style.setProperty('--from', dir ? `${-dir*SG*70}%` : '0%'); big.classList.toggle('swap', !!dir); breathe(big.querySelector('.vap'), true);
  if (old) { old.classList.add('gone'); old.style.setProperty('--to', `${dir*SG*70}%`); big.append(old); old.addEventListener('animationend', e => { if (e.target === old) old.remove(); }); }
 
  $('prev').disabled = run.indexOf(it) <= 0; $('next').disabled = run.indexOf(it) >= run.length-1;
};
const step = d => { const n = run[run.indexOf(cur)+d]; if (n) open(n.key, run, d); };
$('items').onclick = e => { const b = e.target.closest('[data-key]'); if (b) open(b.dataset.key, list); };
document.addEventListener('click', e => { const b = e.target.closest('[data-item]'); if (b) open(b.dataset.item); });
$('prev').onclick = () => step(-1); $('next').onclick = () => step(1); $('shut').onclick = () => dlg.close();
dlg.addEventListener('click', e => {
  if (e.target === dlg) return dlg.close();
  if (e.target.closest('[data-send]')) return send(e.target.closest('[data-send]'));
  const b = e.target.closest('[data-b]'); if (!b) return;
  try { history.replaceState(null, ''); } catch {} dlg.close(); window.openBranches(); window.pickBranch(+b.dataset.b);
});
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(SG); if (e.key === 'ArrowRight') step(-SG); });
// زر الرجوع بالتلفون بيسكّر صفحة الصنف، مش الموقع
dlg.addEventListener('close', () => { breathe($('sheetin').querySelector('.vap'), false); if (history.state && history.state.sheet) history.back(); });
addEventListener('popstate', () => { if (dlg.open) dlg.close(); else if (favPage.open && !(history.state && history.state.fav)) favPage.close(); });
paintFav();
// رابط لكل صنف: ‎#i=hot-3-0
const send = async b => {
  const url = `${location.href.split('#')[0]}#i=${cur.key}`, text = EN ? `${cur.en} at Marouf, ${jd(cur.p)} JD` : `${cur.ar} من معروف، ${jd(cur.p)} د.أ`;
  try { if (navigator.share) return await navigator.share({ title:NM(cur), text, url }); await navigator.clipboard.writeText(`${text}\n${url}`); b.textContent = 'انتسخ الرابط'; }
  catch (e) { if (e && e.name === 'AbortError') return; b.textContent = 'ما قدرنا ننسخ الرابط'; }
  setTimeout(() => { b.textContent = 'ابعث هالصنف لصاحبك'; }, 2200);
};
const wanted = /^#i=([\w-]+)$/.exec(location.hash); if (wanted) { try { history.replaceState(null, '', location.pathname + location.search); } catch {} open(wanted[1]); }

// شو نفسك؟ اقتراحات من المنيو نفسه
const of = (...ids) => all.filter(i => i.h.id !== 'healthy' && ids.includes(i.s.id)), NOCOF = /ماتشا|تشاي|شاي|شوكليت/, MILK = /حليب|رغوة|كراميل|بندق|فانيلا|جوز/;
const MOOD = [
  ['إشي دافي', [['قهوة قوية', () => of('hot','trad').filter(i => !MILK.test(i.ar+i.d))], ['قهوة بحليب ونكهة', () => of('sig').filter(i => !/سحلب|ستربسلز|فستق وورد/.test(i.ar)).concat(of('hot').filter(i => MILK.test(i.d)))], ['بدون قهوة', () => of('choc','tea')]]],
  ['إشي بارد', [['مع قهوة', () => of('iced','chill').filter(i => !NOCOF.test(i.ar))], ['بدون قهوة', () => of('chill2','smooth','matcha','icetea').concat(of('iced').filter(i => NOCOF.test(i.ar)))], ['منعش وفوّار', () => of('soda','star','juice')]]],
  ['إشي حلو', [['كيك وحلويات', () => of('cake','sweet')], ['شوكولاتة', () => of('bars')], ['كرواسون', () => of('crois')]]],
  ['لقمة خفيفة', [['ساندويش', () => of('sand')], ['سلطة', () => of('salad')], ['من الفرن', () => of('pizza','manq','mini')]]],
];
const hour = new Date().getHours(); let m1 = -1, m2 = 0, pool = [], given = [];
$('moodt').textContent = hour >= 5 && hour < 12 ? 'صباح الخير، شو نفسك؟' : hour >= 18 || hour < 5 ? 'مسا الخير، شو نفسك؟' : 'شو نفسك هلأ؟';
const chipset = (box, names, on) => { box.innerHTML = names.map((n,i) => `<button data-i="${i}" aria-pressed="${i === on}">${n}</button>`).join(''); };
const suggest = fresh => {
  if (fresh || pool.length < 3) { const last = given; pool = MOOD[m1][1][m2][1]().map(i => [Math.random() + (last.includes(i) ? 1 : 0), i]).sort((a,b) => a[0]-b[0]).map(x => x[1]); }
  given = pool.splice(0,3); change(given); want(pool.slice(0,3)); // اللي بعدهم بينزلوا من هلأ
};
// تغيير الاقتراحات: البطاقة البيضا بتضل مكانها، الصنف القديم بينزلق لبرا والجديد بيدخل محله بنفس اللحظة. ولا لحظة فاضية.
let turn = 0;
const change = items => {
  const ul = $('moodl'), me = ++turn, old = [...ul.children];
  const put = () => {
    if (me !== turn) return; const olds = [...ul.children]; olds.forEach(li => { live.unobserve(li); soon.unobserve(li); breathe(li.querySelector('.vap'), false); });
    const ghosts = olds.map(li => li.querySelector('.actor:not(.gone)')); ul.innerHTML = items.map((it,i) => card(it,i)).join('');
    [...ul.children].forEach((li,i) => {
      live.observe(li); soon.observe(li); const g = ghosts[i]; if (!g || calmly) return;
      const pane = li.querySelector('.pane'), T = { duration:720, delay:i*90, easing:'cubic-bezier(.3,1.25,.4,1)', fill:'backwards' }; g.classList.add("gone"); pane.prepend(g);
      g.animate([{ transform:'none' },{ transform:`translateX(${SG*-115}%) rotate(${SG*-14}deg)` }], { duration:480, delay:i*90, easing:'cubic-bezier(.5,0,.75,.4)', fill:'both' }).onfinish = () => g.remove();
      li.querySelector('.actor:not(.gone)').animate([{ transform:`translateX(${SG*115}%) rotate(${SG*12}deg)` },{ transform:'none' }], { ...T, delay:i*90+140 });
      pane.animate([{ scale:'1' },{ scale:'.965' },{ scale:'1' }], { duration:620, delay:i*90, easing:'ease-in-out' });
      li.querySelectorAll('.nm,.ds,.price,.br').forEach((e,n) => e.animate([{ opacity:0, transform:'translateY(10px)' },{ opacity:1, transform:'none' }], { duration:420, delay:i*90+200+n*50, easing:'ease-out', fill:'backwards' }));
    });
  };
  ready(items, old.length ? 350 : 700).then(put);
};
const mood = () => { $('mood').classList.toggle('asleep', m1 < 0); chipset($('mood1'), MOOD.map(x => x[0]), m1); if (m1 < 0) return; chipset($('mood2'), MOOD[m1][1].map(x => x[0]), m2); suggest(true); };
$('mood1').onclick = e => { const b = e.target.closest('button'); if (b) { m1 = +b.dataset.i; m2 = 0; mood(); $('mood1').children[m1].focus({ preventScroll:true }); } };
$('mood2').onclick = e => { const b = e.target.closest('button'); if (b) { m2 = +b.dataset.i; mood(); $('mood2').children[m2].focus({ preventScroll:true }); } };
$('again').onclick = e => { suggest(); if (!calmly) $('again').querySelector('svg').animate([{ transform:'rotate(0)' },{ transform:`rotate(${SG*-360}deg)` }], { duration:800, easing:'cubic-bezier(.3,1.25,.4,1)' }); };
$('moodl').onclick = e => { const b = e.target.closest('[data-key]'); if (b) open(b.dataset.key, given); };
mood();

// علامات معروف: كل علامة بتفتح أصنافها، والأكاديمية بتفتح فيديوهاتها.
const houseOf = id => MENU.find(h => h.id === id), COF = houseOf('coffee');
const UNITS = [
  [1,'Marouf Coffee','بن معروف','بن طازة، وكبسولات، وشاي، وكل إشي لقهوة البيت.', COF.secs.filter(s => s.id !== 'spec' && s.id !== 'offer').concat(COF.secs.filter(s => s.id === 'offer')), 'b'],
  [4,'Marouf Cafe','معروف كافيه','مشروبات ساخنة وباردة، وساندويشات وسلطات وحلويات.', houseOf('cafe').secs, 'c'],
  [5,'Marouf Bakery','معروف بيكري','خبز ساوردو وبيتزا ومناقيش ومعجنات من الفرن.', houseOf('bakery').secs, 'k'],
  [3,'Marouf Specialty','معروف سبيشالتي','قهوة أرابيكا مختصة، كل نوع من بلد ومزرعة.', COF.secs.filter(s => s.id === 'spec'), ''],
  [2,'Marouf Chocolate','معروف شوكولاتة','ألواح وشوكولاتة بلجيكية وراحة وعلب هدايا.', houseOf('choco').secs, 's'],
  [6,'Marouf Academy','أكاديمية معروف','تدريب فريق معروف، وورشات للصغار.', [{ ar:'الأكاديمية' }], 'ac'],
];
// فيديوهات الأكاديمية: ملفات على الموقع نفسه (img/academy)، بعثها صاحب الموقع. الفيديو ما بينزل إلا لما الزبون يضغط.
const REELS = [['أولى جلسات التدريب','البداية مع فريق معروف.'],['جوّا قاعة التدريب','تعلّم بالتجربة والتركيز والممارسة.'],['تدريب الفريق على المشروبات','كل خطوة بتنعمل وبتتجرّب قدام الفريق.'],['ورشة كوكيز للصغار','أساسيات صناعة الكوكيز، خطوة بخطوة.']];
const reel = ([t,d],i) => `<li class="reel"><div class="clip"><video src="img/academy/${i+1}.mp4" poster="img/academy/${i+1}.webp" width="720" height="1280" preload="none" playsinline aria-label="${t}"></video><button aria-label="شغّل فيديو ${t}"></button></div><b class="nm">${t}</b><span class="ds">${d}</span></li>`;
const hush = but => document.querySelectorAll('.clip video').forEach(v => { if (v !== but) v.pause(); });
const away = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && !document.fullscreenElement) e.target.pause(); }));
const clips = () => strip.querySelectorAll('.clip').forEach(c => {
  const v = c.querySelector('video'), b = c.querySelector('button'), rest = () => { c.classList.remove('on'); v.controls = false; v.load(); };
  b.onclick = () => { hush(v); c.classList.add('on'); v.controls = true; v.play().catch(rest); v.focus({ preventScroll:true }); if (innerWidth <= 820) c.scrollIntoView({ block:'center', inline:'center', behavior: calmly ? 'auto' : 'smooth' }); };
  v.onplay = () => hush(v); v.onended = rest; away.observe(v);
});
const LIQID = { 1:'coffee', 4:'cafe', 5:'bakery', 3:'spec', 2:'choco', 6:'academy' };
let unit = null, us = null, ul = [];
const strip = $('unitl'), NOTE = { b:'فروع البن', c:'فروع الكافيه', k:'فروع المخبز', s:'فرع الشوكولاتة' };
const ends = () => { const x = Math.abs(strip.scrollLeft), m = strip.scrollWidth-strip.clientWidth; $('unitp').disabled = x < 8; $('unitx').disabled = x > m-8; $('unitp').parentNode.hidden = m < 8; };
const shelf = () => {
  hush(); strip.querySelectorAll('.clip video').forEach(v => away.unobserve(v));
  strip.querySelectorAll('li').forEach(li => { live.unobserve(li); breathe(li.querySelector('.vap'), false); });
  ul = all.filter(i => i.s === us); strip.innerHTML = unit[5] === 'ac' ? REELS.map(reel).join('') : ul.map((it,i) => card(it,i)).join(''); strip.scrollLeft = 0; clips(); [...strip.children].forEach(e => { live.observe(e); soon.observe(e); }); ends();
};
const mark = u => { $('logos').querySelectorAll('button').forEach((b,i) => b.setAttribute('aria-pressed', UNITS[i] === u)); glide($('logos')); };
const enter = u => {
  unit = u; us = u[4][0]; mark(u);
  $('unitt').textContent = u[2]; $('unitd').textContent = u[3]; $('unitb').hidden = !NOTE[u[5]]; if (NOTE[u[5]]) $('unitb').textContent = u[5] === 's' ? 'شوف الفرع على الخريطة' : `شوف ${NOTE[u[5]]} (${spots.filter(s => s.k.includes(u[5])).length})`;
  $('units').hidden = u[4].length < 2; chipset($('units'), u[4].map(s => s.ar), 0); glide($('units')); $('units').scrollLeft = 0;
  $('unit').classList.remove('swap'); void $('unit').offsetWidth; $('unit').classList.add('swap'); shelf();
};
$('logos').innerHTML = UNITS.map(([n,a],i) => `<button data-u="${i}" data-n="${a}" aria-controls="unit"><img src="img/sub${n}.webp" width="500" height="500" alt="${a}" loading="lazy" decoding="async"></button>`).join('');
$('logos').addEventListener('pointerdown', e => { const b = e.target.closest('[data-u]'); if (b && UNITS[b.dataset.u][5] !== 'ac') ready(inSec(UNITS[b.dataset.u][4][0]), 0); }, { passive:true });
$('logos').onclick = e => { const b = e.target.closest('[data-u]'); if (!b) return; const u = UNITS[b.dataset.u], dir = unit && UNITS.indexOf(u) < UNITS.indexOf(unit) ? 1 : -1, need = u[5] === 'ac' ? [] : inSec(u[4][0]); mark(u); hush();
  if (!unit) { enter(u); $('unit').hidden = false; $('unit').classList.add('veil'); ends(); glide($('units')); pour($('unit'), LIQID[u[0]], need, wait => { $('unit').classList.remove('veil'); deal(strip, dir, wait); }); }
  else if (u !== unit) pour($('unit'), LIQID[u[0]], need, wait => { enter(u); deal(strip, dir, wait); });
  // العلامات كلها بتضل باينة فوق الخانة، والصفحة بتتحرك مرة وحدة بس
  if ($('unit').getBoundingClientRect().top > innerHeight*.42) scrollBy({ top:$('logos').getBoundingClientRect().top-(innerWidth > 820 ? 100 : 84), behavior: calmly ? 'auto' : 'smooth' }); };
$('units').onclick = e => { const b = e.target.closest('button'); if (!b) return; const dir = +b.dataset.i > unit[4].indexOf(us) ? -1 : 1; us = unit[4][b.dataset.i]; $('units').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); glide($('units')); const me = us; ready(inSec(us), 700).then(() => { if (me === us) { shelf(); deal(strip, dir); } });
  const r = b.getBoundingClientRect(), q = $('units').getBoundingClientRect(); $('units').scrollBy({ left:r.left+r.width/2-q.left-q.width/2, behavior:'smooth' }); };
$('unitb').onclick = () => { window.openBranches(); window.showKind(unit[5]); };
strip.onclick = e => { const b = e.target.closest('[data-key]'); if (b) open(b.dataset.key, ul); };
strip.addEventListener('scroll', ends, { passive:true }); new ResizeObserver(ends).observe(strip);
$('unitp').onclick = () => strip.scrollBy({ left:SG*strip.clientWidth*.8, behavior:'smooth' }); $('unitx').onclick = () => strip.scrollBy({ left:-SG*strip.clientWidth*.8, behavior:'smooth' });
$('unit').hidden = true; // بتنفتح لما الزبون يكبس على علامة
new ResizeObserver(() => ['logos','units','houses','secs'].forEach(id => { const k = $(id).querySelector(':scope > .ink'); if (k) k.remove(); if ($(id).offsetWidth) glide($(id)); })).observe($('logos'));
document.fonts && document.fonts.ready.then(() => ['units','secs'].forEach(id => { const k = $(id).querySelector(':scope > .ink'); if (k) { k.remove(); glide($(id)); } }));
let sx = 0, sy = 0;
dlg.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive:true });
dlg.addEventListener('touchend', e => { const x = e.changedTouches[0].clientX-sx, y = e.changedTouches[0].clientY-sy; if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y)*2) step(x > 0 ? SG : -SG); }, { passive:true });
}
