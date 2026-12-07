
(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-nav');
  const languageButton = document.querySelector('.language-switch');
  const translatable = document.querySelectorAll('[data-fr][data-en]');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox?.querySelector('img');
  const closeButton = lightbox?.querySelector('.lightbox-close');
  const galleryItems = document.querySelectorAll('.gallery-item[data-full]');

  let language = 'fr';
  let previouslyFocused = null;

  // Header elevation on scroll.
  const updateHeader = () => {
    header?.classList.toggle('scrolled', window.scrollY > 28);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Mobile navigation.
  const closeMenu = () => {
    navigation?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', language === 'fr' ? 'Ouvrir le menu' : 'Open menu');
  };

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute(
      'aria-label',
      isOpen
        ? (language === 'fr' ? 'Ouvrir le menu' : 'Open menu')
        : (language === 'fr' ? 'Fermer le menu' : 'Close menu')
    );
    navigation?.classList.toggle('open', !isOpen);
  });

  navigation?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (
      navigation?.classList.contains('open') &&
      !navigation.contains(event.target) &&
      !menuButton?.contains(event.target)
    ) {
      closeMenu();
    }
  });

  // French / English switch.
  languageButton?.addEventListener('click', () => {
    language = language === 'fr' ? 'en' : 'fr';
    document.documentElement.lang = language;

    translatable.forEach((element) => {
      const translatedText = element.dataset[language];
      if (translatedText !== undefined) element.innerHTML = translatedText;
    });

    languageButton.textContent = language === 'fr' ? 'EN' : 'FR';
    languageButton.setAttribute(
      'aria-label',
      language === 'fr' ? 'Passer en anglais' : 'Switch to French'
    );

    if (menuButton?.getAttribute('aria-expanded') !== 'true') {
      menuButton?.setAttribute('aria-label', language === 'fr' ? 'Ouvrir le menu' : 'Open menu');
    }
  });

  // Accessible gallery lightbox.
  const openLightbox = (item) => {
    const fullImage = item.dataset.full;
    const thumbnail = item.querySelector('img');
    if (!fullImage || !lightbox || !lightboxImage) return;

    previouslyFocused = item;
    lightboxImage.src = fullImage;
    lightboxImage.alt = thumbnail?.alt || 'Dar Chatt photograph';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    closeButton?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;

    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    lightboxImage?.removeAttribute('src');
    previouslyFocused?.focus();
    previouslyFocused = null;
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  closeButton?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeLightbox();
      closeMenu();
    }
  });

  // Reveal content when it enters the viewport.
  const revealElements = document.querySelectorAll('.reveal:not(.reveal-visible)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          activeObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  }

  // Current footer year.
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
