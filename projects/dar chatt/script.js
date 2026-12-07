
/* =========================================
   DAR CHATT — INTERACTIONS
   Designed by ERRIX
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // CURRENT YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // STICKY HEADER
  const header = document.querySelector(".site-header");

  function updateHeader() {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 50);
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();

  // MOBILE NAVIGATION
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  function closeMenu() {
    if (!menuToggle || !navigation) return;

    menuToggle.classList.remove("active");
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
      if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeMenu();
      }
    });
  }

  // LANGUAGE SWITCH
  const languageButton = document.querySelector(".language-switch");

  let currentLanguage = "fr";

  function changeLanguage(language) {

    currentLanguage = language;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-fr][data-en]").forEach(element => {

      const translatedText = element.getAttribute(`data-${language}`);

      if (translatedText !== null) {
        element.innerHTML = translatedText;
      }

    });

    if (languageButton) {
      languageButton.textContent = language === "fr" ? "EN" : "FR";
      languageButton.setAttribute(
        "aria-label",
        language === "fr" ? "Switch to English" : "Passer en français"
      );
    }

    try {
      localStorage.setItem("darChattLanguage", language);
    } catch (error) {
      // The site still works if browser storage is unavailable.
    }
  }

  if (languageButton) {

    languageButton.addEventListener("click", () => {

      const nextLanguage = currentLanguage === "fr" ? "en" : "fr";

      changeLanguage(nextLanguage);

    });

  }

  // RESTORE LANGUAGE PREFERENCE
  try {
    const savedLanguage = localStorage.getItem("darChattLanguage");

    if (savedLanguage === "en" || savedLanguage === "fr") {
      changeLanguage(savedLanguage);
    }
  } catch (error) {
    // Default language remains French.
  }

  // SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }

  // GALLERY LIGHTBOX
  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const closeButton = document.querySelector(".lightbox-close");
  const previousButton = document.querySelector(".lightbox-prev");
  const nextButton = document.querySelector(".lightbox-next");

  const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item")
  );

  let currentImageIndex = 0;

  function showImage(index) {

    if (!lightbox || !lightboxImage || galleryItems.length === 0) {
      return;
    }

    currentImageIndex =
      (index + galleryItems.length) % galleryItems.length;

    const selectedItem = galleryItems[currentImageIndex];

    const image = selectedItem.querySelector("img");

    const fullImage = selectedItem.dataset.full || image?.src;

    if (!fullImage) return;

    lightboxImage.src = fullImage;
    lightboxImage.alt = image?.alt || "Dar Chatt gallery photo";

  }

  function openLightbox(index) {

    if (!lightbox) return;

    showImage(index);

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeButton?.focus();

  }

  function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (lightboxImage) {
      lightboxImage.src = "";
    }

  }

  galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {
      openLightbox(index);
    });

  });

  closeButton?.addEventListener("click", closeLightbox);

  previousButton?.addEventListener("click", () => {
    showImage(currentImageIndex - 1);
  });

  nextButton?.addEventListener("click", () => {
    showImage(currentImageIndex + 1);
  });

  lightbox?.addEventListener("click", event => {

    if (event.target === lightbox) {
      closeLightbox();
    }

  });

  // KEYBOARD CONTROLS
  document.addEventListener("keydown", event => {

    if (!lightbox?.classList.contains("active")) return;

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowRight") {
      showImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      showImage(currentImageIndex - 1);
    }

  });

});
