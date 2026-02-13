// Product Data
const products = [
    {
        id: 1,
        name: "Versity Jacket",
        category: "men",
        price: 3999,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCx5ewXaZ7sz6hL88shJbbCk3b7GbQG63QKQ&s"
    },
    {
        id: 2,
        name: "F1 Jacket",
        category: "men",
        price: 5499,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlNa9o1buuYs41CqZ4A07hTiZiCMxiTLa0Fw&s"
    },
    {
        id: 3,
        name: "Nike Hayley Wilson",
        category: "shoes",
        price: 2999,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-E4j_Pz8WdbfHduNkhTx0U7d1-eeVnOSE1w&s"
    },
    {
        id: 4,
        name: "Yashidun Analog Watch",
        category: "accessories",
        price: 5499,
        image: "https://m.media-amazon.com/images/I/518B4oneVmL._AC_UY1000_.jpg"
    },
    {
        id: 5,
        name: "Sunglasses",
        category: "accessories",
        price: 1999,
        image: "https://hips.hearstapps.com/hmg-prod/images/x2a8552-660adb9da03e2.jpg?crop=1.00xw:1.00xh;0,0&resize=1200:*"
    },
    {
        id: 6,
        name: "Casual White Sneakers",
        category: "shoes",
        price: 2999,
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: 7,
        name: "Slim Fit Chinos",
        category: "men",
        price: 1499,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: 8,
        name: "Oversized T Shirt",
        category: "men",
        price: 1499,
        image: "https://lh6.googleusercontent.com/proxy/mDx88tRXYokkkBN5JtCSLfcGrcw-4-bsU32UqrH1Ew34y9K27YX7vHBEt6ostdxpzYNy-eyi55M_hXx4LsYsACpFQ5nahRoW6F-UVyplBapeTwvIunpU7UDAztAvw1gq5EDrjUbxvzx8RZ67yCLL_g"
    },
];

// Cart State
let cart = JSON.parse(localStorage.getItem('sarthak-cart')) || [];

// DOM Loaded
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    // Check which page we are on
    const path = window.location.pathname;

    if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
        renderFeaturedProducts();
    } else if (path.includes('shop.html')) {
        renderShopProducts();
        setupFilters();
    } else if (path.includes('cart.html')) {
        renderCart();
    } else if (path.includes('checkout.html')) {
        renderCheckoutValues();
        setupCheckoutForm();
    }
});

// Render Featured (First 4 products)
function renderFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;

    const featured = products.slice(0, 4);

    container.innerHTML = featured.map(product => createProductCard(product)).join('');
}

// Render Shop (All products or filtered)
function renderShopProducts(filterCategory = 'all', searchQuery = '') {
    const container = document.getElementById('shop-products');
    if (!container) return;

    let filtered = products;

    // Filter by category
    if (filterCategory !== 'all') {
        filtered = filtered.filter(p => p.category === filterCategory);
    }

    // Filter by search
    if (searchQuery) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    if (filtered.length === 0) {
        container.innerHTML = '<div class="col-12 text-center py-5"><h3>No products found.</h3></div>';
    } else {
        container.innerHTML = filtered.map(product => createProductCard(product)).join('');
    }
}

// Create Product Card HTML
function createProductCard(product) {
    return `
        <div class="col-md-6 col-lg-3">
            <div class="card card-product h-100">
                <div class="product-img-wrapper">
                    <img src="${product.image}" class="card-img-top product-img" alt="${product.name}">
                    <div class="product-action">
                        <button class="btn btn-custom btn-sm w-100" onclick="addToCart(${product.id})">
                            <i class="bi bi-cart-plus me-2"></i> Add to Cart
                        </button>
                    </div>
                </div>
                <div class="card-body text-center d-flex flex-column justify-content-between">
                    <h5 class="card-title product-title">${product.name}</h5>
                    <p class="card-text product-price">₹${product.price.toLocaleString('en-IN')}</p>
                </div>
            </div>
        </div>
    `;
}

// Add to Cart Logic
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();

    // Quick visual feedback could go here
    const btn = event.target.closest('button');
    if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="bi bi-check"></i> Added';
        setTimeout(() => {
            btn.innerHTML = originalText;
        }, 1500);
    }
}

// Remove from Cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    renderCart();
    updateCartCount();
}

// Update Quantity
function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) item.quantity = 1;
        saveCart();
        renderCart();
        updateCartCount();
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('sarthak-cart', JSON.stringify(cart));
}

// Update Cart Count Badge
function updateCartCount() {
    const countEl = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (countEl) {
        countEl.textContent = totalItems;
        countEl.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

// Render Cart Page
function renderCart() {
    const container = document.getElementById('cart-items');
    const summaryTotal = document.getElementById('cart-total');
    const summarySubtotal = document.getElementById('cart-subtotal');

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<tr><td colspan="5" class="text-center py-4">Your cart is empty. <a href="shop.html">Start Shopping</a></td></tr>';
        if (summaryTotal) summaryTotal.textContent = '₹0';
        if (summarySubtotal) summarySubtotal.textContent = '₹0';
        return;
    }

    container.innerHTML = cart.map(item => `
        <tr>
            <td class="align-middle">
                <div class="d-flex align-items-center">
                    <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; margin-right: 15px;">
                    <span class="fw-bold d-block text-truncate" style="max-width: 150px;">${item.name}</span>
                </div>
            </td>
            <td class="align-middle">₹${item.price.toLocaleString('en-IN')}</td>
            <td class="align-middle">
                <div class="input-group input-group-sm" style="width: 100px;">
                    <button class="btn btn-outline-secondary" type="button" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <input type="text" class="form-control text-center" value="${item.quantity}" readonly>
                    <button class="btn btn-outline-secondary" type="button" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </td>
            <td class="align-middle">₹${(item.price * item.quantity).toLocaleString('en-IN')}</td>
            <td class="align-middle">
                <button class="btn btn-sm text-danger" onclick="removeFromCart(${item.id})"><i class="bi bi-trash"></i></button>
            </td>
        </tr>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (summaryTotal) summaryTotal.textContent = '₹' + total.toLocaleString('en-IN');
    if (summarySubtotal) summarySubtotal.textContent = '₹' + total.toLocaleString('en-IN');
}

// Filter Setup (Shop Page)
function setupFilters() {
    const categoryLinks = document.querySelectorAll('.category-filter');
    const searchInput = document.getElementById('search-input');

    // Handle Category Clicks
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all
            categoryLinks.forEach(l => l.classList.remove('active', 'fw-bold', 'text-warning'));

            // Add active class
            e.target.classList.add('active', 'fw-bold', 'text-warning');

            const category = e.target.getAttribute('data-category');
            renderShopProducts(category, searchInput ? searchInput.value : '');
        });
    });

    // Handle Search
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const activeCategory = document.querySelector('.category-filter.active') ? document.querySelector('.category-filter.active').getAttribute('data-category') : 'all';
            renderShopProducts(activeCategory, e.target.value);
        });
    }

    // Check query param for category
    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get('category');
    if (catParam) {
        const link = document.querySelector(`.category-filter[data-category="${catParam}"]`);
        if (link) {
            link.click();
        } else {
            renderShopProducts(catParam);
        }
    }
}

// Checkout Functions
function renderCheckoutValues() {
    const summaryList = document.getElementById('checkout-cart-summary');
    const totalEl = document.getElementById('checkout-total');

    if (!summaryList) return;

    if (cart.length === 0) {
        summaryList.innerHTML = '<li class="list-group-item">Your cart is empty</li>';
        totalEl.textContent = '₹0';
        return;
    }

    summaryList.innerHTML = cart.map(item => `
        <li class="list-group-item d-flex justify-content-between lh-sm">
            <div>
                <h6 class="my-0">${item.name}</h6>
                <small class="text-muted">Qty: ${item.quantity}</small>
            </div>
            <span class="text-muted">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
        </li>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalEl.textContent = '₹' + total.toLocaleString('en-IN');
}

function setupCheckoutForm() {
    const form = document.getElementById('checkout-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear cart
            cart = [];
            saveCart();
            updateCartCount();

            // Show Success Modal
            const modalEl = document.getElementById('successModal');
            const modal = new bootstrap.Modal(modalEl);
            modal.show();
        });
    }
}
