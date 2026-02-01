// ==================== GLOBAL STATE ====================
let cart = [];
let products = [
    {
        id: 1,
        name: "Premium Wheat Seeds",
        category: "Seeds",
        price: 2500,
        stock: 100,
        description: "High-yield wheat seeds for optimal harvest",
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400"
    },
    {
        id: 2,
        name: "Organic Fertilizer",
        category: "Fertilizers",
        price: 1500,
        stock: 50,
        description: "100% organic nutrients for healthy crops",
        image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400"
    },
    {
        id: 3,
        name: "Garden Trowel Set",
        category: "Tools",
        price: 800,
        stock: 75,
        description: "Professional quality gardening tools",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400"
    },
    {
        id: 4,
        name: "Rice Seeds - Basmati",
        category: "Seeds",
        price: 3000,
        stock: 80,
        description: "Premium basmati rice seeds",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400"
    },
    {
        id: 5,
        name: "NPK Fertilizer",
        category: "Fertilizers",
        price: 2200,
        stock: 60,
        description: "Balanced NPK formula for all crops",
        image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400"
    },
    {
        id: 6,
        name: "Spray Pump",
        category: "Tools",
        price: 4500,
        stock: 30,
        description: "High-pressure agricultural spray pump",
        image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400"
    },
    {
        id: 7,
        name: "Bio Pesticide",
        category: "Pesticides",
        price: 1800,
        stock: 45,
        description: "Eco-friendly pest control solution",
        image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400"
    },
    {
        id: 8,
        name: "Corn Seeds - Hybrid",
        category: "Seeds",
        price: 2800,
        stock: 90,
        description: "High-yield hybrid corn seeds",
        image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400"
    },
    {
        id: 9,
        name: "Vermicompost",
        category: "Fertilizers",
        price: 1200,
        stock: 100,
        description: "Rich organic vermicompost",
        image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400"
    },
    {
        id: 10,
        name: "Pruning Shears",
        category: "Tools",
        price: 650,
        stock: 85,
        description: "Professional pruning scissors",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400"
    },
    {
        id: 11,
        name: "Insect Repellent",
        category: "Pesticides",
        price: 1500,
        stock: 55,
        description: "Natural insect repellent spray",
        image: "https://images.unsplash.com/photo-1566113536-81b44d1a63e4?w=400"
    },
    {
        id: 12,
        name: "Tomato Seeds",
        category: "Seeds",
        price: 500,
        stock: 120,
        description: "High-quality tomato seeds",
        image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=400"
    }
];

let currentUser = null;
let sellerProducts = [];

// ==================== PAGE NAVIGATION ====================
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const selectedPage = document.getElementById(pageName);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.textContent.toLowerCase().includes(pageName)) {
            link.classList.add('active');
        }
    });

    // Close mobile menu if open
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.remove('active');

    // Initialize page-specific content
    if (pageName === 'products') {
        displayProducts();
        updateCart();
    } else if (pageName === 'seller') {
        updateSellerDashboard();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== MOBILE MENU TOGGLE ====================
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// ==================== PRODUCTS DISPLAY ====================
function displayProducts(filter = '', maxPrice = 10000) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    let filteredProducts = products;

    // Filter by category
    if (filter) {
        filteredProducts = products.filter(p => p.category === filter);
    }

    // Filter by price
    filteredProducts = filteredProducts.filter(p => p.price <= maxPrice);

    productsGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #999;">No products found</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">₹${product.price}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// ==================== FILTER PRODUCTS ====================
function filterProducts(category) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('active'));
    
    event.target.classList.add('active');
    
    const priceSlider = document.getElementById('priceSlider');
    const maxPrice = priceSlider ? priceSlider.value : 10000;
    
    displayProducts(category, maxPrice);
}

// ==================== PRICE SLIDER ====================
document.addEventListener('DOMContentLoaded', function() {
    const priceSlider = document.getElementById('priceSlider');
    const priceValue = document.getElementById('priceValue');
    
    if (priceSlider && priceValue) {
        priceSlider.addEventListener('input', function() {
            priceValue.textContent = this.value;
            
            const activeFilter = document.querySelector('.filter-btn.active');
            const category = activeFilter && activeFilter.textContent.includes('All') ? '' : activeFilter.textContent.replace(/[^a-zA-Z]/g, '');
            
            displayProducts(category, this.value);
        });
    }
});

// ==================== CART MANAGEMENT ====================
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

    updateCart();
    showNotification('Product added to cart!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showNotification('Product removed from cart!');
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-message">Your cart is empty</p>';
        subtotalEl.textContent = '₹0';
        taxEl.textContent = '₹0';
        totalEl.textContent = '₹0';
        return;
    }

    cartItems.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Qty: ${item.quantity} × ₹${item.price}</p>
            </div>
            <div>
                <div class="cart-item-price">₹${itemTotal}</div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    const tax = subtotal * 0.05;
    const total = subtotal + tax;

    subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
    taxEl.textContent = `₹${tax.toFixed(2)}`;
    totalEl.textContent = `₹${total.toFixed(2)}`;
}

// ==================== CHECKOUT ====================
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.05;
    
    if (confirm(`Proceed with payment of ₹${total.toFixed(2)}?`)) {
        alert('Order placed successfully! Thank you for shopping with AG3Store.');
        cart = [];
        updateCart();
    }
}

// ==================== SELLER DASHBOARD ====================
function addProduct(event) {
    event.preventDefault();

    const name = document.getElementById('productName').value;
    const category = document.getElementById('productCategory').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const stock = parseInt(document.getElementById('productStock').value);
    const description = document.getElementById('productDescription').value || 'No description provided';

    if (!name || !category || !price || !stock) {
        alert('Please fill all required fields!');
        return;
    }

    const newProduct = {
        id: products.length + sellerProducts.length + 1,
        name: name,
        category: category,
        price: price,
        stock: stock,
        description: description,
        image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400"
    };

    sellerProducts.push(newProduct);
    products.push(newProduct);

    // Reset form
    event.target.reset();

    updateSellerDashboard();
    showNotification('Product added successfully!');
}

function deleteSellerProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        sellerProducts = sellerProducts.filter(p => p.id !== productId);
        products = products.filter(p => p.id !== productId);
        updateSellerDashboard();
        showNotification('Product deleted successfully!');
    }
}

function updateSellerDashboard() {
    // Update stats
    const totalProductsCount = document.getElementById('totalProductsCount');
    const inventoryValueCount = document.getElementById('inventoryValueCount');
    const totalStockCount = document.getElementById('totalStockCount');

    if (totalProductsCount) {
        totalProductsCount.textContent = sellerProducts.length;
    }

    if (inventoryValueCount) {
        const totalValue = sellerProducts.reduce((sum, p) => sum + (p.price * p.stock), 0);
        inventoryValueCount.textContent = `₹${totalValue.toLocaleString()}`;
    }

    if (totalStockCount) {
        const totalStock = sellerProducts.reduce((sum, p) => sum + p.stock, 0);
        totalStockCount.textContent = totalStock;
    }

    // Update products table
    const sellerProductsList = document.getElementById('sellerProductsList');
    if (!sellerProductsList) return;

    if (sellerProducts.length === 0) {
        sellerProductsList.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #999;">No products added yet</td></tr>';
        return;
    }

    sellerProductsList.innerHTML = '';
    sellerProducts.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>₹${product.price}</td>
            <td>${product.stock}</td>
            <td><button class="delete-btn" onclick="deleteSellerProduct(${product.id})">Delete</button></td>
        `;
        sellerProductsList.appendChild(row);
    });
}

// ==================== AUTHENTICATION ====================
function openAuth(formType) {
    const modal = document.getElementById('authModal');
    modal.classList.add('active');
    
    if (formType === 'login') {
        document.getElementById('loginForm').classList.add('active');
        document.getElementById('registerForm').classList.remove('active');
    } else {
        document.getElementById('registerForm').classList.add('active');
        document.getElementById('loginForm').classList.remove('active');
    }
}

function closeAuth() {
    const modal = document.getElementById('authModal');
    modal.classList.remove('active');
}

function toggleAuthForm() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    loginForm.classList.toggle('active');
    registerForm.classList.toggle('active');
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (email && password) {
        currentUser = { email: email };
        alert('Login successful! Welcome to AG3Store.');
        closeAuth();
        
        // Update login button
        const authLink = document.querySelector('.auth-link');
        if (authLink) {
            authLink.textContent = 'Logout';
            authLink.onclick = function() {
                currentUser = null;
                this.textContent = 'Login';
                this.onclick = function() { openAuth('login'); };
                alert('Logged out successfully!');
            };
        }
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    if (name && email && password) {
        currentUser = { name: name, email: email };
        alert('Registration successful! Welcome to AG3Store.');
        closeAuth();
        
        // Update login button
        const authLink = document.querySelector('.auth-link');
        if (authLink) {
            authLink.textContent = 'Logout';
            authLink.onclick = function() {
                currentUser = null;
                this.textContent = 'Login';
                this.onclick = function() { openAuth('login'); };
                alert('Logged out successfully!');
            };
        }
    }
}

// ==================== CONTACT FORM ====================
function handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    if (name && email && subject && message) {
        alert('Thank you for contacting us! We will get back to you soon.');
        event.target.reset();
    }
}

// ==================== NOTIFICATIONS ====================
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #2ecc71;
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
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
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== CLOSE MODAL ON OUTSIDE CLICK ====================
window.onclick = function(event) {
    const modal = document.getElementById('authModal');
    if (event.target === modal) {
        closeAuth();
    }
}

// ==================== INITIALIZE ON PAGE LOAD ====================
document.addEventListener('DOMContentLoaded', function() {
    // Show home page by default
    showPage('home');
    
    // Initialize products if on products page
    displayProducts();
    updateCart();
});