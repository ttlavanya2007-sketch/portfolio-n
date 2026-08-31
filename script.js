// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealItems = document.querySelectorAll(
    ".section, .service-card, .skill-card, .project-card, .certificate-card, .about-copy, .about-photo-wrap, .hero-content, .hero-visual"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
    }
);

revealItems.forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
});


// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});


// ===============================
// STAGGER ANIMATIONS
// ===============================

document.querySelectorAll(".service-card").forEach((card, index) => {
    card.style.transitionDelay = `${index * 80}ms`;
});

document.querySelectorAll(".skill-card").forEach((card, index) => {
    card.style.transitionDelay = `${index * 70}ms`;
});

document.querySelectorAll(".project-card").forEach((card, index) => {
    card.style.transitionDelay = `${index * 120}ms`;
});

document.querySelectorAll(".certificate-card").forEach((card, index) => {
    card.style.transitionDelay = `${index * 120}ms`;
});


// ===============================
// SMOOTH NAVIGATION
// ===============================

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");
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