// بيطبّق تعديلات لوحة التحكم (admin.html) على المنيو والفروع قبل ما الموقع ينرسم.
// التعديلات بملف live.js بالمستودع العام بس (مش بهالمجلد)، واللوحة بتكتبه:
//   p    أسعار      {"3-0":[السعر، الكبير أو 0، قبل الخصم أو 0]}
//   t    كلام وصور  {"3-0":{ar,en,d,den,ph}}   ph = رقم صورة جديدة بـ img/live/
//   off  أصناف مخفية ["3-1"]    nt أصناف انشال عنها العرض ["3-2"]
//   add  أصناف جديدة [{id:"n-...",s:القسم,ar,en,p,p2,d,den}]
//   br   فروع       {off:["الاسم@العرض,الطول"], h:{"الاسم@العرض,الطول":"7-1"}, add:[{n,en,k,lat,lng,h}]}
//   news إعلان      {ar,en,to:"2027-02-01"}    mail إيميلات الطلبات {all,biz,jobs}
{
let L = window.LIVE || {};
if (new URLSearchParams(location.search).has('draft')) { try { L = JSON.parse(localStorage.getItem('marouf-draft')) || L; } catch {} }
window.LIVE = L; window.LIVETR = {};
const txt = s => String(s ?? '').replace(/[<>"&`]/g, '').trim(), num = x => Number.isFinite(x) && x > 0 && x < 1000;
const off = new Set(L.off || []), nt = new Set(L.nt || []), P = L.p || {}, X = L.t || {};
const tr = (ar, en) => { if (txt(ar) && txt(en)) LIVETR[txt(ar)] = txt(en); };
(L.add || []).slice().reverse().forEach(a => {
  const s = MENU.flatMap(h => h.secs).find(s => s.id === a.s); if (!s || !num(a.p) || !/^n-[a-z0-9]+$/.test(a.id)) return;
  s.items.unshift([a.id, txt(a.ar), txt(a.en) || txt(a.ar), a.p, 0, txt(a.d), 'c7a05b', '', ...(num(a.p2) ? [[[1,a.p],[2,a.p2]]] : [])]); tr(a.d, a.den);
});
MENU.forEach(h => { h.secs.forEach(s => {
  s.items = s.items.filter(i => !off.has(i[0]));
  s.items.forEach(i => {
    const p = P[i[0]], x = X[i[0]];
    if (p && num(p[0])) { i[3] = p[0]; i[4] = num(p[2]) && p[2] > p[0] ? p[2] : 0; while (i.length < 8) i.push(''); i.length = 8; if (num(p[1])) i[8] = [[1,p[0]],[2,p[1]]]; }
    if (x) { if (txt(x.ar)) i[1] = txt(x.ar); if (txt(x.en)) i[2] = txt(x.en); if (x.d != null) { i[5] = txt(x.d); tr(x.d, x.den); } }
    if (nt.has(i[0])) i[7] = '';
  });
}); h.secs = h.secs.filter(s => s.items.length); });
const B = L.br || {}, was = MAP.branches.length, at = n => MAP.branches.findIndex(b => `${b[0]}@${b[2]},${b[3]}` === n), okH = v => /^(\d{1,2}(\.5)?-\d{1,2}(\.5)?(;5:\d{1,2}(\.5)?-\d{1,2}(\.5)?)?(;x[0-6])?)?$/.test(v);
Object.entries(B.h || {}).forEach(([n,v]) => { const i = at(n); if (i >= 0 && okH(v)) MAP.hours[i] = v; });
(B.off || []).forEach(n => { const i = at(n); if (i >= 0) { MAP.branches.splice(i,1); MAP.hours.splice(i,1); } });
(B.add || []).forEach(b => { if (!(Math.abs(b.lat-31.3) < 2.2 && Math.abs(b.lng-37) < 2.4) || !txt(b.n)) return; MAP.branches.push([txt(b.n), String(b.k).replace(/[^cbks]/g,'') || 'c', b.lat, b.lng]); MAP.hours.push(okH(b.h || '') ? b.h || '' : ''); tr(b.n, b.en); });
// العدد المكتوب بالصفحة. بالإنجليزي en.js بيترجم الجملة بالعدد الجديد
if (MAP.branches.length !== was) document.querySelectorAll('#visit h2, #brt').forEach(e => { e.textContent = e.textContent.replace(String(was), MAP.branches.length); });
const N = L.news, today = new Date().toLocaleDateString('en-CA', { timeZone:'Asia/Amman' });
if (N && txt(N.ar) && (!N.to || N.to >= today)) { const d = document.createElement('p'); d.className = 'news'; d.setAttribute('data-ar',''); d.textContent = document.documentElement.lang === 'en' && N.en ? N.en : N.ar; document.querySelector('.hero')?.append(d); }
}
