document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const mainNav = document.querySelector('.main-nav');
    const dropdowns = document.querySelectorAll('.dropdown');

    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // Toggle mobile navigation
    hamburger.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });

    // Function to close all dropdowns
    const closeAllDropdowns = (exceptThisOne = null) => {
        dropdowns.forEach(dropdown => {
            if (dropdown !== exceptThisOne) {
                dropdown.classList.remove('active');
            }
        });
    };

    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');

        // Always listen for clicks
        toggle.addEventListener('click', (e) => {
            // On touch devices or mobile view, a click toggles the menu.
            if (isTouchDevice || window.innerWidth <= 992) {
                e.preventDefault(); // Prevent link navigation
                const wasActive = dropdown.classList.contains('active');
                closeAllDropdowns();
                if (!wasActive) {
                    dropdown.classList.add('active');
                }
            }
            // On desktop, the link should just work if not a touch device.
        });

        // Handle hover only for non-touch devices on larger screens
        if (!isTouchDevice) {
            dropdown.addEventListener('mouseenter', () => {
                if (window.innerWidth > 992) {
                    closeAllDropdowns();
                    dropdown.classList.add('active');
                }
            });

            dropdown.addEventListener('mouseleave', () => {
                if (window.innerWidth > 992) {
                    dropdown.classList.remove('active');
                }
            });
        }
    });

    // Close menus when clicking outside
    document.addEventListener('click', (e) => {
        const target = e.target;
        // Close dropdown if click is outside of the navigation area
        if (!target.closest('.main-nav')) {
            closeAllDropdowns();
        }

        // Close mobile nav if click is outside of the nav and hamburger
        if (!mainNav.contains(target) && !hamburger.contains(target)) {
            mainNav.classList.remove('active');
        }
    });
});
