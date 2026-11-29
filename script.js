
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        menuToggle.classList.remove("active");
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close menu" : "Open menu"
            );

        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

    }


    // =====================================
    // FOOTER YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =====================================
    // TRANSLATIONS
    // =====================================

    const translations = {

        // ---------------------------------
        // FRENCH
        // ---------------------------------

        fr: {

            demoNotice: "Site conceptuel créé par ERRIX — non officiel.",

            navHome: "Accueil",
            navStory: "Notre histoire",
            navMenu: "Menu",
            navGallery: "Galerie",
            navContact: "Contact",
            orderNow: "Commander ↗",

            heroEyebrow: "BON GOÛT. BON MOMENT.",
            heroTitle: "Le plaisir de bien manger.",
            heroText: "Des saveurs généreuses, des ingrédients soigneusement choisis et un moment à partager.",
            discoverMenu: "Découvrir le menu",
            findUs: "Nous trouver",
            locationLabel: "Sousse, Tunisie",

            storyEyebrow: "BIENVENUE CHEZ BABA ALI",
            storyTitle: "La simplicité des bonnes choses.",
            storyText1: "Chez BABA ALI, chaque repas est une occasion de se retrouver autour de saveurs généreuses et de recettes appréciées.",
            storyText2: "Que vous ayez envie d'un sandwich, d'une pizza ou d'un repas à partager, découvrez une adresse gourmande à Sousse.",
            storyNote: "Un moment à savourer",
            exploreFood: "Explorer nos spécialités",

            highlight1Title: "Saveurs généreuses",
            highlight1Text: "Des plats faits pour être appréciés.",
            highlight2Title: "À Sousse",
            highlight2Text: "Une adresse gourmande en ville.",
            highlight3Title: "À partager",
            highlight3Text: "Des moments simples autour d'un repas.",

            menuEyebrow: "À DÉCOUVRIR",
            menuTitle: "Nos incontournables",
            menuSubtitle: "Quelques idées pour vous mettre en appétit.",

            dish1: "Sandwich Escalope",
            dish1Text: "Un sandwich généreux pour une pause gourmande.",
            dish2: "Pizza au thon",
            dish2Text: "Une pizza savoureuse à partager ou à déguster seul.",
            dish3: "Makloub Escalope",
            dish3Text: "Une option gourmande et généreuse.",

            menuDisclaimer: "Menu et prix affichés à titre indicatif dans cette démonstration.",
            orderOnline: "Commander en ligne",

            ctaEyebrow: "UNE PETITE ENVIE ?",
            ctaTitle: "Votre prochain repas vous attend.",
            ctaText: "Découvrez le menu et passez votre commande.",
            ctaButton: "Voir les commandes",

            galleryEyebrow: "EN IMAGES",
            galleryTitle: "Un aperçu gourmand.",
            gallerySubtitle: "Découvrez quelques images d'ambiance et de cuisine.",
            galleryDisclaimer: "Images illustratives — elles ne représentent pas nécessairement les plats ou les locaux du restaurant.",

            contactEyebrow: "VENEZ NOUS VOIR",
            contactTitle: "On vous attend chez BABA ALI.",
            contactText: "Retrouvez-nous à Sousse ou passez votre commande en ligne.",
            addressLabel: "Adresse",
            phoneLabel: "Téléphone",
            orderLabel: "Commande en ligne",
            orderLink: "Accéder à la commande",
            directions: "Obtenir l'itinéraire",

            formEyebrow: "CONTACT",
            formTitle: "Envoyez-nous un message.",
            formDescription: "Une question ou une demande ? Écrivez-nous.",
            formName: "Votre nom *",
            formEmail: "Adresse e-mail *",
            formPhone: "Numéro de téléphone",
            formMessage: "Votre message *",
            formSubmit: "Envoyer le message",

            footerText: "De bons moments commencent autour d'un bon repas.",
            backTop: "Retour en haut ↑",
            createdBy: "Concept de démonstration créé par"

        },


        // ---------------------------------
        // ENGLISH
        // ---------------------------------

        en: {

            demoNotice: "Website concept created by ERRIX — not an official website.",

            navHome: "Home",
            navStory: "Our Story",
            navMenu: "Menu",
            navGallery: "Gallery",
            navContact: "Contact",
            orderNow: "Order Now ↗",

            heroEyebrow: "GOOD FOOD. GOOD MOMENTS.",
            heroTitle: "The joy of eating well.",
            heroText: "Generous flavours, carefully selected ingredients and moments worth sharing.",
            discoverMenu: "Explore the Menu",
            findUs: "Find Us",
            locationLabel: "Sousse, Tunisia",

            storyEyebrow: "WELCOME TO BABA ALI",
            storyTitle: "The simple pleasure of good food.",
            storyText1: "At BABA ALI, every meal is an opportunity to come together and enjoy generous flavours and much-loved recipes.",
            storyText2: "Whether you are craving a sandwich, a pizza or a meal to share, discover a food destination in Sousse.",
            storyNote: "A moment to enjoy",
            exploreFood: "Explore Our Specialties",

            highlight1Title: "Generous Flavours",
            highlight1Text: "Food made to be enjoyed.",
            highlight2Title: "In Sousse",
            highlight2Text: "A food destination in the city.",
            highlight3Title: "Made to Share",
            highlight3Text: "Simple moments around a meal.",

            menuEyebrow: "TAKE A LOOK",
            menuTitle: "Our Favourites",
            menuSubtitle: "A few ideas to get you hungry.",

            dish1: "Escalope Sandwich",
            dish1Text: "A generous sandwich for a delicious break.",
            dish2: "Tuna Pizza",
            dish2Text: "A tasty pizza to share or enjoy on your own.",
            dish3: "Escalope Makloub",
            dish3Text: "A generous and satisfying choice.",

            menuDisclaimer: "Menu items and prices are indicative demo content.",
            orderOnline: "Order Online",

            ctaEyebrow: "FEELING HUNGRY?",
            ctaTitle: "Your next meal is waiting.",
            ctaText: "Explore the menu and place your order.",
            ctaButton: "View Ordering",

            galleryEyebrow: "A CLOSER LOOK",
            galleryTitle: "A taste of what's to come.",
            gallerySubtitle: "Explore a few food and atmosphere images.",
            galleryDisclaimer: "Illustrative images — they may not show the restaurant's actual food or premises.",

            contactEyebrow: "COME AND VISIT",
            contactTitle: "We look forward to welcoming you.",
            contactText: "Find us in Sousse or place your order online.",
            addressLabel: "Address",
            phoneLabel: "Phone",
            orderLabel: "Online Ordering",
            orderLink: "Go to ordering",
            directions: "Get Directions",

            formEyebrow: "CONTACT",
            formTitle: "Send us a message.",
            formDescription: "Have a question or a request? Write to us.",
            formName: "Your name *",
            formEmail: "Email address *",
            formPhone: "Phone number",
            formMessage: "Your message *",
            formSubmit: "Send Message",

            footerText: "Good moments start around good food.",
            backTop: "Back to top ↑",
            createdBy: "Demo concept created by"

        },


        // ---------------------------------
        // ARABIC
        // ---------------------------------

        ar: {

            demoNotice: "موقع تجريبي من تصميم ERRIX — غير رسمي.",

            navHome: "الرئيسية",
            navStory: "قصتنا",
            navMenu: "القائمة",
            navGallery: "معرض الصور",
            navContact: "اتصل بنا",
            orderNow: "اطلب الآن ↗",

            heroEyebrow: "مذاق طيب. أوقات جميلة.",
            heroTitle: "متعة الأكل الطيب.",
            heroText: "نكهات غنية، مكونات مختارة بعناية، ولحظات تستحق المشاركة.",
            discoverMenu: "اكتشف القائمة",
            findUs: "موقعنا",
            locationLabel: "سوسة، تونس",

            storyEyebrow: "مرحباً بكم في بابا علي",
            storyTitle: "بساطة الأشياء الطيبة.",
            storyText1: "في بابا علي، كل وجبة فرصة للاجتماع والاستمتاع بنكهات غنية ووصفات محبوبة.",
            storyText2: "سواء كنت ترغب في ساندويتش أو بيتزا أو وجبة للمشاركة، اكتشف وجهة للأكل في سوسة.",
            storyNote: "لحظة تستحق الاستمتاع",
            exploreFood: "اكتشف اختصاصاتنا",

            highlight1Title: "نكهات غنية",
            highlight1Text: "أطباق للاستمتاع بها.",
            highlight2Title: "في سوسة",
            highlight2Text: "وجهة للأكل في المدينة.",
            highlight3Title: "للمشاركة",
            highlight3Text: "لحظات جميلة حول مائدة الطعام.",

            menuEyebrow: "اكتشف",
            menuTitle: "اختياراتنا المميزة",
            menuSubtitle: "بعض الاقتراحات لفتح الشهية.",

            dish1: "ساندويتش إسكالوب",
            dish1Text: "ساندويتش غني لوجبة شهية.",
            dish2: "بيتزا بالتن",
            dish2Text: "بيتزا لذيذة للمشاركة أو للاستمتاع بها وحدك.",
            dish3: "مقلوب إسكالوب",
            dish3Text: "اختيار شهي وغني.",

            menuDisclaimer: "الأطباق والأسعار المعروضة هي أمثلة توضيحية في هذا الموقع التجريبي.",
            orderOnline: "اطلب عبر الإنترنت",

            ctaEyebrow: "هل تشعر بالجوع؟",
            ctaTitle: "وجبتك القادمة في انتظارك.",
            ctaText: "اكتشف القائمة وقم بطلبك.",
            ctaButton: "عرض الطلبات",

            galleryEyebrow: "بالصور",
            galleryTitle: "لمحة شهية.",
            gallerySubtitle: "اكتشف بعض صور الأجواء والمأكولات.",
            galleryDisclaimer: "صور توضيحية — قد لا تمثل الأطباق أو المكان الحقيقي للمطعم.",

            contactEyebrow: "زورونا",
            contactTitle: "ننتظركم في بابا علي.",
            contactText: "زورونا في سوسة أو اطلبوا عبر الإنترنت.",
            addressLabel: "العنوان",
            phoneLabel: "الهاتف",
            orderLabel: "الطلب عبر الإنترنت",
            orderLink: "الانتقال إلى الطلب",
            directions: "احصل على الاتجاهات",

            formEyebrow: "اتصل بنا",
            formTitle: "أرسل لنا رسالة.",
            formDescription: "هل لديك سؤال أو طلب؟ اكتب لنا.",
            formName: "اسمك *",
            formEmail: "البريد الإلكتروني *",
            formPhone: "رقم الهاتف",
            formMessage: "رسالتك *",
            formSubmit: "إرسال الرسالة",

            footerText: "الأوقات الجميلة تبدأ بوجبة طيبة.",
            backTop: "العودة إلى الأعلى ↑",
            createdBy: "موقع تجريبي من تصميم"

        }

    };


    // =====================================
    // LANGUAGE SWITCHING
    // =====================================

    const languageButtons = document.querySelectorAll(".lang-btn");

    function changeLanguage(language) {

        if (!translations[language]) {
            return;
        }

        const selectedTranslations = translations[language];

        document.documentElement.lang = language;

        document.documentElement.dir =
            language === "ar" ? "rtl" : "ltr";


        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.dataset.i18n;

            if (selectedTranslations[key] !== undefined) {
                element.textContent = selectedTranslations[key];
            }

        });


        languageButtons.forEach(button => {

            const isActive = button.dataset.lang === language;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });


        try {
            sessionStorage.setItem("babaAliLanguage", language);
        } catch (error) {
            // Language switching still works without session storage.
        }

    }


    languageButtons.forEach(button => {

        button.addEventListener("click", () => {

            changeLanguage(button.dataset.lang);

            closeMenu();

        });

    });


    // =====================================
    // RESTORE LANGUAGE
    // =====================================

    let savedLanguage = "fr";

    try {
        savedLanguage =
            sessionStorage.getItem("babaAliLanguage") || "fr";
    } catch (error) {
        savedLanguage = "fr";
    }

    changeLanguage(savedLanguage);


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
