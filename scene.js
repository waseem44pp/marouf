// بيشغّل المشهد ثلاثي الأبعاد (stage.js) بعد ما الصفحة تجهز، وبخيط لحاله: مهما ثقل المشهد، الصفحة والتمرير ما بيتأثروا.
// إذا المتصفح قديم وما بيدعم هالإشي، بيشتغل بالصفحة نفسها زي قبل.
const root = document.documentElement, film = document.getElementById('film'), panels = [...film.querySelectorAll('.panel')];
let canvas = document.getElementById('scene'), out = null, shown = true, mx = 0, my = 0, centres = [], top = 0, sent = '', queued = 0, first = true;
const src = new URL('stage.js' + new URL(import.meta.url).search, import.meta.url).href;
const env = () => ({ w:canvas.clientWidth, h:canvas.clientHeight, dpr:devicePixelRatio, iw:innerWidth, calm:matchMedia('(prefers-reduced-motion:reduce)').matches, base:location.href.split('#')[0] });
const up = () => root.classList.add('gl');

const measure = () => { top = film.getBoundingClientRect().top + scrollY; centres = panels.map(p => { const b = p.getBoundingClientRect(); return b.top + scrollY - top + b.height/2 - innerHeight/2; }); };
const where = () => {
  const y = scrollY - top; if (y <= centres[0]) return 0;
  for (let i = 1; i < centres.length; i++) if (y < centres[i]) return i-1 + (y-centres[i-1])/(centres[i]-centres[i-1]);
  return 4 + (y-centres[4])/innerHeight;
};
const send = () => { queued = 0; if (!out) return; const m = { goal:where(), shown, mx, my, jump:first }, k = [m.goal,shown,mx,my].join(); if (k === sent) return; sent = k; first = false; out.set(m); };
const later = () => { if (!queued) queued = requestAnimationFrame(send); };
const begin = o => {
  out = o; measure(); send();
  new ResizeObserver(() => { measure(); out.size(canvas.clientWidth, canvas.clientHeight); sent = ''; later(); }).observe(canvas);
  document.fonts?.ready.then(() => { measure(); later(); }); addEventListener('resize', () => { measure(); later(); });
  new IntersectionObserver(e => { shown = e[e.length-1].isIntersecting; later(); }).observe(film);
  addEventListener('scroll', later, { passive:true });
  if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { mx = e.clientX/innerWidth-.5; my = e.clientY/innerHeight-.5; if (shown) later(); }, { passive:true });
};
const here = async () => { if (out || root.classList.contains('nogl')) return; try { const { start } = await import(src); if (!out) begin(start(canvas, env(), up)); } catch { root.classList.add('nogl'); } };

const load = () => {
  if (root.classList.contains('nogl')) return;
  if (!canvas.transferControlToOffscreen || !window.Worker) return here();
  let w, live = false; try { w = new Worker(src, { type:'module' }); } catch { return here(); }
  // المتصفح القديم ما بيرد على hello، فبنرجع للطريقة العادية. اللوحة ما بتنتقل إلا بعد ما نتأكد إنه شغّال.
  const give = () => { if (live) return; live = true; w.terminate(); here(); }, wait = setTimeout(give, 12000);
  w.onerror = () => { if (!live) { clearTimeout(wait); give(); } };
  w.onmessage = e => {
    if (e.data === 'no') { clearTimeout(wait); give(); }
    else if (e.data === 'hello' && !live) { clearTimeout(wait); live = true; const c = canvas.transferControlToOffscreen(); w.postMessage({ canvas:c, env:env() }, [c]); begin({ set:m => w.postMessage({ set:m }), size:(a,b) => w.postMessage({ size:[a,b] }) }); }
    else if (e.data === 'up') up();
    else if (e.data === 'dead') { w.terminate(); out = null; const c = canvas.cloneNode(); canvas.replaceWith(c); canvas = c; here(); } // تعطّل بعد ما استلم اللوحة: لوحة جديدة
  };
};
// أول إشي الفيديو والكلام. المشهد بينزل لما الصفحة ترتاح، أو أول ما الزبون يبلّش ينزل
let begun = false; const go = () => { if (begun) return; begun = true; removeEventListener('scroll', go); load(); };
addEventListener('scroll', go, { passive:true });
const idle = () => (window.requestIdleCallback || (f => setTimeout(f, 300)))(go, { timeout:1500 });
document.readyState === 'complete' ? idle() : addEventListener('load', idle);
