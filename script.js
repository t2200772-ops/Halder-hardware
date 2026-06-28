// Premium Interactivity for Halder Hardware

document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeBtn.querySelector('i');

    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark'; // Default to dark for premium look
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if(theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun'; // Show sun to toggle light
        } else {
            themeIcon.className = 'fa-solid fa-moon'; // Show moon to toggle dark
        }
    }

    // Modal Logic for App Download
    const appBtn = document.getElementById('app-toggle');
    const appModal = document.getElementById('app-modal');
    const closeApp = document.getElementById('close-app');

    if(appBtn && appModal) {
        appBtn.addEventListener('click', () => {
            appModal.classList.add('active');
        });
        
        closeApp.addEventListener('click', () => {
            appModal.classList.remove('active');
        });

        appModal.addEventListener('click', (e) => {
            if(e.target === appModal) {
                appModal.classList.remove('active');
            }
        });
    }

    // Modal Logic for Inquiry Cart
    const cartBtn = document.getElementById('cart-toggle');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.getElementById('close-cart');

    if(cartBtn && cartModal) {
        cartBtn.addEventListener('click', () => {
            cartModal.classList.add('active');
        });
        
        closeCart.addEventListener('click', () => {
            cartModal.classList.remove('active');
        });

        cartModal.addEventListener('click', (e) => {
            if(e.target === cartModal) {
                cartModal.classList.remove('active');
            }
        });
    }
});
