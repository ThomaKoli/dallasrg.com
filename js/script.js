// ---
// Dallas Remodeling Group - script.js
// ---

document.addEventListener('DOMContentLoaded', function() {

    // Function to automatically update the copyright year in the footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Note: More complex JavaScript for interactive tools on other pages
    // would be added here. For now, this is all we need for the homepage.

});