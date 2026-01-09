// GroceryHub Complete Application JavaScript with Unified Admin System

// API Base URL
const API_BASE_URL = 'http://localhost:8082/api';

// Global variables
let currentUser = null;
let products = [];
let categories = [];
let cart = [];
let currentProduct = null;
let orders = [];

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize unified system first
    if (typeof initializeUnifiedSystem === 'function') {
        initializeUnifiedSystem();
    }
    initializeApp();
    loadCategories();
    loadProducts();
    setupEventListeners();
    updateAuthUI();
});

// Initialize application
function initializeApp() {
    // Load user data from localStorage
    currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    
    // Load cart from localStorage
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartCount();
    
    // Load orders from localStorage
    orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    // Update UI based on user login status
    updateAuthUI();
}

// Setup event listeners
function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
}

// Load categories (now uses unified system)
async function loadCategories() {
    try {
        // Try unified admin system first
        if (typeof getCategoriesForCustomer === 'function') {
            categories = getCategoriesForCustomer();
            renderCategories();
            return;
        }
        
        // Fallback to API
        const response = await fetch(`${API_BASE_URL}/products/categories`);
        if (response.ok) {
            categories = await response.json();
        } else {
            throw new Error('Failed to load categories');
        }
    } catch (error) {
        console.error('Error loading categories:', error);
        // Fallback to mock data
        categories = [
            { id: 1, name: 'Fresh Fruits', description: 'Seasonal and fresh fruits', icon: 'bi-apple', productCount: 45 },
            { id: 2, name: 'Vegetables', description: 'Fresh and organic vegetables', icon: 'bi-carrot', productCount: 38 },
            { id: 3, name: 'Dairy Products', description: 'Milk, cheese, yogurt & more', icon: 'bi-cup-straw', productCount: 28 },
            { id: 4, name: 'Grains & Cereals', description: 'Rice, wheat, oats & more', icon: 'bi-egg-fried', productCount: 32 }
        ];
    }
    renderCategories();
}

// Render categories
function renderCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return;
    
    categoriesGrid.innerHTML = categories.slice(0, 4).map(category => `
        <div class="col-md-3 col-sm-6 mb-4 fade-in-up">
            <div class="card category-card" onclick="filterByCategory(${category.id})">
                <div class="category-icon-wrapper">
                    <i class="bi ${category.icon || 'bi-basket'} category-icon"></i>
                </div>
                <div class="card-body text-center">
                    <h5 class="card-title">${category.name}</h5>
                    <p class="text-muted">${category.description}</p>
                    <span class="badge bg-success">${category.productCount || 0} Products</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Load products (now uses unified system)
async function loadProducts(categoryId = null) {
    try {
        // Try unified admin system first
        if (typeof getProductsForCustomer === 'function') {
            products = getProductsForCustomer();
            if (categoryId) {
                products = products.filter(product => product.categoryId === categoryId);
            }
            renderProducts(products);
            return;
        }
        
        // Fallback to API
        let url = `${API_BASE_URL}/products`;
        if (categoryId) {
            url += `/category/${categoryId}`;
        }
        
        const response = await fetch(url);
        if (response.ok) {
            products = await response.json();
        } else {
            throw new Error('Failed to load products');
        }
    } catch (error) {
        console.error('Error loading products:', error);
        // Fallback to mock data
        products = [
            { id: 1, name: 'Fresh Apples', description: 'Crispy and sweet red apples', price: 120, imageUrl: 'https://picsum.photos/seed/apples/300/200', categoryId: 1, stock: 50, unit: '1 kg' },
            { id: 2, name: 'Organic Bananas', description: 'Ripe organic bananas', price: 60, imageUrl: 'https://picsum.photos/seed/bananas/300/200', categoryId: 1, stock: 100, unit: '1 dozen' }
        ];
        if (categoryId) {
            products = products.filter(product => product.categoryId === categoryId);
        }
    }
    renderProducts(products);
}

// Render products
function renderProducts(productsToRender) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = productsToRender.slice(0, 6).map(product => `
        <div class="col-md-4 col-sm-6 mb-4 fade-in-up">
            <div class="card product-card h-100">
                <img src="${product.imageUrl || 'https://via.placeholder.com/200x200?text=Product'}" class="card-img-top product-image" alt="${product.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="product-name">${product.name}</h5>
                    <p class="product-description">${product.description || 'Fresh quality product'}</p>
                    <div class="product-price">₹${product.price}</div>
                    <div class="mt-auto">
                        <button class="btn btn-success w-100" onclick="showProductDetail(${product.id})">
                            <i class="bi bi-eye me-2"></i>View Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Show product detail modal
function showProductDetail(productId) {
    currentProduct = products.find(p => p.id === productId);
    if (!currentProduct) return;
    
    document.getElementById('productModalTitle').textContent = currentProduct.name;
    document.getElementById('productModalImage').src = currentProduct.imageUrl || 'https://via.placeholder.com/200x200?text=Product';
    document.getElementById('productModalName').textContent = currentProduct.name;
    document.getElementById('productModalDescription').textContent = currentProduct.description || 'Fresh quality product';
    document.getElementById('productModalPrice').textContent = currentProduct.price;
    document.getElementById('productQuantity').value = 1;
    
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

// Increase quantity
function increaseQuantity() {
    const quantityInput = document.getElementById('productQuantity');
    quantityInput.value = parseInt(quantityInput.value) + 1;
}

// Decrease quantity
function decreaseQuantity() {
    const quantityInput = document.getElementById('productQuantity');
    if (parseInt(quantityInput.value) > 1) {
        quantityInput.value = parseInt(quantityInput.value) - 1;
    }
}

// Add to cart
function addToCart() {
    if (!currentProduct) return;
    
    const quantity = parseInt(document.getElementById('productQuantity').value);
    const existingItem = cart.find(item => item.productId === currentProduct.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            productId: currentProduct.id,
            name: currentProduct.name,
            price: currentProduct.price,
            quantity: quantity,
            imageUrl: currentProduct.imageUrl
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    
    // Close modal
    bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    
    showNotification('Product added to cart!', 'success');
}

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Show cart
function showCart() {
    renderCart();
    const modal = new bootstrap.Modal(document.getElementById('cartModal'));
    modal.show();
}

// Render cart
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center text-muted">Your cart is empty</p>';
        document.getElementById('cartTotal').textContent = '0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="d-flex align-items-center mb-3 p-3 border rounded">
            <img src="${item.imageUrl || 'https://via.placeholder.com/50x50?text=Product'}" class="rounded me-3" style="width: 50px; height: 50px; object-fit: cover;">
            <div class="flex-grow-1">
                <h6 class="mb-1">${item.name}</h6>
                <div class="d-flex justify-content-between align-items-center">
                    <span>₹${item.price} × ${item.quantity}</span>
                    <div>
                        <button class="btn btn-sm btn-outline-secondary me-1" onclick="updateCartItemQuantity(${item.productId}, ${item.quantity - 1})">-</button>
                        <span class="mx-2">${item.quantity}</span>
                        <button class="btn btn-sm btn-outline-secondary" onclick="updateCartItemQuantity(${item.productId}, ${item.quantity + 1})">+</button>
                        <button class="btn btn-sm btn-danger ms-2" onclick="removeFromCart(${item.productId})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = total.toFixed(2);
}

// Update cart item quantity
function updateCartItemQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.productId === productId);
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCart();
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.productId !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    showNotification('Product removed from cart', 'info');
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    
    if (!currentUser) {
        showNotification('Please login to checkout', 'error');
        bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
        showLoginModal();
        return;
    }
    
    // Close cart modal and redirect to checkout
    bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
    window.location.href = 'checkout.html';
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    
    if (!currentUser) {
        showNotification('Please login to checkout', 'error');
        bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
        showLoginModal();
        return;
    }
    
    // Create order
    const order = {
        id: Date.now(),
        orderNumber: 'ORD' + Date.now(),
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'PENDING',
        orderDate: new Date().toISOString(),
        deliveryAddress: currentUser.address,
        paymentMethod: 'Cash on Delivery'
    };
    
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Close modal
    bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
    
    showNotification(`Order placed successfully! Order ID: ${order.orderNumber}`, 'success');
}

// Handle login
async function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const loginData = {
        email: formData.get('email'),
        password: formData.get('password')
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(loginData)
        });
        
        if (response.ok) {
            const user = await response.json();
            currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // Close modal
            bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
            
            // Update UI
            updateAuthUI();
            
            showNotification('Login successful!', 'success');
        } else {
            const errorData = await response.json();
            showNotification(errorData.message || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Login failed. Please try again.', 'error');
    }
}

// Handle signup
async function handleSignup(e) {
    e.preventDefault();
    console.log('Signup form submitted');
    
    const formData = new FormData(e.target);
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    const signupData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phoneNumber: formData.get('phoneNumber'),
        address: formData.get('address'),
        password: password
    };
    
    console.log('Signup data:', signupData);
    
    try {
        console.log('Sending request to:', `${API_BASE_URL}/auth/register`);
        
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(signupData)
        });
        
        console.log('Response status:', response.status);
        
        if (response.ok) {
            const user = await response.json();
            console.log('Signup successful:', user);
            currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // Close modal
            bootstrap.Modal.getInstance(document.getElementById('signupModal')).hide();
            
            // Update UI
            updateAuthUI();
            
            showNotification('Registration successful!', 'success');
        } else {
            const errorText = await response.text();
            console.error('Signup failed:', errorText);
            showNotification('Registration failed. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Registration error:', error);
        showNotification('Registration failed. Please try again.', 'error');
    }
}

// Update auth UI
function updateAuthUI() {
    const authButtons = document.getElementById('authButtons');
    const userInfo = document.getElementById('userInfo');
    const userName = document.getElementById('userName');
    
    if (currentUser) {
        if (authButtons) authButtons.style.display = 'none';
        if (userInfo) userInfo.style.display = 'flex';
        if (userName) userName.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
    } else {
        if (authButtons) authButtons.style.display = 'flex';
        if (userInfo) userInfo.style.display = 'none';
    }
}

// Show login modal
function showLoginModal() {
    const modal = new bootstrap.Modal(document.getElementById('loginModal'));
    const form = document.getElementById('loginForm');
    if (form) form.reset();
    modal.show();
}

// Show signup modal
function showSignupModal() {
    const modal = new bootstrap.Modal(document.getElementById('signupModal'));
    const form = document.getElementById('signupForm');
    if (form) form.reset();
    modal.show();
}

// Switch to signup
function switchToSignup() {
    bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
    showSignupModal();
}

// Switch to login
function switchToLogin() {
    bootstrap.Modal.getInstance(document.getElementById('signupModal')).hide();
    showLoginModal();
}

// Logout
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showNotification('Logged out successfully', 'success');
    
    // Redirect to home
    setTimeout(() => {
        window.location.href = 'index-new.html';
    }, 1000);
}

// Show profile
function showProfile() {
    window.location.href = 'profile.html';
}

// Search products
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (!searchTerm) {
        renderProducts(products);
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    
    renderProducts(filteredProducts);
    
    // Scroll to products section
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Go to category page
function goToCategory(categoryId, categoryName) {
    window.location.href = `category.html?id=${categoryId}&name=${encodeURIComponent(categoryName)}`;
}

// Filter by category
function filterByCategory(categoryId) {
    const filteredProducts = products.filter(product => product.categoryId === categoryId);
    renderProducts(filteredProducts);
    
    // Scroll to products section
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// View all categories
function viewAllCategories() {
    window.location.href = 'categories.html';
}

// View all products
function viewAllProducts() {
    window.location.href = 'products.html';
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification container if it doesn't exist
    let notificationContainer = document.querySelector('.notification-container');
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.className = 'notification-container';
        notificationContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
        `;
        document.body.appendChild(notificationContainer);
    }
    
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'info'} d-flex align-items-center`;
    notification.style.cssText = `
        margin-bottom: 10px;
        min-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        border-radius: 8px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    const icon = type === 'success' ? 'bi-check-circle-fill' : type === 'error' ? 'bi-exclamation-triangle-fill' : 'bi-info-circle-fill';
    notification.innerHTML = `
        <i class="bi ${icon} me-2"></i>
        <span>${message}</span>
    `;
    
    notificationContainer.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add slide animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Show forgot password (placeholder)
function showForgotPassword() {
    showNotification('Password reset feature coming soon!', 'info');
}
