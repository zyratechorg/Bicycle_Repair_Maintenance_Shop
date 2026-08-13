document.addEventListener('DOMContentLoaded', () => {
  // Page Loader
  const loader = document.getElementById('page-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 800); // 800ms minimum loader
  }

  // Set Active Navigation State
  const currentPath = window.location.pathname;
  let currentPage = currentPath.split('/').pop();
  if (currentPage === '') currentPage = 'index.html';
  
  const navLinks = document.querySelectorAll('.navbar-premium .nav-link, .navbar-premium .dropdown-item, .mobile-menu .nav-link, .mobile-menu .dropdown-item');
  navLinks.forEach(link => link.classList.remove('active'));
  
  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref && linkHref !== '#') {
      const hrefPage = linkHref.split('/').pop();
      if (currentPage === hrefPage) {
        link.classList.add('active');
        const dropdown = link.closest('.dropdown');
        if (dropdown) {
          const toggle = dropdown.querySelector('.dropdown-toggle');
          if (toggle) toggle.classList.add('active');
        }
      }
    }
  });

  // Navbar Scroll Effect
  const navbar = document.querySelector('.navbar-premium');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Mobile Menu
  const mobileMenuToggle = document.querySelector('.mobile-nav-toggle');
  const mobileMenuClose = document.querySelector('.mobile-menu-close');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileMenu.classList.add('active');
    });
  }
  
  if (mobileMenuClose && mobileMenu) {
    mobileMenuClose.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
    });
  }

  // Auto-close mobile menu on link click
  const mobileLinks = document.querySelectorAll('.mobile-menu .nav-link, .mobile-menu .btn-premium');
  mobileLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      if (link.classList.contains('dropdown-toggle')) {
        return; // Don't close the menu if opening a dropdown
      }
      if (mobileMenu) {
        mobileMenu.classList.remove('active');
      }
    });
  });

  // Dark Mode Toggle
  const themeToggles = document.querySelectorAll('.theme-toggle-btn, #theme-toggle');
  const currentTheme = localStorage.getItem('theme');

  if (currentTheme) {
    if (currentTheme === 'dark') {
      document.body.classList.add('dark-mode');
    }
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark-mode');
  }

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      document.body.classList.toggle('dark-mode');
      if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
      } else {
        localStorage.setItem('theme', 'light');
      }
    });
  });

  // RTL Toggle
  const rtlToggles = document.querySelectorAll('.rtl-toggle-btn, #rtl-toggle');
  const currentDir = localStorage.getItem('dir');
  
  if (currentDir === 'rtl') {
    document.documentElement.setAttribute('dir', 'rtl');
  }

  rtlToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const newDir = document.documentElement.getAttribute('dir') === 'rtl' ? 'ltr' : 'rtl';
      document.documentElement.setAttribute('dir', newDir);
      localStorage.setItem('dir', newDir);
    });
  });

  // Scroll Animations (Simple Intersection Observer)
  const fadeElements = document.querySelectorAll('.fade-up');
  
  // Check for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (!prefersReducedMotion && fadeElements.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    fadeElements.forEach(el => {
      observer.observe(el);
    });
  } else if (prefersReducedMotion && fadeElements.length > 0) {
    // If reduced motion, show immediately
    fadeElements.forEach(el => {
      el.classList.add('visible');
      el.style.transition = 'none';
      el.style.transform = 'none';
      el.style.opacity = '1';
    });
  }

  // Pricing Calculator (for pricing page)
  const calcForm = document.getElementById('pricing-calc-form');
  if (calcForm) {
    calcForm.addEventListener('change', calculateTotal);
    function calculateTotal() {
      let total = 0;
      const serviceType = document.getElementById('calc-service');
      const urgency = document.getElementById('calc-urgency');
      
      if(serviceType && serviceType.value) {
        total += parseFloat(serviceType.value);
      }
      if(urgency && urgency.value) {
        total += parseFloat(urgency.value);
      }
      
      const totalDisplay = document.getElementById('calc-total');
      if (totalDisplay) {
        totalDisplay.innerText = '$' + total.toFixed(2);
      }
    }
  }

  // Form Validation (Bootstrap style)
  const forms = document.querySelectorAll('.needs-validation')
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      } else {
        event.preventDefault();
        // Simulate success toast/modal depending on page
        const formId = form.getAttribute('id');
        if (formId === 'booking-form') {
           const modal = new bootstrap.Modal(document.getElementById('bookingSuccessModal'));
           modal.show();
        } else if (formId === 'contact-form') {
           alert("Message sent successfully!"); // Placeholder for toast
        } else if (formId === 'login-form' || formId === 'register-form') {
           alert("Success!"); // Placeholder
        }
      }
      form.classList.add('was-validated')
    }, false)
  });

    // 3D Workshop Engineering Table Interaction
    const tableScene = document.querySelector('.engineering-table-scene');
    if (tableScene) {
        // Animation removed as requested - keeping the image fixed
        /*
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            tableScene.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
            
            // Parallax effect on components
            document.querySelectorAll('.table-component').forEach(comp => {
                const depth = parseFloat(comp.getAttribute('data-depth'));
                comp.style.transform = `translateZ(${depth * 50}px)`;
            });
        });
        */
    }

    // Ride Performance Scanner Interaction
    const scannerProfiles = document.querySelectorAll('.profile-btn');
    if (scannerProfiles.length > 0) {
        const scannerValues = {
            city: { brake: 85, tire: 95, chain: 90, gear: 80 },
            road: { brake: 90, tire: 85, chain: 98, gear: 95 },
            mtb: { brake: 95, tire: 98, chain: 85, gear: 85 },
            gravel: { brake: 92, tire: 92, chain: 90, gear: 88 }
        };

        scannerProfiles.forEach(btn => {
            btn.addEventListener('click', () => {
                scannerProfiles.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const profile = btn.getAttribute('data-profile');
                const vals = scannerValues[profile];
                
                // Update SVG stroke-dashoffset based on value (max 283)
                const updateCircle = (selector, val) => {
                    const el = document.querySelector(selector);
                    if (el) {
                        const offset = 283 - (283 * val / 100);
                        el.style.strokeDashoffset = offset;
                    }
                };
                
                updateCircle('.brake-progress', vals.brake);
                updateCircle('.tire-progress', vals.tire);
                updateCircle('.chain-progress', vals.chain);
                updateCircle('.gear-progress', vals.gear);
            });
        });
    }

    // GSAP ScrollTrigger for Worn to Ride Ready
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && document.querySelector('.gsap-journey-wrapper')) {
        gsap.registerPlugin(ScrollTrigger);
        
        let container = document.querySelector('.gsap-stages');
        let stages = gsap.utils.toArray('.gsap-stage');
        
        let tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.gsap-journey-wrapper',
                pin: true, 
                scrub: 1,
                start: 'center center',
                end: '+=2000',
                onUpdate: self => {
                    let progress = self.progress;
                    let activeIndex = Math.min(stages.length - 1, Math.floor(progress * stages.length));
                    stages.forEach((stage, i) => {
                        if(i === activeIndex) stage.classList.add('active');
                        else stage.classList.remove('active');
                    });
                }
            }
        });

        tl.to(container, {
            x: () => -(container.scrollWidth - document.documentElement.clientWidth + window.innerWidth * 0.5),
            ease: "none"
        });
    }

    // Scroll to Top Button
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });

        scrollToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
