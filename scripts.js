// ===== HAMBURGER TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
}

// Close nav on link click (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

// ===== STAT COUNTER ANIMATION (intersection observer) =====
const statNumbers = document.querySelectorAll('.stat-number');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'), 10);
            if (!el.dataset.animated) {
                el.dataset.animated = 'true';
                animateCounter(el, target);
            }
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));

function animateCounter(el, target) {
    let current = 0;
    const increment = Math.ceil(target / 60);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = current;
    }, 25);
}

// ===== NEWSLETTER FORM (demo) =====
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input');
        if (input.value.trim()) {
            alert('✅ Thank you for subscribing! You\'ll hear from UNCHAIN soon.');
            input.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS (optional) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== DROPDOWN TOGGLE FOR TOUCH DEVICES (prevents sticky hover issues) =====
document.querySelectorAll('.dropdown > a').forEach(dropToggle => {
    dropToggle.addEventListener('click', function (e) {
        // On mobile, toggle the dropdown menu manually
        const parent = this.parentElement;
        const menu = parent.querySelector('.dropdown-menu');
        if (window.innerWidth <= 820) {
            e.preventDefault();
            if (menu.style.display === 'block') {
                menu.style.display = 'none';
            } else {
                menu.style.display = 'block';
            }
        }
    });
});

// Close dropdown menus when clicking outside (mobile)
document.addEventListener('click', function (e) {
    if (window.innerWidth <= 820) {
        const dropdowns = document.querySelectorAll('.dropdown');
        dropdowns.forEach(dd => {
            const menu = dd.querySelector('.dropdown-menu');
            if (!dd.contains(e.target)) {
                if (menu) menu.style.display = 'none';
            }
        });
    }
});

console.log('🔥 UNCHAIN — Break the Chain.');










// ===== SCROLL REVEAL FOR TEAM CARDS & VALUE CARDS (About page) =====
const revealElements = document.querySelectorAll('.team-card, .value-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
        }
    });
}, { threshold: 0.25, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ===== TIMELINE FADE-IN ON SCROLL =====
const timelineItems = document.querySelectorAll('.timeline-item');

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // add a small staggered delay
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 150);
        }
    });
}, { threshold: 0.3 });

timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    timelineObserver.observe(item);
});












// ===== EXTEND REVEAL OBSERVER TO NEW CARDS =====
// The existing observer already targets .team-card and .value-card.
// We now add .offer-card and .involve-card to the same observer.

// Re-run the observer with an expanded selector
const allRevealCards = document.querySelectorAll('.team-card, .value-card, .offer-card, .involve-card');

// Disconnect old observer if it exists (to avoid duplicates)
if (window.revealObserver) {
    window.revealObserver.disconnect();
}

const newRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
        }
    });
}, { threshold: 0.2, rootMargin: '0px 0px -30px 0px' });

allRevealCards.forEach(el => newRevealObserver.observe(el));

// Store it globally so we don't create multiple observers
window.revealObserver = newRevealObserver;







// ===== EXTEND REVEAL OBSERVER TO ALL RESOURCE CARDS =====
// This ensures all cards on the resources page fade in on scroll.
// We also keep the existing ones from about page.

const resourceCards = document.querySelectorAll(
    '.hotline-card, .treatment-card, .support-card, .edu-card, .lovedones-card'
);

// If we already have a global observer, we can reuse it by adding these elements
if (window.revealObserver) {
    resourceCards.forEach(el => window.revealObserver.observe(el));
} else {
    // Fallback: create a new observer if it doesn't exist
    const fallbackObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, { threshold: 0.2, rootMargin: '0px 0px -30px 0px' });

    resourceCards.forEach(el => fallbackObserver.observe(el));
    window.revealObserver = fallbackObserver;
}

// Also observe any .team-card, .value-card, .offer-card, .involve-card that might not have been picked up
const otherCards = document.querySelectorAll('.team-card, .value-card, .offer-card, .involve-card');
if (window.revealObserver) {
    otherCards.forEach(el => window.revealObserver.observe(el));
}

















// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Simple validation
        if (!name || !email || !message) {
            formFeedback.className = 'form-feedback error';
            formFeedback.textContent = '⚠️ Please fill in all required fields.';
            return;
        }

        if (!email.includes('@') || !email.includes('.')) {
            formFeedback.className = 'form-feedback error';
            formFeedback.textContent = '⚠️ Please enter a valid email address.';
            return;
        }

        // Success simulation
        formFeedback.className = 'form-feedback success';
        formFeedback.textContent = '✅ Thank you! Your message has been sent. We\'ll reply within 24 hours.';
        contactForm.reset();

        // Optional: clear feedback after 6 seconds
        setTimeout(() => {
            formFeedback.className = 'form-feedback';
            formFeedback.textContent = '';
        }, 6000);
    });
}

// ===== COMMUNITY FORM HANDLING =====
const communityForm = document.getElementById('communityForm');
const communityFeedback = document.getElementById('communityFeedback');

if (communityForm && communityFeedback) {
    communityForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const input = communityForm.querySelector('input');
        const email = input.value.trim();

        if (!email || !email.includes('@') || !email.includes('.')) {
            communityFeedback.className = 'form-feedback error';
            communityFeedback.textContent = '⚠️ Please enter a valid email address.';
            return;
        }

        communityFeedback.className = 'form-feedback success';
        communityFeedback.textContent = '✅ You\'re in! Welcome to the UNCHAIN community.';
        input.value = '';

        setTimeout(() => {
            communityFeedback.className = 'form-feedback';
            communityFeedback.textContent = '';
        }, 5000);
    });
}

// ===== REVEAL CONTACT INFO CARDS (observer already handles .info-card) =====
// We need to make sure the observer picks up .info-card as well.
// If we already have a global observer, we can add these.
const infoCards = document.querySelectorAll('.info-card');
if (window.revealObserver) {
    infoCards.forEach(el => window.revealObserver.observe(el));
} else {
    // Fallback observer for contact cards
    const fallbackObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, { threshold: 0.2 });
    infoCards.forEach(el => fallbackObs.observe(el));
    window.revealObserver = fallbackObs;
}






