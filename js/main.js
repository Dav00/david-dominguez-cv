/* CV web — David Dominguez Carpio
   Language switch, CV download and print. The initial language is set before
   first paint by the inline script in index.html. */
(function () {
  'use strict';

  const root = document.documentElement;

  const STRINGS = {
    en: {
      title: 'David Dominguez Carpio — Software Engineer (Backend / DevOps)',
      description: 'CV of David Dominguez Carpio, a software engineer focused on backend and DevOps: Java, Spring Boot, Kubernetes and observability. Based in Madrid and open to new opportunities.'
    },
    es: {
      title: 'David Dominguez Carpio — Software Engineer (Backend / DevOps)',
      description: 'CV de David Dominguez Carpio, ingeniero de software especializado en backend y DevOps: Java, Spring Boot, Kubernetes y observabilidad. Basado en Madrid y abierto a nuevas oportunidades.'
    }
  };

  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const t = (key) => (STRINGS[root.lang] || STRINGS.en)[key];

  /* ---------- Language ---------- */
  const langButtons = $$('[data-lang]');
  const descriptionMeta = document.querySelector('meta[name="description"]');
  const ogDescriptionMeta = document.querySelector('meta[property="og:description"]');

  function setLanguage(lang) {
    if (lang !== 'en' && lang !== 'es') return;

    root.lang = lang;
    try {
      window.localStorage.setItem('cv-lang', lang);
    } catch (error) {
      /* Storage blocked: the choice just won't persist. */
    }

    /* Keep ?lang= in the URL so the link can be shared in a specific language. */
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url);
    } catch (error) {
      /* URL cannot be updated here (e.g. sandboxed frame): the language still applies. */
    }

    langButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });

    document.title = t('title');
    if (descriptionMeta) descriptionMeta.setAttribute('content', t('description'));
    if (ogDescriptionMeta) ogDescriptionMeta.setAttribute('content', t('description'));
  }

  langButtons.forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });

  /* ---------- CV download ----------
     Downloads the PDF when it is published in assets/; otherwise falls back to
     the print dialog, where "Save as PDF" produces this page as a CV. */
  function downloadCv(url) {
    const link = document.createElement('a');
    link.href = url;
    link.download = '';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  $$('[data-cv-download]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const url = link.getAttribute('href');

      if (window.location.protocol === 'file:') {
        window.print();
        return;
      }

      fetch(url, { method: 'HEAD' })
        .then((response) => {
          if (response.ok) downloadCv(url);
          else window.print();
        })
        .catch(() => window.print());
    });
  });

  $$('[data-print]').forEach((button) => {
    button.addEventListener('click', () => window.print());
  });

  /* ---------- Init ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  setLanguage(root.lang === 'es' ? 'es' : 'en');
})();
