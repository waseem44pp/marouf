{
const $ = id => document.getElementById(id), all = (s, r=document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (x,a=0,b=1) => Math.min(b, Math.max(a, x));
document.documentElement.classList.toggle('js', !calm);
const press = (list, on) => list.forEach(b => b.setAttribute('aria-pressed', b === on));

// ---------- showcase ----------
const KEY = { 'm-spanish':'sig-3-21', 'm-icedpist':'iced-3-63', 'm-cappuccino':'hot-3-0', 'm-pistachio':'sig-3-22', 'm-croissant':'crois-3-106', 'c-dubai':'bars-5-21' };
const show = [
  ['m-spanish','سبانش لاتيه','سبانش','إسبريسو وحليب محلّى، وفوقهم رسمة الباريستا. حلوة بدون ما تغطي على القهوة.','#6b4320'],
  ['m-icedpist','آيس لاتيه الفستق','مثلّجة','فستق بالقاع، وحليب بارد، وإسبريسو نازل من فوق.','#4d5426'],
  ['m-cappuccino','كابتشينو','كابتشينو','شوت مركّز ورغوة كثيفة. كاسة الصبح اللي ما بتخيّب.','#6b4320'],
  ['m-pistachio','لاتيه الفستق','فستق','أخضر وناعم وريحته بتسبقه للطاولة.','#4f5a2a'],
  ['m-croissant','كرواسون','كرواسون','ورقي من برا، وطري من جوا، من مخبز معروف.','#6d4714','wide'],
  ['c-dubai','شوكولاتة دبي','دبي','لوح شوكولاتة بتغليف أخضر وذهبي، من معروف شوكولاتة.','#114a31'],
];
$('track').innerHTML = show.map(([img,t,big,p,glow,c='']) => `<article class="item ${c}" style="--glow:${glow}"><span class="word" aria-hidden="true">${big}</span><div class="txt"><h2>${t}</h2><p>${p}</p><button class="btn gold" data-item="${KEY[img]}">السعر والفروع</button></div><div class="pic"><img src="img/${img}.webp" alt="${t} من معروف" decoding="async"></div></article>`).join('');
$('chips').innerHTML = show.map(([,t],i) => `<button aria-pressed="${!i}">${t}</button>`).join('');
const sec = $('drinks'), track = $('track'), items = [...track.children].map(el => ({ el, img:el.querySelector('img'), big:el.querySelector('.word') })), chips = [...$('chips').children];
let run = 0, x = 0;
const measure = () => { if (calm) return; run = track.scrollWidth - innerWidth; items.forEach(it => { const r = it.el.getBoundingClientRect(); it.c = r.left-x+r.width/2; }); sec.style.height = `${run*.85 + innerHeight}px`; };
measure(); addEventListener('resize', measure);
chips.forEach((b,i) => b.onclick = () => { const el = items[i].el, off = run * clamp(i/(items.length-1)); scrollTo({ top: sec.getBoundingClientRect().top + scrollY + off*.85 + 2, behavior:'smooth' }); });

// ---------- capsules film ----------
const vid = $('vid'), play = $('play'); let wanted = !calm;
const sync = () => { play.setAttribute('aria-label', wanted ? 'إيقاف الفيديو' : 'تشغيل الفيديو'); play.classList.toggle('off', !wanted); };
play.onclick = () => { wanted = !wanted; wanted ? vid.play().catch(()=>{}) : vid.pause(); sync(); }; sync();
new IntersectionObserver(e => { e[0].isIntersecting && wanted ? vid.play().catch(()=>{ wanted = false; sync(); }) : vid.pause(); }, { threshold:.2 }).observe(vid);



// ---------- branch map ----------
const M = window.MAP, map = $('map'), svg = $('svg'), px = (lat,lng) => [(lng-M.lng0)*M.K*M.U, (M.lat0-lat)*M.U];
$('land').setAttribute('d', M.border); $('r1').setAttribute('d', M.major); $('r2').setAttribute('d', M.minor); $('flow').setAttribute('d', M.major);
const names = { c:'كافيه', b:'محمصة وبن', k:'مخبز', s:'شوكولاتة' };
const spots = M.branches.map(([n,k,lat,lng],i) => ({ i, n, k, lat, lng, p:px(lat,lng), type:[...k].map(c => names[c]).join(' و') }));
$('pins').innerHTML = spots.map(s => `<button class="pinb ${s.k[0]}" tabindex="-1" data-i="${s.i}" aria-label="${s.n}، ${s.type}" title="${s.n}"></button>`).join('');
const pins = [...$('pins').children];
const VIEWS = { amman:[...px(31.948,35.872), 2900], jordan:[...px(31.25,36.4), 34000] };
let view = [...VIEWS.amman], kind = 'all', me = null, meEl = null, fly = 0;
const draw = () => {
  const w = map.clientWidth, h = map.clientHeight; if (!w) return; const W = view[2], H = W*h/w, x0 = view[0]-W/2, y0 = view[1]-H/2;
  svg.setAttribute('viewBox', `${x0} ${y0} ${W} ${H}`);
  const put = (el,p) => { el.style.transform = `translate(${(p[0]-x0)/W*w}px,${(p[1]-y0)/H*h}px)`; };
  spots.forEach((s,i) => put(pins[i], s.p)); if (meEl) put(meEl, me);
};
const wide = v => v === VIEWS.jordan ? [v[0], v[1], Math.max(v[2], 45000*map.clientWidth/map.clientHeight)] : map.clientWidth < 600 ? [v[0], v[1], v[2]*.8] : v;
const go = to => {
  cancelAnimationFrame(fly); const from = [...view], t0 = performance.now(), T = calm ? 1 : 1100, far = Math.hypot(to[0]-from[0], to[1]-from[1]);
  const step = t => { const k = clamp((t-t0)/T), e = k<.5 ? 4*k**3 : 1-(-2*k+2)**3/2; const arc = Math.sin(Math.PI*k)*Math.min(far*.5, 9000);
    view = [from[0]+(to[0]-from[0])*e, from[1]+(to[1]-from[1])*e, Math.exp(Math.log(from[2])+(Math.log(to[2])-Math.log(from[2]))*e)+arc]; draw(); if (k<1) fly = requestAnimationFrame(step); };
  fly = requestAnimationFrame(step);
};
// on phones the branch sits above its card, not behind it
const over = (s, W) => [s.p[0], s.p[1] + (map.clientWidth && map.clientWidth < 600 ? W*map.clientHeight/map.clientWidth*.3 : 0), W];
// ساعات الدوام: من MAP.hours، بالكلام
const clock = t => { t %= 24; const h = Math.floor(t); return `${h%12 || 12}${t%1 ? ':30' : ''} ${h === 0 ? 'بنص الليل' : h < 5 ? 'بالليل' : h < 12 ? 'الصبح' : h < 17 ? 'العصر' : 'المسا'}`; };
// "7-1" كل يوم، "7.5-16.5" نص ساعة، "0-24" 24 ساعة، ";5:14-23" الجمعة غير، ";x2" مسكّر الثلاثاء (0 الأحد)
const WEEK = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const span = t => { const [a,b] = t.split('-').map(Number); return a === b%24 ? '24 ساعة' : `من ${clock(a)} لـ${clock(b)}`; };
const hours = i => { const h = M.hours[i]; if (!h) return '<p class="hr">الدوام: <a href="tel:+962790791111">اتصل وتأكد</a></p>'; const [d,...x] = h.split(';'), f = x.find(t => t.startsWith('5:')), c = x.find(t => t[0] === 'x'); return `<p class="hr">${f ? 'السبت للخميس' : c ? `كل يوم ما عدا ${WEEK[c[1]]}` : 'كل يوم'} ${span(d)}</p>${f ? `<p class="hr">الجمعة ${span(f.slice(2))}</p>` : ''}${c && f ? `<p class="hr">مسكّر يوم ${WEEK[c[1]]}</p>` : ''}`; };
const pick = (i, move=true) => {
  const s = spots[i]; pins.forEach((p,j) => p.classList.toggle('on', j===i)); all('#list button').forEach(b => b.setAttribute('aria-current', +b.dataset.i===i));
$('card').hidden = false; $('card').innerHTML = `<button class="shut" aria-label="إغلاق">×</button><h3>${s.n}</h3><p>${s.type}</p>${hours(i)}<a class="btn dark" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}">افتح الاتجاهات</a>`;
  $('card').querySelector('.shut').onclick = () => { $('card').hidden = true; pins[i].classList.remove('on'); };
  if (move) go(over(s, Math.min(view[2], 900)));
};
const norm = t => t.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْ]/g,'').trim();
const km = (a,b) => { const r = Math.PI/180, d = Math.sin((b.lat-a.lat)*r/2)**2 + Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin((b.lng-a.lng)*r/2)**2; return 12742*Math.asin(Math.sqrt(d)); };
let here = null;
const list = () => {
  const q = norm($('q').value); let hit = spots.filter(s => (kind==='all'||s.k.includes(kind)) && norm(`${s.n} ${T(s.n)}`).includes(q));
  if (here) hit = hit.map(s => ({ ...s, d:km(here,s) })).sort((a,b) => a.d-b.d);
  const ids = new Set(hit.map(s => s.i)); pins.forEach((p,i) => p.hidden = !ids.has(i));
  $('list').innerHTML = hit.map(s => `<li><button data-i="${s.i}">${s.n}<small>${s.d!=null ? `${s.d.toFixed(1)} كم` : s.type}</small></button></li>`).join('') || '<li>ما في فرع بهالاسم. جرّب اسم منطقة ثانية.</li>';
  return hit;
};
$('kinds').innerHTML = [['all','الكل'],...Object.entries(names)].map(([k,t],i) => `<button data-k="${k}" aria-pressed="${!i}">${t} (${k==='all'?spots.length:spots.filter(s=>s.k.includes(k)).length})</button>`).join('');
all('#kinds button').forEach(b => b.onclick = () => { kind = b.dataset.k; press(all('#kinds button'), b); list(); });
$('q').oninput = () => { const h = list(); if ($('q').value && h.length) go([...h[0].p, 1400]); };
$('list').onclick = $('pins').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; pick(+b.dataset.i); if (e.currentTarget === $('list') && innerWidth <= 1020) map.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block:'center' }); };
window.setHere = (lat,lng) => {
  here = { lat, lng }; me = px(lat, lng);
  if (!meEl) { meEl = document.createElement('i'); meEl.className = 'me'; $('pins').append(meEl); }
  kind = 'all'; $('q').value = ''; press(all('#kinds button'), $('kinds').children[0]);
  const h = list(); if (h[0].d < 150) { arrived = true; $('status').textContent = `أقرب فرع: ${h[0].n}`; pick(h[0].i); }
  dispatchEvent(new Event('here'));
};
window.NEAR = k => here ? spots.filter(s => !k || s.k.includes(k)).map(s => ({ ...s, d:km(here,s) })).sort((a,b) => a.d-b.d) : null;
// فروع علامة وحدة على الخريطة
window.showKind = k => {
  kind = k; $('q').value = ''; press(all('#kinds button'), all('#kinds button').find(b => b.dataset.k === k)); const h = list(); arrived = true; $('card').hidden = true; pins.forEach(p => p.classList.remove('on'));
  if (h.length === 1) return pick(h[0].i);
  const near = h.filter(s => s.lat > 31.7 && s.lat < 32.2 && s.lng < 36.2); go(wide(near.length ? VIEWS.amman : VIEWS.jordan));
};
const zoom = f => { go([view[0], view[1], clamp(view[2]*f, 350, 90000)]); };
$('zin').onclick = () => zoom(.55); $('zout').onclick = () => zoom(1.8);
all('.views button').forEach(b => b.onclick = () => { press(all('.views button'), b); go(wide(VIEWS[b.dataset.view])); });
map.addEventListener('pointerdown', e => { if (e.target.closest('button,a,.card')) return; cancelAnimationFrame(fly); map.setPointerCapture(e.pointerId); map.classList.add('drag');
  let lx = e.clientX, ly = e.clientY; const mv = m => { const k = view[2]/map.clientWidth; view[0] -= (m.clientX-lx)*k; view[1] -= (m.clientY-ly)*k; lx = m.clientX; ly = m.clientY; draw(); };
  const up = () => { map.classList.remove('drag'); map.removeEventListener('pointermove', mv); }; map.addEventListener('pointermove', mv); map.addEventListener('pointerup', up, { once:true }); map.addEventListener('pointercancel', up, { once:true }); });
list(); new ResizeObserver(draw).observe(map);
let arrived = calm;
// صفحة الفروع: ما بتبين بالصفحة الرئيسية. بتفتح من أي رابط «الفروع»، وزر الرجوع بالتلفون بيسكّرها.
const page = $('branches'), ask = $('nearby'), home = ask.parentNode;
window.openBranches = () => { if (page.open) return; page.append(ask); page.showModal(); page.scrollTop = 0; try { history.pushState({ branches:1 }, ''); } catch {} };
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; if (a.hash === '#branches') { e.preventDefault(); openBranches(); a.matches('[data-near]') ? $('near').click() : dispatchEvent(new Event('visit')); } else if (page.open) { try { history.replaceState(null, ''); } catch {} page.close(); } });
$('brx').onclick = () => page.close();
page.addEventListener('close', () => { ask.hidden = true; home.append(ask); if (history.state && history.state.branches) history.back(); });
addEventListener('popstate', () => { if (page.open) page.close(); });
if (location.hash === '#branches') { try { history.replaceState(null, '', location.pathname + location.search); } catch {} openBranches(); addEventListener('load', () => dispatchEvent(new Event('visit'))); }
window.pickBranch = i => { kind = 'all'; $('q').value = ''; press(all('#kinds button'), $('kinds').children[0]); list(); arrived = true; view = [...wide(VIEWS.amman)]; go(over(spots[i], 1400)); pick(i, false); };
 if (!calm) view = [...VIEWS.jordan];
new IntersectionObserver(e => { const on = e[0].isIntersecting; map.classList.toggle('live', on); if (on && !arrived) { arrived = true; go(wide(VIEWS.amman)); } }, { threshold:.35 }).observe(map);

// ---------- scroll ----------
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold:.15, rootMargin:'0px 0px -6% 0px' });
all('[data-in]').forEach(e => io.observe(e));
const bar = document.querySelector('header'), film = $('film'), lights = all('[data-light]'), drift = all('[data-drift]'), slide = $('slide'), screen = document.querySelector('.screen'), phone = document.querySelector('.phone img');
let last = scrollY;
const root = document.documentElement, roll = $('roll'), rollv = $('rollv'), dock = $('dock'), marks = [...dock.children].map(a => [a, document.querySelector(a.hash)]);
// no 3D on this device: the film becomes a short, still opening
try { if (!document.createElement('canvas').getContext('webgl2')) root.classList.add('nogl'); } catch { root.classList.add('nogl'); }
addEventListener('load', () => setTimeout(() => { if (!root.classList.contains('gl') && scrollY < innerHeight) root.classList.add('nogl'); }, 15000));
// فيديو أول الصفحة: بيوقف لما يطلع من الشاشة. إذا التلفون منع التشغيل (وضع توفير الطاقة) بيشتغل مع أول لمسة.
if (calm || navigator.connection?.saveData) { rollv.removeAttribute('autoplay'); rollv.pause(); }
else { const run = () => rollv.play().catch(() => {}); new IntersectionObserver(e => e[0].isIntersecting ? run() : rollv.pause()).observe(roll); addEventListener('touchstart', () => { if (rollv.paused && scrollY < innerHeight) run(); }, { passive:true }); }
// كل لقطة: أول إشي بنقيس كل المواقع مرة وحدة، وبعدها بنغيّر. لو انخلطوا المتصفح بيعيد حساب الصفحة مرات وبيتقطّع التمرير.
// وما في إشي بيشتغل إلا لما الصفحة تتحرك، أو لما سلايد المشروبات يكون على الشاشة.
const put = (e,v) => { if (e.tf !== v) e.style.transform = e.tf = v; };
const mid = e => { const b = e.getBoundingClientRect(); return b.bottom > -200 && b.top < innerHeight+200 ? (b.top+b.height/2-innerHeight/2)/innerHeight : null; };
let inShow = false, warm = 0, loop = 0, best = 0; const kick = () => { warm = 3; if (!loop) loop = requestAnimationFrame(tick); };
const tick = now => {
  loop = 0; const y = scrollY, vh = innerHeight, vw = innerWidth, moved = warm > 0; if (warm) warm--;
  // ---- قياس ----
  const b = sec.getBoundingClientRect(), on = !calm && b.top < vh && b.bottom > 0;
  let m = null;
  if (moved) {
    m = { near:null, film:film.getBoundingClientRect().bottom, light:lights.some(s => { const r = s.getBoundingClientRect(); return r.top <= 36 && r.bottom > 36; }) };
    for (const [a,s] of marks) { const r = s.getBoundingClientRect(); if (r.top < vh*.5 && r.bottom > vh*.5) m.near = a; }
    if (!calm) { m.drift = vw > 820 ? drift.map(mid) : []; m.slide = mid(slide); m.screen = mid(screen); m.phone = mid(phone); }
  }
  // ---- تغيير ----
  if (m) {
    if (y < vh*1.4) { roll.style.opacity = 1-clamp(y/(vh*.8)); if (!calm) put(roll, `translate3d(0,${(y*.28).toFixed(1)}px,0)`); }
    root.classList.toggle('docked', y > vh*.6);
    marks.forEach(([a]) => { if (a === m.near) { if (!a.hasAttribute('aria-current')) a.setAttribute('aria-current','true'); } else if (a.hasAttribute('aria-current')) a.removeAttribute('aria-current'); });
    if (Math.abs(y-last) > 6) { bar.classList.toggle('away', y>last && y>vh); last = y; }
    bar.classList.toggle('solid', m.film < 60); bar.classList.toggle('on-light', m.light);
    if (!calm) {
      m.drift.forEach((d,i) => { if (d!==null) put(drift[i], `translate3d(0,${d*-drift[i].dataset.drift*1.6}px,0)`); });
      let d = m.slide; if (d!==null) put(slide, `translate3d(${EN ? (.5-d)*Math.min(vw*.2,240) : (.5-d)*Math.min(vw*.5,600)-vw*.1}px,0,0)`);
      d = m.screen; if (d!==null) put(screen, `scale(${(1-clamp(Math.abs(d)-.1,0,1)*.3).toFixed(4)})`);
      d = m.phone; if (d!==null) put(phone, `translate3d(0,${d*(vw < 821 ? 8 : 60)}px,0) rotate(${d*(vw < 821 ? -5 : -9)}deg)`);
    }
  }
  if (on) {
    const p = clamp(-b.top/(b.height-vh)); x += (p*run-x)*.14; if (Math.abs(p*run-x)<.3) x = p*run;
    put(track, `translate3d(${x}px,0,0)`); put($('bar'), `scaleX(${p})`);
    let d0 = 9, at = 0;
    items.forEach((it,i) => { const d = (it.c+x-vw/2)/vw; if (Math.abs(d) < d0) { d0 = Math.abs(d); at = i; }
      if (Math.abs(d)<1.3) { put(it.img, `translate3d(${(d*34).toFixed(2)}vw,${(Math.sin(now/1100+i)*8).toFixed(1)}px,0) rotateY(${(d*-50).toFixed(2)}deg) rotate(${(d*-14).toFixed(2)}deg) scale(${(1-Math.abs(d)*.25).toFixed(4)})`); put(it.big, `translate3d(${(d*-46).toFixed(2)}vw,0,0)`); } });
    if (at !== best) { best = at; press(chips, chips[at]); const c = chips[at], box = $('chips'); if (box.scrollWidth > box.clientWidth) { const cb = c.getBoundingClientRect(), bb = box.getBoundingClientRect(); box.scrollBy({ left:cb.left+cb.width/2-bb.left-bb.width/2, behavior:'smooth' }); } }
  }
  if (warm || (inShow && on)) loop = loop || requestAnimationFrame(tick);
};
new IntersectionObserver(e => { inShow = e[e.length-1].isIntersecting; if (inShow) kick(); }).observe(sec);
addEventListener('scroll', kick, { passive:true }); addEventListener('resize', kick); kick();
}
