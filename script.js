/* ==========================================================
   1. MENU MOBILE & FERMETURE SUR ANCRE
   ========================================================== */
const burger = document.getElementById("burger");
const navLinks = document.getElementById("nav-links");
const navbar = document.getElementById("navbar");

function setMenuState(open) {
    if (!burger || !navLinks) return;
    navLinks.classList.toggle("open", open);
    burger.classList.toggle("active", open);
    burger.setAttribute("aria-expanded", String(open));
}

if (burger && navLinks) {
    burger.addEventListener("click", function () {
        const isOpen = !navLinks.classList.contains("open");
        setMenuState(isOpen);
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function () {
            setMenuState(false);
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navLinks.classList.contains("open")) {
            setMenuState(false);
            burger.focus();
        }
    });
}

/* ==========================================================
   2. PROGRESSION DE DÉFILEMENT & ADAPTATION HEADER
   ========================================================== */
const progressBar = document.getElementById("scroll-progress");
const darkSections = document.querySelectorAll(".surface-dark");
const navAnchors = Array.from(document.querySelectorAll('.nav-links a:not(.nav-cta)'));
const trackedSections = navAnchors
    .map(function (a) {
        const target = document.querySelector(a.getAttribute("href"));
        return target ? { link: a, section: target } : null;
    })
    .filter(Boolean);

let tickScheduled = false;

function updateScrollUI() {
    tickScheduled = false;

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
        const ratio = Math.min(Math.max(window.scrollY / docHeight, 0), 1);
        progressBar.style.transform = "scaleX(" + ratio + ")";
    }

    if (navbar) {
        const navRect = navbar.getBoundingClientRect();
        const overDark = Array.from(darkSections).some(function (sec) {
            const r = sec.getBoundingClientRect();
            return r.top <= navRect.bottom && r.bottom >= navRect.top;
        });
        navbar.classList.toggle("is-over-dark", overDark);
    }

    const markerY = window.scrollY + (navbar ? navbar.offsetHeight + 80 : 140);
    let currentId = "";
    trackedSections.forEach(function (item) {
        if (item.section.offsetTop <= markerY) {
            currentId = item.section.id;
        }
    });

    trackedSections.forEach(function (item) {
        item.link.classList.toggle("is-active", item.section.id === currentId);
    });
}

window.addEventListener("scroll", function () {
    if (!tickScheduled) {
        tickScheduled = true;
        window.requestAnimationFrame(updateScrollUI);
    }
}, { passive: true });

window.addEventListener("resize", updateScrollUI, { passive: true });
updateScrollUI();

/* ==========================================================
   3. RÉVÉLATION FLUIDE AU DÉFILEMENT
   ========================================================== */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll(".reveal");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
        el.classList.add("is-visible");
    });
} else {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
    });

    revealItems.forEach(function (el) {
        observer.observe(el);
    });
}

/* ==========================================================
   4. LIGHTBOX PHOTOGRAPHIQUE
   ========================================================== */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
let lastFocusedTrigger = null;

function openLightbox(button) {
    if (!lightbox || !lightboxImg) return;
    const img = button.querySelector("img");
    const label = button.querySelector(".shot-label");
    lastFocusedTrigger = button;

    lightboxImg.src = button.dataset.full || (img ? img.src : "");
    lightboxImg.alt = img ? img.alt : "";
    if (lightboxCaption) {
        lightboxCaption.textContent = label ? label.textContent : (img ? img.alt : "");
    }

    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    if (lightboxImg) lightboxImg.removeAttribute("src");
    document.body.style.overflow = "";
    if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
        lastFocusedTrigger = null;
    }
}

document.querySelectorAll(".shot").forEach(function (button) {
    button.addEventListener("click", function () {
        openLightbox(button);
    });
});

if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
        closeLightbox();
    }
});