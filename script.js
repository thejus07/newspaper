/**
 * THEJUS — Editorial Portfolio
 * Interactions & Scroll Animations
 */

(function () {
  'use strict';

  // ============================================
  // Sticky Nav — Scroll State
  // ============================================

  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ============================================
  // Mobile Menu Toggle
  // ============================================

  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ============================================
  // Smooth Scroll with Ease-Out (not default)
  // ============================================

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const start = window.scrollY;
        const end = target.getBoundingClientRect().top + start;
        const distance = end - start;
        const duration = 600;
        let startTime = null;

        function scrollStep(timestamp) {
          if (!startTime) startTime = timestamp;
          const elapsed = timestamp - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = easeOutCubic(progress);
          window.scrollTo(0, start + distance * eased);
          if (progress < 1) requestAnimationFrame(scrollStep);
        }
        requestAnimationFrame(scrollStep);
      }
    });
  });

  // ============================================
  // Scroll Reveal Animation
  // ============================================

  const revealElements = document.querySelectorAll(
    '.section-header, .editorial-column, .about-photo, .work-article, .tool-card, .process-step, .exp-item, .contact-content, .hero-content'
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -30px 0px'
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Stagger children in grids (work articles, tool cards, process steps)
  const staggerContainers = document.querySelectorAll('.work-grid, .tools-grid, .process-timeline');
  staggerContainers.forEach((container) => {
    const children = container.querySelectorAll('.work-article, .tool-card, .process-step');
    children.forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.1}s`;
    });
  });
})();
