/* ===== Navbar Scroll Effect ===== */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section, header');

// Scroll: navbar background + highlight current section
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Highlight current section
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Mobile nav toggle
const navToggle = document.createElement('div');
navToggle.className = 'nav-toggle';
navToggle.innerHTML = '<span></span><span></span><span></span>';
const navLinksContainer = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
    navLinksContainer.classList.toggle('open');
});

const navContainer = document.querySelector('.nav-container');
navContainer.appendChild(navToggle);

// Close mobile menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
    });
});

/* ===== Hero Parallax ===== */
window.addEventListener('scroll', () => {
    const hero = document.getElementById('hero');
    const scrolled = window.scrollY;
    if (hero && scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = scrolled * 0.4 + 'px';
    }
});

/* ===== Lightbox ===== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
}

// Open lightbox on certificate card click (uses data-src attribute)
document.querySelectorAll('.cert-card[data-src]').forEach(card => {
    card.addEventListener('click', () => {
        openLightbox(card.dataset.src);
    });
});

// Event delegation: open lightbox on award-card and campus-card image clicks
document.addEventListener('click', (e) => {
    const img = e.target.closest('.award-card img, .campus-card img');
    if (img) {
        openLightbox(img.src);
    }
});

// Close lightbox
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});

/* ===== Scroll Reveal Animation ===== */
const revealElements = document.querySelectorAll(
    '.skill-card, .project-card, .award-card, .cert-card, .campus-card, .about-card, .timeline-item'
);

revealElements.forEach(el => {
    el.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));
