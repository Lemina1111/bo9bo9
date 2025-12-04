// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Skip if href is just "#"
        if (this.getAttribute('href') === '#') return;

        e.preventDefault();
        const targetElement = document.querySelector(this.getAttribute('href'));
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Header scroll effect
const header = document.querySelector('.main-header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Product card hover effect
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Track WhatsApp clicks
document.querySelectorAll('.add-to-cart').forEach(link => {
    link.addEventListener('click', function() {
        // You can add analytics tracking here if needed
        console.log('WhatsApp inquiry initiated');
    });
});

// Intersection Observer for animation triggers
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .feature').forEach(element => {
    observer.observe(element);
});

// Mobile menu toggle (to be implemented)
// const mobileMenuButton = document.querySelector('.mobile-menu-button');
// const navLinks = document.querySelector('.nav-links');

// mobileMenuButton.addEventListener('click', () => {
//     navLinks.classList.toggle('active');
// });

// Product filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const products = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        products.forEach(product => {
            if (filterValue === 'all' || product.getAttribute('data-category') === filterValue) {
                product.style.display = 'block';
                product.style.animation = 'fadeIn 0.5s ease';
            } else {
                product.style.display = 'none';
            }
        });
    });
});

// Quick view functionality
const quickViewModal = document.getElementById('quickViewModal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalWhatsapp = document.getElementById('modalWhatsapp');

document.querySelectorAll('.quick-view').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const productCard = this.closest('.product-card');
        
        // Get product details
        const image = productCard.querySelector('.product-image img').src;
        const title = productCard.querySelector('h4').textContent;
        const price = productCard.querySelector('.price').textContent;
        
        // Update modal content
        modalImage.src = image;
        modalImage.alt = title;
        modalTitle.textContent = title;
        modalPrice.textContent = price;
        modalWhatsapp.href = `https://wa.me/22231137990?text=مرحباً، أود الاستفسار عن ${title}`;
        
        // Show modal
        quickViewModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Close modal
modalClose.addEventListener('click', () => {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Close modal when clicking outside
quickViewModal.addEventListener('click', (e) => {
    if (e.target === quickViewModal) {
        modalClose.click();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && quickViewModal.classList.contains('active')) {
        modalClose.click();
    }
});

// Search Functionality
const searchIcon = document.querySelector('.nav-icons .fa-search').parentElement;
const searchOverlay = document.getElementById('searchOverlay');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

// Open search overlay
searchIcon.addEventListener('click', (e) => {
    e.preventDefault();
    searchOverlay.classList.add('active');
    searchInput.focus();
    document.body.style.overflow = 'hidden'; // Prevent scrolling
});

// Close search overlay
searchClose.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
    document.body.style.overflow = ''; // Enable scrolling
});

// Close search on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
        searchClose.click();
    }
});

// Search input handling
searchInput.addEventListener('input', debounce(() => {
    const searchTerm = searchInput.value.trim();
    if (searchTerm.length > 2) {
        // Simulate search results (replace with actual search logic)
        const products = document.querySelectorAll('.product-card');
        const results = Array.from(products).filter(product => 
            product.querySelector('h4').textContent
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );
        
        displaySearchResults(results);
    } else {
        searchResults.innerHTML = '';
    }
}, 300));

// Debounce function to prevent too many searches
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Display search results
function displaySearchResults(results) {
    searchResults.innerHTML = '';
    if (results.length === 0) {
        searchResults.innerHTML = '<p class="no-results">لا توجد نتائج</p>';
        return;
    }
    
    results.forEach(product => {
        const clone = product.cloneNode(true);
        clone.classList.add('search-result-item');
        searchResults.appendChild(clone);
    });
}

// Cart Badge Animation
const cartIcon = document.querySelector('.nav-icons .fa-shopping-cart').parentElement;
const cartBadge = document.querySelector('.cart-badge');

function animateCartBadge() {
    cartBadge.classList.add('animate');
    setTimeout(() => cartBadge.classList.remove('animate'), 300);
}

// Add click handlers for cart and account icons
cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    animateCartBadge();
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Add this to your existing add-to-cart click handlers
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        animateCartBadge();
    });
});

// Cart Functionality
let cart = [];

// Cart overlay elements
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');

// Open cart overlay
cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close cart overlay
cartClose.addEventListener('click', () => {
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
});

// Add to cart functionality
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const productCard = this.closest('.product-card');
        const product = {
            id: Date.now(), // Unique ID for each item
            name: productCard.querySelector('h4').textContent,
            price: productCard.querySelector('.price').textContent,
            image: productCard.querySelector('.product-image img').src
        };
        
        addToCart(product);
        animateCartBadge();
    });
});

// Add to cart function
function addToCart(product) {
    cart.push(product);
    updateCartBadge();
    updateCartDisplay();
    showAddedToCartNotification(product.name);
}

// Update cart badge
function updateCartBadge() {
    cartBadge.textContent = cart.length;
}

// Update cart display
function updateCartDisplay() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>سلة التسوق فارغة</p>
            </div>
        `;
        cartTotal.textContent = '0 MRU';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">${item.price}</p>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    // Update total
    const total = cart.reduce((sum, item) => {
        const price = parseInt(item.price.split(' ')[0]);
        return sum + price;
    }, 0);
    cartTotal.textContent = `${total} MRU`;
}

// Remove from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartBadge();
    updateCartDisplay();
}

// Show added to cart notification
function showAddedToCartNotification(productName) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <p>تمت إضافة ${productName} إلى السلة</p>
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add notification styles
const style = document.createElement('style');
style.textContent = `
    .cart-notification {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 1rem;
        animation: slideIn 0.3s ease;
        z-index: 3000;
    }

    @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
`;
document.head.appendChild(style);

// Profile icon click handler
const profileIcon = document.querySelector('.nav-icons .fa-user').parentElement;
profileIcon.addEventListener('click', (e) => {
    // Only prevent default if it's not the profile page link
    if (!profileIcon.classList.contains('current')) {
        return; // Allow normal navigation to profile.html
    }
    e.preventDefault();
}); 