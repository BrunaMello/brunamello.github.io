/* =========================================================
   Bruna Mello - portfolio scripts
   Vanilla JS, no dependencies.
   ========================================================= */

/* ---------------------------------------------------------
   ⚠️  CONFIGURE AQUI / CONFIGURE HERE
   Coloque seu número de WhatsApp com código do país e DDD,
   somente dígitos. Ex.: Brasil (11) 91234-5678 → '5511912345678'
   Enquanto estiver vazio, os botões de WhatsApp caem no e-mail.
   --------------------------------------------------------- */
const WHATSAPP_NUMBER = '353830886348';
const WHATSAPP_MESSAGE = {
  pt: 'Oi Bruna! Vi seu site e queria conversar sobre um projeto.',
  en: 'Hi Bruna! I saw your site and would like to talk about a project.',
  es: '¡Hola Bruna! Vi tu sitio y me gustaría conversar sobre un proyecto.'
};

const LANGS = ['pt', 'en', 'es'];

/* Currículo por idioma. Os PDFs saem de cv/build.sh. */
const CV = {
  pt: 'docs/Bruna-Mello-CV-PT.pdf',
  en: 'docs/Bruna-Mello-CV.pdf',
  es: 'docs/Bruna-Mello-CV-ES.pdf'
};

const META = {
  pt: {
    lang: 'pt-BR',
    title: 'Bruna Mello · Engenheira de Software | APIs, Bots e Plataformas',
    description:
      'Desenvolvo software sob medida: APIs, automações, bots, apps mobile e plataformas completas. Python/FastAPI, Django, React, Swift e IA aplicada.'
  },
  en: {
    lang: 'en',
    title: 'Bruna Mello · Software Engineer | APIs, Bots and Platforms',
    description:
      'I build custom software: APIs, automations, bots, mobile apps and full platforms. Python/FastAPI, Django, React, Swift and applied AI.'
  },
  es: {
    lang: 'es',
    title: 'Bruna Mello · Ingeniera de Software | APIs, Bots y Plataformas',
    description:
      'Desarrollo software a medida: APIs, automatizaciones, bots, apps móviles y plataformas completas. Python/FastAPI, Django, React, Swift e IA aplicada.'
  }
};

const root = document.documentElement;

/* ---------- Language ---------- */
const langButtons = document.querySelectorAll('.lang__btn');

function applyLang(lang) {
  document.querySelectorAll('[data-pt], [data-en], [data-es]').forEach((el) => {
    const value = el.dataset[lang];
    if (value != null) el.textContent = value;
  });

  document.querySelectorAll('[data-pt-html], [data-en-html], [data-es-html]').forEach((el) => {
    const value = el.dataset[lang + 'Html'];
    if (value != null) el.innerHTML = value;
  });

  const meta = META[lang];
  root.setAttribute('lang', meta.lang);
  document.title = meta.title;

  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', meta.description);

  langButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });

  applyWhatsapp(lang);
  applyCv(lang);

  try {
    localStorage.setItem('lang', lang);
  } catch (e) {
    /* private mode, ignore */
  }
}

/* Aponta todo [data-cv] para o currículo do idioma que está na tela. */
function applyCv(lang) {
  const href = CV[lang];
  if (!href) return;

  document.querySelectorAll('[data-cv]').forEach((link) => {
    link.href = href;
    link.setAttribute('hreflang', META[lang].lang);
  });
}

function applyWhatsapp(lang) {
  if (!WHATSAPP_NUMBER) return;
  const href =
    'https://wa.me/' +
    WHATSAPP_NUMBER +
    '?text=' +
    encodeURIComponent(WHATSAPP_MESSAGE[lang]);

  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    link.href = href;
    link.target = '_blank';
    link.rel = 'noreferrer';
  });
}

function initialLang() {
  let stored = null;
  try {
    stored = localStorage.getItem('lang');
  } catch (e) {
    /* ignore */
  }
  if (LANGS.indexOf(stored) !== -1) return stored;

  const browser = (navigator.language || '').toLowerCase();
  if (browser.startsWith('pt')) return 'pt';
  if (browser.startsWith('es')) return 'es';
  return 'en';
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

applyLang(initialLang());

/* ---------- Theme ---------- */
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b0f19' : '#ffffff');
  try {
    localStorage.setItem('theme', theme);
  } catch (e) {
    /* ignore */
  }
}

(function initTheme() {
  let stored = null;
  try {
    stored = localStorage.getItem('theme');
  } catch (e) {
    /* ignore */
  }
  if (stored === 'dark' || stored === 'light') {
    applyTheme(stored);
    return;
  }
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  root.setAttribute('data-theme', prefersLight ? 'light' : 'dark');
})();

themeToggle.addEventListener('click', () => {
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

function closeMenu() {
  nav.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('.nav__link').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

/* ---------- Sticky header shadow ---------- */
const header = document.getElementById('siteHeader');

function onScroll() {
  header.classList.toggle('is-stuck', window.scrollY > 8);
}
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Project filters ---------- */
const chips = document.querySelectorAll('.chip');
const projects = document.querySelectorAll('#workGrid .project');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((other) => other.classList.toggle('is-active', other === chip));

    const filter = chip.dataset.filter;
    projects.forEach((project) => {
      const match = filter === 'all' || project.dataset.cat.split(' ').includes(filter);
      project.classList.toggle('is-hidden', !match);
    });
  });
});

/* ---------- Reveal on scroll ---------- */
const revealables = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  revealables.forEach((el) => observer.observe(el));
} else {
  revealables.forEach((el) => el.classList.add('is-visible'));
}

/* ---------- Active nav link ---------- */
const sections = ['services', 'process', 'work', 'about', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  const navLinks = new Map(
    [...nav.querySelectorAll('.nav__link')].map((link) => [link.getAttribute('href').slice(1), link])
  );

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = navLinks.get(entry.target.id);
        if (link) link.classList.toggle('is-current', entry.isIntersecting);
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((section) => spy.observe(section));
}

/* ---------- Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
