/* 
========================================================================
   JD RUBBER INDUSTRIES — CORE INTERACTIVE SYSTEM
   Official Tagline: "STRONGER SEALS. BETTER FLOWS."
   Tech Stack: Vanilla JavaScript (ES6), Intersection Observer
========================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
    initStickyHeader();
    initMobileNavigation();
    initScrollReveal();
    initWhatsAppLinks();
});

/* ---------------------------------------------------------------------
   1. STICKY HEADER BEHAVIOR
--------------------------------------------------------------------- */
function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    // Run once on load to catch current position
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
}

/* ---------------------------------------------------------------------
   2. MOBILE NAVIGATION OVERLAY & ACTIVE LINKS
--------------------------------------------------------------------- */
function initMobileNavigation() {
    const toggleBtn = document.querySelector('.nav-toggle');
    const overlay = document.querySelector('.mobile-nav-overlay');
    const overlayLinks = document.querySelectorAll('.mobile-nav-link');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const body = document.body;

    if (!toggleBtn || !overlay) return;

    // Toggle menu
    const toggleMenu = (forceState) => {
        const isOpening = forceState !== undefined ? forceState : !overlay.classList.contains('active');
        
        toggleBtn.classList.toggle('active', isOpening);
        overlay.classList.toggle('active', isOpening);
        body.classList.toggle('nav-active', isOpening);
        
        // Accessibility attributes
        toggleBtn.setAttribute('aria-expanded', isOpening.toString());
    };

    toggleBtn.addEventListener('click', () => toggleMenu());

    // Close menu when clicking link
    overlayLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggleMenu(false);
        });
    });

    // Close menu when clicking outside of overlay content
    document.addEventListener('click', (e) => {
        if (overlay.classList.contains('active') && 
            !overlay.contains(e.target) && 
            !toggleBtn.contains(e.target)) {
            toggleMenu(false);
        }
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('active')) {
            toggleMenu(false);
        }
    });

    // Highlight active section in navigation on scroll
    const highlightActiveNav = () => {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Update desktop nav
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
                });
                // Update mobile nav
                overlayLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
                });
            }
        });
    };

    window.addEventListener('scroll', highlightActiveNav, { passive: true });
}

/* ---------------------------------------------------------------------
   3. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
--------------------------------------------------------------------- */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('active'));
    }
}



/* ---------------------------------------------------------------------
   5. WHATSAPP DEEP-LINK GENERATOR
--------------------------------------------------------------------- */
function initWhatsAppLinks() {
    const whatsappElements = document.querySelectorAll('[data-whatsapp-cta]');
    const phoneNumber = "918074036204"; // India country code pre-pended
    const baseMessage = "Hello JD Rubber Industries, I am interested in your pipeline rubber products. I would like to know more about your products and requirements.";

    whatsappElements.forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Build direct web-friendly URL
            const urlText = encodeURIComponent(baseMessage);
            const waUrl = `https://wa.me/${phoneNumber}?text=${urlText}`;
            
            // Open in new tab securely
            window.open(waUrl, '_blank', 'noopener,noreferrer');
        });
    });
}
