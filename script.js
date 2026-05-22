// Image data - order: 2025, 2024, then 2023 projects
const imageData = [
    // Liminal (2025)
    { src: 'Liminal/1.jpg', project: 'liminal' },
    { src: 'Liminal/2.jpg', project: 'liminal' },
    { src: 'Liminal/3.jpg', project: 'liminal' },
    { src: 'Liminal/4.jpg', project: 'liminal' },
    { src: 'Liminal/5.jpg', project: 'liminal' },
    // Vail (2025)
    { src: 'Vail/1.jpg', project: 'vail' },
    { src: 'Vail/2.jpg', project: 'vail' },
    { src: 'Vail/3.jpg', project: 'vail' },
    // Lucent (2025)
    { src: 'Lucent/1.jpg', project: 'lucent' },
    { src: 'Lucent/2.jpg', project: 'lucent' },
    { src: 'Lucent/3.jpg', project: 'lucent' },
    { src: 'Lucent/4.jpg', project: 'lucent' },
    // Elysian (2025)
    { src: 'Elysian/_DSC8519.jpg', project: 'elysian' },
    { src: 'Elysian/_DSC8537.jpg', project: 'elysian' },
    { src: 'Elysian/_DSC8605.jpg', project: 'elysian' },
    // Cycles (Project 14 - 2024)
    { src: 'Cycles/Sinha_Monish_P14-1.jpg', project: 'cycles' },
    { src: 'Cycles/Sinha_Monish_P14-2.jpg', project: 'cycles' },
    // Bath (Project 13 - 2024)
    { src: 'Bath/Sinha_Monish_P13-1.jpg', project: 'bath' },
    { src: 'Bath/Sinha_Monish_P13-2.jpg', project: 'bath' },
    // Rye (Project 12 - 2024)
    { src: 'Rye/Sinha_Monish_P12-1.jpg', project: 'rye' },
    { src: 'Rye/Sinha_Monish_P12-2.jpg', project: 'rye' },
    // Albain (Project 11 - 2024)
    { src: 'Albain/Sinha_Monish_P11-1.jpg', project: 'albain' },
    { src: 'Albain/Sinha_Monish_P11-2.jpg', project: 'albain' },
    { src: 'Albain/Sinha_Monish_P11-3.jpg', project: 'albain' },
    { src: 'Albain/Sinha_Monish_P11-4.jpg', project: 'albain' },
    // Liberty (Project 10 - 2024)
    { src: 'Liberty/Sinha_Monish_P10-1.jpg', project: 'liberty' },
    { src: 'Liberty/Sinha_Monish_P10-2.jpg', project: 'liberty' },
    { src: 'Liberty/Sinha_Monish_P10-3.jpg', project: 'liberty' },
    { src: 'Liberty/Sinha_Monish_P10-4.jpg', project: 'liberty' },
    { src: 'Liberty/Sinha_Monish_P10-5.jpg', project: 'liberty' },
    { src: 'Liberty/Sinha_Monish_P10-6.jpg', project: 'liberty' },
    // Zen (Project 9 - 2024)
    { src: 'Zen/Sinha_Monish_P9-1.jpg', project: 'zen' },
    { src: 'Zen/Sinha_Monish_P9-2.jpg', project: 'zen' },
    { src: 'Zen/Sinha_Monish_P9-3.jpg', project: 'zen' },
    { src: 'Zen/Sinha_Monish_P9-4.jpg', project: 'zen' },
    // Lush (Project 8 - 2024)
    { src: 'Lush/Sinha_Monish_P8-1.jpg', project: 'lush' },
    { src: 'Lush/Sinha_Monish_P8-2.jpg', project: 'lush' },
    { src: 'Lush/Sinha_Monish_P8-3.jpg', project: 'lush' },
    { src: 'Lush/Sinha_Monish_P8-4.jpg', project: 'lush' },
    { src: 'Lush/Sinha_Monish_P8-5.jpg', project: 'lush' },
    // Patina (formerly P3 - 2023)
    { src: 'Patina/Sinha_Monish_Port_FP3-1.jpg', project: 'patina' },
    { src: 'Patina/Sinha_Monish_Port_FP3-2.jpg', project: 'patina' },
    { src: 'Patina/Sinha_Monish_Port_FP3-3.jpg', project: 'patina' },
    { src: 'Patina/Sinha_Monish_Port_FP3-4.jpg', project: 'patina' },
    { src: 'Patina/Sinha_Monish_Port_FP3-5.jpg', project: 'patina' },
    // Helios (formerly P2)
    { src: 'Helios/Sinha_Monish_Port_FP2-1.jpg', project: 'helios' },
    { src: 'Helios/Sinha_Monish_Port_FP2-2.jpg', project: 'helios' },
    { src: 'Helios/Sinha_Monish_Port_FP2-3.jpg', project: 'helios' },
    { src: 'Helios/Sinha_Monish_Port_FP2-4.jpg', project: 'helios' },
    { src: 'Helios/Sinha_Monish_Port_FP2-5.jpg', project: 'helios' },
    { src: 'Helios/Sinha_Monish_Port_FP2-6.jpg', project: 'helios' },
    // Sonder (formerly P1)
    { src: 'Sonder/Sinha_Monish_Port_FP1-1.jpg', project: 'sonder' },
    { src: 'Sonder/Sinha_Monish_Port_FP1-2.jpg', project: 'sonder' },
    { src: 'Sonder/Sinha_Monish_Port_FP1-3.jpg', project: 'sonder' },
    { src: 'Sonder/Sinha_Monish_Port_FP1-4.jpg', project: 'sonder' },
    { src: 'Sonder/Sinha_Monish_Port_FP1-5.jpg', project: 'sonder' },
    { src: 'Sonder/Sinha_Monish_Port_FP1-6.jpg', project: 'sonder' },
    { src: 'Sonder/Sinha_Monish_Port_FP1-7.jpg', project: 'sonder' },
    // Imperial (formerly Carte Blanche / Project 7)
    { src: 'Imperial/Sinha_Monish_Port_P7-1.jpg', project: 'imperial' },
    { src: 'Imperial/Sinha_Monish_Port_P7-2.jpg', project: 'imperial' },
    { src: 'Imperial/Sinha_Monish_Port_P7-3.jpg', project: 'imperial' },
    { src: 'Imperial/Sinha_Monish_Port_P7-4.jpg', project: 'imperial' },
    { src: 'Imperial/Sinha_Monish_Port_P7-5.jpg', project: 'imperial' },
    // Candid (formerly Project 6) - H images first, V at end
    { src: 'Candid/Sinha_Monish_Port_P6-1.jpg', project: 'candid' },
    { src: 'Candid/Sinha_Monish_Port_P6-2.jpg', project: 'candid' },
    { src: 'Candid/Sinha_Monish_Port_P6-3.jpg', project: 'candid' },
    { src: 'Candid/Sinha_Monish_Port_P6-4.jpg', project: 'candid' },
    { src: 'Candid/Sinha_Monish_Port_P6-5.jpg', project: 'candid' },
    { src: 'Candid/Sinha_Monish_Port_P6-6.jpg', project: 'candid' },
    { src: 'Candid/Sinha_Monish_Port_P6-7.jpg', project: 'candid' },
    // $15.99 - H images first
    { src: '$15.99/Sinha_Monish_Port_P5-1.jpg', project: '15-99' },
    { src: '$15.99/Sinha_Monish_Port_P5-2.jpg', project: '15-99' },
    { src: '$15.99/Sinha_Monish_Port_P5-4.jpg', project: '15-99' },
    { src: '$15.99/Sinha_Monish_Port_P5-5.jpg', project: '15-99' },
    // Verticals grouped together (Candid V + $15.99 V + Sirens V + Panes V + Recess V)
    { src: 'Candid/Sinha_Monish_Port_P6-8.jpg', project: 'candid' },
    { src: '$15.99/Sinha_Monish_Port_P5-3.jpg', project: '15-99' },
    { src: 'Sirens/Sinha_Monish_PORT-P3-6.jpeg', project: 'sirens' },
    { src: 'Panes/Sinha_Monish_PORT-P1-5.jpg', project: 'panes' },
    { src: 'Recess/Sinha_Monish_PH2_P6-6.jpg', project: 'recess' },
    { src: 'Recess/Sinha_Monish_PH2_P6-7.jpg', project: 'recess' },
    // Jaded (formerly Project 4) - all H
    { src: 'Jaded/Sinha_Monish_Port_P4-1.jpg', project: 'jaded' },
    { src: 'Jaded/Sinha_Monish_Port_P4-2.jpg', project: 'jaded' },
    { src: 'Jaded/Sinha_Monish_Port_P4-3.jpg', project: 'jaded' },
    { src: 'Jaded/Sinha_Monish_Port_P4-4.jpg', project: 'jaded' },
    { src: 'Jaded/Sinha_Monish_Port_P4-5.jpg', project: 'jaded' },
    // Sirens (formerly Project 3) - H only (V moved above)
    { src: 'Sirens/Sinha_Monish_PORT-P3-1.jpeg', project: 'sirens' },
    { src: 'Sirens/Sinha_Monish_PORT-P3-2.jpeg', project: 'sirens' },
    { src: 'Sirens/Sinha_Monish_PORT-P3-3.jpeg', project: 'sirens' },
    { src: 'Sirens/Sinha_Monish_PORT-P3-4.jpeg', project: 'sirens' },
    { src: 'Sirens/Sinha_Monish_PORT-P3-5.jpeg', project: 'sirens' },
    // Garage (formerly Project 2) - all H
    { src: 'Garage/Sinha_Monish_PORT-P2-1.jpeg', project: 'garage' },
    { src: 'Garage/Sinha_Monish_PORT-P2-2.jpeg', project: 'garage' },
    { src: 'Garage/Sinha_Monish_PORT-P2-3.jpeg', project: 'garage' },
    { src: 'Garage/Sinha_Monish_PORT-P2-4.jpeg', project: 'garage' },
    { src: 'Garage/Sinha_Monish_PORT-P2-5.jpeg', project: 'garage' },
    // Panes (formerly Project 1) - H only (V moved above)
    { src: 'Panes/Sinha_Monish_PORT-P1-1.jpg.jpg', project: 'panes' },
    { src: 'Panes/Sinha_Monish_PORT-P1-2.jpg', project: 'panes' },
    { src: 'Panes/Sinha_Monish_PORT-P1-3.jpg', project: 'panes' },
    { src: 'Panes/Sinha_Monish_PORT-P1-4.jpg', project: 'panes' },
    { src: 'Panes/Sinha_Monish_PORT-P1-6.jpg', project: 'panes' },
    { src: 'Panes/Sinha_Monish_PORT-P1-7.jpg', project: 'panes' },
    // Recess (formerly Project 0) - H only (V moved above)
    { src: 'Recess/Sinha_Monish_PH2_P6-1.jpg', project: 'recess' },
    { src: 'Recess/Sinha_Monish_PH2_P6-2.jpg', project: 'recess' },
    { src: 'Recess/Sinha_Monish_PH2_P6-3.jpg', project: 'recess' },
    { src: 'Recess/Sinha_Monish_PH2_P6-4.jpg', project: 'recess' },
    { src: 'Recess/Sinha_Monish_PH2_P6-5.jpg', project: 'recess' },
];

// DOM Elements
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

let currentImageIndex = 0;
let galleryImages = [];

// Load gallery images
function loadGallery() {
    if (!gallery) return;
    
    imageData.forEach((img, index) => {
        const imgEl = document.createElement('img');
        imgEl.src = img.src;
        imgEl.alt = `Photography work`;
        imgEl.loading = 'lazy';
        imgEl.dataset.index = index;
        imgEl.dataset.project = img.project;
        gallery.appendChild(imgEl);
    });
    
    galleryImages = document.querySelectorAll('.gallery img, .project-images img');
    initGalleryEvents();
    initScrollAnimation();
}

// Initialize gallery click events
function initGalleryEvents() {
    galleryImages.forEach((img, index) => {
        img.addEventListener('click', () => {
            openLightbox(index);
        });
    });
}

// Scroll animation - fade in images
function initScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });
    
    galleryImages.forEach(img => {
        observer.observe(img);
    });
}

// Lightbox functions
function openLightbox(index) {
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightboxImage() {
    const img = galleryImages[currentImageIndex];
    if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
    }
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateLightboxImage();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxImage();
}

// Event listeners
if (lightboxClose) {
    lightboxClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
    });
}

if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        prevImage();
    });
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        nextImage();
    });
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    
    switch(e.key) {
        case 'Escape':
            closeLightbox();
            break;
        case 'ArrowRight':
            nextImage();
            break;
        case 'ArrowLeft':
            prevImage();
            break;
    }
});

// Mobile menu toggle
if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileNav.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    const mobileNavLinks = mobileNav.querySelectorAll('.nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileNav.classList.remove('active');
        });
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadGallery();
    
    // For project pages, initialize scroll animation
    const projectImages = document.querySelectorAll('.project-images img');
    if (projectImages.length > 0) {
        galleryImages = projectImages;
        initGalleryEvents();
        initScrollAnimation();
    }
});
