(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const languageButton = document.querySelector('.language-switch');
  const translatable = document.querySelectorAll('[data-fr][data-en]');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox?.querySelector('img');
  let language = 'fr';

  // Header surface changes after the hero begins to leave the viewport.
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 50);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Accessible mobile navigation.
  toggle?.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav?.classList.toggle('open', !expanded);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  }));

  // Simple FR / EN content switch. HTML is kept in the data attributes for the designed line breaks.
  languageButton?.addEventListener('click', () => {
    language = language === 'fr' ? 'en' : 'fr';
    document.documentElement.lang = language;
    translatable.forEach(element => {
      element.innerHTML = element.dataset[language];
    });
    languageButton.textContent = language === 'fr' ? 'EN' : 'FR';
    languageButton.setAttribute('aria-label', language === 'fr' ? 'Switch to English' : 'Passer en français');
  });

  // Gallery lightbox.
  document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
    const image = item.dataset.full;
    if (!image || !lightbox || !lightboxImage) return;
    lightboxImage.src = image;
    lightboxImage.alt = item.querySelector('img')?.alt || 'Momento gallery photo';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close')?.focus();
  }));
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lightboxImage) lightboxImage.src = '';
  };
  lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

  // Gentle section reveals; the site remains readable when JS or motion is unavailable.
  const revealTargets = document.querySelectorAll('.intro-main, .intro-visual, .menu-card, .quote-content, .gallery-heading, .gallery-item, .visit-content, .closing > *');
  revealTargets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('visible'));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
