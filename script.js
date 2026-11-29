/* =====================================
   ERRIX — MAIN JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // CURRENT YEAR
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });


        // Close menu after clicking a link
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");

            });

        });


        // Close menu with Escape
        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");

            }

        });

    }


    // CONTACT FORM
    const contactForm = document.getElementById("contactForm");
    const submitButton = document.getElementById("submitButton");
    const formStatus = document.getElementById("formStatus");

    if (contactForm && submitButton && formStatus) {

        contactForm.addEventListener("submit", async event => {

            event.preventDefault();

            formStatus.textContent = "";
            formStatus.className = "form-status";

            // Prevent accidental double submissions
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
                        "Your message has been sent successfully. Thank you for contacting ERRIX!";

                    formStatus.classList.add("success");

                    contactForm.reset();

                } else {

                    let errorMessage =
                        "Something went wrong. Please try again or email us directly.";

                    try {
                        const result = await response.json();

                        if (result.errors && result.errors.length > 0) {
                            errorMessage = result.errors
                                .map(error => error.message)
                                .join(" ");
                        }
                    } catch (error) {
                        // Keep the default error message
                    }

                    formStatus.textContent = errorMessage;
                    formStatus.classList.add("error");

                }

            } catch (error) {

                formStatus.textContent =
                    "Your message could not be sent. Please check your connection or email errix.contact@gmail.com.";

                formStatus.classList.add("error");

            } finally {

                submitButton.disabled = false;
                submitButton.innerHTML =
                    'Send project inquiry <span>↗</span>';

            }

        });

    }

});
