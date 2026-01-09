// Unified Admin and Customer System

// Global product storage
let adminProducts = [];
let adminCategories = [];

// Initialize unified system
function initializeUnifiedSystem() {
    loadAdminData();
    setupRealtimeSync();
}

// Load admin data
function loadAdminData() {
    // Load from localStorage or use defaults
    const savedProducts = localStorage.getItem('adminProducts');
    const savedCategories = localStorage.getItem('adminCategories');
    
    if (savedProducts) {
        adminProducts = JSON.parse(savedProducts);
    } else {
        // Default products
        adminProducts = [
            {
                id: 1,
                name: 'Fresh Apples',
                description: 'Crispy and sweet red apples from Kashmir',
                price: 120,
                imageUrl: 'https://via.placeholder.com/200x200?text=Apples',
                categoryId: 1,
                isAvailable: true,
                stock: 50
            },
            {
                id: 2,
                name: 'Organic Bananas',
                description: 'Ripe organic bananas, perfect for smoothies',
                price: 60,
                imageUrl: 'https://via.placeholder.com/200x200?text=Bananas',
                categoryId: 1,
                isAvailable: true,
                stock: 30
            },
            {
                id: 3,
                name: 'Fresh Tomatoes',
                description: 'Juicy red tomatoes for salads and cooking',
                price: 40,
                imageUrl: 'https://via.placeholder.com/200x200?text=Tomatoes',
                categoryId: 2,
                isAvailable: true,
                stock: 40
            },
            {
                id: 4,
                name: 'Amul Fresh Milk',
                description: 'Fresh whole milk from grass-fed cows',
                price: 55,
                imageUrl: 'https://via.placeholder.com/200x200?text=Milk',
                categoryId: 3,
                isAvailable: true,
                stock: 25
            }
        ];
        localStorage.setItem('adminProducts', JSON.stringify(adminProducts));
    }
    
    if (savedCategories) {
        adminCategories = JSON.parse(savedCategories);
    } else {
        // Default categories
        adminCategories = [
            { id: 1, name: 'Fresh Fruits', description: 'Seasonal and fresh fruits', icon: 'bi-apple', productCount: 45 },
            { id: 2, name: 'Vegetables', description: 'Fresh and organic vegetables', icon: 'bi-carrot', productCount: 38 },
            { id: 3, name: 'Dairy Products', description: 'Milk, cheese, yogurt & more', icon: 'bi-cup-straw', productCount: 28 },
            { id: 4, name: 'Grains & Cereals', description: 'Rice, wheat, oats & more', icon: 'bi-egg-fried', productCount: 32 },
            { id: 5, name: 'Snacks & Beverages', description: 'Chips, drinks & more', icon: 'bi-cookie', productCount: 56 },
            { id: 6, name: 'Personal Care', description: 'Beauty and personal care', icon: 'bi-heart-pulse', productCount: 23 },
            { id: 7, name: 'Household', description: 'Cleaning and essentials', icon: 'bi-house', productCount: 41 },
            { id: 8, name: 'Spices & Masala', description: 'Indian spices and masalas', icon: 'bi-flower1', productCount: 67 }
        ];
        localStorage.setItem('adminCategories', JSON.stringify(adminCategories));
    }
}

// Setup real-time sync
function setupRealtimeSync() {
    // Listen for storage changes
    window.addEventListener('storage', function(e) {
        if (e.key === 'adminProducts') {
            adminProducts = JSON.parse(e.newValue);
            // Refresh customer products if on customer page
            if (typeof loadProducts === 'function') {
                loadProducts();
            }
        }
        if (e.key === 'adminCategories') {
            adminCategories = JSON.parse(e.newValue);
            // Refresh customer categories if on customer page
            if (typeof loadCategories === 'function') {
                loadCategories();
            }
        }
    });
}

// Admin functions
function addProduct(productData) {
    const newProduct = {
        id: Date.now(),
        ...productData,
        isAvailable: productData.status === 'true'
    };
    
    adminProducts.push(newProduct);
    localStorage.setItem('adminProducts', JSON.stringify(adminProducts));
    
    // Trigger storage event for real-time sync
    window.dispatchEvent(new StorageEvent('storage', {
        key: 'adminProducts',
        newValue: JSON.stringify(adminProducts)
    }));
    
    return newProduct;
}

function updateProduct(productId, productData) {
    const index = adminProducts.findIndex(p => p.id === productId);
    if (index !== -1) {
        adminProducts[index] = {
            ...adminProducts[index],
            ...productData,
            isAvailable: productData.status === 'true'
        };
        localStorage.setItem('adminProducts', JSON.stringify(adminProducts));
        
        // Trigger storage event for real-time sync
        window.dispatchEvent(new StorageEvent('storage', {
            key: 'adminProducts',
            newValue: JSON.stringify(adminProducts)
        }));
        
        return adminProducts[index];
    }
    return null;
}

function deleteProduct(productId) {
    adminProducts = adminProducts.filter(p => p.id !== productId);
    localStorage.setItem('adminProducts', JSON.stringify(adminProducts));
    
    // Trigger storage event for real-time sync
    window.dispatchEvent(new StorageEvent('storage', {
        key: 'adminProducts',
        newValue: JSON.stringify(adminProducts)
    }));
    
    return true;
}

// Customer functions
function getProductsForCustomer() {
    return adminProducts.filter(product => product.isAvailable);
}

function getCategoriesForCustomer() {
    return adminCategories;
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeUnifiedSystem,
        addProduct,
        updateProduct,
        deleteProduct,
        getProductsForCustomer,
        getCategoriesForCustomer
    };
}
