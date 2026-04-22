document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initTailorCalculator();
    initCollectionFilter();
    initFittingModal();
    initSnowfall();
    initScrollAnimations();
});

/**
 * Navigation & Header Logic
 */
function initNavigation() {
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

/**
 * The Penguin Tailor-O-Matic (Measurement Logic)
 */
function initTailorCalculator() {
    const calcBtn = document.getElementById('calculate-fit-btn');
    if (!calcBtn) return;

    calcBtn.addEventListener('click', () => {
        const height = parseFloat(document.getElementById('penguin-height').value);
        const girth = parseFloat(document.getElementById('penguin-girth').value);
        const wingSpan = parseFloat(document.getElementById('wing-span').value);
        const display = document.getElementById('fit-display');

        if (!height || !girth || !wingSpan) {
            display.innerText = "Please provide all dimensions for a precise cut.";
            return;
        }

        let cutType = "";
        let recommendation = "";

        if (height > 110) {
            cutType = "The Emperor Grandeur";
            recommendation = "Heavy-duty tuxedo silk with extra-wide lapels.";
        } else if (height > 70) {
            cutType = "The King's Regalia";
            recommendation = "Midnight blue velvet with silver ice-threading.";
        } else {
            cutType = "The Adélie Athletic";
            recommendation = "Tapered aerodynamic cut for effortless diving transitions.";
        }

        display.innerHTML = `
            <strong>Recommended Cut:</strong> ${cutType}<br>
            <strong>Fabric Detail:</strong> ${recommendation}<br>
            <span class="ice-seal">Certified Antarctic Fit</span>
        `;
        display.classList.add('fade-in');
    });
}

/**
 * Collection Filtering System
 */
function initCollectionFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.collection-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-category');
            
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            items.forEach(item => {
                if (category === 'all' || item.getAttribute('data-type') === category) {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 10);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => item.style.display = 'none', 300);
                }
            });
        });
    });
}

/**
 * Fitting Consultation Modal
 */
function initFittingModal() {
    const modal = document.getElementById('fitting-modal');
    const openBtns = document.querySelectorAll('.book-fitting-btn');
    const closeBtn = document.querySelector('.close-modal');

    openBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    const fittingForm = document.getElementById('fitting-form');
    if (fittingForm) {
        fittingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = fittingForm.querySelector('button');
            btn.innerText = "Requesting Courier Seagull...";
            btn.disabled = true;

            setTimeout(() => {
                fittingForm.innerHTML = "<h3>Appointment Confirmed</h3><p>Your tailor will arrive at your ice floe via snowmobile within 48 hours.</p>";
            }, 1500);
        });
    }
}

/**
 * South Pole Atmosphere: Snowfall Effect
 */
function initSnowfall() {
    const canvas = document.createElement('canvas');
    canvas.id = 'snowfall-bg';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '0';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let width, height, flakes;

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        flakes = [];
        for (let i = 0; i < 150; i++) {
            flakes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 3 + 1,
                d: Math.random() * 1,
                v: Math.random() * 2 + 0.5
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
        ctx.beginPath();
        for (let i = 0; i < flakes.length; i++) {
            const f = flakes[i];
            ctx.moveTo(f.x, f.y);
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
        }
        ctx.fill();
        update();
    }

    function update() {
        for (let i = 0; i < flakes.length; i++) {
            const f = flakes[i];
            f.y += f.v;
            f.x += Math.sin(f.d) * 1;
            if (f.y > height) {
                flakes[i] = { x: Math.random() * width, y: -10, r: f.r, d: f.d, v: f.v };
            }
        }
    }

    function loop() {
        draw();
        requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    resize();
    loop();
}

/**
 * Reveal elements on scroll
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.reveal-on-scroll');
    animateElements.forEach(el => observer.observe(el));
}

/**
 * Boutique Easter Egg: Penguin Greeting
 */
const boutiqueLogo = document.querySelector('.logo');
if (boutiqueLogo) {
    boutiqueLogo.addEventListener('dblclick', () => {
        const audio = new Audio('https://www.soundjay.com/nature/sounds/bird-chirp-1.mp3'); // Placeholder for penguin squawk
        audio.volume = 0.2;
        audio.play().catch(() => console.log("User interaction required for audio."));
        alert("The Master Tailor welcomes you to the South Pole.");
    });
}

/**
 * Interactive Fabric Preview
 */
document.querySelectorAll('.fabric-swatch').forEach(swatch => {
    swatch.addEventListener('mouseenter', () => {
        const preview = document.querySelector('.fabric-preview-image');
        const texture = swatch.getAttribute('data-texture');
        if(preview) preview.src = `assets/fabrics/${texture}.jpg`;
    });
});