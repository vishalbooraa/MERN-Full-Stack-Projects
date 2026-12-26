const tabButtons = document.querySelectorAll(".about-titles [role='tab']");
const tabPanels = document.querySelectorAll(".about-content [role='tabpanel']");

tabButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        tabButtons.forEach((tab, tabIndex) => {
            const isSelected = tabIndex === index;
            tab.classList.toggle("active-title", isSelected);
            tab.setAttribute("aria-selected", String(isSelected));
        });
        tabPanels.forEach((panel, panelIndex) => {
            panel.classList.toggle("hide", panelIndex !== index);
        });
    });
});


// ---------------------------responsive--------------------------

const nav = document.querySelector(".nav");
const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const navBackdrop = document.querySelector(".nav-backdrop");
const navLinks = document.querySelectorAll(".navl a");
let menuCloseTimer;

function setMenuOpen(isOpen, restoreFocus = false) {
    window.clearTimeout(menuCloseTimer);
    nav.classList.remove("menu-closing");
    const wasOpen = nav.classList.contains("menu-open");
    nav.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);

    if (!isOpen && wasOpen && window.matchMedia("(max-width: 932px)").matches) {
        nav.classList.add("menu-closing");
        menuCloseTimer = window.setTimeout(() => {
            nav.classList.remove("menu-closing");
        }, 280);
    }

    if (restoreFocus) {
        (isOpen ? menuClose : menuToggle).focus();
    }
}

menuToggle.addEventListener("click", () => setMenuOpen(true, true));
menuClose.addEventListener("click", () => setMenuOpen(false, true));
navBackdrop.addEventListener("click", () => setMenuOpen(false, true));

navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("menu-open")) {
        setMenuOpen(false, true);
    }
});

window.matchMedia("(min-width: 933px)").addEventListener("change", (event) => {
    if (event.matches) {
        setMenuOpen(false);
    }
});

const revealElements = document.querySelectorAll(
    ".about .col1, .about .col2, .experience-section .eyebrow, .experience-section .section-title, " +
    ".services-section .eyebrow, .services-section .section-title, .service-card, " +
    ".experience-card, .portfolio-section .eyebrow, .portfolio-section .section-title, .project-card, " +
    ".process-section .eyebrow, .process-section .section-title, .process-card, " +
    ".certifications-section .eyebrow, .certifications-section .section-title, .certification-card, " +
    ".contact-left, .contact-right"
);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => {
        element.classList.add("scroll-reveal");
        revealObserver.observe(element);
    });

    document.documentElement.classList.add("reveal-ready");
}
