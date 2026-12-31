// لما الزبون يفتح صفحة الفروع: بنطلب إذن موقعه، وبنقترح أقرب فرع. الموقع الجغرافي بيضل على جهازه وما بينبعت لأي مكان.
{
const box = document.getElementById('nearby'), $ = s => box.querySelector(s);
const save = v => { try { sessionStorage.setItem('nearby', v); } catch {} }, saved = () => { try { return sessionStorage.getItem('nearby'); } catch { return null; } };
const dist = d => d < 1 ? `${Math.max(50, Math.round(d*20)*50)} متر` : `${d.toFixed(1)} كم`;
const hide = () => { box.hidden = true; save('later'); };
const put = (title, text, buttons) => { $('h2').textContent = title; $('p').textContent = text; $('.row').innerHTML = buttons; box.hidden = false; };
const ask = () => put('وين أقرب فرع إلك؟', 'اسمح للموقع يعرف مكانك، وبنقترح عليك أقرب فرع. مكانك بيضل على جهازك.', '<button class="btn gold" data-go>اسمح بالموقع</button><button class="btn line" data-no>مش هلأ</button>');
const fail = e => put('ما قدرنا نحدد مكانك', e && e.code === 1 ? 'الإذن مسكّر من المتصفح أو التلفون. افتحه من إعدادات الموقع وجرّب كمان مرة.' : 'تأكد إن خدمة الموقع شغّالة بتلفونك وجرّب كمان مرة.', '<button class="btn gold" data-go>جرّب كمان مرة</button><a class="btn line" href="#branches" data-no>شوف كل الفروع</a>');
const found = () => {
  const b = window.NEAR()[0];
  const r = window.NEARKSA();
  if (r.d < 150) return put(`أقرب فرع إلك: ${r.n}`, `الرياض، على بعد ${dist(r.d)} تقريبًا.`, `<a class="btn gold" target="_blank" rel="noopener" href="${r.go}">الاتجاهات</a><a class="btn line" href="#branches" data-ksa data-no>فروع الرياض</a>`);
  if (b.d > 150) return put('شكلك بعيد عن فروعنا', 'شوف كل الفروع على الخريطة، ومعها فروعنا برا الأردن.', '<a class="btn gold" href="#branches" data-no>كل الفروع</a>');
  put(`أقرب فرع إلك: ${b.n}`, `${b.type}، على بعد ${dist(b.d)} تقريبًا.`, `<a class="btn gold" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}">الاتجاهات</a><a class="btn line" href="#menu" data-no>شوف المنيو</a>`);
};
const locate = () => {
  $('p').textContent = 'بندوّر على أقرب فرع...'; $('.row').innerHTML = ''; box.hidden = false;
  if (!navigator.geolocation) return fail();
  navigator.geolocation.getCurrentPosition(p => { window.setHere(p.coords.latitude, p.coords.longitude); found(); }, fail, { timeout:12000, maximumAge:300000 });
};
box.addEventListener('click', e => { if (e.target.closest('[data-go]')) locate(); else if (e.target.closest('[data-no],.x')) hide(); });
document.getElementById('near').onclick = () => { $('h2').textContent = 'وين أقرب فرع إلك؟'; locate(); };
window.distText = dist;
// ولا مسج أول ما يفتح الموقع. بيطلع بس لما الزبون يفوت على «الفروع» (site.js بيبعث 'visit').
addEventListener('visit', async () => {
  if (self !== top || window.NEAR()) return; // داخل claude.ai الموقع الجغرافي ممنوع، وإذا عرفنا مكانه خلص
  let state = 'prompt'; try { state = (await navigator.permissions.query({ name:'geolocation' })).state; } catch {}
  if (state === 'granted') return locate();
  if (saved() !== 'later') setTimeout(() => { if (document.getElementById('branches').open && box.hidden) ask(); }, 600);
});
}
