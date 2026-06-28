// --- Theme Toggle Logic ---
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIconLight = document.getElementById('theme-icon-light');
const themeIconDark = document.getElementById('theme-icon-dark');

// Load stored theme or default to dark
let currentTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeIcons(currentTheme);

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        localStorage.setItem('theme', currentTheme);
        updateThemeIcons(currentTheme);
        showToast(`Switched to ${currentTheme} mode`);
    });
}

function updateThemeIcons(theme) {
    if (themeIconLight && themeIconDark) {
        if (theme === 'light') {
            themeIconLight.style.display = 'block';
            themeIconDark.style.display = 'none';
        } else {
            themeIconLight.style.display = 'none';
            themeIconDark.style.display = 'block';
        }
    }
}

// --- Cart and Inquiry Logic ---
let cart = JSON.parse(localStorage.getItem('inquiry_cart')) || [];
updateCartUI();

function saveCart() {
    localStorage.setItem('inquiry_cart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(productId, productName, productPrice) {
    // Check if already in cart
    if (cart.some(item => item.id === productId)) {
        showToast(`${productName} is already in your inquiry list!`);
        return;
    }
    cart.push({ id: productId, name: productName, price: productPrice });
    saveCart();
    showToast(`Added ${productName} to inquiry list`);
}

function removeFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    if (item) {
        showToast(`Removed ${item.name} from inquiry list`);
    }
    renderCartItems();
}

function updateCartUI() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = cart.length;
    });
}

// --- Drawer Open/Close Logic ---
const drawerBackdrop = document.getElementById('drawer-backdrop');
const cartDrawer = document.getElementById('cart-drawer');
const appDrawer = document.getElementById('app-drawer');
const cartToggleBtn = document.getElementById('cart-toggle');
const appToggleBtn = document.getElementById('app-toggle');
const closeCartBtn = document.getElementById('close-cart');
const closeAppBtn = document.getElementById('close-app');

function openDrawer(drawer) {
    if (drawerBackdrop && drawer) {
        drawerBackdrop.style.display = 'block';
        setTimeout(() => {
            drawerBackdrop.style.opacity = '1';
            drawer.classList.add('open');
        }, 10);
    }
}

function closeAllDrawers() {
    if (drawerBackdrop) {
        const activeDrawers = document.querySelectorAll('.drawer.open');
        activeDrawers.forEach(drawer => drawer.classList.remove('open'));
        drawerBackdrop.style.opacity = '0';
        setTimeout(() => {
            drawerBackdrop.style.display = 'none';
        }, 300);
    }
}

if (cartToggleBtn) {
    cartToggleBtn.addEventListener('click', () => {
        renderCartItems();
        openDrawer(cartDrawer);
    });
}

if (appToggleBtn) {
    appToggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openDrawer(appDrawer);
    });
}

if (closeCartBtn) closeCartBtn.addEventListener('click', closeAllDrawers);
if (closeAppBtn) closeAppBtn.addEventListener('click', closeAllDrawers);
if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeAllDrawers);

// --- Render Cart Items ---
function renderCartItems() {
    const cartItemsList = document.getElementById('cart-items-list');
    const emptyState = document.getElementById('cart-empty-state');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (!cartItemsList) return;
    
    cartItemsList.innerHTML = '';
    
    if (cart.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        if (checkoutBtn) checkoutBtn.style.disabled = true;
        return;
    }
    
    if (emptyState) emptyState.style.display = 'none';
    if (checkoutBtn) checkoutBtn.style.disabled = false;
    
    cart.forEach(item => {
        const li = document.createElement('li');
        li.className = 'cart-item';
        li.innerHTML = `
            <div>
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price}</div>
            </div>
            <i class="fa-solid fa-trash-can cart-item-remove" onclick="removeFromCart('${item.id}')" title="Remove Item"></i>
        `;
        cartItemsList.appendChild(li);
    });
}

// --- Checkout / Send to WhatsApp ---
const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Your inquiry list is empty!');
            return;
        }
        
        let message = `Hello Tarun Halder, I am interested in inquiring about the following products from Halder Hardware & Sanitary:\n\n`;
        cart.forEach((item, index) => {
            message += `${index + 1}. *${item.name}* (${item.price})\n`;
        });
        
        message += `\nPlease let me know the bulk supply options and shipping details. Thank you!`;
        
        const encodedMessage = encodeURIComponent(message);
        const whatsappNumber = '918348439554'; // direct contact number
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
        showToast('Redirecting to WhatsApp...');
    });
}

// --- Toast System ---
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Automatically remove after 3.5s
    setTimeout(() => {
        toast.style.animation = 'none';
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.4s ease';
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

// Global hook for product page interactions
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
