
(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');
  const languageButton = document.querySelector('.language-toggle');
  let language = 'fr';

  // Mobile navigation
  const closeNavigation = () => {
    if (!menuButton || !navigation) return;

    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  };

  menuButton?.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';

    menuButton.setAttribute('aria-expanded', String(!expanded));
    navigation?.classList.toggle('open', !expanded);
  });

  navigation?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNavigation);
  });

  document.addEventListener('click', (event) => {
    if (
      navigation?.classList.contains('open') &&
      !navigation.contains(event.target) &&
      !menuButton?.contains(event.target)
    ) {
      closeNavigation();
    }
  });

  // French / English language switch
  const setLanguage = (nextLanguage) => {
    language = nextLanguage;
    document.documentElement.lang = nextLanguage;

    document.querySelectorAll('[data-fr][data-en]').forEach((element) => {
      const translation = element.dataset[nextLanguage];

      if (translation !== undefined) {
        element.innerHTML = translation;
      }
    });

    if (languageButton) {
      languageButton.textContent =
        nextLanguage === 'fr' ? 'EN' : 'FR';

      languageButton.setAttribute(
        'aria-label',
        nextLanguage === 'fr'
          ? 'Switch to English'
          : 'Passer en français'
      );
    }
  };

  languageButton?.addEventListener('click', () => {
    setLanguage(language === 'fr' ? 'en' : 'fr');
  });

  // Scroll reveal animations
  const animatedElements = document.querySelectorAll('.reveal');

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (
    reduceMotion ||
    !('IntersectionObserver' in window)
  ) {
    animatedElements.forEach((element) => {
      element.classList.add('is-visible');
    });
  } else {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -45px 0px'
      }
    );

    animatedElements.forEach((element) => {
      observer.observe(element);
    });
  }
})();
