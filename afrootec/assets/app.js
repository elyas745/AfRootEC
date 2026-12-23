// YOUR CONTACT DETAILS: type them between the quotes, then save.
const WHATSAPP = "";   // digits only with country code, e.g. 937XXXXXXXX
const PHONE = "";
const EMAIL = "";
const FACEBOOK = "";   // social links: full address starting with https://
const INSTAGRAM = "";
const YOUTUBE = "";
const TELEGRAM = "";
const HOURS = { en: "", ps: "", fa: "" };   // contact hours in each language

// Nothing below needs editing.
document.documentElement.classList.add('js');
const menu = document.querySelector('#menu'), nav = document.querySelector('nav');
menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
const ready = /^\d{8,15}$/.test(WHATSAPP);
document.querySelectorAll('.contacts').forEach(box => {
  [[PHONE, 'tel:' + PHONE, PHONE], [EMAIL, 'mailto:' + EMAIL, EMAIL],
   [ready, 'https://wa.me/' + WHATSAPP, 'WhatsApp'], [FACEBOOK, FACEBOOK, 'Facebook'], [INSTAGRAM, INSTAGRAM, 'Instagram'],
   [YOUTUBE, YOUTUBE, 'YouTube'], [TELEGRAM, TELEGRAM, 'Telegram']].forEach(([show, href, text]) => {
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
  document.body.append(chat);
}
