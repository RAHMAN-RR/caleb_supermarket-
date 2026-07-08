/**
 * Caleb SuperMart - Main JavaScript
 * Handles navigation, animations, form submission, and mobile menu
 */

document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navLinkItems = document.querySelectorAll('.nav-link');
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const fadeElements = document.querySelectorAll('.fade-up');

    // ========================================
    // Navbar scroll effect
    // ========================================
    let lastScroll = 0;
    
    function handleScroll() {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class
        if (currentScroll > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true });

    // ========================================
    // Mobile menu toggle
    // ========================================
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    navLinkItems.forEach(function(link) {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ========================================
    // Smooth scroll for anchor links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // Scroll-triggered fade animations
    // ========================================
    function checkFadeElements() {
        const triggerBottom = window.innerHeight * 0.88;
        
        fadeElements.forEach(function(element) {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < triggerBottom) {
                element.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', checkFadeElements, { passive: true });
    checkFadeElements(); // Check on load

    // ========================================
    // Toast notification
    // ========================================
    function showToast(message) {
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        setTimeout(function() {
            toast.classList.remove('show');
        }, 3000);
    }

    // ========================================
    // Contact form handling
    // ========================================
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (name && email && message) {
                showToast('Thank you, ' + name + '! Your message has been sent successfully.');
                contactForm.reset();
            } else {
                showToast('Please fill in all required fields.');
            }
        });
    }

    // ========================================
    // Add to cart buttons
    // ========================================
    document.querySelectorAll('.product-card .btn-sm').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const productName = this.closest('.product-card').querySelector('.product-name').textContent;
            showToast(productName + ' added to cart!');
        });
    });

    // ========================================
    // Active nav link on scroll
    // ========================================
    const sections = document.querySelectorAll('section[id]');
    
    function setActiveNavLink() {
        const scrollPos = window.pageYOffset + navbar.offsetHeight + 100;
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinkItems.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', setActiveNavLink, { passive: true });

    // ========================================
    // Counter animation for stats
    // ========================================
    function animateCounters() {
        const stats = document.querySelectorAll('.stat-number');
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const text = el.textContent;
                    const numericPart = text.replace(/[^0-9]/g, '');
                    const suffix = text.replace(/[0-9]/g, '');
                    
                    if (numericPart) {
                        const target = parseInt(numericPart);
                        let current = 0;
                        const increment = Math.ceil(target / 30);
                        const timer = setInterval(function() {
                            current += increment;
                            if (current >= target) {
                                el.textContent = target + suffix;
                                clearInterval(timer);
                            } else {
                                el.textContent = current + suffix;
                            }
                        }, 30);
                    }
                    
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        
        stats.forEach(function(stat) {
            observer.observe(stat);
        });
    }
    
    animateCounters();

    // ========================================
    // Parallax effect on hero background
    // ========================================
    const heroBgImg = document.querySelector('.hero-bg-img');
    
    if (heroBgImg) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.4;
            heroBgImg.style.transform = 'translateY(' + rate + 'px)';
        }, { passive: true });
    }

    // ========================================
    // Close mobile menu on outside click
    // ========================================
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && navLinks.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});
