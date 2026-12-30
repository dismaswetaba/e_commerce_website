/* ==========================================================================
   GENERAL STORE — INTERACTIVE ENHANCEMENTS
   Progressive enhancement only: every page and link works without JavaScript.
   ========================================================================== */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const scrollBehavior = () => (prefersReducedMotion.matches ? 'auto' : 'smooth');
    const WHATSAPP_NUMBER = '254704993601';

    /* ---------------------------------------------------
       1. MOBILE NAVIGATION & STICKY HEADER
       --------------------------------------------------- */
    const header = document.querySelector('.header, .site-header');
    const menuToggle = document.querySelector('.menu-toggle');

    function closeMenu(returnFocus) {
        if (!header || !menuToggle) return;
        header.classList.remove('nav-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        if (returnFocus) menuToggle.focus();
    }

    if (header && menuToggle) {
        menuToggle.addEventListener('click', function () {
            const isOpen = header.classList.toggle('nav-open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        });

        header.querySelectorAll('.nav-links a').forEach(function (link) {
            link.addEventListener('click', function () {
                closeMenu(false);
            });
        });

        document.addEventListener('click', function (e) {
            if (header.classList.contains('nav-open') && !header.contains(e.target)) {
                closeMenu(false);
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && header.classList.contains('nav-open')) {
                closeMenu(true);
            }
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 960) closeMenu(false);
        });
    }

    const backToTop = document.querySelector('.back-to-top');
    let ticking = false;

    function onScroll() {
        if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
        if (backToTop) backToTop.classList.toggle('is-visible', window.scrollY > 480);
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });
    onScroll();

    if (backToTop) {
        backToTop.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: scrollBehavior() });
        });
    }

    /* ---------------------------------------------------
       2. PRODUCT CATALOGUE SEARCH & FILTERING
       --------------------------------------------------- */
    const searchInput = document.getElementById('catalogue-search');
    const productSections = Array.from(document.querySelectorAll('.product-section'));

    if (searchInput && productSections.length) {
        const clearSearchBtn = document.getElementById('search-clear');
        const filterResetBtn = document.getElementById('filter-reset');
        const countLabel = document.getElementById('catalogue-count');
        const emptyState = document.getElementById('catalogue-empty');
        const emptyQuery = document.getElementById('empty-query');
        const emptyWaLink = document.getElementById('empty-wa-link');
        const emptyResetBtn = document.getElementById('empty-reset-btn');
        const pills = Array.from(document.querySelectorAll('.category-navigation [data-filter]'));

        let activeCategory = 'all';
        let query = '';

        // Precompute searchable text once per card
        const sectionsData = productSections.map(function (section) {
            const cards = Array.from(section.querySelectorAll('.product-card'));
            return {
                el: section,
                id: section.id,
                countText: section.querySelector('.count-text'),
                cards: cards.map(function (card) {
                    const raw = (card.getAttribute('data-search') || '') + ' ' + card.textContent;
                    return {
                        el: card,
                        cat: (card.getAttribute('data-category') || section.id).toLowerCase(),
                        text: raw.toLowerCase()
                    };
                })
            };
        });

        const totalProducts = sectionsData.reduce((sum, s) => sum + s.cards.length, 0);

        function applyFilters() {
            const q = query.trim().toLowerCase();
            const isFiltered = activeCategory !== 'all' || q.length > 0;
            let visibleTotal = 0;
            let firstVisibleSection = null;

            sectionsData.forEach(function (sec) {
                let secCount = 0;
                const catMatch = activeCategory === 'all' || activeCategory === sec.id;

                sec.cards.forEach(function (card) {
                    const show = catMatch && (!q || card.text.includes(q));
                    card.el.classList.toggle('is-hidden', !show);
                    if (show) secCount += 1;
                });

                sec.el.hidden = secCount === 0;
                if (sec.countText) {
                    sec.countText.textContent = secCount + (secCount === 1 ? ' product' : ' products');
                }
                if (secCount > 0 && !firstVisibleSection) firstVisibleSection = sec.el;
                visibleTotal += secCount;
            });

            pills.forEach(function (pill) {
                const isActive = pill.getAttribute('data-filter') === activeCategory;
                pill.classList.toggle('is-active', isActive);
                pill.setAttribute('aria-pressed', String(isActive));
            });

            if (countLabel) {
                countLabel.textContent = isFiltered
                    ? 'Showing ' + visibleTotal + ' of ' + totalProducts + ' products'
                    : totalProducts + ' products across ' + sectionsData.length + ' categories';
            }

            if (filterResetBtn) filterResetBtn.hidden = !isFiltered;
            if (clearSearchBtn) clearSearchBtn.hidden = !query;

            if (emptyState) {
                emptyState.hidden = visibleTotal !== 0;
            }

            if (visibleTotal === 0) {
                const label = query.trim() ? '“' + query.trim() + '”' : 'this filter';
                if (emptyQuery) emptyQuery.textContent = label;
                if (emptyWaLink) {
                    const msg = query.trim()
                        ? 'Hello General Store. I searched for "' + query.trim() + '" on your website and would like to ask if it is available. Please share details.'
                        : 'Hello General Store. I am looking for a product and would like to make an enquiry.';
                    emptyWaLink.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
                }
            }

            return firstVisibleSection;
        }

        function resetFilters() {
            activeCategory = 'all';
            query = '';
            searchInput.value = '';
            applyFilters();
        }

        searchInput.addEventListener('input', function () {
            query = searchInput.value;
            applyFilters();
            if (emptyState && !emptyState.hidden) {
                emptyState.scrollIntoView({ behavior: scrollBehavior(), block: 'center' });
            }
        });

        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', function () {
                query = '';
                searchInput.value = '';
                applyFilters();
                searchInput.focus();
            });
        }

        if (filterResetBtn) filterResetBtn.addEventListener('click', resetFilters);
        if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetFilters);

        pills.forEach(function (pill) {
            pill.addEventListener('click', function (e) {
                e.preventDefault();
                const filter = pill.getAttribute('data-filter') || 'all';
                activeCategory = filter;
                const firstVisible = applyFilters();
                if (firstVisible) {
                    firstVisible.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
                }
            });
        });

        // Plain hash links (e.g. footer category links) reset filters so target is never hidden
        document.addEventListener('click', function (e) {
            const link = e.target.closest('a[href^="#"]');
            if (!link || link.hasAttribute('data-filter')) return;
            const href = link.getAttribute('href');
            if (href.length > 1 && document.getElementById(href.slice(1))) {
                if (activeCategory !== 'all' || query) resetFilters();
            }
        });

        window.addEventListener('hashchange', function () {
            if (location.hash && location.hash.length > 1) {
                resetFilters();
            }
        });

        applyFilters();
    }

    /* ---------------------------------------------------
       3. PRODUCT IMAGE LIGHTBOX
       --------------------------------------------------- */
    const lightbox = document.getElementById('lightbox');

    if (lightbox) {
        const lbImg = document.getElementById('lightbox-img');
        const lbTitle = document.getElementById('lightbox-title');
        const lbSub = document.getElementById('lightbox-sub');
        const lbWa = document.getElementById('lightbox-wa');
        const lbClose = lightbox.querySelector('.lightbox-close');
        const lbBackdrop = lightbox.querySelector('.lightbox-backdrop');
        let lastTrigger = null;

        function closeLightbox() {
            lightbox.hidden = true;
            document.body.style.overflow = '';
            if (lastTrigger) lastTrigger.focus();
        }

        document.querySelectorAll('.product-media-link').forEach(function (link) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const card = link.closest('.product-card');
                const titleEl = card ? card.querySelector('h3') : null;
                const catEl = card ? card.querySelector('.product-badge') : null;
                const waBtn = card ? card.querySelector('.whatsapp-btn') : null;
                const title = titleEl ? titleEl.textContent.trim() : (link.getAttribute('aria-label') || 'Product');

                lastTrigger = link;
                lbImg.src = link.getAttribute('data-full') || link.getAttribute('href');
                lbImg.alt = link.getAttribute('data-alt') || title;
                lbTitle.textContent = title;
                if (lbSub) {
                    const cat = catEl ? catEl.textContent.trim() : '';
                    lbSub.textContent = (cat ? cat + ' • ' : '') + 'Contact us on WhatsApp for price, specifications & availability.';
                }
                if (lbWa && waBtn) {
                    lbWa.href = waBtn.href;
                    lbWa.setAttribute('aria-label', 'Enquire about ' + title + ' on WhatsApp');
                }

                lightbox.hidden = false;
                document.body.style.overflow = 'hidden';
                if (lbClose) lbClose.focus();
            });
        });

        if (lbClose) lbClose.addEventListener('click', closeLightbox);
        if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);

        document.addEventListener('keydown', function (e) {
            if (lightbox.hidden) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'Tab') {
                const focusables = lightbox.querySelectorAll('button, a[href]');
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
    }

    /* ---------------------------------------------------
       4. WHATSAPP ENQUIRY FORM (CONTACT PAGE)
       --------------------------------------------------- */
    const enquiryForm = document.getElementById('whatsapp-enquiry-form');

    if (enquiryForm) {
        const statusBox = document.getElementById('form-status');
        const statusLink = document.getElementById('form-status-link');

        enquiryForm.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!enquiryForm.reportValidity()) return;

            const name = (document.getElementById('enquiry-name') || {}).value || '';
            const category = (document.getElementById('enquiry-category') || {}).value || 'General Enquiry';
            const message = (document.getElementById('enquiry-message') || {}).value || '';

            const text = [
                'Hello General Store.',
                'My name is ' + name.trim() + '.',
                'Product category: ' + category + '.',
                'Enquiry: ' + message.trim()
            ].join('\n');

            const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);

            if (statusLink) statusLink.href = url;
            if (statusBox) statusBox.hidden = false;

            const win = window.open(url, '_blank', 'noopener,noreferrer');
            if (!win && statusLink) statusLink.focus();
        });
    }
})();
