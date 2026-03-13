

(function () {
  'use strict';


  const header     = document.getElementById('site-header');
  const navToggle  = document.getElementById('navToggle');
  const navLinks   = document.getElementById('navLinks');
  const navLinkEls = document.querySelectorAll('.nav-link');
  const contactForm = document.getElementById('contactForm');
  const footerYear  = document.getElementById('footerYear');

  // Footer year
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // Sticky nav shadow on scroll 
  function onScroll() {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load

//   Active nav link highlight  
  const sections = Array.from(document.querySelectorAll('section[id], div[id]'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinkEls.forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === '#' + entry.target.id
            );
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );
  sections.forEach((section) => observer.observe(section));

  // Smooth scroll on nav click  
  navLinkEls.forEach((link) => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = parseInt(
            getComputedStyle(document.documentElement).getPropertyValue('--nav-h'),
            10
          ) || 72;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
        // Close mobile menu
        closeMobileNav();
      }
    });
  });

  //  Mobile nav toggle]
  function closeMobileNav() {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  navToggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile nav when clicking outside
  document.addEventListener('click', function (e) {
    if (
      navLinks.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeMobileNav();
    }
  });

  // Close mobile nav on resize to desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      closeMobileNav();
    }
  });

  // Scroll-reveal animation
  const revealTargets = document.querySelectorAll(
    '.card, .audience-card, .about__right, .about__left, .community__right, .contact__right, .section-label, .section-title, .about__para, .about__badges, .community__para, .contact__intro, .contact__info, .hero__stats'
  );

  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger cards in a grid
    const parent = el.closest('.services__grid, .audience-grid');
    if (parent) {
      const siblings = Array.from(parent.children);
      const idx = siblings.indexOf(el);
      if (idx === 1) el.classList.add('reveal-delay-1');
      if (idx === 2) el.classList.add('reveal-delay-2');
      if (idx === 3) el.classList.add('reveal-delay-3');
    }
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));

  //  Contact form  
  function createToast(form) {
    const existing = form.querySelector('.form-toast');
    if (existing) return existing;
    const toast = document.createElement('div');
    toast.className = 'form-toast';
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'polite');
    form.insertBefore(toast, form.firstChild);
    return toast;
  }

  function showToast(toast, type, message) {
    toast.className = 'form-toast ' + type;
    toast.textContent = message;
    toast.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setTimeout(() => {
      toast.className = 'form-toast';
      toast.textContent = '';
    }, 5000);
  }

  function validateField(field) {
    const val = field.value.trim();
    if (!val) return false;
    if (field.type === 'email') {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    }
    return val.length >= 2;
  }

  if (contactForm) {
    const fields = contactForm.querySelectorAll('[required]');
    const submitBtn = contactForm.querySelector('[type="submit"]');
    const toast = createToast(contactForm);

    // Real-time validation feedback
    fields.forEach((field) => {
      field.addEventListener('blur', function () {
        this.classList.toggle('error', !validateField(this));
      });
      field.addEventListener('input', function () {
        if (this.classList.contains('error')) {
          this.classList.toggle('error', !validateField(this));
        }
      });
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      let valid = true;
      fields.forEach((field) => {
        const ok = validateField(field);
        field.classList.toggle('error', !ok);
        if (!ok) valid = false;
      });

      if (!valid) {
        showToast(toast, 'error-msg', '⚠ Please fill in all fields correctly.');
        return;
      }

      // Simulate async submission
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        contactForm.reset();
        fields.forEach((f) => f.classList.remove('error'));
        showToast(
          toast,
          'success',
          '✓ Message sent! We\'ll be in touch soon.'
        );
      }, 1400);
    });
  }

//    "Explore Programs" CTA scroll 
  const heroExploreBtn = document.querySelector('.hero__actions .btn--primary');
  if (heroExploreBtn) {
    heroExploreBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector('#services');
      if (target) {
        const offset = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue('--nav-h'),
          10
        ) || 72;
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - offset,
          behavior: 'smooth'
        });
      }
    });
  }

})();