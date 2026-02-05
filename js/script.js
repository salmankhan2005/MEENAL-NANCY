document.addEventListener('DOMContentLoaded', () => {
    // =========================================
    // Mobile Menu Toggle
    // =========================================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Hamburger Animation (Simple toggle for now)
            // You can add 'active' class to hamburger for transform animation if needed in CSS
        });
    }

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        navLinks.classList.remove('active');
    }));

    // =========================================
    // Active Link Highlight
    // =========================================
    const activePage = window.location.pathname;
    const navLinkEls = document.querySelectorAll('.nav-link');

    navLinkEls.forEach(link => {
        // Simple check if href matches current path 
        // Note: activePage might be '/index.html' or just '/'
        if(link.href.includes(activePage)) {
            link.classList.add('active');
        }
    });
});
