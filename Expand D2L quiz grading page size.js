// ==UserScript==
// @name         Expand D2L quiz grading page size
// @namespace    http://tampermonkey.net/
// @version      2025-12-18
// @description  Expand D2L quiz grading page size from 20 to 50.
// @author       You
// @match        */d2l/lms/quizzing/admin/mark/question_versions_mark.d2l*
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    console.log("_______________________________");
    console.log(("     SERIOUSLY                ");

    const oldText = 'PageSize"%3A2';
    const newText = 'PageSize"%3A5';

    const currentUrl = window.location.href;

    if (currentUrl.includes(oldText) && !currentUrl.includes(newText)) {
        const newUrl = currentUrl.replace(oldText, newText);
        window.location.replace(newUrl);
    }
})();
