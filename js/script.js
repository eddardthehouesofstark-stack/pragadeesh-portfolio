/* ============================================
   Portfolio — Interactive Features
   Vanilla JavaScript only
   ============================================ */

(function () {
  'use strict';

  /* ------------------------------------------
     1. Mobile Menu Toggle
  ------------------------------------------ */
  function initMobileMenu() {
    var btn = document.getElementById('hamburger-btn');
    var menu = document.getElementById('mobile-menu');
    if (!btn || !menu) return;

    function toggleMenu() {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      menu.classList.toggle('open', !isOpen);
      if (!isOpen) {
        /* Focus the first link when opening */
        var firstLink = menu.querySelector('a');
        if (firstLink) firstLink.focus();
      }
    }

    function closeMenu() {
      btn.setAttribute('aria-expanded', 'false');
      menu.classList.remove('open');
      btn.focus();
    }

    btn.addEventListener('click', toggleMenu);

    /* Close on Escape */
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    /* Close when a link is clicked */
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    /* Trap focus inside the open menu */
    menu.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var links = menu.querySelectorAll('a');
      var first = links[0];
      var last = links[links.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------
     2. Scroll Reveal (Intersection Observer)
  ------------------------------------------ */
  function initScrollReveal() {
    /* Respect reduced-motion preference */
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal, .stagger').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal, .stagger').forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------
     3. Back-to-Top Button
  ------------------------------------------ */
  function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------
     4. Contact Form Validation
  ------------------------------------------ */
  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var liveRegion = document.getElementById('form-feedback');

    /* Simple field validators — returns an error message or empty string */
    var validators = {
      name: function (v) {
        if (!v.trim()) return 'Name is required.';
        if (v.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      },
      email: function (v) {
        if (!v.trim()) return 'Email is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) return 'Please enter a valid email address.';
        return '';
      },
      subject: function (v) {
        if (!v.trim()) return 'Subject is required.';
        return '';
      },
      message: function (v) {
        if (!v.trim()) return 'Message is required.';
        if (v.trim().length < 10) return 'Message must be at least 10 characters.';
        return '';
      }
    };

    /* Validate a single field, show or hide its error */
    function validateField(field) {
      var name = field.name;
      var error = document.getElementById('error-' + name);
      var msg = validators[name] ? validators[name](field.value) : '';

      if (msg) {
        field.classList.add('invalid');
        field.setAttribute('aria-invalid', 'true');
        if (error) {
          error.textContent = msg;
          error.classList.add('visible');
        }
        return false;
      } else {
        field.classList.remove('invalid');
        field.removeAttribute('aria-invalid');
        if (error) {
          error.classList.remove('visible');
        }
        return true;
      }
    }

    /* Live validation on blur */
    form.querySelectorAll('input, textarea').forEach(function (field) {
      field.addEventListener('blur', function () {
        validateField(field);
      });
      /* Clear error on input */
      field.addEventListener('input', function () {
        if (field.classList.contains('invalid')) {
          validateField(field);
        }
      });
    });

    /* Submit handler */
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      form.querySelectorAll('input, textarea').forEach(function (field) {
        if (!validateField(field)) valid = false;
      });

      if (valid) {
        /* Show success message */
        var successMsg = document.getElementById('form-success');
        if (successMsg) successMsg.classList.add('visible');
        if (liveRegion) liveRegion.textContent = 'Your message has been sent successfully!';
        form.reset();

        setTimeout(function () {
          if (successMsg) successMsg.classList.remove('visible');
          if (liveRegion) liveRegion.textContent = '';
        }, 5000);
      } else {
        /* Focus the first invalid field */
        var firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) firstInvalid.focus();
        if (liveRegion) liveRegion.textContent = 'Please fix the errors in the form.';
      }
    });
  }

  /* ------------------------------------------
     5. Project Filtering
  ------------------------------------------ */
  function initProjectFilters() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.project-card[data-category]');
    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        /* Update active state */
        filterBtns.forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        var category = btn.getAttribute('data-filter');

        cards.forEach(function (card) {
          if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = '';
            card.setAttribute('aria-hidden', 'false');
          } else {
            card.style.display = 'none';
            card.setAttribute('aria-hidden', 'true');
          }
        });
      });

      /* Keyboard support for filters */
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });
    });
  }

  /* ------------------------------------------
     6. Active Navigation Highlight
  ------------------------------------------ */
  function initActiveNav() {
    /* Normalize "projects.html", "projects/" and "projects" to the same value
       so the check works with both direct files and clean-URL servers */
    var path = (window.location.pathname.split('/').pop() || 'index')
      .replace(/\.html$/i, '');

    document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(function (link) {
      var href = (link.getAttribute('href') || '').replace(/\.html$/i, '');
      if (href === path) {
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  /* ------------------------------------------
     7. Header Scroll Effect
  ------------------------------------------ */
  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) {
        header.style.background = 'rgba(11, 15, 25, 0.95)';
      } else {
        header.style.background = 'rgba(11, 15, 25, 0.8)';
      }
    }, { passive: true });
  }

  /* ------------------------------------------
     Initialize Everything on DOM Ready
  ------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initActiveNav();
    initMobileMenu();
    initScrollReveal();
    initBackToTop();
    initContactForm();
    initProjectFilters();
    initHeaderScroll();
  });
})();
