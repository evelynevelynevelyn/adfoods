/* ============================================
   A&D Foods — Animation Engine
   ============================================ */

(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Hero Split-Text ----

  function initHeroSplitText() {
    var heroTitle = document.querySelector('.hero__title');
    if (!heroTitle || reducedMotion) {
      if (document.querySelector('.hero')) {
        document.querySelector('.hero').classList.add('is-ready');
      }
      return;
    }

    var words = heroTitle.textContent.trim().split(/\s+/);
    heroTitle.innerHTML = '';

    words.forEach(function (word, i) {
      var span = document.createElement('span');
      span.className = 'hero__word';
      span.style.setProperty('--word-index', i);
      span.textContent = word;
      heroTitle.appendChild(span);

      if (i < words.length - 1) {
        heroTitle.appendChild(document.createTextNode(' '));
      }
    });

    requestAnimationFrame(function () {
      document.querySelector('.hero').classList.add('is-ready');
    });
  }

  // ---- Scroll Reveal Observer (Enhanced) ----

  function initScrollReveal() {
    var elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length || reducedMotion) {
      elements.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var isMobile = window.innerWidth < 768;
    var rootMargin = isMobile ? '0px 0px -20px 0px' : '0px 0px -40px 0px';

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: parseFloat(document.querySelector('[data-reveal-threshold]')?.getAttribute('data-reveal-threshold') || 0.1),
      rootMargin: rootMargin
    });

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ---- Stagger Groups ----

  function initStaggerGroups() {
    var groups = document.querySelectorAll('[data-reveal-group]');
    groups.forEach(function (group) {
      var children = group.querySelectorAll('[data-reveal]');
      children.forEach(function (child, i) {
        child.style.setProperty('--stagger-index', i);
      });
    });
  }

  // ---- Counter Animation ----

  function initCounters() {
    var counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(function (el) {
      if (reducedMotion) {
        var suffix = el.getAttribute('data-count-suffix') || '';
        var prefix = el.getAttribute('data-count-prefix') || '';
        el.textContent = prefix + el.getAttribute('data-count') + suffix;
        return;
      }
      counterObserver.observe(el);
    });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-count-suffix') || '';
    var prefix = el.getAttribute('data-count-prefix') || '';
    var duration = 2000;
    var start = performance.now();

    function update(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      // ease-out-quart
      var eased = 1 - Math.pow(1 - progress, 4);
      var current = Math.round(eased * target);
      el.textContent = prefix + current.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // ---- Hero Parallax ----

  function initParallax() {
    var hero = document.querySelector('.hero');
    var heroBg = document.querySelector('.hero__bg');
    if (!hero || !heroBg || reducedMotion) return;

    var ticking = false;
    var maxDisplacement = 60;

    function updateParallax() {
      var rect = hero.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        var scrolled = window.scrollY;
        var offset = scrolled * 0.3;
        var clamped = Math.min(offset, maxDisplacement);
        heroBg.style.transform = 'translateY(' + clamped + 'px)';
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  // ---- Button Ripple ----

  function initButtonRipple() {
    if (reducedMotion) return;

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.btn');
      if (!btn) return;

      var ripple = document.createElement('span');
      ripple.className = 'btn__ripple';
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);

      ripple.addEventListener('animationend', function () {
        ripple.remove();
      });
    });
  }

  // ---- Initialize ----

  function init() {
    initHeroSplitText();
    initStaggerGroups();
    initScrollReveal();
    initCounters();
    initParallax();
    initButtonRipple();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();