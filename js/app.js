// Main Application & Routing Logic
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Store
    // Always force loading of the fresh dummy data to reflect our new 50 reports
    Store.setReports(window.dummyReports);

    const currentTheme = Store.getTheme();
    document.body.className = `${currentTheme}-mode`;

    const currentLang = Store.getLanguage();
    document.getElementById('lang-select').value = currentLang;
    applyLanguage(currentLang);

    // 2. Setup Event Listeners

    // Theme Toggle
    document.getElementById('theme-toggle').addEventListener('click', () => {
        const newTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
        document.body.className = `${newTheme}-mode`;
        Store.setTheme(newTheme);

        // Re-render current view to apply theme-specific JS like charts
        const hash = window.location.hash.substring(1) || 'home';
        navigateTo(hash);
    });

    // Language Toggle
    document.getElementById('lang-select').addEventListener('change', (e) => {
        const lang = e.target.value;
        Store.setLanguage(lang);
        applyLanguage(lang);
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    // 3. Routing
    const routes = {
        'home': window.HomeView,
        'explore': window.ExploreView,
        'report': window.ReportView,
        'admin': window.AdminView,
        'about': window.AboutView
    };

    function navigateTo(routeId) {
        const appContent = document.getElementById('app-content');

        // Update active nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.route === routeId) {
                link.classList.add('active');
            }
        });

        // Close mobile menu if open
        mobileMenu.classList.remove('active');

        // Render View if it exists
        if (routes[routeId] && routes[routeId].render) {
            appContent.innerHTML = ''; // Clear current
            const viewElement = routes[routeId].render();
            appContent.appendChild(viewElement);

            // Call post-render hook if exists (e.g., for Leaflet maps)
            if (routes[routeId].postRender) {
                routes[routeId].postRender();
            }

            // Re-apply translations for the newly rendered innerHTML
            applyLanguage(Store.getLanguage(), false);
        } else {
            appContent.innerHTML = '<div class="container text-center mt-4"><h2>Page Under Construction</h2></div>';
        }

        // Update URL hash without jumping to top unexpectedly
        if (window.location.hash !== `#${routeId}`) {
            history.pushState(null, null, `#${routeId}`);
        }
        window.scrollTo(0, 0);
    }

    // Global click listener for routing
    document.body.addEventListener('click', (e) => {
        const link = e.target.closest('[data-route]');
        if (link) {
            e.preventDefault();
            const route = link.getAttribute('data-route');
            navigateTo(route);
        }
    });

    // Listen for language changes to re-render the view
    document.addEventListener('languageChanged', () => {
        const hash = window.location.hash.substring(1) || 'home';
        navigateTo(hash);
    });

    // Listen for browser back/forward buttons
    window.addEventListener('popstate', () => {
        const hash = window.location.hash.substring(1) || 'home';
        navigateTo(hash);
    });

    // Initial load based on hash
    const initialRoute = window.location.hash.substring(1) || 'home';
    navigateTo(initialRoute);
});
