
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const year = document.getElementById("year");

  // Footer year
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mobile navigation
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", event => {
      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Contact form
  const contactForm = document.getElementById("contactForm");
  const submitButton = document.getElementById("submitButton");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", async event => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const originalButton = submitButton.innerHTML;

      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
      formStatus.textContent = "";
      formStatus.className = "form-status";

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: {
            Accept: "application/json"
          }
        });

        if (response.ok) {
          formStatus.textContent =
            "Your inquiry has been sent successfully. Thank you!";
          formStatus.classList.add("success");
          contactForm.reset();
        } else {
          formStatus.textContent =
            "Sorry, your message could not be sent. Please try again or email us at errix.contact@gmail.com.";
          formStatus.classList.add("error");
        }
      } catch (error) {
        formStatus.textContent =
          "A connection error occurred. Please try again or email errix.contact@gmail.com.";
        formStatus.classList.add("error");
      } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButton;
      }
    });
  }
});
