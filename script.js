/* ============================================================
   Manojkumar Marathi M. — Portfolio (v2 rebuild)
   Vanilla JS — no libraries, no build step.
   ============================================================ */

/* ---------- CONFIG -----------------------------------------
   TODO: put your real email address here to make the contact
   form open the visitor's email app addressed to you.
   Example: const CONTACT_EMAIL = "manoj@example.com";
------------------------------------------------------------- */
const CONTACT_EMAIL = "";

/* ---------- Theme toggle (dark / light) ---------- */
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    root.dataset.theme = savedTheme;
} else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    root.dataset.theme = "light";
}

themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
});

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

function closeMenu() {
    navbar.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", () => {
    const open = navbar.classList.toggle("open");
    menuBtn.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
});

navbar.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

/* ---------- Typewriter for hero roles ---------- */
const roles = [
    "Front-End Developer",
    "Back-End Developer",
    "Web Designer",
    "Data Analysis Enthusiast",
    "Graphic Design Lover",
];

const typeEl = document.getElementById("typewriter");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typeEl && !reduceMotion) {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeLoop() {
        const current = roles[roleIndex];

        if (!deleting) {
            charIndex++;
            typeEl.textContent = current.slice(0, charIndex);
            if (charIndex === current.length) {
                deleting = true;
                setTimeout(typeLoop, 1800);
                return;
            }
            setTimeout(typeLoop, 70);
        } else {
            charIndex--;
            typeEl.textContent = current.slice(0, charIndex);
            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(typeLoop, 350);
                return;
            }
            setTimeout(typeLoop, 35);
        }
    }
    typeLoop();
} else if (typeEl) {
    typeEl.textContent = roles[0];
}

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
} else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- Skill bars + animated counters ---------- */
function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

const counters = document.querySelectorAll(".count");
const progressBars = document.querySelectorAll("[data-progress]");

if ("IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    if (entry.target.matches("[data-progress]")) {
                        entry.target.classList.add("filled");
                    } else {
                        animateCount(entry.target);
                    }
                    statsObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.4 }
    );
    progressBars.forEach((el) => statsObserver.observe(el));
    counters.forEach((el) => statsObserver.observe(el));
} else {
    progressBars.forEach((el) => el.classList.add("filled"));
    counters.forEach((el) => {
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        el.textContent = parseFloat(el.dataset.count).toFixed(decimals);
    });
}

/* ---------- Active nav link on scroll ---------- */
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function setActiveLink() {
    const scrollPos = window.scrollY + 120;
    let currentId = "home";

    sections.forEach((section) => {
        if (scrollPos >= section.offsetTop) currentId = section.id;
    });

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
}

/* ---------- Header, progress bar, back-to-top ---------- */
const header = document.querySelector(".header");
const progressBar = document.querySelector(".progress-bar");
const toTop = document.getElementById("to-top");
let lastScrollY = 0;

function onScroll() {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    header.classList.toggle("scrolled", scrollY > 30);
    header.classList.toggle("hidden", scrollY > lastScrollY && scrollY > 420);
    lastScrollY = scrollY;
    progressBar.style.transform = `scaleX(${maxScroll > 0 ? scrollY / maxScroll : 0})`;
    toTop.classList.toggle("show", scrollY > 600);
    setActiveLink();
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Cursor glow (desktop pointers only) ---------- */
const cursorGlow = document.querySelector(".cursor-glow");
const finePointer = window.matchMedia("(pointer: fine)").matches;

if (cursorGlow && finePointer && !reduceMotion) {
    let glowX = 0;
    let glowY = 0;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener("mousemove", (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        cursorGlow.style.opacity = "1";
    });

    (function follow() {
        glowX += (targetX - glowX) * 0.08;
        glowY += (targetY - glowY) * 0.08;
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;
        requestAnimationFrame(follow);
    })();
}

/* ---------- Subtle 3D tilt on the about photo ---------- */
const tiltCard = document.querySelector("[data-tilt]");

if (tiltCard && finePointer && !reduceMotion) {
    tiltCard.addEventListener("mousemove", (e) => {
        const rect = tiltCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tiltCard.style.transform = `perspective(700px) rotateY(${x * 7}deg) rotateX(${y * -7}deg)`;
    });

    tiltCard.addEventListener("mouseleave", () => {
        tiltCard.style.transform = "perspective(700px) rotateY(0) rotateX(0)";
    });
}

/* ---------- Mouse spotlight inside cards ---------- */
const spotCards = document.querySelectorAll(".spotlight");

if (finePointer) {
    spotCards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
            card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        });
    });
}

/* ---------- Contact form ---------- */
const form = document.getElementById("contact-form");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 4200);
}

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = form.elements.name;
        const email = form.elements.email;
        const subject = form.elements.subject;
        const message = form.elements.message;

        let valid = true;
        [name, email, subject, message].forEach((field) => {
            const ok = field.value.trim() !== "" && (field.type !== "email" || /.+@.+\..+/.test(field.value));
            field.classList.toggle("invalid", !ok);
            if (!ok) valid = false;
        });

        if (!valid) {
            showToast("Please fill in all fields with a valid email.");
            return;
        }

        if (!CONTACT_EMAIL) {
            showToast("Email isn't configured yet — reach me via the social links on the left!");
            return;
        }

        const body = `Name: ${name.value}\nEmail: ${email.value}\n\n${message.value}`;
        window.location.href =
            `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject.value)}` +
            `&body=${encodeURIComponent(body)}`;
        showToast("Opening your email app…");
        form.reset();
    });
}

/* ---------- Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
