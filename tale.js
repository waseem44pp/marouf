// حكاية معروف بالتمرير: خط ذهبي واحد ما بينقطع، وحبة قهوة ماشية عليه، بيرسم كل محطة وبيخلص بخريطة الأردن.
// كل مشهد مرسوم بصندوق 420 × 300 والأرض عند 250. بالعربي المشاهد بتمشي لليسار وبتنقلب (إلا الكرة الأرضية والخريطة).
{
const $ = id => document.getElementById(id), box = $('story'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (x,a=0,b=1) => Math.min(b, Math.max(a, x)), smooth = (a,b,x) => { x = clamp((x-a)/(b-a)); return x*x*(3-2*x); };
const M = window.MAP, count = M.branches.length;
// الأب بالحطة والثوب، والابن: ولد وبعدين شب. رسمات رمزية، مش وجوه حقيقية.
const father = (x,arm='') => { const L = (a,b) => `L${x+a} ${b} `, C = (...v) => 'C' + v.map((n,i) => i%2 ? n : x+n).join(' ') + ' '; return L(-38,250)+L(-31,148)+C(-30,130,-25,125,-20,122)+C(-25,108,-25,96,-21,87)+L(-12,87)+C(-13,114,13,114,12,87)+L(21,87)+L(21,80)+L(-21,80)+C(-19,60,19,60,21,80)+L(21,87)+C(25,96,25,108,20,122)+L(0,144)+L(-20,122)+L(0,144)+L(20,122)+C(25,125,30,130,31,148)+arm+L(38,250); };
const lad = (x,h,arm='') => { const k = h/184, L = (a,b) => `L${x+a*k} ${250-(250-b)*k} `, C = (...v) => 'C' + v.map((n,i) => i%2 ? 250-(250-n)*k : x+n*k).join(' ') + ' '; return L(-24,250)+L(-24,192)+L(-30,192)+L(-31,146)+arm+L(-31,146)+C(-30,128,-18,124,-7,121)+L(-7,110)+C(-26,104,-26,66,0,66)+C(26,66,26,104,7,110)+L(7,121)+L(0,134)+L(-7,121)+L(0,134)+L(7,121)+C(18,124,30,128,31,146)+L(30,192)+L(24,192)+L(24,250)+L(4,250)+L(4,196)+L(-4,196)+L(-4,250)+L(4,250); };
const CH = [
  { y:1978, z:1.22, t:'الشيخ محمود فتح محل صغير', p:'بقلب عمّان، على الأمانة وثقة الناس.',
    d:'L115 250 L115 122 L97 122 L123 84 L297 84 L323 122 C323 146 278 146 278 122 C278 146 233 146 233 122 C233 146 187 146 187 122 C187 146 142 146 142 122 C142 146 97 146 97 122 L115 122 L115 250 L137 250 L137 164 L183 164 L183 250 L201 250 L201 218 L287 218 L287 160 L201 160 L201 218 L201 250 L305 250 L305 122 L305 250 L420 250',
    glow:[[202,161,84,56],[138,165,44,84]] },
  { w:'وابنه جنبه', z:1.22, t:'إسماعيل كبر بنفس المحل', p:'وتعلّم من أبوه الشغل، وكيف يتعامل مع الناس.',
    d:`${father(128,'L164 186 L158 194 L161 172 ')}${lad(206,104,'L161 190 ')}L268 250 L268 192 L262 192 L262 182 L354 182 L354 192 L268 192 L284 192 L284 182 L280 182 L280 146 L286 138 L306 138 L312 146 L312 182 L322 182 L322 154 L327 148 L341 148 L346 154 L346 182 L354 182 L354 192 L348 192 L348 250 L420 250`,
    glow:[[281,150,30,31],[323,158,22,23],[269,193,78,56]] },
  { y:1997, img:'tale-beans', t:'وإسماعيل تعلّق بالبن', p:'صار يدرس أنواعه، ويجرّب التحميص والتحضير.',
    d:`${lad(100,184)}L186 250 L186 196 L172 196 L172 186 L200 186 C190 184 184 172 184 160 L224 160 C224 172 218 184 208 186 L200 186 L250 186 C240 184 234 172 234 160 L274 160 C274 172 268 184 258 186 L250 186 L300 186 C290 184 284 172 284 160 L324 160 C324 172 318 184 308 186 L346 186 L346 196 L186 196 L332 196 L332 250 L420 250`,
    glow:[[186,163,36,10],[236,163,36,10],[286,163,36,10]], smoke:[[204,150],[254,150],[304,150]] },
  { w:'من إيد لإيد', z:1.22, t:'الأب بدا، والابن كمّل', p:'نصيحة الأب: ابنِ شغلك على الأمانة، وأتقن اللي بتقدمه، لأنه الثقة هي الإرث اللي بيضل.',
    d:`${father(118,'L156 176 L196 164 L190 164 C186 150 184 140 184 132 L236 132 C236 140 234 150 230 164 L190 164 L224 164 L264 176 L230 164 L196 164 L156 176 L150 170 ')}L278 250 ${lad(302,184,'L264 176 ')}L420 250`,
    halo:[210,146], smoke:[[210,122]], glow:[[187,136,46,24]] },
  { y:2018, img:'hx-factory', t:'وصار للحكاية اسم: بن معروف', p:'تأسست الشركة، ومعها مصنعها.',
    d:'L60 250 L60 156 L112 120 L112 156 L164 120 L164 156 L216 120 L216 156 L240 156 L246 52 L276 52 L282 156 L330 156 L330 250 L300 250 L300 190 L262 190 L262 250 L230 250 L230 214 L92 214 L92 184 L230 184 L230 214 L230 250 L420 250',
    glow:[[93,185,136,28],[263,191,36,58]], smoke:[[261,46]] },
  { y:2019, img:'hx-branch', t:'أول فرع، على طريق المطار', p:'من هون بلّشت الفروع.',
    d:'L96 250 L96 136 L58 136 L58 92 L168 92 L192 114 L168 136 L96 136 L96 250 L200 250 C262 248 286 196 300 152 L270 158 L262 146 L304 128 L314 82 C318 66 334 66 338 82 L344 114 L388 110 L390 124 L350 138 L354 160 L340 162 L326 144 C318 200 330 250 372 250 L420 250',
    glow:[[62,96,102,36]] },
  { y:2020, img:'hx-cafe', t:'والقصة صارت كوفي هاوس', p:'أول معروف كافيه، ومعه القعدة.',
    d:'L52 250 L52 182 L40 182 L40 108 L268 108 L268 182 L40 182 L52 182 L52 250 L84 250 L84 202 L130 202 L130 250 L148 250 L148 202 L250 202 L250 250 L256 250 L256 182 L256 250 L334 250 L334 164 L290 184 C300 142 368 142 378 184 L334 164 L334 218 L310 218 L358 218 L334 218 L334 250 L420 250',
    glow:[[56,122,196,44],[149,203,100,46],[85,203,44,46]], beams:[[110,108],[200,108]] },
  { y:2021, img:'hx-kitchen', t:'وفتحنا مطبخنا', p:'معجنات وسلطات وسندويشات، من مطبخنا الخاص.',
    d:'L148 250 L148 184 C86 188 84 108 142 112 C146 58 236 48 252 98 C312 84 326 172 266 184 L266 250 L148 250 L148 222 L266 222 L266 184 L148 184 L148 250 L420 250', glow:[[150,224,114,24]] },
  { y:2022, img:'academy/2', t:'وأكاديمية للباريستا', p:'لأنه ورا كل كاسة إيد بتعرف شغلها.',
    d:'L140 250 L122 150 L286 150 L268 250 L140 250 L134 214 L274 214 L281 178 L128 178 L122 150 L204 150 L204 128 L88 92 L204 56 L320 92 L204 128 L132 106 L132 150 L276 150 L276 106 L320 92 L320 142 L312 158 L328 158 L320 142 L320 92 L276 106 L276 150 L286 150 L268 250 L420 250', glow:[[130,180,150,32]] },
  { y:2023, img:'hx-export', keep:1, t:'وطلعنا برا الأردن', p:'هونغ كونغ والعراق وأمريكا.',
    d:'L210 250 C156 250 112 206 112 150 C112 94 156 50 210 50 C264 50 308 94 308 150 C308 206 264 250 210 250 C160 210 160 90 210 50 C260 90 260 210 210 250 C264 250 308 206 308 150 C270 172 150 172 112 150 C112 184 130 214 156 232 C190 218 230 218 264 232 C290 214 308 184 308 150 C308 116 290 86 264 68 C230 82 190 82 156 68 C130 86 112 116 112 150 C112 206 156 250 210 250 L420 250',
    hop:[[238,128],[70,96],[352,112],[258,116]] },
  { y:2024, img:'tale-caps', t:'وكبسولات وشوكولاتة', p:'خط الكبسولات، ومعه معروف شوكولاتة.',
    d:'L90 250 L78 170 L70 170 L70 158 L190 158 L190 170 L78 170 L182 170 L170 250 L90 250 L84 210 L176 210 L170 250 L238 250 L238 110 L338 110 L338 250 L238 250 L238 203 L338 203 L338 156 L238 156 L238 110 L288 110 L288 250 L338 250 L420 250',
    glow:[[86,212,88,34],[241,113,44,40],[291,159,44,41],[241,206,44,41]] },
  { y:2025, img:'hx-special', t:'وقهوة مختصة', p:'أول كافيه لمعروف للقهوة المختصة.',
    d:'L146 250 L128 196 C124 170 296 170 292 196 L274 250 L146 250 L136 220 L284 220 L292 196 C294 176 250 172 234 172 L234 150 L290 62 L130 62 L186 150 L186 172 L234 172 L234 150 L186 150 L160 62 L200 150 L210 62 L220 150 L260 62 L290 62 C330 62 330 116 262 108 L234 150 L234 172 C280 174 296 184 292 196 L274 250 L420 250', drip:[210,176], glow:[[138,222,144,26]] },
  { y:2026, w:'واليوم', z:1, keep:1, t:'بلّشها الأب، وكمّلها الابن', p:`${count} فرع بالأردن، و${MENU.reduce((n,h) => n+h.secs.reduce((a,s) => a+s.items.length,0),0)} صنف.`, map:1 },
];
$('tlist').innerHTML = CH.map((c,i) => `<div class="tch" data-c="${i}"><h2>${c.t}</h2><p>${c.p}</p>${c.map ? '<div class="row"><a class="btn gold" href="#branches">أقرب فرع إلك</a><a class="btn line" href="#menu">شوف المنيو</a></div>' : ''}</div>`).join('');
const read = document.createElement('i'); read.className = 'read'; read.setAttribute('aria-hidden','true'); document.body.append(read);
let rq = 0, tall = 1; const reading = () => { rq = 0; read.style.transform = `scaleX(${clamp(scrollY/tall)})`; };
new ResizeObserver(() => { tall = Math.max(1, document.documentElement.scrollHeight-innerHeight); }).observe(document.body); // الطول بينقاس بس لما يتغير
addEventListener('scroll', () => { if (!rq) rq = requestAnimationFrame(reading); }, { passive:true });
if (calm) { box.classList.add('plain'); document.querySelectorAll('.tch').forEach((e,i) => { const h = e.querySelector('h2'); h.insertAdjacentHTML('beforebegin', `<b class="gy" style="font:700 44px/1 var(--la);color:var(--gold)">${CH[i].w || CH[i].y}</b>`); }); }
else {
$('tbg').innerHTML = CH.map(c => c.img ? `<img data-src="img/${c.img}.webp" alt="" decoding="async">` : '').join('');
$('tdots').innerHTML = CH.map((c,i) => `<button data-c="${i}">${c.map ? 'اليوم' : c.w || c.y}</button>`).join('');
const S = 420, DIR = document.dir === 'rtl' ? -1 : 1, flip = c => DIR < 0 && !c.keep;
// بناء الخط: نقاط جاهزة مرة وحدة
const P = [], ends = [], pins = [];
// بنقيس الخط بالحساب، مش بـ getPointAtLength: هاي كانت تجمّد التلفون الضعيف 7 ثواني أول ما يفتح الموقع
const walk = (d,step,fn) => {
  const Q = [], t = d.match(/[MLlCz]|-?[\d.]+/g); let x = 0, y = 0, c = 'M', i = 0, sx = 0, sy = 0; const num = () => +t[i++], add = (a,b) => { x = a; y = b; Q.push([a,b]); };
  while (i < t.length) {
    if (/[A-Za-z]/.test(t[i])) { c = t[i++]; if (c === 'z') { add(sx,sy); continue; } }
    if (c === 'M') { add(num(),num()); sx = x; sy = y; c = 'L'; } else if (c === 'L') add(num(),num()); else if (c === 'l') add(x+num(), y+num());
    else { const x0 = x, y0 = y, a = num(), b = num(), e = num(), f = num(), g = num(), h = num(); for (let k=1;k<=32;k++) { const u = k/32, v = 1-u; add(v*v*v*x0+3*v*v*u*a+3*v*u*u*e+u*u*u*g, v*v*v*y0+3*v*v*u*b+3*v*u*u*f+u*u*u*h); } }
  }
  const S = [0]; for (let k=1;k<Q.length;k++) S.push(S[k-1]+Math.hypot(Q[k][0]-Q[k-1][0], Q[k][1]-Q[k-1][1]));
  const L = S[S.length-1], n = Math.max(2, Math.ceil(L/step)); let j = 1;
  for (let k=0;k<=n;k++) { const at = L*k/n; while (j < S.length-1 && S[j] < at) j++; const u = S[j] > S[j-1] ? (at-S[j-1])/(S[j]-S[j-1]) : 0; fn(Q[j-1][0]+(Q[j][0]-Q[j-1][0])*u, Q[j-1][1]+(Q[j][1]-Q[j-1][1])*u); }
};
for (let j=0;j<=40;j++) P.push([(j*20-800)*DIR,250]); ends.push(P.length-1); // الأرض قبل أول محل
CH.forEach((c,i) => {
  const o = i*S*DIR, X = x => DIR > 0 ? o+x : flip(c) ? o-x : o-S+x;
  if (!c.map) walk(`M${DIR < 0 && c.keep ? 420 : 0} 250 ${DIR < 0 && c.keep ? c.d.replace('L210 250','L210 250').replace('L420 250','L0 250') : c.d}`, 2.5, (x,y) => P.push([X(x),y]));
  else { // خريطة الأردن: الحدود الحقيقية من نفس بيانات صفحة الفروع
    const B = []; walk(M.border, 260, (x,y) => B.push([x,y])); const xs = B.map(p=>p[0]), ys = B.map(p=>p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs)-x0, h = Math.max(...ys)-y0, k = Math.min(300/w,205/h), ax = 210-w*k/2, ay = 250-h*k;
    const F = (x,y) => [X(ax+(x-x0)*k), ay+(y-y0)*k]; const R = B.map(p => F(...p)); let s = 0; R.forEach((p,j) => { if (p[1] > R[s][1]) s = j; }); // الخط بيوصل من الأرض لأوطى نقطة بالحدود
    const a = P[P.length-1], b = R[s]; for (let j=1;j<=60;j++) P.push([a[0]+(b[0]-a[0])*j/60, 250]); for (let j=0;j<=R.length;j++) P.push(R[(s+j)%R.length]);
    M.branches.forEach(b => pins.push(F((b[3]-M.lng0)*M.K*M.U, (M.lat0-b[2])*M.U)));
  }
  ends.push(P.length-1);
});
// نقاط الخطوط المستقيمة ما بتلزم للرسم (بتلزم لمشي الحبة بس)
const bend = P.map((p,i) => { const a = P[i-1], b = P[i+1]; return !a || !b || Math.abs((p[0]-a[0])*(b[1]-p[1])-(p[1]-a[1])*(b[0]-p[0])) > .02 || (p[0]-a[0])*(b[0]-p[0])+(p[1]-a[1])*(b[1]-p[1]) <= 0; }); // ولما الخط يرجع لورا كمان
const cv = $('thread'), g = cv.getContext('2d'), texts = [...document.querySelectorAll('.tch')], pics = [...$('tbg').children], dots = [...$('tdots').children], year = $('tyear');
let W=0, H=0, k=1, k0=1, thin=1, slow=0, was=0, gy=0, on=false, live=-1, q=0, lastP=-9, shownY='';
const size = () => { W = cv.clientWidth; H = cv.parentNode.clientHeight; const r = Math.min(devicePixelRatio||1, 2)*thin, T = H-cv.clientHeight; cv.width = W*r; cv.height = (H-T)*r; g.setTransform(r,0,0,r,0,-T*r); /* بالتلفون اللوحة تحت الكلام بس */ const phone = W < 821; gy = phone ? H-122 : H-96; k0 = phone ? Math.min(W/400, (gy-H*.585)/205) : Math.min(H*.5/270, W/900); lastP = -9; };
const when = i => { while (!CH[i].y) i--; return CH[i].y; }; // محطة بدون سنة بتضل على سنة اللي قبلها
const N = CH.length, where = () => { const r = box.getBoundingClientRect(); return clamp(-r.top/(r.height-innerHeight))*(N-.45)-.55; };
const go = i => scrollTo({ top:box.getBoundingClientRect().top+scrollY+(i+.62)/(N-.45)*(box.offsetHeight-innerHeight), behavior:'smooth' });
$('tdots').onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.c); };
const bean = (x,y,a,s) => { g.save(); g.translate(x,y); g.rotate(a); g.fillStyle = '#5b3016'; g.beginPath(); g.ellipse(0,0,s,s*.72,0,0,7); g.fill(); g.strokeStyle = '#e8c987'; g.lineWidth = 1.6; g.stroke(); g.beginPath(); g.moveTo(-s*.86,0); g.bezierCurveTo(-s*.3,-s*.42,s*.3,s*.42,s*.86,0); g.stroke(); g.restore(); };
let sp = -.55;
const frame = now => {
  q = on ? requestAnimationFrame(frame) : 0; const goal = where(); sp += (goal-sp)*.16; if (Math.abs(goal-sp) < .0006) sp = goal;
  const p = sp, busy = p !== lastP; if (!busy && now-frame.t < 66) return; if (busy) { slow = clamp(slow+(now-was > 30 && now-was < 200 ? 1 : -1),0,14); if (slow > 12 && thin > .6) { thin *= .8; slow = 0; size(); } } was = now; frame.t = now; lastP = p; // واقف: 15 لقطة بالثانية للدخان بس
  const c = clamp(Math.round(p+.02),0,N-1), f = Math.floor(p+.6), part = clamp((p+.6-f)/(f === N-1 ? .5 : .78)), tipI = f < 0 ? ends[0] : f >= N ? P.length-1 : Math.round(ends[f]+(ends[f+1]-ends[f])*(part < .5 ? 2*part*part : 1-(-2*part+2)**2/2));
  const zi = clamp(Math.floor(p),0,N-2), zu = smooth(.2,.8,p-zi); k = k0*((CH[zi].z||1)+((CH[zi+1].z||1)-(CH[zi].z||1))*zu);
  const cam = (() => { const i = Math.floor(p+.6), u = smooth(0,.62,p+.6-i); return clamp(i-1+u,0,N-1); })()*S*DIR + S/2*DIR, tx = W/2-cam*k+(W > 820 ? DIR*W*.17 : 0), ty = gy-250*k, X = x => x*k+tx, Y = y => y*k+ty;
  if (c !== live) { live = c; box.classList.toggle('solo', !CH[c].img); texts.forEach((e,i) => { e.classList.toggle('on', i===c); e.classList.toggle('past', i<c); }); let j = 0; CH.forEach((h,i) => { if (h.img) { const im = pics[j++]; im.classList.toggle('on', i===c); if (Math.abs(i-c) < 2 && !im.src) im.src = im.dataset.src; } }); dots.forEach((b,i) => i===c ? b.setAttribute('aria-current','true') : b.removeAttribute('aria-current')); }
  const a = clamp(Math.floor(p),0,N-2), ya = when(a), yy = CH[c].w || String(Math.round(ya+(when(a+1)-ya)*smooth(.28,.72,p-a))); if (yy !== shownY) { shownY = yy; year.textContent = T(yy); year.classList.toggle('word', !!CH[c].w); }
  g.clearRect(0,0,W,H);
  // نور الشبابيك، بيضوّي بس يخلص الرسم
  CH.forEach((h,i) => { const lit = smooth(ends[i+1]-(ends[i+1]-ends[i])*.16, ends[i+1], tipI); if (lit <= 0 || Math.abs(i-p) > 1.6) return; const o = i*S*DIR, bx = (x,w) => DIR > 0 ? o+x : flip(h) ? o-x-w : o-S+x;
    if (h.glow) h.glow.forEach(([x,y,w,hh]) => { g.fillStyle = `rgba(232,201,135,${.3*lit})`; g.fillRect(X(bx(x,w)),Y(y),w*k,hh*k); });
    if (h.beams) h.beams.forEach(([x,y],n) => { const s = Math.sin(now/1500+n*2)*22; g.fillStyle = `rgba(247,227,180,${.1*lit})`; g.beginPath(); g.moveTo(X(bx(x,0))-2,Y(y)); g.lineTo(X(bx(x,0))+(s-16)*k,Y(y-120)); g.lineTo(X(bx(x,0))+(s+16)*k,Y(y-120)); g.fill(); });
    if (h.halo) { const R = (64+Math.sin(now/700)*5)*k, hx = X(bx(h.halo[0],0)), hy = Y(h.halo[1]), gr = g.createRadialGradient(hx,hy,0,hx,hy,R); gr.addColorStop(0,`rgba(247,210,140,${.5*lit})`); gr.addColorStop(1,'rgba(199,160,91,0)'); g.fillStyle = gr; g.fillRect(hx-R,hy-R,R*2,R*2); }
    if (h.smoke) for (const m of h.smoke) for (let n=0;n<4;n++) { const u = (now/3600+n/4)%1; g.fillStyle = `rgba(216,208,196,${.2*lit*Math.sin(u*Math.PI)})`; g.beginPath(); g.arc(X(bx(m[0],0))+Math.sin(u*5+n)*7*k-DIR*u*18*k, Y(m[1]-u*52), (4+u*11)*k, 0, 7); g.fill(); }
    if (h.drip) { const u = (now/900)%1; g.fillStyle = `rgba(199,160,91,${lit})`; g.beginPath(); g.arc(X(bx(h.drip[0],0)),Y(h.drip[1]+u*u*40),2.4*k,0,7); g.fill(); }
    if (h.hop) { const [s0,...to] = h.hop, sx = X(bx(s0[0],0)), sy = Y(s0[1]); to.forEach(([x,y],n) => { const ex = X(bx(x,0)), ey = Y(y), u = clamp(lit*1.6-n*.25); g.strokeStyle = '#f7e3b4'; g.lineWidth = 1.6; g.beginPath(); for (let v=0;v<=u+.001;v+=.05) { const mx = sx+(ex-sx)*v, my = sy+(ey-sy)*v-Math.sin(v*Math.PI)*42*k; v ? g.lineTo(mx,my) : g.moveTo(mx,my); } g.stroke(); if (u >= 1) { g.fillStyle = '#f7e3b4'; g.beginPath(); g.arc(ex,ey,4.5,0,7); g.fill(); } }); g.fillStyle = '#fff'; g.beginPath(); g.arc(sx,sy,4.5,0,7); g.fill(); } });
  // الخط نفسه: بنرسم الجزء اللي على الشاشة بس
  g.lineJoin = g.lineCap = 'round'; g.beginPath(); let pen = false; for (let i=ends[Math.max(0,f-(W > 820 ? 3 : 2))];i<=tipI;i++) { if (!bend[i] && i < tipI) continue; const x = X(P[i][0]), y = Y(P[i][1]); pen ? g.lineTo(x,y) : g.moveTo(x,y); pen = true; }
  g.strokeStyle = 'rgba(199,160,91,.2)'; g.lineWidth = 9; g.stroke(); g.strokeStyle = '#d9b36c'; g.lineWidth = 2.6; g.stroke();
  const lit = clamp((tipI-ends[N-1])/(ends[N]-ends[N-1])*1.15-.15)*pins.length; for (let i=0;i<lit;i++) { const x = X(pins[i][0]), y = Y(pins[i][1]); g.fillStyle = 'rgba(247,227,180,.22)'; g.beginPath(); g.arc(x,y,7,0,7); g.fill(); g.fillStyle = '#f7e3b4'; g.beginPath(); g.arc(x,y,2.3,0,7); g.fill(); }
  if (W > 820) { const l = g.createLinearGradient(DIR < 0 ? W*.52 : W*.48, 0, DIR < 0 ? W*.64 : W*.36, 0); l.addColorStop(0,'rgba(0,0,0,0)'); l.addColorStop(1,'#000'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = l; g.fillRect(0,0,W,H); g.globalCompositeOperation = 'source-over'; } // المشهد اللي راح بيذوب، عشان ما ييجي تحت الكلام
  const tip = P[tipI]; bean(X(tip[0]), Y(tip[1])-6, tipI*.055*DIR, W < 821 ? 11 : 14);
};
frame.t = 0;
new ResizeObserver(size).observe(cv); size();
new IntersectionObserver(e => { on = e[0].isIntersecting; if (on && !q) { sp = where(); q = requestAnimationFrame(frame); } }, { rootMargin:'200px' }).observe(box);
}
}
