// "Save as PDF" button: opens the browser's print dialog, where the visitor can pick "Save as PDF".
// The print layout itself lives in css/style.css under @media print.
(function () {
    var btn = document.getElementById('save-pdf');
    if (!btn || typeof window.print !== 'function') return;
    btn.hidden = false;
    btn.addEventListener('click', function () {
        window.print();
    });
})();
