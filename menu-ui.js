// المنيو: خمس بيوت، وكل بيت أقسام. البيانات في menu.js، وأسماء الفروع في data.js.
{
const $ = id => document.getElementById(id);
const BR = { c:'فروع الكافيه', b:'فروع البن', k:'فروع المخبز', s:'فرع الشوكولاتة' };
// صور أزرار الأقسام بملف صغير واحد: img/houses.webp (سبانش لاتيه، حبوب، كرواسون، دبي، سلطة) بنفس ترتيب MENU
const esc = s => s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const url = f => `img/menu/${f}.webp?v=7`; document.documentElement.style.setProperty('--thumbs', `url(${new URL(url('thumbs'), location.href)})`); document.documentElement.style.setProperty('--th', `${ROWS*100}%`);
const jd = p => (p % 1 ? p.toFixed(2) : String(p));
const all = [];
// الاسم الإنجليزي كما هو بتطبيق معروف، مع ترتيب الاختصارات
const tidy = e => e.replace(/Star Mix\s*-\s*/,'Star Mix ').replace(/ [—-]+ ?(?=\d)/,', ').replace(/ (\d+) TB$/,', $1 tea bags').replace('Caps.','capsules').replace('-Espresso Capsules',' Espresso Capsules').replace(/^American$/,'American Coffee');
const NM = it => EN ? it.en : it.ar;
MENU.forEach(h => h.secs.forEach(s => s.items.forEach(([img,ar,en,p,old,d,c,tag]) => all.push({ key:`${s.id}-${img}`, n:all.length, h, s, img, ar, en:tidy(en), p, old, d:d||s.d, c, tag }))));
const spots = MAP.branches.map((b,i) => ({ i, n:b[0], k:b[1] }));
const at = k => !k ? [] : window.NEAR(k) || spots.filter(s => s.k.includes(k));
const where = h => { const l = at(h.br); return !l.length ? 'اسأل عن أقرب فرع' : l[0].d < 150 ? `الأقرب: ${l[0].n}، ${distText(l[0].d)}` : l.length === 1 ? `فرع ${l[0].n}` : `${BR[h.br]} (${l.length})`; };

// مسرح واحد لكل الأصناف: نفس الخلفية والإضاءة والظل والانعكاس. البخار للساخن، والضباب البارد للمثلّج.
const HOT = { hot:1, sig:1, choc:1, trad:1, tea:1, pizza:.6, manq:.6, calz:.6, mini:.5, past:.5, crois:.5, sour:.5, plates:.6 };
// طبقتين: الصورة الواضحة، وتحتها نسختها المصغّرة (نازلة من الأول)، فما في بطاقة فاضية أبدًا
const at0 = id => { const n = PICS[id][0]; return `--u:url(${new URL(url(id), location.href)});--t:${(n%20/19*100).toFixed(3)}% ${(Math.floor(n/20)/(ROWS-1)*100).toFixed(3)}%`; };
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
const price = it => `<span class="price"><b>${jd(it.p)}</b> د.أ${it.old ? ` <s>${jd(it.old)}</s>` : ''}</span>`;
const have = new Set(); // الصور اللي نزلت: بطاقتها بتطلع واضحة من أول لحظة
const card = (it,i,wide) => `<li class="${wide ? 'wide' : ''}${have.has(it.img) ? ' load' : ''}" data-i="${it.img}" style="--i:${i%4}"><button class="it" data-key="${it.key}" aria-haspopup="dialog"><span class="pane">${stage(it)}${it.tag ? `<em>عرض ${it.tag}</em>` : it.old ? '<em>خصم 40%</em>' : ''}</span><span class="nm">${esc(NM(it))}</span><span class="ds">${esc(it.d)}</span>${price(it)}<span class="br">${where(it.h)}</span></button></li>`;

const live = new IntersectionObserver(es => es.forEach(e => { e.target.classList.toggle('live', e.isIntersecting); if (e.isIntersecting) e.target.classList.add('seen'); breathe(e.target.querySelector('.vap'), e.isIntersecting); }), { rootMargin:'0px 0px -4% 0px' });
// صور الأصناف بتنزل لحالها بالخلفية بعد ما تفتح الصفحة، فلما الزبون يوصل المنيو بتكون جاهزة. want: قدّم هدول على الباقي.
const got = new Map(); let line = [], busy = 0, open4 = false;
const fetchPic = id => { if (got.has(id)) return got.get(id); const im = new Image(); im.decoding = 'async'; const p = new Promise((y,n) => { im.onload = y; im.onerror = n; }).then(() => { have.add(id); document.querySelectorAll(`li[data-i="${id}"]`).forEach(e => e.classList.add('load')); }, () => { got.delete(id); }); im.src = url(id); p.im = im; got.set(id, p); /* بدون decode: 433 صورة مفكوكة بتاكل ذاكرة التلفون */ return p; };
const pump = () => { while (open4 && busy < 5 && line.length) { const id = line.shift(); if (got.has(id)) continue; busy++; fetchPic(id).then(() => { busy--; pump(); }); } };
const want = items => { const ids = items.map(i => i.img).filter(id => !got.has(id)), s = new Set(ids); line = [...ids, ...line.filter(id => !s.has(id))]; pump(); };
const ready = (items, ms) => { const l = items.slice(0,6); return Promise.race([Promise.all(l.map(i => { const p = fetchPic(i.img); return p.then(() => p.im.decode()).catch(() => {}); })), new Promise(r => setTimeout(r, ms))]); };
const begin = () => { open4 = true; if (navigator.connection?.saveData) return pump(); const secs = MENU.flatMap(h => h.secs), of = s => all.filter(i => i.s === s), first = secs.flatMap(s => of(s).slice(0,6)), top = [...of(sec), ...house.secs.flatMap(s => of(s).slice(0,6)), ...first, ...all]; const q = new Set(line); line.push(...[...new Set(top.map(i => i.img))].filter(id => !q.has(id))); pump(); };
document.readyState === 'complete' ? setTimeout(begin,300) : addEventListener('load', () => setTimeout(begin,300));
const soon = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('load'); soon.unobserve(e.target); } }), { rootMargin:'900px 600px' });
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
const show = (h,s,jump) => {
  if ($('secs').dataset.h !== h.id) { $('secs').dataset.h = h.id; $('secs').innerHTML = h.secs.map(x => `<button data-s="${x.id}">${x.ar}</button>`).join(''); $('secs').scrollLeft = 0; }
  house = h; sec = s; shown = STEP + s.items.length%2; list = all.filter(i => i.s === s); $('find').value = ''; if (open4) want([...list, ...all.filter(i => i.h === h)]);
  $('houses').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.h === h.id));
  $('secs').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s.id));
  $('secs').hidden = false; $('st').textContent = s.ar; $('sd').textContent = s.d; paint(); center(); glide($('secs')); glide($('houses'));
  if (jump && $('bench').getBoundingClientRect().top < 0) $('bench').scrollIntoView({ behavior:'instant' });
};
$('houses').innerHTML = MENU.map((h,i) => `<button data-h="${h.id}"><span class="ph" style="background-position:${i*25}% 0"></span><b>${h.ar}</b></button>`).join('');
show(house, sec);
$('houses').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b) { const s = MENU.find(x => x.id === b.dataset.h).secs[0]; ready(all.filter(i => i.s === s), 0); } }, { passive:true });
$('secs').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b) ready(all.filter(i => i.s.id === b.dataset.s), 0); }, { passive:true });
$('houses').onclick = e => { const b = e.target.closest('button'); if (!b) return; const h = MENU.find(x => x.id === b.dataset.h), bench = $('bench');
  $('houses').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); glide($('houses')); if (bench.getBoundingClientRect().top < 0) bench.scrollIntoView({ behavior:'instant' });
  if (h === house && !$('find').value) return; const dir = MENU.indexOf(h) > MENU.indexOf(house) ? -1 : 1; pour(bench, h.id, all.filter(i => i.s === h.secs[0]), wait => { show(h, h.secs[0], true); deal($('items'), dir, wait); }); };
$('secs').onclick = e => { const b = e.target.closest('button'); if (!b) return; const s = house.secs.find(x => x.id === b.dataset.s), dir = house.secs.indexOf(s) > house.secs.indexOf(sec) ? -1 : 1; show(house, s, true); deal($('items'), dir); };
$('moreitems').onclick = () => { const f = shown; shown += STEP; paint(f); $('items').children[f]?.querySelector('button').focus({ preventScroll:true }); };

// بحث بالعربي والإنجليزي
const norm = t => t.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْ’']/g,'').replace(/(^|\s)ال/g,'$1').trim();
all.forEach(i => i.q = norm(`${i.ar} ${i.en} ${i.s.ar} ${i.d}${EN ? ` ${T(i.s.ar)} ${T(i.d)}` : ''}`));
$('find').oninput = () => {
  const w = norm($('find').value).split(/\s+/).filter(Boolean); if (!w.length) return show(house, sec);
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

// صفحة الصنف
const dlg = $('sheet'); let cur = null, run = [];
const open = (key,from,dir=0) => {
  const it = all.find(i => i.key === key); if (!it) return; cur = it; run = from || all.filter(i => i.s === it.s);
  const l = at(it.h.br);
  const places = l.length ? `<p class="note">${l.length === 1 ? 'متوفر بفرع الشوكولاتة.' : `متوفر بـ${BR[it.h.br]}.`} اضغط اسم الفرع وشوفه على الخريطة.</p><ul class="brs">${l.map((b,j) => `<li><button data-b="${b.i}"${b.d < 150 && !j ? ' class="closest"' : ''}>${b.n}${b.d < 150 ? ` <small>${distText(b.d)}</small>` : ''}</button></li>`).join('')}</ul>` : '<p class="note">اتصل واسأل عن أقرب فرع بيقدّم أصناف هيلثي: <a href="tel:+962790791111"><bdi>079 079 1111</bdi></a></p>';
  const old = dir && !calmly && $('sheetin').querySelector('.actor');
  $('sheetin').innerHTML = `<div class="big">${stage(it)}</div><div class="info"><p class="crumb">${it.h.ar}، ${it.s.ar}</p><h3 id="sheett">${esc(NM(it))}</h3>${EN ? `<p class="en" lang="ar" dir="rtl" data-ar>${esc(it.ar)}</p>` : `<p class="en" lang="en" dir="ltr">${esc(it.en)}</p>`}${price(it)}<p>${esc(it.d)}</p>${it.tag ? '<p class="deal">عليه عرض 1+1 بتطبيق معروف.</p>' : ''}${buy(it.h)}<button class="send" data-send>ابعث هالصنف لصاحبك</button><h4>الفروع</h4>${places}</div>`;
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
  try { history.replaceState(null, ''); } catch {} dlg.close(); $('map').scrollIntoView({ behavior:'instant', block:'center' }); window.pickBranch(+b.dataset.b);
});
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(SG); if (e.key === 'ArrowRight') step(-SG); });
// زر الرجوع بالتلفون بيسكّر صفحة الصنف، مش الموقع
dlg.addEventListener('close', () => { breathe($('sheetin').querySelector('.vap'), false); if (history.state && history.state.sheet) history.back(); });
addEventListener('popstate', () => { if (dlg.open) dlg.close(); });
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
const hour = new Date().getHours(); let m1 = hour >= 5 && hour < 12 ? 0 : hour >= 12 && hour < 18 ? 1 : 2, m2 = 0, pool = [], given = [];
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
  old.length ? ready(items, 350).then(put) : put();
};
const mood = () => { chipset($('mood1'), MOOD.map(x => x[0]), m1); chipset($('mood2'), MOOD[m1][1].map(x => x[0]), m2); suggest(true); };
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
let unit = UNITS[0], us = unit[4][0], ul = [];
const strip = $('unitl'), NOTE = { b:'فروع البن', c:'فروع الكافيه', k:'فروع المخبز', s:'فرع الشوكولاتة' };
const ends = () => { const x = Math.abs(strip.scrollLeft), m = strip.scrollWidth-strip.clientWidth; $('unitp').disabled = x < 8; $('unitx').disabled = x > m-8; $('unitp').parentNode.hidden = m < 8; };
const shelf = () => {
  hush(); strip.querySelectorAll('.clip video').forEach(v => away.unobserve(v));
  strip.querySelectorAll('li').forEach(li => { live.unobserve(li); breathe(li.querySelector('.vap'), false); });
  ul = all.filter(i => i.s === us); if (open4) want(ul); strip.innerHTML = unit[5] === 'ac' ? REELS.map(reel).join('') : ul.map((it,i) => card(it,i)).join(''); strip.scrollLeft = 0; clips(); [...strip.children].forEach(e => { live.observe(e); soon.observe(e); }); ends();
};
const mark = u => { $('logos').querySelectorAll('button').forEach((b,i) => b.setAttribute('aria-pressed', UNITS[i] === u)); glide($('logos')); };
const enter = u => {
  unit = u; us = u[4][0]; mark(u);
  $('unitt').textContent = u[2]; $('unitd').textContent = u[3]; $('unitb').hidden = !NOTE[u[5]]; if (NOTE[u[5]]) $('unitb').textContent = u[5] === 's' ? 'شوف الفرع على الخريطة' : `شوف ${NOTE[u[5]]} (${spots.filter(s => s.k.includes(u[5])).length})`;
  $('units').hidden = u[4].length < 2; chipset($('units'), u[4].map(s => s.ar), 0); glide($('units')); $('units').scrollLeft = 0;
  $('unit').classList.remove('swap'); void $('unit').offsetWidth; $('unit').classList.add('swap'); shelf();
};
$('logos').innerHTML = UNITS.map(([n,a],i) => `<button data-u="${i}" aria-controls="unit"><img src="img/sub${n}.webp" width="500" height="500" alt="${a}" loading="lazy"></button>`).join('');
$('logos').onclick = e => { const b = e.target.closest('[data-u]'); if (!b) return; const u = UNITS[b.dataset.u], dir = UNITS.indexOf(u) > UNITS.indexOf(unit) ? -1 : 1; mark(u); hush(); if (u !== unit) pour($('unit'), LIQID[u[0]], u[5] === 'ac' ? [] : all.filter(i => i.s === u[4][0]), wait => { enter(u); deal(strip, dir, wait); });
  // العلامات كلها بتضل باينة فوق الخانة، والصفحة بتتحرك مرة وحدة بس
  if ($('unit').getBoundingClientRect().top > innerHeight*.42) scrollBy({ top:$('logos').getBoundingClientRect().top-(innerWidth > 820 ? 100 : 84), behavior: calmly ? 'auto' : 'smooth' }); };
$('units').onclick = e => { const b = e.target.closest('button'); if (!b) return; const dir = +b.dataset.i > unit[4].indexOf(us) ? -1 : 1; us = unit[4][b.dataset.i]; $('units').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); glide($('units')); shelf(); deal(strip, dir);
  const r = b.getBoundingClientRect(), q = $('units').getBoundingClientRect(); $('units').scrollBy({ left:r.left+r.width/2-q.left-q.width/2, behavior:'smooth' }); };
$('unitb').onclick = () => { $('map').scrollIntoView({ behavior:'instant', block:'center' }); window.showKind(unit[5]); };
strip.onclick = e => { const b = e.target.closest('[data-key]'); if (b) open(b.dataset.key, ul); };
strip.addEventListener('scroll', ends, { passive:true }); new ResizeObserver(ends).observe(strip);
$('unitp').onclick = () => strip.scrollBy({ left:SG*strip.clientWidth*.8, behavior:'smooth' }); $('unitx').onclick = () => strip.scrollBy({ left:-SG*strip.clientWidth*.8, behavior:'smooth' });
enter(unit);
new ResizeObserver(() => ['logos','units','houses','secs'].forEach(id => { const k = $(id).querySelector(':scope > .ink'); if (k) k.remove(); if (!$(id).hidden) glide($(id)); })).observe($('logos'));
document.fonts && document.fonts.ready.then(() => ['units','secs'].forEach(id => { const k = $(id).querySelector(':scope > .ink'); if (k) { k.remove(); glide($(id)); } }));
let sx = 0, sy = 0;
dlg.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive:true });
dlg.addEventListener('touchend', e => { const x = e.changedTouches[0].clientX-sx, y = e.changedTouches[0].clientY-sy; if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y)*2) step(x > 0 ? SG : -SG); }, { passive:true });
}
