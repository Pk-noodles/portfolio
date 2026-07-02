/**
 * Phahkawn Portfolio — Main JavaScript
 * Handles: theme, particles, typing, scroll effects, animations, contact form
 */

(function () {
  'use strict';

  /* =========================================================================
     Configuration — Customize these values
     ========================================================================= */
  const CONFIG = {
    // EmailJS — Replace with your credentials from https://www.emailjs.com/
    emailjs: {
      publicKey: 'YOUR_PUBLIC_KEY',
      serviceId: 'YOUR_SERVICE_ID',
      templateId: 'YOUR_TEMPLATE_ID'
    },
    // Typing animation titles
    typingTitles: [
      'Biotechnology Graduate',
      'Molecular Biology Enthusiast',
      'Research Assistant',
      'Biotech Innovator',
      'Aspiring Biomedical Scientist'
    ],
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseDuration: 2000
  };

  /* =========================================================================
     DOM Elements
     ========================================================================= */
  const DOM = {
    html: document.documentElement,
    body: document.body,
    loader: document.getElementById('loader'),
    scrollProgress: document.getElementById('scroll-progress'),
    navbar: document.getElementById('navbar'),
    navLinks: document.querySelectorAll('.nav-link'),
    themeToggle: document.getElementById('theme-toggle'),
    backToTop: document.getElementById('back-to-top'),
    typingText: document.getElementById('typing-text'),
    contactForm: document.getElementById('contact-form'),
    formStatus: document.getElementById('form-status'),
    submitBtn: document.getElementById('submit-btn'),
    statNumbers: document.querySelectorAll('.stat-number'),
    progressFills: document.querySelectorAll('.progress-fill'),
    sections: document.querySelectorAll('section[id]')
  };

  /* =========================================================================
     Theme Toggle (Dark / Light Mode)
     ========================================================================= */
  function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    setTheme(savedTheme);

    DOM.themeToggle?.addEventListener('click', () => {
      const current = DOM.html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      setTheme(next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  function setTheme(theme) {
    DOM.html.setAttribute('data-theme', theme);
    const darkIcon = DOM.themeToggle?.querySelector('.theme-icon-dark');
    const lightIcon = DOM.themeToggle?.querySelector('.theme-icon-light');

    if (theme === 'dark') {
      darkIcon?.classList.add('d-none');
      lightIcon?.classList.remove('d-none');
    } else {
      darkIcon?.classList.remove('d-none');
      lightIcon?.classList.add('d-none');
    }

    // Refresh particles color on theme change
    if (window.particlesJS && document.getElementById('particles-js')) {
      initParticles();
    }
  }

  /* =========================================================================
     Loading Screen
     ========================================================================= */
  function initLoader() {
    DOM.body.classList.add('loading');

    window.addEventListener('load', () => {
      setTimeout(() => {
        DOM.loader?.classList.add('hidden');
        DOM.body.classList.remove('loading');
        DOM.body.classList.add('page-loaded');
      }, 600);
    });
  }

  /* =========================================================================
     Particle.js Hero Background
     ========================================================================= */
  function initParticles() {
    if (typeof particlesJS === 'undefined') return;

    const isDark = DOM.html.getAttribute('data-theme') === 'dark';

    particlesJS('particles-js', {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: isDark ? '#10B981' : '#10B981' },
        shape: { type: 'circle' },
        opacity: {
          value: isDark ? 0.3 : 0.2,
          random: true,
          anim: { enable: true, speed: 1, opacity_min: 0.05, sync: false }
        },
        size: {
          value: 3,
          random: true,
          anim: { enable: true, speed: 2, size_min: 0.5, sync: false }
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: isDark ? '#8B5CF6' : '#10B981',
          opacity: isDark ? 0.15 : 0.1,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: 'none',
          random: true,
          straight: false,
          out_mode: 'out',
          bounce: false
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.4 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }

  /* =========================================================================
     Typing Animation
     ========================================================================= */
  function initTypingAnimation() {
    if (!DOM.typingText) return;

    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentTitle = CONFIG.typingTitles[titleIndex];

      if (isDeleting) {
        DOM.typingText.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
      } else {
        DOM.typingText.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? CONFIG.deletingSpeed : CONFIG.typingSpeed;

      if (!isDeleting && charIndex === currentTitle.length) {
        delay = CONFIG.pauseDuration;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % CONFIG.typingTitles.length;
        delay = 400;
      }

      setTimeout(type, delay);
    }

    type();
  }

  /* =========================================================================
     Scroll Progress Bar
     ========================================================================= */
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (DOM.scrollProgress) {
      DOM.scrollProgress.style.width = `${progress}%`;
      DOM.scrollProgress.setAttribute('aria-valuenow', Math.round(progress));
    }
  }

  /* =========================================================================
     Sticky Navbar & Active Link Highlighting
     ========================================================================= */
  function handleNavbarScroll() {
    const scrollY = window.scrollY;

    // Navbar scrolled state
    DOM.navbar?.classList.toggle('scrolled', scrollY > 50);

    // Back to top visibility
    DOM.backToTop?.classList.toggle('visible', scrollY > 400);

    // Active nav link
    let currentSection = '';

    DOM.sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    DOM.navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
    });

    updateScrollProgress();
  }

  /* =========================================================================
     Back to Top
     ========================================================================= */
  function initBackToTop() {
    DOM.backToTop?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =========================================================================
     Smooth Section Navigation (close mobile menu on click)
     ========================================================================= */
  function initSmoothNav() {
    DOM.navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href.startsWith('#')) return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }

        // Close mobile menu
        const navCollapse = document.getElementById('navMenu');
        if (navCollapse?.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
          bsCollapse?.hide();
        }
      });
    });
  }

  /* =========================================================================
     Animated Counter (Statistics)
     ========================================================================= */
  function animateCounter(element) {
    const target = parseFloat(element.dataset.target);
    const isDecimal = element.dataset.decimal === 'true';
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      element.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = isDecimal ? target.toFixed(1) : target;
      }
    }

    requestAnimationFrame(update);
  }

  function initCounters() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    DOM.statNumbers.forEach((stat) => observer.observe(stat));
  }

  /* =========================================================================
     Animated Skill Progress Bars
     ========================================================================= */
  function initProgressBars() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fill = entry.target;
            const width = fill.dataset.width;
            fill.style.width = `${width}%`;
            observer.unobserve(fill);
          }
        });
      },
      { threshold: 0.3 }
    );

    DOM.progressFills.forEach((fill) => observer.observe(fill));
  }

  /* =========================================================================
     Lazy Loading Images
     ========================================================================= */
  function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            }
            imageObserver.unobserve(img);
          }
        });
      });

      lazyImages.forEach((img) => imageObserver.observe(img));
    }
  }

  /* =========================================================================
     EmailJS Contact Form
     ========================================================================= */
  function initContactForm() {
    if (!DOM.contactForm) return;

    // Initialize EmailJS if keys are configured
    const isConfigured =
      CONFIG.emailjs.publicKey !== 'YOUR_PUBLIC_KEY' &&
      CONFIG.emailjs.serviceId !== 'YOUR_SERVICE_ID' &&
      CONFIG.emailjs.templateId !== 'YOUR_TEMPLATE_ID';

    if (isConfigured && typeof emailjs !== 'undefined') {
      emailjs.init(CONFIG.emailjs.publicKey);
    }

    DOM.contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!DOM.contactForm.checkValidity()) {
        DOM.contactForm.classList.add('was-validated');
        return;
      }

      const btnText = DOM.submitBtn.querySelector('.btn-text');
      const btnLoading = DOM.submitBtn.querySelector('.btn-loading');

      // Show loading state
      btnText.classList.add('d-none');
      btnLoading.classList.remove('d-none');
      DOM.submitBtn.disabled = true;
      hideFormStatus();

      const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim()
      };

      try {
        if (isConfigured && typeof emailjs !== 'undefined') {
          await emailjs.send(CONFIG.emailjs.serviceId, CONFIG.emailjs.templateId, {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message
          });

          showFormStatus('Message sent successfully! I will get back to you soon.', 'success');
          DOM.contactForm.reset();
          DOM.contactForm.classList.remove('was-validated');
        } else {
          // Fallback: mailto when EmailJS is not configured
          const mailtoLink = `mailto:alex@example.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
          window.location.href = mailtoLink;
          showFormStatus('Email client opened. Configure EmailJS in script.js for direct form submission.', 'success');
        }
      } catch (error) {
        console.error('EmailJS Error:', error);
        showFormStatus('Failed to send message. Please try again or email directly.', 'error');
      } finally {
        btnText.classList.remove('d-none');
        btnLoading.classList.add('d-none');
        DOM.submitBtn.disabled = false;
      }
    });
  }

  function showFormStatus(message, type) {
    if (!DOM.formStatus) return;
    DOM.formStatus.textContent = message;
    DOM.formStatus.className = `form-status show ${type}`;
  }

  function hideFormStatus() {
    if (!DOM.formStatus) return;
    DOM.formStatus.className = 'form-status';
    DOM.formStatus.textContent = '';
  }

  /* =========================================================================
     AOS (Animate On Scroll)
     ========================================================================= */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      });
    }
  }

  /* =========================================================================
     Initialize All Modules
     ========================================================================= */
  function init() {
    initTheme();
    initLoader();
    initParticles();
    initTypingAnimation();
    initBackToTop();
    initSmoothNav();
    initCounters();
    initProgressBars();
    initLazyLoading();
    initContactForm();
    initAOS();

    // Scroll events (throttled via requestAnimationFrame)
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleNavbarScroll();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    // Initial scroll state
    handleNavbarScroll();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
