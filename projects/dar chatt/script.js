
(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const languageButton = document.querySelector('.language-switch');
  const translatable = document.querySelectorAll('[data-fr][data-en]');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox?.querySelector('img');
  let language = 'fr';

  const updateHeader = () => {
    header?.classList.toggle('scrolled', window.scrollY > 45);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const closeMenu = () => {
    nav?.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  };

  toggle?.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav?.classList.toggle('open', !expanded);
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (
      nav?.classList.contains('open') &&
      !nav.contains(event.target) &&
      !toggle?.contains(event.target)
    ) {
      closeMenu();
    }
  });

  languageButton?.addEventListener('click', () => {
    language = language === 'fr' ? 'en' : 'fr';
    document.documentElement.lang = language;

    translatable.forEach((element) => {
      const translation = element.dataset[language];
      if (translation !== undefined) element.innerHTML = translation;
    });

    languageButton.textContent = language === 'fr' ? 'EN' : 'FR';
    languageButton.setAttribute(
      'aria-label',
      language === 'fr' ? 'Switch language to English' : 'Passer en français'
    );
  });

  const openLightbox = (item) => {
    const source = item.dataset.full;
    const image = item.querySelector('img');
    if (!source || !lightbox || !lightboxImage) return;

    lightboxImage.src = source;
    lightboxImage.alt = image?.alt || 'Dar Chatt gallery photograph';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    lightbox.querySelector('.lightbox-close')?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    if (lightboxImage) lightboxImage.src = '';
  };

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });

  const revealTargets = document.querySelectorAll(
    '.intro-kicker, .intro-main, .intro-visual, .menu-card, .menu-note, .menu-instagram, .quote-content, .gallery-heading, .gallery-item, .visit-content, .visit-map-wrap, .closing > *'
  );

  revealTargets.forEach((element) => element.classList.add('reveal'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });

    revealTargets.forEach((element) => observer.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add('visible'));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
