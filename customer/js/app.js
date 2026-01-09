// GroceryHub Customer Website JavaScript

// API Base URL
const API_BASE_URL = 'http://localhost:8082/api';

// Global variables
let currentUser = null;
let products = [];
let categories = [];
let cart = [];
let currentProduct = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadCategories();
    loadProducts();
    setupEventListeners();
});

// Initialize application
function initializeApp() {
    // Load user data from localStorage
    currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    
    // Load cart from localStorage
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartCount();
    
    // Update UI based on user login status
    updateAuthUI();
}

// Setup event listeners
function setupEventListeners() {
    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Signup form
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
    
    // Search input
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchProducts();
        }
    });
}

// Load categories
async function loadCategories() {
    try {
        const response = await fetch(`${API_BASE_URL}/products/categories`);
        categories = await response.json();
        renderCategories();
    } catch (error) {
        console.error('Error loading categories:', error);
        // Fallback to mock categories
        categories = [
            { id: 1, name: 'Fruits', icon: 'bi-apple' },
            { id: 2, name: 'Vegetables', icon: 'bi-carrot' },
            { id: 3, name: 'Dairy', icon: 'bi-cup-straw' },
            { id: 4, name: 'Grains', icon: 'bi-egg-fried' },
            { id: 5, name: 'Snacks', icon: 'bi-cookie' },
            { id: 6, name: 'Beverages', icon: 'bi-cup' }
        ];
        renderCategories();
    }
}

// Render categories
function renderCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    categoriesGrid.innerHTML = categories.map(category => `
        <div class="col-md-4 mb-4">
            <div class="card category-card h-100" onclick="filterByCategory(${category.id})">
                <div class="card-img-top d-flex align-items-center justify-content-center">
                    <i class="bi ${category.icon || 'bi-basket'} category-icon"></i>
                </div>
                <div class="card-body">
                    <h5 class="card-title">${category.name}</h5>
                    <p class="card-text text-muted">Shop fresh ${category.name.toLowerCase()}</p>
                </div>
            </div>
        </div>
    `).join('');
}

// Load products
async function loadProducts(categoryId = null) {
    try {
        let url = `${API_BASE_URL}/products`;
        if (categoryId) {
            url += `/category/${categoryId}`;
        }
        
        const response = await fetch(url);
        products = await response.json();
        renderProducts(products);
    } catch (error) {
        console.error('Error loading products:', error);
        // Fallback to mock products
        products = [
            {
                id: 1,
                name: 'Fresh Apples',
                description: 'Crispy and sweet red apples from local farms',
                price: 3.99,
                imageUrl: 'https://via.placeholder.com/200x200?text=Apples',
                categoryId: 1,
                isAvailable: true
            },
            {
                id: 2,
                name: 'Organic Bananas',
                description: 'Ripe organic bananas, perfect for smoothies',
                price: 2.49,
                imageUrl: 'https://via.placeholder.com/200x200?text=Bananas',
                categoryId: 1,
                isAvailable: true
            },
            {
                id: 3,
                name: 'Fresh Tomatoes',
                description: 'Juicy red tomatoes for salads and cooking',
                price: 4.99,
                imageUrl: 'https://via.placeholder.com/200x200?text=Tomatoes',
                categoryId: 2,
                isAvailable: true
            },
            {
                id: 4,
                name: 'Whole Milk',
                description: 'Fresh whole milk from grass-fed cows',
                price: 3.29,
                imageUrl: 'https://via.placeholder.com/200x200?text=Milk',
                categoryId: 3,
                isAvailable: true
            },
            {
                id: 5,
                name: 'Brown Rice',
                description: 'Nutritious brown rice, perfect for healthy meals',
                price: 8.99,
                imageUrl: 'https://via.placeholder.com/200x200?text=Rice',
                categoryId: 4,
                isAvailable: true
            },
            {
                id: 6,
                name: 'Potato Chips',
                description: 'Crispy and flavorful potato chips',
                price: 2.99,
                imageUrl: 'https://via.placeholder.com/200x200?text=Chips',
                categoryId: 5,
                isAvailable: true
            }
        ];
        renderProducts(products);
    }
}

// Render products
function renderProducts(productsToRender) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="col-md-4 mb-4">
            <div class="card product-card h-100">
                <img src="${product.imageUrl || 'https://via.placeholder.com/200x200?text=Product'}" class="card-img-top product-image" alt="${product.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="product-name">${product.name}</h5>
                    <p class="product-description">${product.description || 'Fresh quality product'}</p>
                    <div class="product-price">$${product.price}</div>
                    <div class="mt-auto">
                        <button class="btn btn-add-cart w-100" onclick="showProductDetail(${product.id})">
                            <i class="bi bi-eye"></i> View Details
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
            imageUrl: currentProduct.imageUrl,
            quantity: quantity
        });
    }
    
    // Save cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Close modal
    bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    
    // Show success message
    showNotification('Product added to cart!', 'success');
    
    // Create order in backend
    createOrderItem(currentProduct.id, quantity);
}

// Create order item in backend
async function createOrderItem(productId, quantity) {
    if (!currentUser) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/cart/items`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                productId: productId,
                quantity: quantity
            })
        });
        
        if (!response.ok) {
            console.error('Failed to create order item in backend');
        }
    } catch (error) {
        console.error('Error creating order item:', error);
    }
}

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Show cart modal
function showCart() {
    renderCart();
    const modal = new bootstrap.Modal(document.getElementById('cartModal'));
    modal.show();
}

// Render cart items
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center text-muted">Your cart is empty</p>';
        document.getElementById('cartTotal').textContent = '0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="row align-items-center">
                <div class="col-md-2">
                    <img src="${item.imageUrl || 'https://via.placeholder.com/50x50?text=Product'}" alt="${item.name}" class="img-fluid rounded">
                </div>
                <div class="col-md-4">
                    <h6 class="mb-0">${item.name}</h6>
                    <small class="text-muted">$${item.price} each</small>
                </div>
                <div class="col-md-3">
                    <div class="quantity-controls">
                        <button onclick="updateCartQuantity(${item.productId}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.productId}, 1)">+</button>
                    </div>
                </div>
                <div class="col-md-2">
                    <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
                </div>
                <div class="col-md-1">
                    <button class="btn btn-sm btn-danger" onclick="removeFromCart(${item.productId})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = total.toFixed(2);
}

// Update cart quantity
function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.productId === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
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
}

// Checkout
async function checkout() {
    if (!currentUser) {
        showNotification('Please login to checkout', 'error');
        showLoginModal();
        return;
    }
    
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    
    try {
        const orderData = {
            items: cart.map(item => ({
                productId: item.productId,
                quantity: item.quantity
            })),
            deliveryAddress: currentUser.address,
            paymentMethod: 'COD'
        };
        
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });
        
        if (response.ok) {
            const order = await response.json();
            
            // Clear cart
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            
            // Close cart modal
            bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
            
            // Show success message
            showNotification(`Order placed successfully! Order ID: ${order.orderNumber}`, 'success');
        } else {
            throw new Error('Failed to place order');
        }
    } catch (error) {
        console.error('Error placing order:', error);
        showNotification('Failed to place order. Please try again.', 'error');
    }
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
        (product.description && product.description.toLowerCase().includes(searchTerm))
    );
    
    renderProducts(filteredProducts);
}

// Filter by category
function filterByCategory(categoryId) {
    loadProducts(categoryId);
    
    // Scroll to products section
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Show login modal
function showLoginModal() {
    const modal = new bootstrap.Modal(document.getElementById('loginModal'));
    document.getElementById('loginForm').reset();
    modal.show();
}

// Show signup modal
function showSignupModal() {
    const modal = new bootstrap.Modal(document.getElementById('signupModal'));
    document.getElementById('signupForm').reset();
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
            
            // Show success message
            showNotification('Login successful!', 'success');
        } else {
            throw new Error('Login failed');
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Login failed. Please check your credentials.', 'error');
    }
}

// Handle signup
async function handleSignup(e) {
    e.preventDefault();
    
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
        password: password,
        role: 'USER'
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(signupData)
        });
        
        if (response.ok) {
            const user = await response.json();
            currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // Close modal
            bootstrap.Modal.getInstance(document.getElementById('signupModal')).hide();
            
            // Update UI
            updateAuthUI();
            
            // Show success message
            showNotification('Registration successful!', 'success');
        } else {
            throw new Error('Registration failed');
        }
    } catch (error) {
        console.error('Registration error:', error);
        showNotification('Registration failed. Please try again.', 'error');
    }
}

// Update auth UI
function updateAuthUI() {
    const authButtons = document.querySelector('.d-flex.align-items-center');
    
    if (currentUser) {
        authButtons.innerHTML = `
            <span class="text-white me-3">Welcome, ${currentUser.firstName}!</span>
            <button class="btn btn-outline-light me-2" onclick="showProfile()">
                <i class="bi bi-person"></i> Profile
            </button>
            <button class="btn btn-warning" onclick="logout()">
                <i class="bi bi-box-arrow-right"></i> Logout
            </button>
            <button class="btn btn-light ms-2 position-relative" onclick="showCart()">
                <i class="bi bi-cart3"></i> Cart
                <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" id="cartCount">0</span>
            </button>
        `;
    } else {
        authButtons.innerHTML = `
            <button class="btn btn-outline-light me-2" onclick="showLoginModal()">
                <i class="bi bi-person-circle"></i> Login
            </button>
            <button class="btn btn-warning" onclick="showSignupModal()">
                <i class="bi bi-person-plus"></i> Sign Up
            </button>
            <button class="btn btn-light ms-2 position-relative" onclick="showCart()">
                <i class="bi bi-cart3"></i> Cart
                <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" id="cartCount">0</span>
            </button>
        `;
    }
    
    updateCartCount();
}

// Show profile (placeholder)
function showProfile() {
    showNotification('Profile feature coming soon!', 'info');
}

// Logout
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showNotification('Logged out successfully', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `custom-toast ${type}`;
    toast.innerHTML = `
        <i class="bi ${type === 'success' ? 'bi-check-circle' : type === 'error' ? 'bi-exclamation-circle' : 'bi-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Create toast container
function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}
