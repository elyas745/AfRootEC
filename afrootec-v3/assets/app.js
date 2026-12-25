// YOUR CONTACT DETAILS: type them between the quotes, then save.
const WHATSAPP = "93702408706";   // digits only with country code, e.g. 937XXXXXXXX
const PHONE = "+93702408706";
const EMAIL = "afrootecacademy@gmail.com";
const FACEBOOK = "https://www.facebook.com/share/1VjC7XXM8M/";   // social links: full address starting with https://
const INSTAGRAM = "";
const YOUTUBE = "";
const WHATSAPP_CHANNEL = "https://whatsapp.com/channel/0029Vb9taRVEKyZAd5KifX1x";
const HOURS = { en: "", ps: "", fa: "" };   // contact hours in each language

// Nothing below needs editing.
document.documentElement.classList.add('js');
const menu = document.querySelector('#menu'), nav = document.querySelector('nav');
menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
const ready = /^\d{8,15}$/.test(WHATSAPP);
document.querySelectorAll('.contacts').forEach(box => {
  [[PHONE, 'tel:' + PHONE, PHONE], [EMAIL, 'mailto:' + EMAIL, EMAIL],
   [ready, 'https://wa.me/' + WHATSAPP, 'WhatsApp'], [FACEBOOK, FACEBOOK, 'Facebook'], [INSTAGRAM, INSTAGRAM, 'Instagram'],
   [YOUTUBE, YOUTUBE, 'YouTube'], [WHATSAPP_CHANNEL, WHATSAPP_CHANNEL, 'WhatsApp Channel']].forEach(([show, href, text]) => {
    if (!show) return;
    const a = document.createElement('a');
    a.href = href; a.textContent = text; a.dir = 'ltr';
    box.append(a, ' ');
  });
  const hours = HOURS[document.documentElement.lang];
  if (hours) box.append(Object.assign(document.createElement('p'), { textContent: hours }));
});
const form = document.querySelector('#reg');
if (form) {
  const { department, course } = form.elements;
  const all = [...course.options], button = form.querySelector('button'), msg = document.querySelector('#msg');
  const fill = () => course.replaceChildren(...all.filter(o => o.dataset.dep === department.value));
  const wanted = all.find(o => o.value === new URLSearchParams(location.search).get('course'));
  if (wanted) department.value = wanted.dataset.dep;
  fill();
  if (wanted) course.value = wanted.value;
  department.onchange = fill;
  button.disabled = !ready;
  msg.textContent = ready ? '' : form.dataset.setup;
  form.querySelectorAll('input, select').forEach(f => {
    f.oninvalid = () => f.setCustomValidity(f.validity.valueMissing ? form.dataset.required : form.dataset.invalid);
    f.addEventListener('input', () => f.setCustomValidity(''));
  });
  form.onsubmit = e => {
    e.preventDefault();
    if (!ready || !form.reportValidity()) return;
    const lines = [...form.querySelectorAll('label')].map(label => {
      const f = label.querySelector('input, select, textarea');
      const value = f.selectedOptions ? f.selectedOptions[0].text : f.value.trim();
      return value && label.dataset.name + ': ' + value;
    });
    msg.textContent = form.dataset.opened;
    location.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent([form.dataset.hello, ...lines.filter(Boolean)].join('\n'));
  };
}

// Floating WhatsApp button, shown once your number is filled in.
if (ready) {
  const chat = document.createElement('a');
  chat.className = 'float'; chat.href = 'https://wa.me/' + WHATSAPP; chat.textContent = 'WhatsApp';
  const wrap = document.createElement('aside');
  wrap.setAttribute('aria-label', 'WhatsApp'); wrap.append(chat);
  document.body.append(wrap);
}


// One welcome announcement per visitor. The announcement is text-only.
(() => {
  const isHomePage = /^\/(en|ps|fa)\/(?:index\.html)?$/.test(location.pathname);
  if (!isHomePage) return;
  const lang = document.documentElement.lang || 'en';
  const copy = {
    en: {
      title: 'AFROOTEC Launch Offers',
      intro: 'Enroll in an eligible AFROOTEC computer course and ask us about these offers.',
      first: '30% OFF — use discount code 001001 when enrolling in eligible computer courses.',
      second: '60% OFF for the first 10 students in eligible computer courses.',
      note: 'Offers depend on course eligibility and availability. Contact us to confirm which offer applies. American English File is not discounted.',
      close: 'Continue to website'
    },
    ps: {
      title: 'د AfRootEC د پیل ځانګړي وړاندیزونه',
      intro: 'په AFROOTEC کې په وړ کمپیوټري کورسونو کې نوم‌لیکنه وکړئ او د تخفیفونو په اړه معلومات واخلئ.',
      first: '۳۰٪ تخفیف — د وړ کمپیوټري کورسونو لپاره د 001001 تخفیفي کوډ وکاروئ.',
      second: 'د وړ کمپیوټري کورسونو لومړنیو ۱۰ زده کوونکو ته ۶۰٪ تخفیف.',
      note: 'تخفیفونه د کورس د شرایطو او شتون پورې اړه لري. د خپل کورس لپاره د تطبیق وړاندیز تایید کړئ. American English File تخفیف نه لري.',
      close: 'وېبپاڼې ته دوام ورکړئ'
    },
    fa: {
      title: 'پیشنهادهای ویژه آغاز AFROOTEC',
      intro: 'برای کورس‌های واجد شرایط کمپیوتر در AFROOTEC ثبت‌نام کنید و درباره تخفیف‌ها معلومات بگیرید.',
      first: '۳۰٪ تخفیف — هنگام ثبت‌نام در کورس‌های واجد شرایط کمپیوتر از کود 001001 استفاده کنید.',
      second: '۶۰٪ تخفیف برای ۱۰ شاگرد نخست کورس‌های واجد شرایط کمپیوتر.',
      note: 'تخفیف‌ها به شرایط کورس و موجودیت آن بستگی دارد. برای تأیید پیشنهاد قابل تطبیق با ما تماس بگیرید. کورس American English File شامل تخفیف نیست.',
      close: 'ادامه به وب‌سایت'
    }
  }[lang] || null;
  if (!copy || localStorage.getItem('afrootec-announcement-seen-v1')) return;

  const overlay = document.createElement('div');
  overlay.className = 'announcement-overlay';
  overlay.setAttribute('role', 'presentation');
  const dialog = document.createElement('section');
  dialog.className = 'announcement-dialog';
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'announcement-title');

  const eyebrow = document.createElement('p');
  eyebrow.className = 'announcement-eyebrow';
  eyebrow.textContent = 'AFROOTEC • SPECIAL NOTICE';
  const title = document.createElement('h2');
  title.id = 'announcement-title';
  title.textContent = copy.title;
  const intro = document.createElement('p');
  intro.textContent = copy.intro;

  const offers = document.createElement('div');
  offers.className = 'announcement-offers';
  [copy.first, copy.second].forEach((line, i) => {
    const item = document.createElement('article');
    item.className = 'announcement-offer';
    const number = document.createElement('span');
    number.className = 'announcement-number';
    number.textContent = i === 0 ? '30%' : '60%';
    const detail = document.createElement('p');
    detail.textContent = line;
    item.append(number, detail);
    offers.append(item);
  });

  const note = document.createElement('p');
  note.className = 'announcement-note';
  note.textContent = copy.note;
  const close = document.createElement('button');
  close.className = 'btn announcement-close';
  close.type = 'button';
  close.textContent = copy.close;
  const dismiss = () => {
    localStorage.setItem('afrootec-announcement-seen-v1', '1');
    overlay.remove();
  };
  close.addEventListener('click', dismiss);
  overlay.addEventListener('click', e => { if (e.target === overlay) dismiss(); });
  dialog.append(eyebrow, title, intro, offers, note, close);
  overlay.append(dialog);
  document.body.append(overlay);
  close.focus();
})();
