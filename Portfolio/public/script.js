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

let menu=document.querySelector(".fa-sharp")
let closemenu=document.querySelector(".fa-x")
let navl=document.querySelector(".navl")
menu.addEventListener("click",()=>{
    navl.style.right="0";
});

closemenu.addEventListener("click",()=>{
    navl.style.right="-280px";
});

navl.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navl.style.right = "-280px";
    });
});

const revealElements = document.querySelectorAll(
    ".about .col1, .about .col2, .experience-section .eyebrow, .experience-section .section-title, " +
    ".experience-card, .portfolio-section .eyebrow, .portfolio-section .section-title, .project-card, " +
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
