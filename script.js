/**
 * ==========================================
 * NEXUS ACADEMY - LANDING PAGE SCRIPTS
 * Vanilla JavaScript ES6+
 * ==========================================
 */

// ==================== DOM READY ====================
document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
    initScrollAnimations();
    initQuizInteraction();
});

// ==================== HEADER SCROLL EFFECT ====================
function initHeaderScroll() {
    const header = document.getElementById('header');
    const scrollThreshold = 50;

    const handleScroll = () => {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    // Throttle scroll events for performance
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });

    // Initial check
    handleScroll();
}

// ==================== MOBILE MENU ====================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');

    if (!hamburger || !nav) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
        
        // Toggle body scroll when menu is open
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking on a link
    const navLinks = nav.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !hamburger.contains(e.target) && nav.classList.contains('active')) {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ==================== SCROLL ANIMATIONS (IntersectionObserver) ====================
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal');

    if (!revealElements.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
}

// ==================== QUIZ INTERACTION ====================
function initQuizInteraction() {
    const quizButtons = document.querySelectorAll('.btn--quiz');
    const resultContainer = document.getElementById('nivel-result');

    if (!quizButtons.length || !resultContainer) return;

    const messages = {
        iniciante: {
            emoji: '🌱',
            title: 'Perfeito para começar!',
            text: 'Temos turmas especiais para iniciantes começando toda semana. Você vai aprender do zero com professores pacientes e metodologia comprovada.'
        },
        intermediario: {
            emoji: '📚',
            title: 'Hora de acelerar!',
            text: 'Nosso programa intermediário foca em conversação e vocabulário avançado. Em 3 meses você estará pronto para o próximo nível.'
        },
        avancado: {
            emoji: '🚀',
            title: 'Rumo à fluência total!',
            text: 'Prepare-se para certificações internacionais e conversação com nativos. Nossos professores vão te desafiar a ir além!'
        }
    };

    quizButtons.forEach(button => {
        button.addEventListener('click', () => {
            const nivel = button.dataset.nivel;
            const message = messages[nivel];

            if (!message) return;

            // Remove active state from all buttons
            quizButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active state to clicked button
            button.classList.add('active');

            // Show result with animation
            resultContainer.innerHTML = `
                <div style="display: flex; align-items: flex-start; gap: 1rem;">
                    <span style="font-size: 2rem;">${message.emoji}</span>
                    <div>
                        <strong style="display: block; margin-bottom: 0.5rem; font-size: 1.125rem;">${message.title}</strong>
                        <p style="margin: 0; opacity: 0.9;">${message.text}</p>
                    </div>
                </div>
            `;
            
            resultContainer.classList.add('show');

            // Scroll result into view on mobile
            if (window.innerWidth < 768) {
                resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    });
}

// ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') return;

        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
