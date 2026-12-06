// ==========================================
// SETUP
// ==========================================

document.documentElement.classList.add("js");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const navbar = document.querySelector(".navbar");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const progressBar = document.querySelector(".scroll-progress");
const backToTop = document.querySelector(".back-to-top");


// ==========================================
// MOBILE MENU
// ==========================================

function setMenu(open) {
    navMenu.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
}

navToggle.addEventListener("click", () => {
    setMenu(!navMenu.classList.contains("open"));
});

// Close on Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
});

// Close when switching back to desktop width
window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) setMenu(false);
});


// ==========================================
// SMOOTH SCROLL FOR IN-PAGE LINKS
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        const target = targetId.length > 1 && document.querySelector(targetId);
        if (!target) return;

        event.preventDefault();
        setMenu(false);

        target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
        });

        history.pushState(null, "", targetId);
    });
});


// ==========================================
// ACTIVE NAV LINK (IntersectionObserver)
// ==========================================

function setActive(id) {
    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + id);
    });
}

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
    });
}, {
    // A section counts as "current" when it crosses the middle of the screen
    rootMargin: "-45% 0px -50% 0px"
});

sections.forEach((section) => sectionObserver.observe(section));


// ==========================================
// SCROLL EFFECTS: navbar, progress bar, back-to-top
// ==========================================

let ticking = false;

function onScroll() {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    navbar.classList.toggle("scrolled", scrollY > 20);
    backToTop.classList.toggle("show", scrollY > 600);
    progressBar.style.transform = `scaleX(${maxScroll > 0 ? scrollY / maxScroll : 0})`;

    ticking = false;
}

window.addEventListener("scroll", () => {
    if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
    }
}, { passive: true });

onScroll();


// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        // Stagger cards that appear together in a grid
        const siblings = [...entry.target.parentElement.children].filter((el) => el.classList.contains("reveal"));
        const index = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${Math.min(index, 6) * 80}ms`;

        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
    });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));


// ==========================================
// TYPING EFFECT FOR ROLE
// ==========================================

const typedEl = document.querySelector(".typed");

const roles = [
    "Aspiring Data Analyst",
    "Python & SQL Enthusiast",
    "Power BI Dashboard Builder",
    "Exploring Generative AI"
];

if (typedEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;

    function type() {
        const current = roles[roleIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typedEl.textContent = current.slice(0, charIndex);

        let delay = deleting ? 40 : 80;

        if (!deleting && charIndex === current.length) {
            delay = 2000;
            deleting = true;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 400;
        }

        setTimeout(type, delay);
    }

    setTimeout(type, 2500);
}


// ==========================================
// ANIMATED COUNTERS
// ==========================================

const counters = document.querySelectorAll("[data-count]");

function runCounter(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";

    if (prefersReducedMotion) {
        el.textContent = target + suffix;
        return;
    }

    const duration = 1200;
    const start = performance.now();

    function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            runCounter(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.6 });

counters.forEach((counter) => counterObserver.observe(counter));


// ==========================================
// COPY EMAIL BUTTON
// ==========================================

const toast = document.querySelector(".toast");

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".copy-email").forEach((button) => {
    button.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(button.dataset.email);
            showToast("Email copied to clipboard");
        } catch {
            showToast(button.dataset.email);
        }
    });
});


// ==========================================
// FOOTER YEAR
// ==========================================

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();