// Client-side language toggle: swaps every [data-i18n] element's text,
// keeps the choice in localStorage, and updates WhatsApp links.
import { translations } from '../i18n/dictionary.js';

function dictFor(lang) {
  return translations[lang] || translations.en;
}

export function applyLang(lang) {
  const dict = dictFor(lang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    const key = el.getAttribute('data-i18n-ph');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });
  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = `https://wa.me/${a.getAttribute('data-wa')}?text=${encodeURIComponent(dict['wa.prefill'])}`;
  });

  const html = document.documentElement;
  html.lang = lang === 'bn' ? 'bn' : 'en';
  html.classList.toggle('lang-bn', lang === 'bn');
  html.classList.add('i18n-ready');

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === lang);
  });
}

const saved = (() => {
  try {
    return localStorage.getItem('lang');
  } catch {
    return null;
  }
})();
const initial = saved === 'bn' ? 'bn' : 'en';
applyLang(initial);

document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const lang = btn.getAttribute('data-lang-btn') === 'bn' ? 'bn' : 'en';
    try {
      localStorage.setItem('lang', lang);
    } catch {}
    applyLang(lang);
  });
});

// Reveal-on-scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
