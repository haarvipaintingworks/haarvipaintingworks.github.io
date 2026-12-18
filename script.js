// Shared English / Gujarati full-page language switch for every website page.
let currentLanguage = 'en';
let translateReady = false;
let pendingLanguage = null;
const languageButton = document.querySelector('.language-toggle');

function setLanguageButton(lang) {
  currentLanguage = lang;
  if (languageButton) languageButton.textContent = lang === 'en' ? 'ગુજરાતી' : 'English';
  document.documentElement.lang = lang;
}

function setGoogleTranslateLanguage(lang) {
  const combo = document.querySelector('.goog-te-combo');
  if (combo) {
    combo.value = lang;
    combo.dispatchEvent(new Event('change'));
    setLanguageButton(lang);
  } else {
    pendingLanguage = lang;
    loadGoogleTranslate();
  }
}

function googleTranslateInit() {
  if (!window.google || !google.translate) return;
  new google.translate.TranslateElement({
    pageLanguage: 'en',
    includedLanguages: 'en,gu',
    autoDisplay: false
  }, 'google_translate_element');
  translateReady = true;
  const combo = document.querySelector('.goog-te-combo');
  if (combo) {
    combo.addEventListener('change', () => setLanguageButton(combo.value || 'en'));
    if (pendingLanguage) {
      const lang = pendingLanguage;
      pendingLanguage = null;
      setTimeout(() => setGoogleTranslateLanguage(lang), 300);
    }
  }
}

function loadGoogleTranslate() {
  if (document.getElementById('google-translate-script')) return;
  if (!document.getElementById('google_translate_element')) {
    const holder = document.createElement('div');
    holder.id = 'google_translate_element';
    holder.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;overflow:hidden;';
    document.body.appendChild(holder);
  }
  window.googleTranslateElementInit = googleTranslateInit;
  const script = document.createElement('script');
  script.id = 'google-translate-script';
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  script.async = true;
  document.head.appendChild(script);
}

if (languageButton) {
  languageButton.addEventListener('click', () => {
    const nextLanguage = currentLanguage === 'en' ? 'gu' : 'en';
    setGoogleTranslateLanguage(nextLanguage);
  });
}

// Keep the language switch available on pages where the button is present.
if (languageButton) loadGoogleTranslate();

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
    ? 'નમસ્તે HAARVI PAINTING WORKS,\\n\\nનામ: ' + name + '\\nફોન નંબર: ' + phone + '\\nસેવા: ' + service + '\\nપ્રોજેક્ટની વિગત: ' + (details || 'આપેલ નથી') + '\\nસ્થળ: અમદાવાદ, ગુજરાત'
    : 'Hello HAARVI PAINTING WORKS,\\n\\nName: ' + name + '\\nPhone: ' + phone + '\\nService: ' + service + '\\nProject details: ' + (details || 'Not provided') + '\\nLocation: Ahmedabad';
  window.open('https://wa.me/918511225478?text=' + encodeURIComponent(message), '_blank', 'noopener');
});

// The secondary enquiry forms used on service pages also open WhatsApp.
const sharedForm = document.getElementById('sharedEnquiryForm');
if (sharedForm) sharedForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!sharedForm.reportValidity()) return;
  const data = new FormData(sharedForm);
  const isGujarati = currentLanguage === 'gu';
  const message = isGujarati
    ? 'નમસ્તે HAARVI PAINTING WORKS,\\n\\nનામ: ' + data.get('name') + '\\nફોન નંબર: ' + data.get('phone') + '\\nસેવા: ' + data.get('service') + '\\nપ્રોજેક્ટની વિગત: ' + (data.get('message') || 'આપેલ નથી') + '\\nસ્થળ: અમદાવાદ, ગુજરાત'
    : 'Hello HAARVI PAINTING WORKS,\\n\\nName: ' + data.get('name') + '\\nPhone: ' + data.get('phone') + '\\nService: ' + data.get('service') + '\\nProject details: ' + (data.get('message') || 'Not provided') + '\\nLocation: Ahmedabad, Gujarat';
  window.open('https://wa.me/918511225478?text=' + encodeURIComponent(message), '_blank', 'noopener');
});
