// «اكبر مع معروف»: الامتياز والتوزيع وطلبات المحلات والهدايا والتوظيف والرسائل. بتفتح من أي زر عليه data-work، والنماذج مرسومة من FORMS.
{
// الإيميلات بتنحط من لوحة التحكم (LIVE.mail). إذا موجودة: الطلب بينبعت مباشرة عن طريق FormSubmit. إذا لأ: بيفتح مكتوب ببرنامج الإيميل.
// FormSubmit: أول طلب لأي إيميل جديد بيوصله رسالة تفعيل، ولازم صاحب الإيميل يكبسها مرة وحدة. طلب فيه ملف بينبعت كنموذج عادي وبيرجع لـ ?sent=1.
const TO = { franchise:'export@maroufcoffee.com', distribution:'export@maroufcoffee.com', all:'info@maroufcoffee.com' }, okMail = x => /^[^\s@/?#]+@[^\s@/?#]+\.[a-z]{2,}$/i.test(x || '');
const mailFor = f => { const m = LIVE.mail || {}, x = f === 'jobs' ? m.jobs : f === 'franchise' || f === 'distribution' ? m.biz : ''; return okMail(x) ? x : okMail(m.all) ? m.all : ''; };
const page = document.getElementById('biz'), tabs = [...document.querySelectorAll('#bizc button')], parts = [...page.querySelectorAll(':scope > section')];
// [المفتاح، السؤال، النوع، اختياري؟، الخيارات أو المثال]
const name = ['name','الاسم الكامل','text',0,'','name'], phone = ['phone','رقم التلفون','tel',0,'','tel'], mail = ['email','الإيميل','email',0,'','email'], firm = ['company','اسم الشركة','text',1,'','organization'];
const FORMS = {
  franchise: ['طلب امتياز', [name, phone, mail, ['country','البلد اللي بدك تفتح فيه','text'], ['city','المدينة أو المنطقة','text'], firm, ['field','شو شغلك هلأ؟','text'], ['about','احكيلنا عنك وعن خطتك','area']]],
  distribution: ['طلب توزيع', [name, phone, mail, ['country','البلد اللي بدك توزّع فيه','text'], ['company','اسم الشركة','text',0,'','organization'], ['cash','المبلغ المتوفر للاستثمار، بالدولار','pick',0,['300 ألف','500 ألف','700 ألف','مليون وأكثر']], ['about','احكيلنا عن شركتك وخبرتها','area']]],
  orders: ['طلب محل', [name, phone, mail, ['company','اسم المحل','text',0,'','organization'], ['type','نوع المحل','pick',0,['كافيه','مطعم','سوبرماركت','موزّع','متجر أونلاين','غير هيك']], ['city','المدينة أو المنطقة','text'], ['about','شو بدك تطلب، وقديش؟','area']]],
  gifts: ['هدايا شركات', [name, phone, mail, ['company','اسم الشركة','text',0,'','organization'], ['count','كم هدية تقريبًا؟','number'], ['date','لأي تاريخ؟','date',1], ['about','أي تفاصيل ثانية','area',1]]],
  jobs: ['طلب توظيف', [name, phone, mail, ['city','وين ساكن؟','text'], ['age','العمر','number'], ['gender','الجنس','pick',0,['ذكر','أنثى']], ['status','الحالة الاجتماعية','pick',0,['أعزب / عزباء','متزوج / متزوجة','غير هيك']], ['job','شو الوظيفة اللي بدك ياها؟','text'], ['about','خبرتك باختصار','area'], ['cv','السيرة الذاتية (PDF أو Word)','file']]],
  message: ['رسالة من الموقع', [name, ['phone','رقم التلفون','tel',1,'','tel'], mail, ['about','رسالتك','area']]],
};
const field = (f,[k,t,type,opt,list,auto]) => { const id = `f-${f}-${k}`, a = `id="${id}" name="${k}" ${opt ? '' : 'required'} aria-describedby="${id}-e"${auto ? ` autocomplete="${auto}"` : ''}`;
  return `<div class="fld${type === 'area' || type === 'file' ? ' full' : ''}"><label for="${id}">${t}${opt ? ' <small>اختياري</small>' : ''}</label>` + (type === 'area' ? `<textarea ${a} rows="4" maxlength="1200"></textarea>` : type === 'pick' ? `<select ${a}><option value="">اختار</option>${list.map(x => `<option>${x}</option>`).join('')}</select>`
    : `<input type="${type}" ${a}${type === 'tel' || type === 'email' ? ' dir="ltr"' : ''}${type === 'number' ? ' min="1" inputmode="numeric"' : ''}${type === 'file' ? ' accept=".pdf,.doc,.docx"' : ''}>`) + `<p class="ferr" id="${id}-e" role="alert"></p></div>`; };
const wrong = e => { const v = (e.value||'').trim(); if (!v) return e.required ? 'هاي الخانة لازمة.' : ''; if (e.type === 'email' && !/^\S+@\S+\.\S{2,}$/.test(v)) return 'اكتب الإيميل كامل، مثل name@mail.com'; if (e.type === 'tel' && v.replace(/\D/g,'').length < 8) return 'الرقم ناقص.'; if (e.type === 'number' && !(+v > 0)) return 'اكتب رقم أكبر من صفر.'; if (e.type === 'file' && e.files[0].size > 5e6) return 'الملف أكبر من 5 ميغابايت.'; return ''; };
const check = e => { const m = wrong(e); e.setAttribute('aria-invalid', !!m); document.getElementById(`${e.id}-e`).textContent = m; return !m; };
page.querySelectorAll('form').forEach(form => {
  const f = form.dataset.form, [title, all] = FORMS[f], SEND = mailFor(f), to = TO[f] || TO.all, list = all.filter(x => SEND || x[2] !== 'file'), cv = all.length > list.length;
  form.innerHTML = list.map(x => field(f,x)).join('') + `${cv ? '<p class="full fnote">لما يفتح الإيميل، أرفق سيرتك الذاتية قبل ما تبعثه.</p>' : ''}<button class="btn gold full">${SEND ? 'ابعث الطلب' : 'كمّل وابعث بالإيميل'}</button><p class="full fnote">معلوماتك بتروح لفريق معروف بس. <a href="privacy.html">سياسة الخصوصية</a></p>`;
  const done = document.createElement('div'); done.className = 'fdone'; done.hidden = true; done.tabIndex = -1; form.after(done);
  const boxes = () => [...form.querySelectorAll('input,select,textarea')];
  // الخطأ بيختفي وهو بيكتب، مش لما يكبس الزر: وإلا الزر بيتحرك من تحت الإصبع والكبسة بتضيع. وعند الخروج من الخانة بيطلع بعد لحظة.
  boxes().forEach(e => { e.addEventListener('input', () => { if (e.getAttribute('aria-invalid') === 'true' && !wrong(e)) check(e); }); e.addEventListener('change', () => setTimeout(() => { if (e.value && !form.hidden) check(e); }, 250)); });
  const finish = (h,p,text) => { done.innerHTML = `<h4>${h}</h4><p>${p}</p>${text ? `<bdi>${to}</bdi><div class="row"><button class="btn gold" data-copy>انسخ الطلب</button><button class="btn line" data-again>عدّل الطلب</button></div>` : ''}`; form.hidden = true; done.hidden = false; done.focus({ preventScroll:true }); done.scrollIntoView({ block:'center' });
    if (text) { done.querySelector('[data-copy]').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(text); b.textContent = 'انتسخ الطلب'; } catch { b.textContent = 'ما قدرنا ننسخه'; } }; done.querySelector('[data-again]').onclick = () => { done.hidden = true; form.hidden = false; }; } };
  form.addEventListener('submit', async e => {
    e.preventDefault(); const bad = boxes().filter(x => !check(x)); if (bad.length) { bad[0].focus(); return; }
    const who = form.elements.name.value.trim(), subject = `${title}: ${who}`, text = list.filter(x => x[2] !== 'file' && form.elements[x[0]].value.trim()).map(x => `${x[1]}: ${form.elements[x[0]].value.trim()}`).join('\n');
    if (!SEND) { location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`; finish('ضايل خطوة: ابعث الإيميل', 'فتحنا لك الإيميل والطلب مكتوب فيه. إذا ما فتح، انسخ الطلب وابعثه على:', `${subject}\n\n${text}`); return; }
    const b = form.querySelector('.btn'), file = form.querySelector('[type=file]'); form.querySelector('.fbad')?.remove(); b.disabled = true; b.textContent = 'عم نبعث...';
    if (file) { file.name = 'attachment'; const back = new URL(location.href); back.hash = ''; back.searchParams.set('sent','1'); form.action = `https://formsubmit.co/${SEND}`; form.method = 'POST'; form.enctype = 'multipart/form-data';
      Object.entries({ _subject:subject, _next:back.href, _template:'table' }).forEach(([k,v]) => { let x = form.querySelector(`[name="${k}"]`); if (!x) { x = document.createElement('input'); x.type = 'hidden'; x.name = k; form.append(x); } x.value = v; }); form.submit(); return; }
    try { const r = await fetch(`https://formsubmit.co/ajax/${SEND}`, { method:'POST', headers:{ 'Content-Type':'application/json', Accept:'application/json' }, body:JSON.stringify({ ...Object.fromEntries(list.filter(x => form.elements[x[0]].value.trim()).map(x => [x[1], form.elements[x[0]].value.trim()])), email:form.elements.email.value.trim(), _subject:subject, _template:'table' }) });
      const d = await r.json(); if (!r.ok || String(d.success) !== 'true') throw 0; form.reset(); finish('وصلنا طلبك', 'شكرًا إلك. فريق معروف بيراجعه وبيتواصل معك.'); }
    catch { b.insertAdjacentHTML('afterend','<p class="full ferr fbad" role="alert">ما انبعث الطلب. تأكد من النت وجرّب كمان مرة، أو احكي معنا على 079 079 1111.</p>'); }
    b.disabled = false; b.textContent = 'ابعث الطلب';
  });
});
// كتيّب الامتياز: صفحاته صور بتنسحب، والكبسة بتفتح الـPDF على نفس الصفحة. بيعملهم tools/booklet/make.py.
{ const l = EN ? 'en' : 'ar', pdf = `booklet/Marouf-Franchise-${l.toUpperCase()}.pdf`; document.getElementById('bookpdf').href = pdf;
  document.getElementById('book').innerHTML = Array.from({ length:16 }, (_,i) => `<a href="${pdf}#page=${i+1}" target="_blank" rel="noopener"><img src="booklet/${l}-${i+1}.webp" width="864" height="1080" loading="lazy" decoding="async" alt="${T('صفحة من الكتيّب')} ${i+1}"></a>`).join(''); }
const show = n => { tabs.forEach((b,i) => b.setAttribute('aria-pressed', i === n)); parts.forEach((p,i) => { p.hidden = i !== n; }); page.scrollTop = 0;
  const box = tabs[n].parentNode, r = tabs[n].getBoundingClientRect(), q = box.getBoundingClientRect(); box.scrollBy({ left:r.left+r.width/2-q.left-q.width/2, behavior:'smooth' }); };
tabs.forEach((b,i) => { b.onclick = () => show(i); });
document.addEventListener('click', e => { const a = e.target.closest('[data-work]'); if (!a) return; e.preventDefault(); page.showModal(); show(+a.dataset.work); try { history.pushState({ biz:1 }, ''); } catch {} });
document.getElementById('bizx').onclick = () => page.close();
// رجع من إرسال طلب التوظيف
if (new URLSearchParams(location.search).has('sent')) { const u = new URL(location.href); u.searchParams.delete('sent'); try { history.replaceState(null, '', u); } catch {} page.showModal(); show(4); const d = parts[4].querySelector('.fdone'); d.innerHTML = '<h4>وصلنا طلبك</h4><p>شكرًا إلك. فريق معروف بيراجعه وبيتواصل معك.</p>'; parts[4].querySelector('form').hidden = true; d.hidden = false; }
page.addEventListener('close', () => { if (history.state && history.state.biz) history.back(); });
addEventListener('popstate', () => { if (page.open) page.close(); });
}

// شاشة «كل خانات الموقع» (الثلاث خطوط فوق): موجة قهوة بتنزل وقدامها حافة ذهبية، والخانات بتطلع وراها. ولما يختار خانة، الصفحة بتوصل لمكانها
// وهي مغطّاية، وبعدها الموجة بترفع وبتكشفها. الأقسام الخمسة بتفتح قسمها بالمنيو مباشرة.
{
const nav = document.getElementById('nav'), $i = s => document.querySelectorAll(s), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const w1 = document.getElementById('wv1'), w2 = document.getElementById('wv2');
document.getElementById('navm').innerHTML = MENU.map(h => `<li><button data-menu="${h.id}"></button></li>`).join('') + '<li><a href="#mood"><svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM18.5 16l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg><b>شو نفسك؟</b></a></li>';
$i('#navm [data-menu]').forEach((b,i) => { const q = $i('#index .ih')[i]; b.innerHTML = q.querySelector('svg').outerHTML.replace('<path ','<path pathLength="1" ') + `<b>${MENU[i].ar}</b>`; });
// حافة الموجة: a وb طول الطرفين، وجهة الزر دايمًا سابقة عند النزول
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x < .5 ? 4*x*x*x : 1-Math.pow(-2*x+2,3)/2;
const edge = (path,t,sway) => { const lead = ease(t*1.28)*126, lag = ease(t*1.28-.28)*126, l = SG > 0 ? lead : lag, r = SG > 0 ? lag : lead, s = Math.sin(t*Math.PI)*sway; // بالعربي الزر عاليسار
  path.setAttribute('d', `M0 -2H100V${r.toFixed(2)}C78 ${(r+s).toFixed(2)} 64 ${((l+r)/2-s*.9).toFixed(2)} 48 ${((l+r)/2).toFixed(2)}S20 ${(l+s).toFixed(2)} 0 ${l.toFixed(2)}Z`); };
let run = 0, busy = false;
const wave = (from,to,ms) => new Promise(done => { const me = ++run, t0 = performance.now(); const step = now => { if (me !== run) return done(false); const k = Math.min(1,(now-t0)/ms), t = from+(to-from)*k; edge(w1, t*1.12, 15); edge(w2, t*1.12-.12, 15); k < 1 ? requestAnimationFrame(step) : done(true); }; requestAnimationFrame(step); });
const openNav = async () => { if (nav.open) return; busy = false; nav.classList.remove('full','off'); nav.style.setProperty('--by', `${document.getElementById('navo').getBoundingClientRect().top}px`); nav.showModal(); nav.scrollTop = 0; try { history.pushState({ nav:1 }, ''); } catch {}
  if (still) { nav.classList.add('full','in'); return; }
  const H = innerHeight; const tops = [...nav.querySelectorAll('h3,.tiles li,.nav>.row,.brh h2')].map(e => [e, e.getBoundingClientRect()]); // القياس أول، والتغيير بعده
  tops.forEach(([e,r]) => { const side = SG > 0 ? r.left/innerWidth : 1-r.right/innerWidth; e.style.setProperty('--d', `${Math.round(300 + Math.min(1.05, r.top/H)*400 + side*210)}ms`); });
  nav.classList.add('in'); if (await wave(0,1,920)) nav.classList.add('full'); };
const closeNav = async () => { if (!nav.open || busy) return; busy = true; if (!still) { nav.classList.add('off'); nav.classList.remove('full'); await wave(1,0,620); } nav.classList.remove('in','off','full'); nav.close(); busy = false; };
document.getElementById('navo').onclick = openNav;
document.getElementById('navx').onclick = closeNav;
nav.addEventListener('cancel', e => { e.preventDefault(); closeNav(); });
nav.addEventListener('close', () => { nav.classList.remove('in','off','full'); nav.querySelectorAll('.go').forEach(a => a.classList.remove('go')); if (history.state && history.state.nav) history.back(); });
addEventListener('popstate', closeNav);
nav.addEventListener('click', e => { const a = e.target.closest('a[href^="#"],[data-work],[data-menu],[data-favo]'); if (!a || busy) return; a.classList.add('go'); try { history.replaceState(null, ''); } catch {}
  if (a.dataset.work || a.hash === '#branches' || 'favo' in a.dataset) { setTimeout(() => { run++; nav.close(); }, 650); return; } // هدول شاشات بتطلع فوق، فهاي بتتسكّر من تحتها
  e.preventDefault(); e.stopPropagation();
  setTimeout(() => { if (a.dataset.menu) { document.getElementById('menu').scrollIntoView({ behavior:'instant' }); $i('#index .ih')[MENU.findIndex(h => h.id === a.dataset.menu)].click(); } else document.querySelector(a.hash).scrollIntoView({ behavior:'instant' }); requestAnimationFrame(closeNav); }, still ? 0 : 160); });
}
