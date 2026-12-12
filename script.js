/* ==========================================================
   1. MENU BURGER (mobile)
   ========================================================== */
const burger = document.getElementById("burger");
const navLinks = document.getElementById("nav-links");

burger.addEventListener("click", function () {
    const ouvert = navLinks.classList.toggle("open");
    burger.classList.toggle("active", ouvert);
    burger.setAttribute("aria-expanded", ouvert);
});

/* ==========================================================
   2. DÉFILEMENT FLUIDE + FERMETURE DU MENU
   Le défilement doux est géré en CSS (scroll-behavior).
   Ici, on referme simplement le menu mobile après un clic.
   ========================================================== */
document.querySelectorAll('a[href^="#"]').forEach(function (lien) {
    lien.addEventListener("click", function () {
        navLinks.classList.remove("open");
        burger.classList.remove("active");
        burger.setAttribute("aria-expanded", "false");
    });
});

/* ==========================================================
   3. APPARITION DOUCE DES BLOCS AU DÉFILEMENT
   Les éléments listés ci-dessous s'affichent en fondu.
   Si le navigateur ne supporte pas la fonction, tout reste visible.
   ========================================================== */
if ("IntersectionObserver" in window) {
    const elements = document.querySelectorAll(".featured, .card, .step, .contact-link, .about-grid > *");
    const observateur = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (entree) {
            if (entree.isIntersecting) {
                entree.target.classList.add("visible");
                observateur.unobserve(entree.target);
            }
        });
    }, { threshold: 0.12 });

    elements.forEach(function (el) {
        el.classList.add("reveal");
        observateur.observe(el);
    });
}

/* ==========================================================
   4. AGRANDISSEMENT DES PHOTOS (clic sur une photo du projet)
   Clic sur une photo = elle s'ouvre en grand.
   Pour fermer : clic n'importe où, bouton ×, ou touche Échap.
   ========================================================== */
const fenetre = document.getElementById("lightbox");
const imageGrande = document.getElementById("lightbox-img");

function ouvrirPhoto(bouton) {
    const petite = bouton.querySelector("img");
    imageGrande.src = bouton.dataset.full;
    imageGrande.alt = petite ? petite.alt : "";
    fenetre.hidden = false;
    document.body.style.overflow = "hidden";
}

function fermerPhoto() {
    fenetre.hidden = true;
    imageGrande.removeAttribute("src");
    document.body.style.overflow = "";
}

document.querySelectorAll(".shot").forEach(function (bouton) {
    bouton.addEventListener("click", function () { ouvrirPhoto(bouton); });
});
fenetre.addEventListener("click", fermerPhoto);
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !fenetre.hidden) fermerPhoto();
});
