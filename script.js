
/* ==============================
   NOVA WEB — JAVASCRIPT
============================== */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navigationLinks = document.querySelectorAll(".nav-link, .nav-cta");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

    // Close the mobile menu when clicking outside it.

    document.addEventListener("click", event => {

        const clickedInsideMenu = navLinks.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });

}


/* CURRENT YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* ACTIVE NAVIGATION LINK */

const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navigationLinks.forEach(link => {

                    const linkTarget = link.getAttribute("href");

                    if (linkTarget === `#${currentId}`) {
                        link.classList.add("active");
                    } else {
                        link.classList.remove("active");
                    }

                });

            }

        });

    }, {
        rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

}


/* ==============================
   FORMSPREE CONTACT FORM
============================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const submitButton = document.getElementById("submitButton");
    const formStatus = document.getElementById("formStatus");

    const originalButtonText = "Send project inquiry ↗";

    contactForm.addEventListener("submit", async event => {

        event.preventDefault();

        // Clear previous messages.

        formStatus.textContent = "";
        formStatus.className = "form-status";

        // Prevent multiple submissions.

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {

            const response = await fetch(contactForm.action, {

                method: "POST",

                body: new FormData(contactForm),

                headers: {
                    "Accept": "application/json"
                }

            });

            if (response.ok) {

                formStatus.textContent =
                    "Your message has been sent successfully! We'll get back to you soon.";

                formStatus.classList.add("success");

                contactForm.reset();

            } else {

                let errorMessage =
                    "Something went wrong. Please try again.";

                try {

                    const result = await response.json();

                    if (result.errors && result.errors.length > 0) {

                        errorMessage = result.errors
                            .map(error => error.message)
                            .join(" ");

                    }

                } catch (error) {
                    // Use the default error message.
                }

                formStatus.textContent = errorMessage;
                formStatus.classList.add("error");

            }

        } catch (error) {

            formStatus.textContent =
                "Unable to send your message. Please check your internet connection and try again.";

            formStatus.classList.add("error");

        }

        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;

    });

}
