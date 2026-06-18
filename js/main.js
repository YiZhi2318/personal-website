/* ===== Navbar Scroll Effect ===== */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');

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

/* ===== Carousel ===== */
const track = document.querySelector('.carousel-track');
const slides = Array.from(document.querySelectorAll('.carousel-slide'));
const dotsContainer = document.querySelector('.carousel-dots');
const prevBtn = document.querySelector('.carousel-prev');
const nextBtn = document.querySelector('.carousel-next');

const totalSlides = slides.length;
let currentSlide = 0;
let slideInterval;
let isTransitioning = false;

// Create dots
slides.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.carousel-dots .dot');

function goToSlide(n) {
    if (isTransitioning) return;
    isTransitioning = true;
    currentSlide = n;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
    setTimeout(() => { isTransitioning = false; }, 600);
}

function nextSlide() {
    goToSlide((currentSlide + 1) % totalSlides);
}

function prevSlide() {
    goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
}

// Auto-play
function startAutoPlay() {
    stopAutoPlay();
    slideInterval = setInterval(nextSlide, 4000);
}

function stopAutoPlay() {
    clearInterval(slideInterval);
}

// Arrow click: stop auto, manual, then resume
prevBtn.addEventListener('click', () => {
    stopAutoPlay();
    prevSlide();
    startAutoPlay();
});

nextBtn.addEventListener('click', () => {
    stopAutoPlay();
    nextSlide();
    startAutoPlay();
});

// Touch/swipe support
let touchStartX = 0;
let touchEndX = 0;

track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
        stopAutoPlay();
        if (diff > 0) nextSlide();
        else prevSlide();
        startAutoPlay();
    }
});

// Start auto-play
startAutoPlay();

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
