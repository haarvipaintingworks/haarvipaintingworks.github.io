const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// Website language toggle: English is shown by default; Gujarati is available anytime.
let currentLanguage = 'en';
const languageButton = document.querySelector('.language-toggle');

function applyLanguage(lang) {
  currentLanguage = lang;

  document.querySelectorAll('[data-en][data-gu]').forEach(element => {
    element.innerHTML = element.dataset[lang];
  });

  document.querySelectorAll('[data-placeholder-en][data-placeholder-gu]').forEach(field => {
    field.placeholder = lang === 'gu' ? field.dataset.placeholderGu : field.dataset.placeholderEn;
  });

  languageButton.textContent = lang === 'en' ? 'ગુજરાતી' : 'English';
  document.documentElement.lang = lang === 'en' ? 'en' : 'gu';
}

languageButton.addEventListener('click', () => {
  applyLanguage(currentLanguage === 'en' ? 'gu' : 'en');
});

const WHATSAPP_NUMBER = '918511225478';

document.getElementById('enquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get('name');
  const phone = data.get('phone');
  const service = data.get('service');
  const details = data.get('message');

  const message = currentLanguage === 'gu'
    ? `નમસ્તે HAARVI PAINTING WORKS,\n\nનામ: ${name}\nફોન નંબર: ${phone}\nસેવા: ${service}\nપ્રોજેક્ટની વિગત: ${details || 'આપેલ નથી'}\nસ્થળ: અમદાવાદ, ગુજરાત`
    : `Hello HAARVI PAINTING WORKS,\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nProject details: ${details || 'Not provided'}\nLocation: Ahmedabad`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});
