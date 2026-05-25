/* ============================================
   A&D Foods — Product Filtering & Tabs
   ============================================ */

(function () {
  'use strict';

  // ---- Tabbed Interface (shrimp detail pages) ----
  var tabContainers = document.querySelectorAll('[data-tabs]');

  tabContainers.forEach(function (container) {
    var tabs = container.querySelectorAll('.tabs__tab');
    var panels = container.querySelectorAll('.tabs__panel');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var targetId = tab.getAttribute('data-tab');

        // Deactivate all tabs and panels
        tabs.forEach(function (t) { t.classList.remove('is-active'); });
        panels.forEach(function (p) { p.classList.remove('is-active'); });

        // Activate clicked tab and matching panel
        tab.classList.add('is-active');
        var targetPanel = container.querySelector('[data-panel="' + targetId + '"]');
        if (targetPanel) {
          targetPanel.classList.add('is-active');
        }

        // Update URL hash for deep linking
        if (history.replaceState) {
          history.replaceState(null, '', '#' + targetId);
        }
      });
    });

    // Check for hash on load
    var hash = window.location.hash.substring(1);
    if (hash) {
      var matchingTab = container.querySelector('[data-tab="' + hash + '"]');
      if (matchingTab) {
        matchingTab.click();
      }
    }
  });

  // ---- Fish Page Filtering ----
  var fishGridWrapper = document.querySelector('#fish-grid-wrapper');
  var searchInput = document.querySelector('#fish-search');
  var filterButtons = document.querySelectorAll('#fish-filters .filter-btn');
  var noResults = document.querySelector('#no-results');
  var letterLinks = document.querySelectorAll('.letter-nav a');

  if (fishGridWrapper) {
    var fishCards = fishGridWrapper.querySelectorAll('.fish-card');
    var activeFilter = 'all';

    // Search filtering
    if (searchInput) {
      var debounceTimer;

      searchInput.addEventListener('input', function () {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(function () {
          applyFilters();
        }, 300);
      });
    }

    // Cut-type filter buttons
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');

        // Toggle active state
        if (filter === 'all') {
          activeFilter = 'all';
          filterButtons.forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
        } else {
          // Remove 'all' active state
          var allBtn = document.querySelector('.filter-btn[data-filter="all"]');
          if (allBtn) allBtn.classList.remove('is-active');

          if (btn.classList.contains('is-active')) {
            btn.classList.remove('is-active');
            // Check if any filter is still active
            var anyActive = document.querySelector('.filter-btn.is-active[data-filter]:not([data-filter="all"])');
            if (!anyActive) {
              activeFilter = 'all';
              if (allBtn) allBtn.classList.add('is-active');
            }
          } else {
            btn.classList.add('is-active');
            activeFilter = filter;
          }
        }

        applyFilters();
      });
    });

    function applyFilters() {
      var query = searchInput ? searchInput.value.toLowerCase().trim() : '';
      var visibleCount = 0;

      fishCards.forEach(function (card) {
        var name = (card.getAttribute('data-name') || '').toLowerCase();
        var cuts = card.getAttribute('data-cuts') || '';
        var letter = card.getAttribute('data-letter') || '';
        var visible = true;

        // Search filter
        if (query && !name.includes(query)) {
          visible = false;
        }

        // Cut-type filter
        if (activeFilter !== 'all') {
          if (!cuts.includes(activeFilter)) {
            visible = false;
          }
        }

        if (visible) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      // Show/hide letter sections based on visible cards
      var letterSections = fishGridWrapper.querySelectorAll('.fish-section');

      letterSections.forEach(function (section) {
        var sectionCards = section.querySelectorAll('.fish-card');
        var anyVisible = false;
        sectionCards.forEach(function (card) {
          if (card.style.display !== 'none') {
            anyVisible = true;
          }
        });
        section.style.display = anyVisible ? '' : 'none';
      });

      // No results message
      if (noResults) {
        if (visibleCount === 0) {
          noResults.classList.add('is-visible');
        } else {
          noResults.classList.remove('is-visible');
        }
      }
    }

    // Letter navigation smooth scroll
    letterLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          var target = document.querySelector(href);
          if (target) {
            var headerHeight = document.querySelector('.site-header')
              ? document.querySelector('.site-header').offsetHeight
              : 80;
            var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }
})();