// ========================================
// Portfolio Website - Faleh Febriyan
// JavaScript with Enhanced Animations
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // Loading Screen
    // ========================================
    const loader = document.getElementById('loader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            // Trigger initial animations after loader
            initAnimations();
        }, 800);
    });

    // Fallback: hide loader after 3 seconds
    setTimeout(() => {
        if (loader && !loader.classList.contains('hidden')) {
            loader.classList.add('hidden');
            initAnimations();
        }
    }, 3000);

    // ========================================
    // Mobile Navigation Active State
    // ========================================
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    mobileNavItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage) {
            item.classList.add('active');
        }
    });
    
    // Also set active for desktop nav
    const desktopNavLinks = document.querySelectorAll('.nav-link');
    desktopNavLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });

    // ========================================
    // Smooth Page Transitions
    // ========================================
    const links = document.querySelectorAll('a[href$=".html"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's an anchor link or external
            if (href.startsWith('#') || href.startsWith('http')) return;
            
            e.preventDefault();
            const loader = document.getElementById('loader');
            
            loader.classList.remove('hidden');
            
            setTimeout(() => {
                window.location.href = href;
            }, 400);
        });
    });

    // ========================================
    // Navbar Scroll Effect
    // ========================================
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        });
    }

    // ========================================
    // Counter Animation
    // ========================================
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    function animateCounter(el) {
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                el.textContent = target + '+';
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current);
            }
        }, 16);
    }
    
    // Observe counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));

    // ========================================
    // Skill Progress Bar Animation
    // ========================================
    const skillProgressBars = document.querySelectorAll('.skill-progress[data-progress]');
    
    const animateSkills = () => {
        skillProgressBars.forEach(bar => {
            const barTop = bar.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            const progress = bar.dataset.progress;
            
            if (barTop < windowHeight - 100) {
                bar.style.width = progress + '%';
            }
        });
    };
    
    window.addEventListener('scroll', animateSkills);
    animateSkills();

    // ========================================
    // Project Filter (for Projects Page)
    // ========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(btn => {
            // Use touchstart for mobile, click for desktop
            const eventType = 'ontouchstart' in window ? 'touchstart' : 'click';
            
            btn.addEventListener(eventType, () => {
                // Remove active class from all buttons
                filterButtons.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');
                
                const filter = btn.dataset.filter;
                
                projectCards.forEach((card, index) => {
                    const category = card.dataset.category;
                    
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, index * 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ========================================
    // Contact Form Handling
    // ========================================
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            
            // Button loading state
            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span><i class="fas fa-spinner fa-spin"></i> Mengirim...</span>';
            btn.disabled = true;
            
            // Simulate sending
            setTimeout(() => {
                alert(`Terima kasih, ${name}! Pesan Anda telah terkirim.\n\nKami akan menghubungi Anda di ${email} segera.`);
                
                this.reset();
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }

    // ========================================
    // Touch/Click Feedback Animations
    // ========================================
    const tapElements = document.querySelectorAll('[data-tap], .btn, .feature-item, .project-card, .skill-card, .social-link, .social-icon');
    
    tapElements.forEach(el => {
        const eventType = 'ontouchstart' in window ? 'touchstart' : 'click';
        
        el.addEventListener(eventType, function(e) {
            this.style.transform = 'scale(0.97)';
            this.style.transition = 'transform 0.1s ease';
            
            setTimeout(() => {
                this.style.transform = '';
                this.style.transition = '';
            }, 150);
        });
    });

    // ========================================
    // AOS-like Animation System
    // ========================================
    function initAnimations() {
        const animatedElements = document.querySelectorAll('[data-aos]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.dataset.aosDelay || 0;
                    setTimeout(() => {
                        entry.target.classList.add('aos-animate');
                    }, delay);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        
        animatedElements.forEach(el => observer.observe(el));
        
        // Trigger initial check
        setTimeout(() => {
            animatedElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    const delay = el.dataset.aosDelay || 0;
                    setTimeout(() => {
                        el.classList.add('aos-animate');
                    }, delay);
                }
            });
        }, 100);
    }

    // ========================================
    // Parallax Effect (Subtle)
    // ========================================
    const heroGradient = document.querySelector('.hero-gradient');
    
    if (heroGradient) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            heroGradient.style.transform = `translateY(${scrolled * 0.3}px)`;
        });
    }

    // ========================================
    // Lazy Loading Images
    // ========================================
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));

    // ========================================
    // Mobile Keyboard Focus Fix
    // ========================================
    const formInputs = document.querySelectorAll('input, textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            setTimeout(() => {
                input.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        });
    });

    // ========================================
    // Console Welcome Message
    // ========================================
    console.log('%c👋 Halo! Terima kasih sudah membuka portofolio saya.', 'font-size: 14px; color: #3b82f6; font-weight: bold;');
    console.log('%cBuilt with ❤️ & 🥊 by Faleh Febriyan', 'color: #71717a;');
    console.log('%cSMKN Pasirian - Laravel Developer', 'color: #60a5fa;');
});

// ========================================
// Utility Functions
// ========================================

// Check if device is mobile
function isMobile() {
    return window.innerWidth < 768 || 'ontouchstart' in window;
}

// Check if device supports hover
function hasHover() {
    return window.matchMedia('(hover: hover)').matches;
}

// Prevent zoom on double tap (iOS)
if (window.matchMedia('(pointer: coarse)').matches) {
    document.addEventListener('dblclick', function(e) {
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
            e.preventDefault();
            document.body.style.zoom = '1';
            setTimeout(() => {
                document.body.style.zoom = '';
            }, 100);
        }
    });
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isMobile,
        hasHover
    };
}

