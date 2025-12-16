// Dark Mode Toggle Functionality
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const htmlElement = document.documentElement;
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || htmlElement.getAttribute('data-theme') || 'light';
    
    // Apply the saved theme
    if (currentTheme === 'dark') {
        htmlElement.setAttribute('data-theme', 'dark');
    } else {
        htmlElement.setAttribute('data-theme', 'light');
    }
    
    // Toggle dark mode
    if (darkModeToggle) {
        darkModeToggle.setAttribute('aria-pressed', htmlElement.getAttribute('data-theme') === 'dark' ? 'true' : 'false');
        darkModeToggle.addEventListener('click', function() {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            darkModeToggle.setAttribute('aria-pressed', newTheme === 'dark' ? 'true' : 'false');
            
            // Add animation effect
            darkModeToggle.style.transform = 'scale(0.95)';
            setTimeout(() => {
                darkModeToggle.style.transform = 'scale(1)';
            }, 150);
        });
    }
}

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize dark mode
    initDarkMode();
    // Check if profile image exists
    const profileImg = document.getElementById('profileImg');
    const imagePlaceholder = document.getElementById('imagePlaceholder');
    
    if (profileImg) {
        profileImg.onerror = function() {
            this.style.display = 'none';
            if (imagePlaceholder) imagePlaceholder.style.display = 'flex';
        };
        
        profileImg.onload = function() {
            this.style.display = 'block';
            if (imagePlaceholder) imagePlaceholder.style.display = 'none';
        };

        // Handle cached/instant-load images reliably
        if (profileImg.complete) {
            if (profileImg.naturalWidth > 0) {
                profileImg.onload();
            } else {
                profileImg.onerror();
            }
        }
    }

    // Contact Button Click Event
    const contactBtn = document.getElementById('contactBtn');
    if (contactBtn) {
        contactBtn.addEventListener('click', function() {
            document.getElementById('contact').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }

    // Projects Button Click Event
    const projectsBtn = document.getElementById('projectsBtn');
    if (projectsBtn) {
        projectsBtn.addEventListener('click', function() {
            document.getElementById('projects').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (name && email && message) {
                // Show success message
                alert(`Thank you, ${name}! Your message has been received. I'll get back to you at ${email} soon.`);
                
                // Reset form
                contactForm.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }

    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Add scroll effect to navbar
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        let isScrolled = false;
        let ticking = false;
        const updateNavbarShadow = () => {
            const nextIsScrolled = window.scrollY > 100;
            if (nextIsScrolled !== isScrolled) {
                isScrolled = nextIsScrolled;
                navbar.classList.toggle('is-scrolled', isScrolled);
            }
            ticking = false;
        };
        window.addEventListener('scroll', () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(updateNavbarShadow);
            }
        }, { passive: true });
        updateNavbarShadow();
    }

    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe sections for animation
    const sections = document.querySelectorAll('.reveal');
    sections.forEach(section => observer.observe(section));
});

// Project Details Function
function showProjectDetails(projectNumber) {
    const projectNames = {
        1: 'E-Commerce Platform',
        2: 'Task Management System',
        3: 'Data Analytics Dashboard'
    };
    
    const projectDescriptions = {
        1: 'A comprehensive e-commerce solution with user authentication, product management, shopping cart, and secure payment processing. Built with modern web technologies for optimal performance and user experience.',
        2: 'A collaborative task management tool featuring real-time updates, drag-and-drop functionality, team collaboration features, and advanced filtering capabilities for efficient project management.',
        3: 'An interactive business intelligence dashboard that processes large datasets and presents insights through dynamic charts and graphs, with real-time updates and custom report generation.'
    };
    
    alert(`Project: ${projectNames[projectNumber]}\n\n${projectDescriptions[projectNumber]}\n\nClick OK to learn more about this project!`);
}

// Add button click animation
document.addEventListener('click', function(e) {
    const btn = e.target.closest && e.target.closest('.btn');
    if (!btn) return;

    // Create ripple effect (CSS-driven; minimal inline work)
    const ripple = document.createElement('span');
    ripple.className = 'ripple';

    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';

    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
});

