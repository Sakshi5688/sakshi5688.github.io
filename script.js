"use strict";

/* =====================================================================
   1. CONFIG & CONTENT  —  edit this section to update the whole site
   ===================================================================== */

const CONFIG = {
    email: "chavansakshi568@gmail.com",
    github: "Sakshi5688",
    linkedin: "https://www.linkedin.com/in/sakshi-chavan-b5b7402b2/",
    // Optional: paste your Formspree endpoint here (https://formspree.io/f/xxxx)
    // so the contact form sends directly. If empty, it opens the visitor's email app.
    formEndpoint: ""
};

// Skill levels are self-assessed (0-100). Change them to what feels honest.
const SKILL_CATS = [
    { id: "all", label: "All" },
    { id: "lang", label: "Languages & Databases" },
    { id: "analytics", label: "Analytics & BI" },
    { id: "genai", label: "GenAI & Agents" },
    { id: "tools", label: "Tools" }
];

const SKILLS = [
    { name: "Python", cat: "lang", level: 85 },
    { name: "SQL / MySQL", cat: "lang", level: 80 },
    { name: "HTML / CSS", cat: "lang", level: 70 },
    { name: "JavaScript", cat: "lang", level: 60 },

    { name: "Power BI", cat: "analytics", level: 75 },
    { name: "Excel", cat: "analytics", level: 85 },
    { name: "Pandas & NumPy", cat: "analytics", level: 85 },
    { name: "Matplotlib & Seaborn", cat: "analytics", level: 80 },
    { name: "Data Cleaning & EDA", cat: "analytics", level: 85 },
    { name: "Statistical Analysis", cat: "analytics", level: 70 },

    { name: "LLMs & Prompt Engineering", cat: "genai", level: 70 },
    { name: "LangGraph (AI agents)", cat: "genai", level: 65 },
    { name: "Ollama / Local LLMs", cat: "genai", level: 65 },
    { name: "Multi-agent workflows", cat: "genai", level: 60 },

    { name: "Jupyter", cat: "tools", level: 85 },
    { name: "VS Code", cat: "tools", level: 85 },
    { name: "Git & GitHub", cat: "tools", level: 60 },
    { name: "Canva", cat: "tools", level: 80 }
];

// Radar chart axes (0-100)
const RADAR = [
    ["Python", 85],
    ["SQL", 80],
    ["Power BI", 75],
    ["Excel", 85],
    ["Data Viz", 80],
    ["GenAI", 68]
];

const PROJECT_FILTERS = [
    { id: "all", label: "All" },
    { id: "analytics", label: "Data Analytics" },
    { id: "ai", label: "GenAI & Agents" }
];

/* github: leave "" until the repository is public — the button is then hidden */
const PROJECTS = [
    {
        id: "sales",
        cat: "analytics",
        tag: "Trends",
        title: "Sales Data Analysis",
        summary: "Retail sales analysis covering trends, product performance and customer purchasing behavior.",
        problem: "Understand what drives sales and profit in retail data, and how customers buy across segments.",
        points: [
            "Cleaned the dataset and ran exploratory data analysis",
            "Analyzed sales and profit by category, region, city and payment mode",
            "Compared purchasing behavior across gender and age groups",
            "Visualized the findings with Matplotlib and Seaborn"
        ],
        outcome: "Turned raw retail data into clear trends on product performance and customer behavior that support business decisions.",
        tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
        github: "https://github.com/Sakshi5688/Sales-Data-Analysis"
    },
    {
        id: "student",
        cat: "analytics",
        tag: "Performance",
        title: "Student Performance Analysis",
        summary: "How study habits, attendance and previous scores affect academic results, and who is at risk.",
        problem: "Find which factors influence student performance and identify students who may need support.",
        points: [
            "Cleaned the data and performed exploratory analysis",
            "Ran correlation analysis on study habits, attendance and previous scores",
            "Created performance categories to flag at-risk students"
        ],
        outcome: "Showed how habits and attendance relate to results and produced a way to spot at-risk students early.",
        tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
        github: "https://github.com/Sakshi5688/Student_Performance_Analysis"
    },
    {
        id: "covid",
        cat: "analytics",
        tag: "Pandemic",
        title: "COVID-19 Global Data Analysis",
        summary: "End-to-end analysis of a large COVID-19 dataset: cases, deaths, vaccinations and population metrics.",
        problem: "Make sense of a large global dataset and communicate the key trends clearly.",
        points: [
            "Cleaned the data and engineered new features",
            "Analyzed global trends and country-wise cases and deaths",
            "Studied vaccination rates and population-based metrics",
            "Built visualizations to communicate the main insights"
        ],
        outcome: "Delivered an end-to-end analysis from messy data to visual insights on how the pandemic evolved across countries.",
        tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
        github: "https://github.com/Sakshi5688/COVID-19_Data_Analysis"
    },
    {
        id: "support-bot",
        cat: "ai",
        tag: "LangGraph",
        status: "In progress",
        title: "Customer Support Chatbot",
        summary: "A customer support assistant built as a LangGraph workflow and powered by a local LLM through Ollama.",
        problem: "Build a support assistant whose conversation flow is structured as a graph, running fully on a local model.",
        points: [
            "Designed the conversation as a LangGraph graph of connected steps",
            "Runs locally with Ollama (Qwen2.5 3B), so no API costs",
            "Terminal version is working; a web UI and more features are being added"
        ],
        outcome: "A working terminal chatbot, now being extended with a user interface and extra features.",
        tools: ["Python", "LangGraph", "Ollama", "Qwen2.5"],
        github: ""
    },
    {
        id: "recruit",
        cat: "ai",
        tag: "Multi-agent",
        title: "Recruitment Multi-Agent Matcher",
        summary: "HR uploads candidate and job CSV files, and a multi-agent system matches candidates to jobs.",
        problem: "Speed up candidate-to-job matching for recruiters by automating the first screening pass.",
        points: [
            "HR uploads candidate and job CSV files through the app",
            "Agents orchestrated with LangGraph, using a local LLM via Ollama",
            "Results and data stored in SQLite"
        ],
        outcome: "An end-to-end prototype that turns two CSV uploads into candidate-job matches.",
        tools: ["Python", "LangGraph", "Ollama", "SQLite", "CSV"],
        github: ""
    }
];

const CERT_FILTERS = [
    { id: "all", label: "All" },
    { id: "analytics", label: "Data Analytics" },
    { id: "genai", label: "GenAI" },
    { id: "security", label: "Cybersecurity" }
];

const CERTS = [
    { cat: "analytics", issuer: "Techscaler Solutions", title: "Data Analytics Course", type: "Course",
      text: "Covered Excel, Power BI, SQL and Python, plus machine learning concepts such as KNN, Linear Regression, Logistic Regression and Decision Trees." },
    { cat: "analytics", issuer: "Deloitte Australia", title: "Data Analytics Job Simulation", type: "Job simulation",
      text: "Practical simulation focused on analyzing data and developing business insights." },
    { cat: "analytics", issuer: "Quantium", title: "Data Analytics Job Simulation", type: "Job simulation",
      text: "Practical simulation involving data analysis, customer insights and business decision-making." },
    { cat: "genai", issuer: "Tata", title: "GenAI Powered Data Analytics Job Simulation", type: "Job simulation",
      text: "Applied Generative AI concepts and data analytics to business problems." },
    { cat: "analytics", issuer: "Accenture North America", title: "Data Analytics Job Simulation", type: "Job simulation",
      text: "Practical simulation focused on data-driven insights and business problem solving." },
    { cat: "security", issuer: "Tata", title: "Cybersecurity Analyst Job Simulation", type: "Job simulation",
      text: "Simulation focused on security analysis, risk awareness and problem solving." }
];


/* =====================================================================
   2. HELPERS
   ===================================================================== */

document.documentElement.classList.add("js");

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* ignore */ } }
};

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

const toastEl = $(".toast");
let toastTimer;

function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function levelWord(level) {
    if (level >= 75) return "Proficient";
    if (level >= 60) return "Intermediate";
    return "Learning";
}


/* =====================================================================
   3. THEME (dark / light)
   ===================================================================== */

function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = theme === "light" ? "#f7f5f1" : "#050b13";
    $$(".theme-toggle").forEach((btn) => btn.setAttribute("aria-pressed", String(theme === "light")));
    document.dispatchEvent(new Event("themechange"));
}

function toggleTheme() {
    const next = currentTheme() === "light" ? "dark" : "light";
    store.set("theme", next);
    applyTheme(next);
}

$$(".theme-toggle").forEach((btn) => btn.addEventListener("click", toggleTheme));
applyTheme(currentTheme());


/* =====================================================================
   4. NAVIGATION: mobile menu, smooth scroll, active link, scroll effects
   ===================================================================== */

const navbar = $(".navbar");
const navToggle = $(".nav-toggle");
const navMenu = $("#nav-menu");
const navLinks = $$(".nav-links a");
const sections = $$("main section[id]");
const progressBar = $(".scroll-progress");
const backToTop = $(".back-to-top");

function setMenu(open) {
    navMenu.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
}

navToggle.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
window.addEventListener("resize", () => { if (window.innerWidth > 1100) setMenu(false); });

function scrollToId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    setMenu(false);
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", "#" + id);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (href.length < 2 || !document.getElementById(href.slice(1))) return;
        event.preventDefault();
        scrollToId(href.slice(1));
    });
});

function setActive(id) {
    navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + id));
}

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
}, { rootMargin: "-45% 0px -50% 0px" });

sections.forEach((s) => sectionObserver.observe(s));

let ticking = false;

function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    navbar.classList.toggle("scrolled", y > 20);
    backToTop.classList.toggle("show", y > 600);
    progressBar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    ticking = false;
}

window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });
onScroll();


/* =====================================================================
   5. REVEAL ON SCROLL
   ===================================================================== */

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const siblings = [...entry.target.parentElement.children].filter((el) => el.classList.contains("reveal"));
        entry.target.style.transitionDelay = `${Math.min(siblings.indexOf(entry.target), 6) * 80}ms`;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
        // clear the stagger delay afterwards so hover effects stay snappy
        setTimeout(() => { entry.target.style.transitionDelay = ""; }, 1300);
    });
}, { threshold: 0.12 });

function observeReveal(root = document) {
    $$(".reveal:not(.visible)", root).forEach((el) => revealObserver.observe(el));
}


/* =====================================================================
   6. HERO: typing roles + counters
   ===================================================================== */

const typedEl = $(".typed");
const ROLES = [
    "Data Analyst & GenAI Explorer",
    "Python & SQL Developer",
    "Power BI Dashboard Builder",
    "LangGraph Agent Builder"
];

if (typedEl && !reduceMotion) {
    let roleIndex = 0;
    let charIndex = ROLES[0].length;
    let deleting = true;

    const type = () => {
        const current = ROLES[roleIndex];
        charIndex += deleting ? -1 : 1;
        typedEl.textContent = current.slice(0, charIndex);

        let delay = deleting ? 40 : 80;
        if (!deleting && charIndex === current.length) { delay = 2000; deleting = true; }
        else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % ROLES.length; delay = 400; }

        setTimeout(type, delay);
    };

    setTimeout(type, 2500);
}

function runCounter(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = target + suffix; return; }

    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
    };

    el.textContent = "0" + suffix;
    requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) { runCounter(entry.target); observer.unobserve(entry.target); }
    });
}, { threshold: 0.6 });

$$("[data-count]").forEach((el) => counterObserver.observe(el));


/* =====================================================================
   7. SKILLS: tabs + level bars + radar chart
   ===================================================================== */

const skillTabs = $("#skill-tabs");
const skillList = $("#skill-list");
let activeSkillCat = "all";

function renderSkillTabs() {
    skillTabs.innerHTML = SKILL_CATS.map((c) =>
        `<button type="button" class="tab" role="tab" data-cat="${c.id}" aria-selected="${c.id === activeSkillCat}">${esc(c.label)}</button>`
    ).join("");
}

function renderSkills() {
    const items = SKILLS.filter((s) => activeSkillCat === "all" || s.cat === activeSkillCat);

    skillList.innerHTML = items.map((s, i) => `
        <div class="skill-row" style="animation-delay:${i * 35}ms">
            <div class="skill-meta"><span>${esc(s.name)}</span><span class="skill-level">${levelWord(s.level)}</span></div>
            <div class="bar"><i style="--w:${s.level}%"></i></div>
        </div>`).join("");

    requestAnimationFrame(() => requestAnimationFrame(() => {
        $$(".bar i", skillList).forEach((bar) => bar.classList.add("go"));
    }));
}

skillTabs.addEventListener("click", (event) => {
    const btn = event.target.closest(".tab");
    if (!btn) return;
    activeSkillCat = btn.dataset.cat;
    renderSkillTabs();
    renderSkills();
});

renderSkillTabs();
renderSkills();

/* Radar chart drawn on a canvas, so it needs no library */
const radar = $("#radar");
let radarProgress = reduceMotion ? 1 : 0;

function drawRadar() {
    if (!radar) return;

    const size = radar.clientWidth;
    if (!size) return;

    const dpr = window.devicePixelRatio || 1;
    radar.width = size * dpr;
    radar.height = size * dpr;

    const ctx = radar.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);

    const css = getComputedStyle(document.documentElement);
    const accent = css.getPropertyValue("--accent").trim();
    const grid = css.getPropertyValue("--border-soft").trim();
    const label = css.getPropertyValue("--soft").trim();

    const n = RADAR.length;
    const cx = size / 2;
    const cy = size / 2;
    const R = size / 2 - 46;
    const angle = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const point = (i, r) => [cx + Math.cos(angle(i)) * r, cy + Math.sin(angle(i)) * r];

    ctx.lineWidth = 1;
    ctx.strokeStyle = grid;

    // rings
    for (let ring = 1; ring <= 4; ring++) {
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
            const [x, y] = point(i, (R * ring) / 4);
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
    }

    // axes + labels
    ctx.font = "500 13px Inter, Arial, sans-serif";
    ctx.fillStyle = label;
    for (let i = 0; i < n; i++) {
        const [x, y] = point(i, R);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.stroke();

        const [lx, ly] = point(i, R + 22);
        const cos = Math.cos(angle(i));
        ctx.textAlign = Math.abs(cos) < 0.2 ? "center" : cos > 0 ? "left" : "right";
        ctx.textBaseline = "middle";
        ctx.fillText(RADAR[i][0], lx + (cos > 0.2 ? -8 : cos < -0.2 ? 8 : 0), ly);
    }

    // data shape
    ctx.beginPath();
    RADAR.forEach(([, value], i) => {
        const [x, y] = point(i, R * (value / 100) * radarProgress);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 2;
    ctx.strokeStyle = accent;
    ctx.stroke();

    // dots
    ctx.fillStyle = accent;
    RADAR.forEach(([, value], i) => {
        const [x, y] = point(i, R * (value / 100) * radarProgress);
        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, Math.PI * 2);
        ctx.fill();
    });
}

function animateRadar() {
    if (reduceMotion) { radarProgress = 1; drawRadar(); return; }

    const start = performance.now();
    const duration = 1000;

    const frame = (now) => {
        const p = Math.min((now - start) / duration, 1);
        radarProgress = 1 - Math.pow(1 - p, 3);
        drawRadar();
        if (p < 1) requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
}

if (radar) {
    new IntersectionObserver((entries, observer) => {
        if (entries[0].isIntersecting) { animateRadar(); observer.disconnect(); }
    }, { threshold: 0.3 }).observe(radar);

    let resizeTimer;
    window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(drawRadar, 120); });
    document.addEventListener("themechange", drawRadar);
    drawRadar();
}


/* =====================================================================
   8. PROJECTS: filters, cards, details modal
   ===================================================================== */

const projectFilters = $("#project-filters");
const projectGrid = $("#project-grid");
const modal = $("#project-modal");
const modalBody = $("#modal-body");
let activeProjectFilter = "all";

function renderProjectFilters() {
    projectFilters.innerHTML = PROJECT_FILTERS.map((f) =>
        `<button type="button" class="filter-btn" data-filter="${f.id}" aria-pressed="${f.id === activeProjectFilter}">${esc(f.label)}</button>`
    ).join("");
}

function renderProjects(initial) {
    const items = PROJECTS.filter((p) => activeProjectFilter === "all" || p.cat === activeProjectFilter);

    projectGrid.innerHTML = items.map((p, i) => `
        <article class="card project-card ${initial ? "reveal" : "pop"}" style="${initial ? "" : `animation-delay:${i * 60}ms`}">
            <div class="card-top">
                <span class="pill">${esc(p.tag)}</span>
                ${p.status ? `<span class="pill status">${esc(p.status)}</span>` : ""}
            </div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
            <div class="tag-list">${p.tools.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
            <div class="card-actions">
                <button type="button" class="link-btn" data-project="${p.id}">Details <span aria-hidden="true">→</span></button>
                ${p.github ? `<a class="link-btn" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub <span aria-hidden="true">→</span></a>` : ""}
            </div>
        </article>`).join("");

    if (initial) observeReveal(projectGrid);
}

function openProject(id) {
    const p = PROJECTS.find((item) => item.id === id);
    if (!p) return;

    modalBody.innerHTML = `
        <div class="card-top" style="justify-content:flex-start">
            <span class="pill">${esc(p.tag)}</span>
            ${p.status ? `<span class="pill status">${esc(p.status)}</span>` : ""}
        </div>
        <h3 id="modal-title">${esc(p.title)}</h3>
        <h4>The problem</h4>
        <p>${esc(p.problem)}</p>
        <h4>What I did</h4>
        <ul class="points">${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <h4>Outcome</h4>
        <p>${esc(p.outcome)}</p>
        <h4>Tools</h4>
        <div class="tag-list">${p.tools.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <div class="card-actions">
            ${p.github
                ? `<a class="primary-btn" href="${esc(p.github)}" target="_blank" rel="noopener">View on GitHub <span aria-hidden="true">→</span></a>`
                : `<a class="secondary-btn" href="#contact" data-close-modal>Ask me about it</a>`}
        </div>`;

    modal.showModal();
}

projectFilters.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;
    activeProjectFilter = btn.dataset.filter;
    renderProjectFilters();
    renderProjects(false);
});

projectGrid.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-project]");
    if (btn) openProject(btn.dataset.project);
});

modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest(".modal-close") || event.target.closest("[data-close-modal]")) {
        modal.close();
    }
});

renderProjectFilters();
renderProjects(true);


/* =====================================================================
   9. LIVE GITHUB STATS (hidden if the API can't be reached)
   ===================================================================== */

async function loadGitHub() {
    const box = $("#github-live");
    if (!box) return;

    try {
        const base = `https://api.github.com/users/${CONFIG.github}`;
        const [userRes, repoRes] = await Promise.all([fetch(base), fetch(`${base}/repos?sort=updated&per_page=8`)]);
        if (!userRes.ok || !repoRes.ok) throw new Error("GitHub API unavailable");

        const user = await userRes.json();
        const repos = (await repoRes.json()).filter((r) => !r.fork).slice(0, 4);

        box.innerHTML = `
            <p class="gh-title">LIVE FROM GITHUB</p>
            <div class="gh-stats">
                <div><strong>${esc(user.public_repos)}</strong><span>REPOSITORIES</span></div>
                <div><strong>${esc(user.followers)}</strong><span>FOLLOWERS</span></div>
            </div>
            <div class="gh-repos">
                ${repos.map((r) => `<a href="${esc(r.html_url)}" target="_blank" rel="noopener">${esc(r.name)}</a>`).join("")}
            </div>`;
        box.hidden = false;
    } catch {
        box.hidden = true;
    }
}

loadGitHub();


/* =====================================================================
   10. CERTIFICATES: filters + cards
   ===================================================================== */

const certFilters = $("#cert-filters");
const certGrid = $("#cert-grid");
let activeCertFilter = "all";

function renderCertFilters() {
    certFilters.innerHTML = CERT_FILTERS.map((f) =>
        `<button type="button" class="filter-btn" data-filter="${f.id}" aria-pressed="${f.id === activeCertFilter}">${esc(f.label)}</button>`
    ).join("");
}

function renderCerts(initial) {
    const items = CERTS.filter((c) => activeCertFilter === "all" || c.cat === activeCertFilter);

    certGrid.innerHTML = items.map((c, i) => `
        <article class="card certificate-card ${initial ? "reveal" : "pop"}" style="${initial ? "" : `animation-delay:${i * 60}ms`}">
            <span class="issuer">${esc(c.issuer)}</span>
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.text)}</p>
            <span class="pill">${esc(c.type)}</span>
        </article>`).join("");

    if (initial) observeReveal(certGrid);
}

certFilters.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;
    activeCertFilter = btn.dataset.filter;
    renderCertFilters();
    renderCerts(false);
});

renderCertFilters();
renderCerts(true);

observeReveal();


/* =====================================================================
   11. CONTACT: copy email + form
   ===================================================================== */

async function copyEmail() {
    try {
        await navigator.clipboard.writeText(CONFIG.email);
        showToast("Email copied to clipboard");
    } catch {
        showToast(CONFIG.email);
    }
}

$$(".copy-email").forEach((btn) => btn.addEventListener("click", copyEmail));

const form = $("#contact-form");
const formStatus = $("#form-status");

function setStatus(message, kind) {
    formStatus.textContent = message;
    formStatus.className = "form-status" + (kind ? " " + kind : "");
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const data = Object.fromEntries(new FormData(form));
    if (data._gotcha) return; // spam bot

    if (CONFIG.formEndpoint) {
        setStatus("Sending…");
        try {
            const res = await fetch(CONFIG.formEndpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(data)
            });
            if (!res.ok) throw new Error("Request failed");
            form.reset();
            setStatus("Thanks! Your message was sent.", "ok");
        } catch {
            setStatus("Couldn't send the message. Please email me directly.", "err");
        }
        return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
    window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app…", "ok");
});


/* =====================================================================
   12. CHAT ASSISTANT (simple keyword-based, no AI model or API)
   ===================================================================== */

const chatToggle = $("#chat-toggle");
const chatPanel = $("#chat-panel");
const chatLog = $("#chat-log");
const chatForm = $("#chat-form");
const chatInput = $("#chat-input");
const chatSuggest = $("#chat-suggest");

const list = (items) => items.join(", ");

const KB = [
    { keys: ["hello", "hi", "hey", "namaste"],
      answer: () => "Hi! Ask me about Sakshi's skills, projects, GenAI work, certificates or how to contact her." },
    { keys: ["skill", "tech", "stack", "know", "tool"],
      answer: () => `Core skills: ${list(["Python", "SQL", "Power BI", "Excel", "Pandas", "NumPy", "Matplotlib", "Seaborn"])}.\nOn the GenAI side: LLMs, prompt engineering, LangGraph and Ollama.` },
    { keys: ["project", "work", "built", "portfolio"],
      answer: () => "Projects:\n" + PROJECTS.map((p) => `• ${p.title}`).join("\n") + "\n\nOpen the Projects section and click Details on any card for the full story." },
    { keys: ["genai", "gen ai", "ai", "llm", "langgraph", "agent", "ollama", "chatbot"],
      answer: () => "GenAI work: a LangGraph customer support chatbot running on a local LLM (Ollama), and a recruitment multi-agent matcher that pairs candidates with jobs. She is also working on GenAI as an intern." },
    { keys: ["intern", "experience", "job", "working"],
      answer: () => "Sakshi is currently a GenAI intern, and she has completed job simulations with Deloitte, Quantium, Accenture and Tata. A detailed write-up of the internship project is coming soon." },
    { keys: ["certificate", "certification", "course", "simulation"],
      answer: () => "Certificates:\n" + CERTS.map((c) => `• ${c.issuer}: ${c.title}`).join("\n") },
    { keys: ["education", "study", "degree", "college", "diploma", "graduate"],
      answer: () => "B.E. in Computer Engineering (2023-2026) and a Diploma in Information Technology (2020-2023)." },
    { keys: ["power bi", "excel", "sql", "python", "analytics", "analyst", "data"],
      answer: () => "Sakshi's analytics work covers data cleaning, EDA, visualization and dashboards using Python, SQL, Power BI and Excel. See the Sales, Student Performance and COVID-19 projects." },
    { keys: ["hire", "available", "open", "opportunity", "looking"],
      answer: () => "Yes, Sakshi is open to Data Analyst and GenAI opportunities. Use the contact form or email her." },
    { keys: ["contact", "email", "reach", "linkedin", "github", "resume", "cv"],
      answer: () => `Email: ${CONFIG.email}\nLinkedIn and GitHub links are in the Contact section, and the resume can be downloaded from the top-right button.` }
];

const FALLBACK = "I'm a simple assistant, so I only know what's on this site. Try asking about skills, projects, GenAI work, certificates or contact details.";

function addMessage(text, who) {
    const el = document.createElement("div");
    el.className = "msg " + who;
    el.textContent = text;
    chatLog.appendChild(el);
    chatLog.scrollTop = chatLog.scrollHeight;
}

function answerFor(question) {
    const q = " " + question.toLowerCase() + " ";
    let best = null;
    let bestScore = 0;

    KB.forEach((item) => {
        const score = item.keys.filter((k) => q.includes(k.length <= 3 ? ` ${k} ` : k)).length;
        // ">=" so that on a tie the more specific (later) topic wins
        if (score > 0 && score >= bestScore) { bestScore = score; best = item; }
    });

    return best ? best.answer() : FALLBACK;
}

function ask(question) {
    const text = question.trim();
    if (!text) return;
    addMessage(text, "user");
    setTimeout(() => addMessage(answerFor(text), "bot"), reduceMotion ? 0 : 350);
}

function setChat(open) {
    chatPanel.hidden = !open;
    chatToggle.setAttribute("aria-expanded", String(open));
    if (open) chatInput.focus();
}

function openChat() { setChat(true); }

chatToggle.addEventListener("click", () => setChat(chatPanel.hidden));
$(".chat-close").addEventListener("click", () => { setChat(false); chatToggle.focus(); });

chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    ask(chatInput.value);
    chatInput.value = "";
});

chatSuggest.innerHTML = ["Skills", "Projects", "GenAI work", "Certificates", "Contact"]
    .map((s) => `<button type="button">${s}</button>`).join("");

chatSuggest.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (btn) ask(btn.textContent);
});

addMessage("Hi! I'm a small built-in assistant (no AI model), so I only answer from what's on this site. Pick a topic below or type a question.", "bot");


/* =====================================================================
   13. QUICK SEARCH / COMMAND PALETTE (Ctrl+K or Cmd+K)
   ===================================================================== */

const palette = $("#palette");
const paletteInput = $("#palette-input");
const paletteList = $("#palette-list");
let paletteItems = [];
let paletteIndex = 0;

const COMMANDS = [
    ...["home", "about", "skills", "experience", "projects", "certificates", "contact"].map((id) => ({
        label: "Go to " + id.charAt(0).toUpperCase() + id.slice(1),
        hint: "Section",
        run: () => scrollToId(id)
    })),
    { label: "Toggle light / dark theme", hint: "Action", run: toggleTheme },
    { label: "Download resume", hint: "Action", run: () => $(".resume-btn").click() },
    { label: "Copy email address", hint: "Action", run: copyEmail },
    { label: "Open GitHub profile", hint: "Link", run: () => window.open(`https://github.com/${CONFIG.github}`, "_blank", "noopener") },
    { label: "Open LinkedIn profile", hint: "Link", run: () => window.open(CONFIG.linkedin, "_blank", "noopener") },
    { label: "Ask the assistant", hint: "Action", run: openChat },
    ...PROJECTS.map((p) => ({ label: "Project: " + p.title, hint: "Project", run: () => { scrollToId("projects"); setTimeout(() => openProject(p.id), reduceMotion ? 0 : 500); } }))
];

function renderPalette() {
    const query = paletteInput.value.trim().toLowerCase();
    paletteItems = COMMANDS.filter((c) => c.label.toLowerCase().includes(query));
    paletteIndex = 0;

    paletteList.innerHTML = paletteItems.length
        ? paletteItems.map((c, i) =>
            `<li role="option" data-i="${i}" aria-selected="${i === 0}"><span>${esc(c.label)}</span><small>${esc(c.hint)}</small></li>`
        ).join("")
        : `<li class="empty">No results</li>`;
}

function highlightPalette() {
    $$("#palette-list li[data-i]").forEach((li) => {
        const selected = Number(li.dataset.i) === paletteIndex;
        li.setAttribute("aria-selected", String(selected));
        if (selected) li.scrollIntoView({ block: "nearest" });
    });
}

function runPaletteItem(index) {
    const item = paletteItems[index];
    if (!item) return;
    palette.close();
    item.run();
}

function openPalette() {
    setMenu(false);
    if (!palette.open) palette.showModal();
    paletteInput.value = "";
    renderPalette();
    paletteInput.focus();
}

paletteInput.addEventListener("input", renderPalette);

paletteInput.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") { event.preventDefault(); paletteIndex = Math.min(paletteIndex + 1, paletteItems.length - 1); highlightPalette(); }
    else if (event.key === "ArrowUp") { event.preventDefault(); paletteIndex = Math.max(paletteIndex - 1, 0); highlightPalette(); }
    else if (event.key === "Enter") { event.preventDefault(); runPaletteItem(paletteIndex); }
});

paletteList.addEventListener("click", (event) => {
    const li = event.target.closest("li[data-i]");
    if (li) runPaletteItem(Number(li.dataset.i));
});

palette.addEventListener("click", (event) => { if (event.target === palette) palette.close(); });

$$(".palette-open").forEach((btn) => btn.addEventListener("click", openPalette));

document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        palette.open ? palette.close() : openPalette();
    } else if (event.key === "Escape") {
        setMenu(false);
        if (!chatPanel.hidden) setChat(false);
    }
});


/* =====================================================================
   14. FOOTER YEAR
   ===================================================================== */

const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();