const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Website language toggle: English is shown by default; Gujarati is available anytime.
let currentLanguage = 'en';
const languageButton = document.querySelector('.language-toggle');
languageButton.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'en' ? 'gu' : 'en';
  document.querySelectorAll('[data-en][data-gu]').forEach(element => {
    element.innerHTML = element.dataset[currentLanguage];
  });
  languageButton.textContent = currentLanguage === 'en' ? 'ગુજરાતી' : 'English';
  document.documentElement.lang = currentLanguage === 'en' ? 'en' : 'gu';
});

const WHATSAPP_NUMBER = '918511225478';
document.getElementById('enquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = `Hello HAARVI PAINTING WORKS,\n\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nService: ${data.get('service')}\nProject details: ${data.get('message') || 'Not provided'}\nLocation: Ahmedabad`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});
