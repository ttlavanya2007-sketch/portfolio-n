// Shrink the navbar after scrolling
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => navbar.classList.toggle("scrolled", window.scrollY > 30));

// Cards blossom in from the left every time they scroll into view
const cards = document.querySelectorAll(".service-card, .skill-card");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.intersectionRatio >= 0.15) entry.target.classList.add("show-bloom");
            else if (!entry.isIntersecting) entry.target.classList.remove("show-bloom");
        });
    }, { threshold: [0, 0.15] });

    cards.forEach((card) => {
        const position = Array.from(card.parentElement.children).indexOf(card);
        card.style.setProperty("--delay", (position % 4) * 0.15 + "s");
        card.classList.add("bloom");
        observer.observe(card);
    });
}

// Fan "blossom": cards start as a pile, open on scroll, then come forward one by one
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".project-grid, .certificate-grid").forEach((grid) => {
        const section = grid.closest("section");
        const cards = Array.from(grid.children);
        const last = cards.length - 1;
        const OPEN = 0.3; // share of the scroll used to open the fan

        const stage = document.createElement("div");
        stage.className = "fan-stage";
        stage.append(...section.children);
        section.append(stage);
        section.classList.add("fan-section");
        section.style.height = 150 + cards.length * 35 + "vh";
        grid.classList.add("fan");

        const controls = document.createElement("div");
        controls.className = "fan-controls";
        controls.innerHTML = '<button aria-label="Previous">←</button>' +
            cards.map(() => "<i></i>").join("") + '<button aria-label="Next">→</button>';
        stage.append(controls);
        const dots = controls.querySelectorAll("i");
        const [prev, next] = controls.querySelectorAll("button");
        let active = 0;

        const range = () => section.offsetHeight - window.innerHeight;
        const go = (i) => {
            i = Math.max(0, Math.min(last, i));
            const top = section.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top: top + range() * (OPEN + (1 - OPEN) * (i + 0.5) / cards.length), behavior: "smooth" });
        };

        const draw = () => {
            const p = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / range()));
            const open = Math.min(1, p / OPEN);
            active = Math.max(0, Math.min(last, Math.floor((p - OPEN) / (1 - OPEN) * cards.length)));
            const width = cards[0].offsetWidth;
            const gap = Math.min(width * 0.5, (grid.offsetWidth - width) / last);

            cards.forEach((card, i) => {
                const d = i - last / 2;
                const front = i === active && open === 1;
                const x = d * gap * open;
                const y = d * d * 16 * open - (front ? 28 : 0);
                const angle = d * 14 * open + (1 - open) * i * 2;
                card.style.transform = `translate(calc(-50% + ${x}px), ${y}px) rotate(${angle}deg)`;
                card.style.zIndex = i === active ? 20 : 10 - Math.abs(i - active);
            });
            dots.forEach((dot, i) => dot.classList.toggle("on", i === active));
        };

        prev.onclick = () => go(active - 1);
        next.onclick = () => go(active + 1);
        cards.forEach((card, i) => {
            card.addEventListener("click", (e) => { if (!e.target.closest("a")) go(i); });
            card.addEventListener("focusin", () => { if (i !== active) go(i); });
        });

        let startX = 0, startY = 0;
        grid.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, { passive: true });
        grid.addEventListener("touchend", (e) => {
            const dx = e.changedTouches[0].clientX - startX;
            const dy = e.changedTouches[0].clientY - startY;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(active + (dx < 0 ? 1 : -1));
        });

        window.addEventListener("scroll", draw, { passive: true });
        window.addEventListener("resize", draw);
        draw();
    });
}
