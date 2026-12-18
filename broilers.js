/* ==========================================================================
   BROILERS.JS — Horeb Broilers single-page logic
   Images are loaded from images.json (same pattern as Horeb gallery.js).
   ========================================================================== */

let carouselItems = [];
let carouselStep = 90;
let carouselAngle = 0;
let carouselTimer = null;
let resizeTimer = null;

const fallbackSlides = [
    { emoji: '', title: 'Healthy broilers' },
    { emoji: '', title: 'Raised with care' },
    { emoji: '', title: 'Farm fresh' },
    { emoji: '', title: 'Festive ready' }
];

document.addEventListener('DOMContentLoaded', () => {
    initHashLinks();
    initCarouselControls();
    loadImagesAndRender();
});

/* ========== IMAGES.JSON ========== */
async function loadImagesAndRender() {
    let list = [];

    try {
        const response = await fetch('images.json', { cache: 'no-cache' });
        if (!response.ok) throw new Error('images.json not found');

        const data = await response.json();
        const raw = Array.isArray(data) ? data : (Array.isArray(data.images) ? data.images : []);
        list = raw
            .filter(item => item && item.url)
            .map(item => ({
                url: String(item.url),
                title: String(item.title || item.name || 'Broiler hens'),
                description: String(item.description || item.desc || ''),
                category: String(item.category || ''),
                slot: String(item.slot || '')
            }));
    } catch (error) {
        console.warn('Horeb Broilers: could not load images.json — using on-page placeholders.', error);
    }

    renderHeroImage(list);
    renderGallery(list);
    renderCarousel(list.length ? list.slice(0, 6) : fallbackSlides);
}

function renderHeroImage(images) {
    const heroImage = document.getElementById('heroImage');
    const heroFallback = document.getElementById('heroFallback');
    if (!heroImage || !heroFallback) return;

    const hero = images.find(img => img.slot === 'hero' || img.category === 'hero') || images[0];

    if (!hero) {
        heroImage.hidden = true;
        heroFallback.hidden = false;
        return;
    }

    heroImage.onerror = () => {
        heroImage.hidden = true;
        heroFallback.hidden = false;
    };
    heroImage.onload = () => {
        heroImage.hidden = false;
        heroFallback.hidden = true;
    };
    heroImage.src = hero.url;
    heroImage.alt = hero.title || 'Broiler hens at Horeb Broilers';
}

function renderGallery(images) {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    if (!images.length) {
        grid.innerHTML = `
            <div class="no-results">
                📸 Photos will appear here automatically once you add their URLs to <code>images.json</code>.
            </div>`;
        return;
    }

    grid.innerHTML = images.map(img => `
        <article class="gallery-card">
            <div class="gallery-img" style="background-image: url(&quot;${escapeHtml(img.url)}&quot;)"></div>
            <div class="gallery-card-info">
                <h3>${escapeHtml(img.title)}</h3>
                <p>${escapeHtml(img.description || 'Fresh from the Horeb broiler flock.')}</p>
            </div>
        </article>
    `).join('');
}

/* ========== 3D CAROUSEL (responsive radius like Horeb index.js) ========== */
function initCarouselControls() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            carouselAngle += carouselStep;
            applyCarouselAngle();
            startCarouselRotation();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            carouselAngle -= carouselStep;
            applyCarouselAngle();
            startCarouselRotation();
        });
    }

    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => renderCarousel(carouselItems), 200);
    });
}

function renderCarousel(images) {
    const container = document.getElementById('carouselContainer');
    if (!container || !images.length) return;

    carouselItems = images;
    carouselStep = 360 / images.length;
    const radius = window.innerWidth < 768 ? 180 : 280;

    container.innerHTML = images.map((img, index) => {
        const hasImage = Boolean(img.url);
        const label = escapeHtml(img.title || 'Broiler hen');
        const emoji = escapeHtml(img.emoji || '🐔');
        const background = hasImage ? `background-image: url(&quot;${escapeHtml(img.url)}&quot;);` : '';
        return `
            <div class="carousel-card ${hasImage ? 'has-image' : ''}"
                 role="img"
                 aria-label="${label}"
                 data-emoji="${emoji}"
                 style="${background} transform: rotateY(${index * carouselStep}deg) translateZ(${radius}px);">
                <span>${label}</span>
            </div>`;
    }).join('');

    applyCarouselAngle();
    startCarouselRotation();
}

function applyCarouselAngle() {
    const container = document.getElementById('carouselContainer');
    if (container) container.style.transform = `rotateY(${carouselAngle}deg)`;
}

function startCarouselRotation() {
    clearInterval(carouselTimer);
    carouselTimer = setInterval(() => {
        carouselAngle -= carouselStep;
        applyCarouselAngle();
    }, 4000);
}

/* ========== SMOOTH IN-PAGE LINKS ========== */
function initHashLinks() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', event => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.pushState(null, '', href);
            window.dispatchEvent(new Event('hashchange'));
        });
    });
}

/* ========== BASIC HTML ESCAPING (JSON content is user-supplied) ========== */
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}
