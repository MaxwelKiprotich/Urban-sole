// script.js - JavaScript for Urban Sole E-commerce Website

// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const cartCount = document.getElementById('cart-count');
const dynamicGreeting = document.getElementById('dynamic-greeting');
const dateDisplay = document.getElementById('date-display');
const contactForm = document.getElementById('contact-form');
const filterButtons = document.querySelectorAll('.filter-btn');
const productsGrid = document.getElementById('products-grid');
const featuredProducts = document.getElementById('featured-products');

// Products Data
const products = [
    {
        id: 1,
        name: "Urban Runner Pro",
        category: "sneakers",
        price: 89.99,
        description: "Lightweight running shoes with superior cushioning for all-day comfort.",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Classic Leather Boots",
        category: "boots",
        price: 129.99,
        description: "Premium leather boots with durable soles, perfect for any weather.",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Summer Breeze Sandals",
        category: "sandals",
        price: 49.99,
        description: "Comfortable and stylish sandals for warm summer days.",
        image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Executive Oxford",
        category: "formal",
        price: 119.99,
        description: "Elegant formal shoes made with genuine leather for business occasions.",
        image: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Skate Street Pro",
        category: "sneakers",
        price: 79.99,
        description: "Durable skate shoes with reinforced sides and comfortable insoles.",
        image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Hiking Tracker",
        category: "boots",
        price: 149.99,
        description: "Waterproof hiking boots with exceptional grip and ankle support.",
        image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        name: "Beach Comfort Flip Flops",
        category: "sandals",
        price: 29.99,
        description: "Lightweight flip flops perfect for beach days and casual wear.",
        image: "https://images.unsplash.com/photo-1562273138-f86beccf0df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        name: "Modern Loafers",
        category: "formal",
        price: 99.99,
        description: "Contemporary loafers that combine style with all-day comfort.",
        image: "https://images.unsplash.com/photo-1595312184510-744fb5c8dc3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

// Shopping Cart
let cart = JSON.parse(localStorage.getItem('urbanSoleCart')) || [];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Set up dynamic greeting
    setDynamicGreeting();
    
    // Set up date display
    setDateDisplay();
    
    // Update cart count
    updateCartCount();
    
    // Load products on products page
    if (productsGrid) {
        loadProducts('all');
        setupFilterButtons();
    }
    
    // Load featured products on homepage
    if (featuredProducts) {
        loadFeaturedProducts();
    }
    
    // Set up theme toggle
    setupThemeToggle();
    
    // Set up contact form validation
    if (contactForm) {
        setupContactForm();
    }
});

// Dynamic Greeting based on time of day
function setDynamicGreeting() {
    if (!dynamicGreeting) return;
    
    const hour = new Date().getHours();
    let greeting;
    
    if (hour < 12) {
        greeting = "Good Morning! Welcome to Urban Sole";
    } else if (hour < 18) {
        greeting = "Good Afternoon! Welcome to Urban Sole";
    } else {
        greeting = "Good Evening! Welcome to Urban Sole";
    }
    
    dynamicGreeting.textContent = greeting;
}

// Display today's date
function setDateDisplay() {
    if (!dateDisplay) return;
    
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-US', options);
    
    dateDisplay.textContent = today;
}

// Theme Toggle (Light/Dark Mode)
function setupThemeToggle() {
    if (!themeToggle) return;
    
    // Check for saved theme or prefer-color-scheme
    const savedTheme = localStorage.getItem('urbanSoleTheme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('urbanSoleTheme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            localStorage.setItem('urbanSoleTheme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
}

// Shopping Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }
    
    // Save to localStorage
    localStorage.setItem('urbanSoleCart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show feedback to user
    showNotification(`${product.name} added to cart!`);
}

function updateCartCount() {
    if (!cartCount) return;
    
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Also update cart count on all pages
    const allCartCounts = document.querySelectorAll('#cart-count');
    allCartCounts.forEach(element => {
        element.textContent = totalItems;
    });
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Product Loading Functions
function loadProducts(category) {
    if (!productsGrid) return;
    
    // Clear current products
    productsGrid.innerHTML = '';
    
    // Filter products if not "all"
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    // Create product cards
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function loadFeaturedProducts() {
    if (!featuredProducts) return;
    
    // Get first 4 products for featured section
    const featured = products.slice(0, 4);
    
    // Create product cards
    featured.forEach(product => {
        const productCard = createProductCard(product);
        featuredProducts.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.category = product.category;
    
    card.innerHTML = `
        <div class="product-img">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
            <span class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
            <h3>${product.name}</h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <p class="product-description">${product.description}</p>
            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
    `;
    
    // Add event listener to the button
    const addButton = card.querySelector('.add-to-cart');
    addButton.addEventListener('click', function() {
        const productId = parseInt(this.dataset.id);
        addToCart(productId);
    });
    
    return card;
}

// Filter buttons for products page
function setupFilterButtons() {
    if (!filterButtons.length) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Load products for selected category
            const category = this.dataset.category;
            loadProducts(category);
        });
    });
}

// Contact Form Validation
function setupContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Reset previous errors
        clearErrors();
        
        // Validate form
        let isValid = true;
        
        if (!name) {
            showError('name-error', 'Please enter your name');
            isValid = false;
        }
        
        if (!email) {
            showError('email-error', 'Please enter your email address');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('email-error', 'Please enter a valid email address');
            isValid = false;
        }
        
        if (!message) {
            showError('message-error', 'Please enter your message');
            isValid = false;
        }
        
        // If form is valid, show success message
        if (isValid) {
            const formMessage = document.getElementById('form-message');
            formMessage.textContent = 'Thank you for your message! We will get back to you soon.';
            formMessage.className = 'success';
            
            // Reset form
            contactForm.reset();
            
            // Clear message after 5 seconds
            setTimeout(() => {
                formMessage.textContent = '';
                formMessage.className = '';
            }, 5000);
        }
    });
}

function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
    }
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}