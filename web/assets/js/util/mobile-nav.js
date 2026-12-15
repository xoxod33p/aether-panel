/**
 * Off-canvas navigation for the Aether VPN panel.
 *
 * Below 768px the sidebar is moved off-canvas by CSS. This script only toggles
 * `body.nav-open`; all positioning and animation lives in responsive.css.
 *
 * Uses document-level event delegation so it keeps working after Vue replaces
 * the DOM nodes it was bound to, and so pages do not need per-page Vue state.
 */
(function () {
    'use strict';

    var OPEN_CLASS = 'nav-open';
    var MOBILE_QUERY = '(max-width: 767px)';

    function isMobile() {
        return !window.matchMedia || window.matchMedia(MOBILE_QUERY).matches;
    }

    function isOpen() {
        return document.body.classList.contains(OPEN_CLASS);
    }

    function openNav() {
        if (!isMobile() || isOpen()) {
            return;
        }
        document.body.classList.add(OPEN_CLASS);
    }

    function closeNav() {
        if (isOpen()) {
            document.body.classList.remove(OPEN_CLASS);
        }
    }

    function toggleNav() {
        if (isOpen()) {
            closeNav();
        } else {
            openNav();
        }
    }

    function closestAttr(target, attribute) {
        var node = target;
        while (node && node !== document) {
            if (node.nodeType === 1 && node.hasAttribute(attribute)) {
                return node;
            }
            node = node.parentNode;
        }
        return null;
    }

    document.addEventListener('click', function (event) {
        var target = event.target;
        if (!target) {
            return;
        }

        if (closestAttr(target, 'data-nav-toggle')) {
            event.preventDefault();
            toggleNav();
            return;
        }

        if (closestAttr(target, 'data-nav-close')) {
            event.preventDefault();
            closeNav();
            return;
        }

        // Choosing a destination closes the panel so it is not mid-animation
        // when the next page paints.
        if (target.closest && target.closest('#sider .ant-menu-item')) {
            closeNav();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' || event.keyCode === 27) {
            closeNav();
        }
    });

    window.addEventListener('resize', function () {
        if (!isMobile()) {
            closeNav();
        }
    });

    // A restored bfcache page should never come back with the panel stuck open.
    window.addEventListener('pageshow', closeNav);
})();
