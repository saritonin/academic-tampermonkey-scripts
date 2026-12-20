// ==UserScript==
// @name         Hide LearnWise Floating Button on D2L (Force)
// @namespace    http://tampermonkey.net
// @version      2.0
// @description  Hides #lw-floating-button across standard DOM, Shadow DOM, and iframes
// @author       You
// @match        *://*/d2l/*
// @match        *://*.learnwise.ai/*
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    // 1. Standard global CSS fallback
    const css = `
        #lw-floating-button {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            pointer-events: none !important;
        }
    `;
    if (typeof GM_addStyle !== 'undefined') {
        GM_addStyle(css);
    }

    // 2. Recursive function to pierce through any Shadow DOMs and hide/remove the button
    function nukeButton(root) {
        if (!root) return;

        // Check if the button is in the current root
        const btn = root.querySelector ? root.querySelector('#lw-floating-button') : null;
        if (btn) {
            btn.style.setProperty('display', 'none', 'important');
            btn.remove(); // Completely removes it from the page
        }

        // Search inside any open Shadow DOMs on the page
        const elements = root.querySelectorAll ? root.querySelectorAll('*') : [];
        for (let i = 0; i < elements.length; i++) {
            if (elements[i].shadowRoot) {
                nukeButton(elements[i].shadowRoot);
            }
        }
    }

    // 3. Watch for dynamic changes as the page and widget load
    const observer = new MutationObserver(() => {
        nukeButton(document);
    });

    // Start observing as soon as the DOM exists
    const init = () => {
        nukeButton(document);
        if (document.documentElement) {
            observer.observe(document.documentElement, { childList: true, subtree: true });
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Backup interval for stubborn Shadow DOM injections
    setInterval(() => nukeButton(document), 500);
})();
