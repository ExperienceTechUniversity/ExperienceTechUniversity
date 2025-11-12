document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navBar = document.getElementById('main-navbar');
    const icon = menuToggle.querySelector('i');
    const breakpoint = 1000; // Matches the media query in your style.css

    // --- Core Toggle Functionality ---
    const toggleMenu = () => {
        // Toggle the 'active' class on the navbar
        navBar.classList.toggle('active');

        // Toggle the icon between bars and times (X)
        if (navBar.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    };

    // 1. Add click listener for manual mobile toggle
    menuToggle.addEventListener('click', toggleMenu);

    // 2. Close menu on link click (improves mobile UX)
    const navLinks = navBar.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Only hide the menu if it's currently showing on a small screen
            if (window.innerWidth <= breakpoint) {
                navBar.classList.remove('active');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // --- Automatic Device Detection (The Fix) ---
    const handleResize = () => {
        // Check if the screen is wider than the mobile breakpoint (1000px)
        if (window.innerWidth > breakpoint) {
            // When on desktop, ensure the menu is visible (no 'active' class)
            // and the icon is the 'bars' icon.
            if (navBar.classList.contains('active')) {
                navBar.classList.remove('active');
            }
            if (icon.classList.contains('fa-times')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    };

    // 3. Add event listener to run the fix whenever the window is resized
    window.addEventListener('resize', handleResize);

    // Also run it once on load in case the page is opened at a desktop size
    handleResize(); 
});