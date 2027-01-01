// «اكبر مع معروف»: صفحة كاملة للامتياز والتوزيع وطلبات المحلات والهدايا والتوظيف. بتفتح من أي زر عليه data-work.
{
const page = document.getElementById('biz'), tabs = [...document.querySelectorAll('#bizc button')], parts = [...page.querySelectorAll(':scope > section')];
const show = n => { tabs.forEach((b,i) => b.setAttribute('aria-pressed', i === n)); parts.forEach((p,i) => { p.hidden = i !== n; }); page.scrollTop = 0;
  const box = tabs[n].parentNode, r = tabs[n].getBoundingClientRect(), q = box.getBoundingClientRect(); box.scrollBy({ left:r.left+r.width/2-q.left-q.width/2, behavior:'smooth' }); };
tabs.forEach((b,i) => { b.onclick = () => show(i); });
document.addEventListener('click', e => { const a = e.target.closest('[data-work]'); if (!a) return; e.preventDefault(); page.showModal(); show(+a.dataset.work); try { history.pushState({ biz:1 }, ''); } catch {} });
document.getElementById('bizx').onclick = () => page.close();
page.addEventListener('close', () => { if (history.state && history.state.biz) history.back(); });
addEventListener('popstate', () => { if (page.open) page.close(); });
}
