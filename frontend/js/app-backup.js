// Fresh Grocery Application JavaScript

// API Base URL
const API_BASE_URL = 'http://localhost:8082/api';

// Global State
let currentUser = null;
let cart = [];
let products = [];

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    setupEventListeners();
    updateCartUI();
});

// Setup Event Listeners
function setupEventListeners() {
    // Login Form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Register Form
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#orders') {
                e.preventDefault();
                showOrdersSection();
            }
        });
    });
}

// Load Sample Products
function loadProducts() {
    products = [
        {
            id: 1,
            name: 'Fresh Apples',
            price: 49.99,
            image: 'https://via.placeholder.com/300x200?text=Apples',
            description: 'Crisp and sweet red apples, perfect for snacking'
        },
        {
            id: 2,
            name: 'Organic Milk',
            price: 199.99,
            image: 'https://via.placeholder.com/300x200?text=Milk',
            description: 'Fresh organic milk from grass-fed cows'
        },
        {
            id: 3,
            name: 'Whole Wheat Bread',
            price: 89.99,
            image: 'https://via.placeholder.com/300x200?text=Bread',
            description: 'Healthy whole wheat bread, freshly baked'
        },
        {
            id: 4,
            name: 'Fresh Tomatoes',
            price: 79.99,
            image: 'https://via.placeholder.com/300x200?text=Tomatoes',
            description: 'Ripe and juicy tomatoes, perfect for salads'
        },
        {
            id: 5,
            name: 'Organic Eggs',
            price: 149.99,
            image: 'https://via.placeholder.com/300x200?text=Eggs',
            description: 'Farm-fresh organic eggs, dozen pieces'
        },
        {
            id: 6,
            name: 'Greek Yogurt',
            price: 129.99,
            image: 'https://via.placeholder.com/300x200?text=Yogurt',
            description: 'Creamy Greek yogurt, high in protein'
        }
    ];
    
    displayProducts();
}

// Display Products
function displayProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const col = document.createElement('div');
    col.className = 'col-md-4 mb-4';
    
    col.innerHTML = `
        <div class="card product-card h-100">
            <img src="${product.image}" class="card-img-top product-img" alt="${product.name}">
            <div class="card-body">
                <h5 class="card-title">${product.name}</h5>
                <p class="card-text">${product.description}</p>
                <p class="price-tag">$${product.price.toFixed(2)}</p>
                <button class="btn btn-success w-100" onclick="addToCart(${product.id})">
                    <i class="bi bi-cart-plus me-2"></i>Add to Cart
                </button>
            </div>
        </div>
    `;
    
    return col;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    showToast('Product added to cart!', 'success');
}

// Update Cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = totalPrice.toFixed(2);
    
    updateCartModal();
}

// Update Cart Modal
function updateCartModal() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center">Your cart is empty</p>';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <div>
                <h6>${item.name}</h6>
                <small>Quantity: ${item.quantity} × $${item.price.toFixed(2)}</small>
            </div>
            <div class="d-flex align-items-center">
                <span class="me-3">$${(item.price * item.quantity).toFixed(2)}</span>
                <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${item.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    showToast('Product removed from cart', 'info');
}

// Show Login Modal
function showLoginModal() {
    const modal = new bootstrap.Modal(document.getElementById('loginModal'));
    modal.show();
}

// Show Register Modal
function showRegisterModal() {
    const modal = new bootstrap.Modal(document.getElementById('registerModal'));
    modal.show();
}

// Handle Login
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        // For demo purposes, we'll simulate login
        // In real app, you'd call the API
        const response = await fetch(`${API_BASE_URL}/users/email/${email}`);
        const user = await response.json();
        
        if (user) {
            currentUser = user;
            showToast('Login successful!', 'success');
            bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
            updateAuthUI();
        } else {
            showToast('Invalid credentials', 'error');
        }
    } catch (error) {
        showToast('Login failed. Please try again.', 'error');
    }
}

// Handle Register
async function handleRegister(e) {
    e.preventDefault();
    
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phoneNumber: document.getElementById('phone').value,
        password: document.getElementById('password').value,
        address: document.getElementById('address').value
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            const user = await response.json();
            currentUser = user;
            showToast('Registration successful!', 'success');
            bootstrap.Modal.getInstance(document.getElementById('registerModal')).hide();
            updateAuthUI();
        } else {
            showToast('Registration failed. Please try again.', 'error');
        }
    } catch (error) {
        showToast('Registration failed. Please try again.', 'error');
    }
}

// Update Auth UI
function updateAuthUI() {
    // Update navbar based on login status
    const accountDropdown = document.querySelector('.navbar-nav .dropdown-menu');
    
    if (currentUser) {
        accountDropdown.innerHTML = `
            <li><a class="dropdown-item" href="#" onclick="showOrdersSection()">My Orders</a></li>
            <li><a class="dropdown-item" href="#" onclick="showProfile()">Profile</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item" href="#" onclick="logout()">Logout</a></li>
        `;
    }
}

// Show Orders Section
function showOrdersSection() {
    if (!currentUser) {
        showToast('Please login to view your orders', 'warning');
        showLoginModal();
        return;
    }
    
    document.getElementById('orders').style.display = 'block';
    loadUserOrders();
    
    // Scroll to orders section
    document.getElementById('orders').scrollIntoView({ behavior: 'smooth' });
}

// Load User Orders
async function loadUserOrders() {
    try {
        const response = await fetch(`${API_BASE_URL}/orders/user/${currentUser.id}`);
        const orders = await response.json();
        
        displayOrders(orders);
    } catch (error) {
        showToast('Failed to load orders', 'error');
    }
}

// Display Orders
function displayOrders(orders) {
    const ordersList = document.getElementById('ordersList');
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<p class="text-center">You have no orders yet</p>';
        return;
    }
    
    ordersList.innerHTML = orders.map(order => `
        <div class="card order-card">
            <div class="card-body">
                <div class="row">
                    <div class="col-md-8">
                        <h5>Order #${order.orderNumber}</h5>
                        <p class="mb-1">Date: ${new Date(order.orderDate).toLocaleDateString()}</p>
                        <p class="mb-1">Total: $${order.totalAmount.toFixed(2)}</p>
                        <p class="mb-1">Payment: ${order.paymentMethod}</p>
                    </div>
                    <div class="col-md-4 text-end">
                        <span class="order-status status-${order.status.toLowerCase()}">${order.status}</span>
                    </div>
                </div>
                <div class="mt-3">
                    <h6>Items:</h6>
                    ${order.orderItems ? order.orderItems.map(item => `
                        <div class="d-flex justify-content-between">
                            <span>${item.productName} × ${item.quantity}</span>
                            <span>$${item.totalPrice.toFixed(2)}</span>
                        </div>
                    `).join('') : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Checkout
async function checkout() {
    if (!currentUser) {
        showToast('Please login to checkout', 'warning');
        showLoginModal();
        return;
    }
    
    if (cart.length === 0) {
        showToast('Your cart is empty', 'warning');
        return;
    }
    
    const orderData = {
        userId: currentUser.id,
        totalAmount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        deliveryAddress: currentUser.address,
        paymentMethod: 'Credit Card',
        orderItems: cart.map(item => ({
            productName: item.name,
            quantity: item.quantity,
            price: item.price,
            productImage: item.image
        }))
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });
        
        if (response.ok) {
            const order = await response.json();
            cart = [];
            updateCartUI();
            bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
            showToast('Order placed successfully!', 'success');
            showOrdersSection();
        } else {
            showToast('Failed to place order', 'error');
        }
    } catch (error) {
        showToast('Failed to place order', 'error');
    }
}

// Logout
function logout() {
    currentUser = null;
    cart = [];
    updateCartUI();
    updateAuthUI();
    showToast('Logged out successfully', 'info');
}

// Show Profile
function showProfile() {
    if (!currentUser) return;
    
    alert(`Profile:\n\nName: ${currentUser.firstName} ${currentUser.lastName}\nEmail: ${currentUser.email}\nPhone: ${currentUser.phoneNumber}\nAddress: ${currentUser.address}`);
}

// Scroll to Products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Show Toast Notification
function showToast(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'error' ? 'danger' : type === 'warning' ? 'warning' : type === 'success' ? 'success' : 'primary'} border-0`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">${message}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}

// Create Toast Container
function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}
