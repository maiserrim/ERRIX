
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", isOpen);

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

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });


        // Close menu when clicking outside

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navLinks.classList.remove("active");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            }

        });

    }



    // =====================================
    // AUTOMATIC FOOTER YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }



    // =====================================
    // ACTIVE NAVIGATION LINK
    // =====================================

    const sections = document.querySelectorAll("main section[id]");

    const sectionLinks = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );


    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    sectionLinks.forEach(link => {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === `#${entry.target.id}`
                        );

                    });

                }

            });

        }, {
            rootMargin: "-35% 0px -55% 0px"
        });


        sections.forEach(section => {

            observer.observe(section);

        });

    }



    // =====================================
    // CONTACT FORM - FORMSPREE
    // =====================================

    const contactForm = document.getElementById("contactForm");

    const submitButton = document.getElementById("submitButton");

    const formStatus = document.getElementById("formStatus");


    if (contactForm && submitButton && formStatus) {

        const originalButtonText = "Send project inquiry ↗";


        contactForm.addEventListener("submit", async event => {

            event.preventDefault();


            // Prevent multiple submissions

            if (submitButton.disabled) {

                return;

            }


            // Show loading state

            submitButton.disabled = true;

            submitButton.textContent = "Sending...";


            formStatus.textContent = "";

            formStatus.className = "form-status";


            try {

                const formData = new FormData(contactForm);


                const response = await fetch(contactForm.action, {

                    method: "POST",

                    body: formData,

                    headers: {
                        "Accept": "application/json"
                    }

                });


                const result = await response.json();


                if (response.ok) {

                    // SUCCESS

                    formStatus.textContent =
                        "Your message has been sent successfully! We'll get back to you soon.";

                    formStatus.classList.add("success");


                    // Clear form

                    contactForm.reset();


                } else {

                    // FORMSPREE ERROR

                    const errorMessage = result.errors
                        ? result.errors.map(error => error.message).join(" ")
                        : "Something went wrong. Please try again.";

                    throw new Error(errorMessage);

                }


            } catch (error) {

                // NETWORK OR SERVER ERROR

                console.error("Contact form error:", error);

                formStatus.textContent =
                    "Sorry, your message could not be sent. Please try again or email us at errix.contact@gmail.com.";

                formStatus.classList.add("error");

            } finally {

                // Restore button

                submitButton.disabled = false;

                submitButton.innerHTML = `${originalButtonText}`;

            }

        });

    }



    // =====================================
    // SMOOTH SCROLLING
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {

                return;

            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });



});
