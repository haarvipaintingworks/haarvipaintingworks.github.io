// Shared English / Gujarati full-page language switch for every website page.
let currentLanguage = document.cookie.includes('googtrans=/en/gu') ? 'gu' : 'en';
let translateReady = false;
let pendingLanguage = null;
const languageButton = document.querySelector('.language-toggle');

function setLanguageButton(lang) {
  currentLanguage = lang;
  if (languageButton) languageButton.textContent = lang === 'en' ? 'ગુજરાતી' : 'English';
  document.documentElement.lang = lang;
}

function setGoogleTranslateLanguage(lang, attempts = 20) {
  const combo = document.querySelector('.goog-te-combo');
  if (combo) {
    combo.value = lang;
    combo.dispatchEvent(new Event('change'));
    setLanguageButton(lang);
  } else if (attempts > 0) {
    pendingLanguage = lang;
    setTimeout(() => setGoogleTranslateLanguage(lang, attempts - 1), 500);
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
  setTimeout(() => {
    const combo = document.querySelector('.goog-te-combo');
    if (combo) combo.addEventListener('change', () => setLanguageButton(combo.value || 'en'));
    if (pendingLanguage) {
      const lang = pendingLanguage;
      pendingLanguage = null;
      setGoogleTranslateLanguage(lang);
    } else {
      setLanguageButton(currentLanguage);
    }
  }, 700);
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





// HAARVI UP TO 20% OFF announcement bar and offer popup.
(function initHaarviOffer() {
  if (document.getElementById('haarvi-offer-bar')) return;

  const style = document.createElement('style');
  style.textContent = `
    #haarvi-offer-bar{width:100%;min-height:42px;padding:9px 18px;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;background:#142f55;color:#fff;text-align:center;font:600 13px 'DM Sans','Noto Sans Gujarati',sans-serif;letter-spacing:.2px}
    #haarvi-offer-bar strong{color:#f6d88b;font-weight:800;letter-spacing:.6px}
    #haarvi-offer-bar a{display:inline-flex;align-items:center;justify-content:center;padding:5px 12px;border:1px solid #f6d88b;border-radius:3px;color:#fff;text-decoration:none;font-size:11px;font-weight:700;white-space:nowrap}
    #haarvi-offer-bar a:hover{background:#fff;color:#142f55}
    #haarvi-quote-popup{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(7,20,38,.68);opacity:0;visibility:hidden;transition:opacity .25s ease,visibility .25s ease}
    #haarvi-quote-popup.is-open{opacity:1;visibility:visible}
    #haarvi-quote-popup .hq-card{position:relative;width:min(100%,470px);padding:38px 28px 30px;border-radius:18px;background:#fff;box-shadow:0 22px 70px rgba(0,0,0,.28);text-align:center;color:#142f55}
    #haarvi-quote-popup .hq-close{position:absolute;top:10px;right:14px;width:36px;height:36px;border:0;border-radius:50%;background:#eef2f7;color:#142f55;font-size:25px;line-height:1;cursor:pointer}
    #haarvi-quote-popup .hq-kicker{margin:0 0 10px;color:#b88635;font-size:12px;font-weight:800;letter-spacing:2px;text-transform:uppercase}
    #haarvi-quote-popup .hq-discount{display:inline-block;margin:2px 0 14px;padding:7px 15px;border-radius:30px;background:#fdf3d8;color:#8a5a0a;font-size:16px;font-weight:800;letter-spacing:1px}
    #haarvi-quote-popup h2{margin:0 0 12px;color:#142f55;font-size:27px;line-height:1.2}
    #haarvi-quote-popup .hq-copy{margin:0 auto 22px;max-width:360px;color:#526174;font-size:15px;line-height:1.65}
    #haarvi-quote-popup .hq-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
    #haarvi-quote-popup .hq-btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 19px;border-radius:8px;text-decoration:none;font-weight:700;font-size:14px}
    #haarvi-quote-popup .hq-primary{background:#142f55;color:#fff}
    #haarvi-quote-popup .hq-whatsapp{background:#eaf7ef;color:#167b3d}
    #haarvi-quote-popup .hq-brand{margin:22px 0 0;color:#778397;font-size:11px;letter-spacing:1px}
    @media(max-width:420px){#haarvi-offer-bar{font-size:11px;gap:7px;padding:8px 10px}#haarvi-offer-bar a{font-size:10px;padding:4px 9px}#haarvi-quote-popup .hq-card{padding:36px 20px 25px}#haarvi-quote-popup h2{font-size:23px}}
  `;
  document.head.appendChild(style);

  const bar = document.createElement('div');
  bar.id = 'haarvi-offer-bar';
  bar.innerHTML = '<span>Special Painting Offer: <strong>UP TO 20% OFF</strong></span><a href="#contact" aria-label="Claim 20 percent off offer">CLAIM OFFER ↗</a>';
  document.body.insertBefore(bar, document.body.firstChild);
  bar.querySelector('a').addEventListener('click', event => {
    event.preventDefault();
    const target = document.querySelector('#contact, #contact-enquiry, #inquiry, #inquiryForm, form');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  const popup = document.createElement('div');
  popup.id = 'haarvi-quote-popup';
  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-modal', 'true');
  popup.setAttribute('aria-labelledby', 'haarvi-popup-title');
  popup.innerHTML = `
    <div class="hq-card">
      <button class="hq-close" type="button" aria-label="Close popup">×</button>
      <p class="hq-kicker">HAARVI PAINTING WORKS</p>
      <div class="hq-discount">GET UP TO 20% OFF</div>
      <h2 id="haarvi-popup-title">A Fresh Look for Less!</h2>
      <p class="hq-copy">Get in touch about your home or commercial painting project and ask us how to claim this special offer.</p>
      <div class="hq-actions">
        <a class="hq-btn hq-primary" href="#contact">Claim Your Offer</a>
        <a class="hq-btn hq-whatsapp" href="https://wa.me/918511225478?text=Hello%20HAARVI%20PAINTING%20WORKS%2C%20I%20am%20interested%20in%20the%20UP%20TO%2020%25%20OFF%20painting%20offer." target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
      </div>
      <p class="hq-brand">PASSION · PRECISION · PERFORMANCE</p>
    </div>`;
  document.body.appendChild(popup);

  const closePopup = () => {
    popup.classList.remove('is-open');
    try { sessionStorage.setItem('haarviOfferPopupSeen', '1'); } catch (e) {}
  };
  popup.querySelector('.hq-close').addEventListener('click', closePopup);
  popup.addEventListener('click', event => { if (event.target === popup) closePopup(); });
  popup.querySelector('.hq-primary').addEventListener('click', event => {
    event.preventDefault();
    closePopup();
    const target = document.querySelector('#contact, #contact-enquiry, #inquiry, #inquiryForm, form');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && popup.classList.contains('is-open')) closePopup(); });

  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem('haarviOfferPopupSeen') === '1'; } catch (e) {}
  if (!alreadySeen) window.setTimeout(() => popup.classList.add('is-open'), 5000);
})();
