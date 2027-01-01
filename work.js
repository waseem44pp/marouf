// «اكبر مع معروف»: الامتياز والتوزيع وطلبات المحلات والهدايا والتوظيف والرسائل. بتفتح من أي زر عليه data-work، والنماذج مرسومة من FORMS.
{
// SEND: رابط خدمة بتستقبل الطلبات (POST فيه ملفات، مثل Formspree أو Web3Forms). فاضي = الطلب بيفتح مكتوب ببرنامج الإيميل والزبون بيبعثه.
// KEY: مفتاح الخدمة إذا بدها. TO: الإيميل اللي بيوصله كل نوع.
const SEND = '', KEY = '', TO = { franchise:'export@maroufcoffee.com', distribution:'export@maroufcoffee.com', all:'info@maroufcoffee.com' };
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
  const f = form.dataset.form, [title, all] = FORMS[f], to = TO[f] || TO.all, list = all.filter(x => SEND || x[2] !== 'file'), cv = all.length > list.length;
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
    const b = form.querySelector('.btn'), data = new FormData(form); data.append('subject', subject); data.append('form', title); if (KEY) data.append('access_key', KEY); b.disabled = true; b.textContent = 'عم نبعث...'; form.querySelector('.fbad')?.remove();
    try { const r = await fetch(SEND, { method:'POST', body:data, headers:{ Accept:'application/json' } }); if (!r.ok) throw 0; form.reset(); finish('وصلنا طلبك', 'شكرًا إلك. فريق معروف بيراجعه وبيتواصل معك.'); }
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
page.addEventListener('close', () => { if (history.state && history.state.biz) history.back(); });
addEventListener('popstate', () => { if (page.open) page.close(); });
}
