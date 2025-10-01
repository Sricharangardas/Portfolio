// ========== LOADING SCREEN ========== 
window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 1500);
    }
});

// ========== MOBILE NAVIGATION ========== 
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ========== SMOOTH SCROLLING ========== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== SCROLL EFFECTS ========== 
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const scrollProgress = document.querySelector('.scroll-progress-bar');
    const backToTop = document.getElementById('back-to-top');
    const heroImage = document.querySelector('.hero-image');
    
    const scrollTop = window.pageYOffset;
    
    // Navbar background change
    if (navbar) {
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    }
    
    // Scroll progress bar
    if (scrollProgress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = `${scrollPercent}%`;
    }
    
    // Back to top button visibility
    if (backToTop) {
        if (scrollTop > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
    
    // Parallax effect for hero image
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrollTop * 0.2}px)`;
    }
});

// ========== BACK TO TOP ========== 
const backToTop = document.getElementById('back-to-top');

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== SCROLL ANIMATIONS ========== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.skill-item, .project-card, .timeline-item, .cert-item, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    scrollObserver.observe(el);
});

// ========== TYPEWRITER EFFECT ========== 
function typeWriter(element, text, speed = 100) {
    if (!element) return;
    
    let i = 0;
    element.innerHTML = '';
    element.style.borderRight = '3px solid white';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            // Remove cursor after typing
            setTimeout(() => {
                element.style.borderRight = 'none';
            }, 1000);
        }
    }
    type();
}

// Initialize typewriter when page loads
window.addEventListener('load', () => {
    setTimeout(() => {
        const heroTitle = document.querySelector('.typewriter') || document.querySelector('.hero h1');
        if (heroTitle) {
            const originalText = heroTitle.textContent || 'Gardasu Sri Charan';
            typeWriter(heroTitle, originalText, 100);
        }
    }, 1600);
});

// ========== INTERACTIVE EFFECTS ========== 
// Project card click effect
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = 'translateY(-5px)';
        }, 150);
    });
});

// Skill item hover effect
document.querySelectorAll('.skill-item').forEach(skill => {
    skill.addEventListener('mouseenter', () => {
        skill.style.boxShadow = '0 10px 30px rgba(52, 152, 219, 0.3)';
    });
    
    skill.addEventListener('mouseleave', () => {
        skill.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    });
});

// ========== ERROR HANDLING ========== 
// Handle missing elements gracefully
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio website loaded successfully!');
    
    // Check if all required elements exist
    const requiredElements = [
        '.navbar',
        '.hero',
        '#home',
        '#about',
        '#skills',
        '#projects',
        '#education',
        '#contact'
    ];
    
    requiredElements.forEach(selector => {
        const element = document.querySelector(selector);
        if (!element) {
            console.warn(`Element ${selector} not found`);
        }
    });
});

// ========== PERFORMANCE OPTIMIZATION ========== 
// Debounce scroll events for better performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(() => {
    // Additional scroll-based animations can be added here
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// ========== RESPONSIVE ENHANCEMENTS ========== 

// Detect mobile device
function isMobile() {
    return window.innerWidth <= 768;
}

// Adjust animations for mobile
function adjustAnimationsForMobile() {
    if (isMobile()) {
        // Reduce animation delays on mobile
        document.querySelectorAll('.fade-in-up, .fade-in-right').forEach(el => {
            el.style.animationDuration = '0.8s';
        });
        
        // Disable parallax on mobile for better performance
        const heroImage = document.querySelector('.hero-image');
        if (heroImage) {
            heroImage.style.transform = 'none';
        }
    }
}

// Handle orientation change
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        // Recalculate dimensions after orientation change
        window.scrollTo(0, window.scrollY);
        adjustAnimationsForMobile();
    }, 100);
});

// Enhanced mobile navigation
function enhanceMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isActive = navMenu.classList.contains('active');
            
            if (isActive) {
                // Close menu
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                body.style.overflow = '';
            } else {
                // Open menu
                navMenu.classList.add('active');
                hamburger.classList.add('active');
                body.style.overflow = 'hidden'; // Prevent body scroll
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                body.style.overflow = '';
            }
        });
    }
}

// Touch gestures for mobile
function addTouchGestures() {
    if (!isMobile()) return;
    
    let startY = 0;
    let endY = 0;
    
    document.addEventListener('touchstart', (e) => {
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', (e) => {
        endY = e.changedTouches[0].clientY;
        const diff = startY - endY;
        
        // Swipe up to show back-to-top button
        if (diff > 50 && window.scrollY > 300) {
            const backToTop = document.getElementById('back-to-top');
            if (backToTop) {
                backToTop.classList.add('visible');
            }
        }
    });
}

// Initialize responsive features
window.addEventListener('DOMContentLoaded', () => {
    adjustAnimationsForMobile();
    enhanceMobileNav();
    addTouchGestures();
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        adjustAnimationsForMobile();
    }, 250);
});
