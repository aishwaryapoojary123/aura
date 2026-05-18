// Global JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenuBtn = document.getElementById('close-menu-btn');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('translate-x-full');
            document.body.classList.add('overflow-hidden');
        });
    }

    if (closeMenuBtn && mobileMenu) {
        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
            document.body.classList.remove('overflow-hidden');
        });
    }

    // Sticky Header effect on scroll
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('shadow-sm', 'glass-header');
                header.classList.remove('bg-transparent');
            } else {
                header.classList.remove('shadow-sm', 'glass-header');
                // if it's the homepage with transparent hero nav, we'd add bg-transparent, 
                // but for simplicity we assume solid white background normally or transparent over hero
            }
        });
    }

    // Mini Cart Toggle
    const cartBtn = document.getElementById('cart-btn');
    const miniCart = document.getElementById('mini-cart');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartOverlay = document.getElementById('cart-overlay');

    const toggleCart = () => {
        miniCart.classList.toggle('translate-x-full');
        cartOverlay.classList.toggle('hidden');
        document.body.classList.toggle('overflow-hidden');
    }

    if (cartBtn && miniCart) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleCart();
        });
    }

    if (closeCartBtn && cartOverlay) {
        closeCartBtn.addEventListener('click', toggleCart);
        cartOverlay.addEventListener('click', toggleCart);
    }
});
