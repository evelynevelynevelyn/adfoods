/* ============================================
   A&D Foods — Navigation
   ============================================ */

(function () {
  'use strict';

  var header = document.querySelector('[data-sticky]');
  var toggle = document.querySelector('.nav-toggle');
  var body = document.body;
  var navDropdowns = document.querySelectorAll('.nav-has-dropdown');

  // Mobile nav toggle
  if (toggle) {
    toggle.addEventListener('click', function () {
      var isOpen = body.classList.contains('nav-open');
      body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', !isOpen);
    });

    // Close nav on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('nav-open')) {
        body.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Close nav when clicking outside
    document.addEventListener('click', function (e) {
      if (body.classList.contains('nav-open') && !e.target.closest('.site-header')) {
        body.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Mobile dropdown accordion
  navDropdowns.forEach(function (item) {
    var link = item.querySelector(':scope > a');
    if (link) {
      link.addEventListener('click', function (e) {
        if (window.innerWidth < 1024) {
          e.preventDefault();
          item.classList.toggle('mobile-open');
        }
      });
    }
  });

  // Sticky header
  if (header) {
    var lastScrollY = 0;
    var ticking = false;

    function updateHeader() {
      if (window.scrollY > 80) {
        header.classList.add('site-header--scrolled');
      } else {
        header.classList.remove('site-header--scrolled');
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
      }
    });

    // Check on load
    updateHeader();
  }

  // Active link highlighting
  var navLinks = document.querySelectorAll('.nav-list a');
  var currentPath = window.location.pathname;

  navLinks.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href) {
      // Normalize paths for comparison
      var linkPath = href.replace(/\/$/, '');
      var pagePath = currentPath.replace(/\/$/, '');

      // Handle index
      if (linkPath === '/index.html' || linkPath === '/') {
        if (pagePath === '' || pagePath === '/index.html' || pagePath === '/') {
          link.classList.add('nav-link--active');
        }
      } else if (pagePath.endsWith(linkPath)) {
        link.classList.add('nav-link--active');
        // Also highlight parent dropdown
        var dropdown = link.closest('.nav-has-dropdown');
        if (dropdown) {
          var parentLink = dropdown.querySelector(':scope > a');
          if (parentLink) {
            parentLink.classList.add('nav-link--active');
          }
        }
      }
    }
  });
})();