// Shared English / Gujarati language switch for all website pages.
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
  if (languageButton) languageButton.textContent = lang === 'en' ? 'ગુજરાતી' : 'English';
  document.documentElement.lang = lang === 'en' ? 'en' : 'gu';
}
if (languageButton) languageButton.addEventListener('click', () => applyLanguage(currentLanguage === 'en' ? 'gu' : 'en'));
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (menuButton && nav && !menuButton.hasAttribute('onclick')) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
}
if (nav && menuButton) nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  if (!menuButton.hasAttribute('onclick')) menuButton.textContent = '☰';
}));
const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();
const enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) enquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get('name');
  const phone = data.get('phone');
  const service = data.get('service');
  const details = data.get('message');
  const message = currentLanguage === 'gu'
    ? 'નમસ્તે HAARVI PAINTING WORKS,\n\nનામ: ' + name + '\nફોન નંબર: ' + phone + '\nસેવા: ' + service + '\nપ્રોજેક્ટની વિગત: ' + (details || 'આપેલ નથી') + '\nસ્થળ: અમદાવાદ, ગુજરાત'
    : 'Hello HAARVI PAINTING WORKS,\n\nName: ' + name + '\nPhone: ' + phone + '\nService: ' + service + '\nProject details: ' + (details || 'Not provided') + '\nLocation: Ahmedabad';
  window.open('https://wa.me/918511225478?text=' + encodeURIComponent(message), '_blank', 'noopener');
});