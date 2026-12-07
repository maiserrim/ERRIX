
(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');
  const languageButton = document.querySelector('.language-switch');
  const translatable = document.querySelectorAll('[data-fr][data-en]');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox?.querySelector('img');
  const lightboxClose = lightbox?.querySelector('.lightbox-close');
  const galleryItems = document.querySelectorAll('.gallery-item[data-full]');

  let language = 'fr';
  let lastFocusedElement = null;

  // Sticky header treatment.
  const updateHeader = () => {
    header?.classList.toggle('scrolled', window.scrollY > 40);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Mobile navigation.
  const closeMenu = () => {
    navigation?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute(
      'aria-label',
      language === 'fr' ? 'Ouvrir le menu' : 'Open menu'
    );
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

      if (translatedText !== undefined) {
        element.innerHTML = translatedText;
      }
    });

    languageButton.textContent = language === 'fr' ? 'EN' : 'FR';

    languageButton.setAttribute(
      'aria-label',
      language === 'fr' ? 'Passer en anglais' : 'Switch to French'
    );

    if (menuButton?.getAttribute('aria-expanded') !== 'true') {
      menuButton?.setAttribute(
        'aria-label',
        language === 'fr' ? 'Ouvrir le menu' : 'Open menu'
      );
    }
  });

  // Gallery lightbox.
  const openLightbox = (item) => {
    const fullImage = item.dataset.full;
    const thumbnail = item.querySelector('img');

    if (!fullImage || !lightbox || !lightboxImage) return;

    lastFocusedElement = item;
    lightboxImage.src = fullImage;
    lightboxImage.alt =
      thumbnail?.alt || 'Dar Chatt gallery photograph';

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');

    lightboxClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;

    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');

    lightboxImage?.removeAttribute('src');
    lastFocusedElement?.focus();
    lastFocusedElement = null;
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  lightboxClose?.addEventListener('click', closeLightbox);

  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeLightbox();
      closeMenu();
    }
  });

  // Reveal sections as they enter the viewport.
  const revealItems = document.querySelectorAll('.reveal');

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px'
      }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  // Footer year.
  const year = document.getElementById('current-year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
