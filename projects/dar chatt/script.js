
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

  // Compact the header as the page moves down.
  const updateHeader = () => {
    header?.classList.toggle('scrolled', window.scrollY > 30);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Accessible mobile navigation.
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

  // French / English content switch.
  languageButton?.addEventListener('click', () => {
    language = language === 'fr' ? 'en' : 'fr';
    document.documentElement.lang = language;

    translatable.forEach((element) => {
      const translation = element.dataset[language];

      if (translation !== undefined) {
        element.innerHTML = translation;
      }
    });

    if (languageButton) {
      languageButton.textContent = language === 'fr' ? 'EN' : 'FR';

      languageButton.setAttribute(
        'aria-label',
        language === 'fr' ? 'Switch to English' : 'Passer en français'
      );
    }

    if (menuButton?.getAttribute('aria-expanded') !== 'true') {
      menuButton?.setAttribute(
        'aria-label',
        language === 'fr' ? 'Ouvrir le menu' : 'Open menu'
      );
    }
  });

  // Gallery lightbox.
  const openLightbox = (item) => {
    const source = item.dataset.full;
    const thumbnail = item.querySelector('img');

    if (!source || !lightbox || !lightboxImage) return;

    lastFocusedElement = item;
    lightboxImage.src = source;
    lightboxImage.alt = thumbnail?.alt || 'Dar Chatt gallery photograph';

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

    if (lightboxImage) {
      lightboxImage.removeAttribute('src');
    }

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

  // Reveal sections gently as they enter the viewport.
  const revealTargets = document.querySelectorAll(
    '.section-topline, .experience-heading, .experience-copy, ' +
    '.experience-image, .offerings-heading, .offering-item, ' +
    '.offerings-foot, .quote-copy, .gallery-heading, .gallery-item, ' +
    '.visit-copy > *, .visit-map, .closing > *'
  );

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries, activeObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            activeObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px'
      }
    );

    revealTargets.forEach((element) => {
      element.classList.add('reveal');
      observer.observe(element);
    });
  } else {
    revealTargets.forEach((element) => {
      element.classList.add('reveal-visible');
    });
  }

  // Current year in the footer.
  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
