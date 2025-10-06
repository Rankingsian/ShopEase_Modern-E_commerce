// ShopEase E-commerce JavaScript

// Initialize Alpine.js components
document.addEventListener('alpine:init', () => {
    // Countdown timer component
    Alpine.data('countdown', () => ({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        
        init() {
            this.updateCountdown();
            setInterval(() => {
                this.updateCountdown();
            }, 1000);
        },
        
        updateCountdown() {
            const now = new Date();
            const endOfDay = new Date();
            endOfDay.setHours(23, 59, 59, 999);
            
            const diff = endOfDay - now;
            
            this.days = Math.floor(diff / (1000 * 60 * 60 * 24));
            this.hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            this.minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            this.seconds = Math.floor((diff % (1000 * 60)) / 1000);
            
            // Pad with zeros
            this.hours = String(this.hours).padStart(2, '0');
            this.minutes = String(this.minutes).padStart(2, '0');
            this.seconds = String(this.seconds).padStart(2, '0');
        }
    }));

    // Cart management
    Alpine.store('cart', {
        items: [],
        
        get count() {
            return this.items.reduce((sum, item) => sum + item.quantity, 0);
        },
        
        get total() {
            return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        },
        
        addItem(product) {
            const existingItem = this.items.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                this.items.push({
                    ...product,
                    quantity: 1
                });
            }
            
            this.saveToLocalStorage();
            this.showNotification('Product added to cart!', 'success');
        },
        
        removeItem(productId) {
            this.items = this.items.filter(item => item.id !== productId);
            this.saveToLocalStorage();
            this.showNotification('Product removed from cart', 'info');
        },
        
        updateQuantity(productId, quantity) {
            const item = this.items.find(item => item.id === productId);
            if (item) {
                item.quantity = Math.max(1, quantity);
                this.saveToLocalStorage();
            }
        },
        
        clearCart() {
            this.items = [];
            this.saveToLocalStorage();
        },
        
        saveToLocalStorage() {
            localStorage.setItem('cart', JSON.stringify(this.items));
        },
        
        loadFromLocalStorage() {
            const saved = localStorage.getItem('cart');
            if (saved) {
                this.items = JSON.parse(saved);
            }
        },
        
        showNotification(message, type = 'info') {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = `fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg transform transition-all duration-300 ${
                type === 'success' ? 'bg-green-500' : 
                type === 'error' ? 'bg-red-500' : 
                'bg-blue-500'
            } text-white`;
            notification.textContent = message;
            
            document.body.appendChild(notification);
            
            // Animate in
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 10);
            
            // Remove after 3 seconds
            setTimeout(() => {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }
    });

    // Wishlist management
    Alpine.store('wishlist', {
        items: [],
        
        get count() {
            return this.items.length;
        },
        
        addItem(product) {
            if (!this.items.find(item => item.id === product.id)) {
                this.items.push(product);
                this.saveToLocalStorage();
                Alpine.store('cart').showNotification('Added to wishlist!', 'success');
            }
        },
        
        removeItem(productId) {
            this.items = this.items.filter(item => item.id !== productId);
            this.saveToLocalStorage();
        },
        
        isInWishlist(productId) {
            return this.items.some(item => item.id === productId);
        },
        
        saveToLocalStorage() {
            localStorage.setItem('wishlist', JSON.stringify(this.items));
        },
        
        loadFromLocalStorage() {
            const saved = localStorage.getItem('wishlist');
            if (saved) {
                this.items = JSON.parse(saved);
            }
        }
    });

    // Search functionality
    Alpine.data('search', () => ({
        query: '',
        results: [],
        isOpen: false,
        isLoading: false,
        
        async performSearch() {
            if (this.query.length < 2) {
                this.results = [];
                this.isOpen = false;
                return;
            }
            
            this.isLoading = true;
            this.isOpen = true;
            
            // Simulate API call
            setTimeout(() => {
                // In a real app, this would be an API call
                this.results = [
                    { id: 1, name: 'Wireless Headphones', price: 99.99, image: '/static/images/product1.jpg' },
                    { id: 2, name: 'Smart Watch', price: 199.99, image: '/static/images/product2.jpg' }
                ].filter(item => item.name.toLowerCase().includes(this.query.toLowerCase()));
                
                this.isLoading = false;
            }, 500);
        }
    }));
});

// Load cart and wishlist from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    Alpine.store('cart').loadFromLocalStorage();
    Alpine.store('wishlist').loadFromLocalStorage();
});

// Image lazy loading
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// Smooth scroll to top button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'fixed bottom-8 right-8 bg-indigo-600 text-white w-12 h-12 rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-300 z-50 hidden';
scrollToTopBtn.onclick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.remove('hidden');
    } else {
        scrollToTopBtn.classList.add('hidden');
    }
});

// Form validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;
    
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('border-red-500');
            
            // Remove error class on input
            input.addEventListener('input', () => {
                input.classList.remove('border-red-500');
            }, { once: true });
        }
    });
    
    return isValid;
}

// Price formatting
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

// Date formatting
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// Debounce function for search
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

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        Alpine.store('cart').showNotification('Copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Share functionality
function shareProduct(title, url) {
    if (navigator.share) {
        navigator.share({
            title: title,
            url: url
        }).catch(err => console.error('Error sharing:', err));
    } else {
        copyToClipboard(url);
    }
}

// Image zoom functionality
function initImageZoom() {
    const zoomContainers = document.querySelectorAll('.image-zoom-container');
    
    zoomContainers.forEach(container => {
        const img = container.querySelector('img');
        
        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            img.style.transformOrigin = `${x}% ${y}%`;
            img.style.transform = 'scale(2)';
        });
        
        container.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
        });
    });
}

// Initialize image zoom on page load
document.addEventListener('DOMContentLoaded', initImageZoom);

// Product quick view
function showQuickView(productId) {
    // In a real app, this would fetch product data and show in a modal
    console.log('Quick view for product:', productId);
}

// Newsletter subscription
async function subscribeNewsletter(email) {
    try {
        const response = await fetch('/api/newsletter/subscribe', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email })
        });
        
        if (response.ok) {
            Alpine.store('cart').showNotification('Successfully subscribed to newsletter!', 'success');
            return true;
        } else {
            Alpine.store('cart').showNotification('Subscription failed. Please try again.', 'error');
            return false;
        }
    } catch (error) {
        console.error('Newsletter subscription error:', error);
        Alpine.store('cart').showNotification('An error occurred. Please try again.', 'error');
        return false;
    }
}

// Compare products
const compareList = {
    items: [],
    maxItems: 4,
    
    add(product) {
        if (this.items.length >= this.maxItems) {
            Alpine.store('cart').showNotification(`You can only compare up to ${this.maxItems} products`, 'error');
            return;
        }
        
        if (!this.items.find(item => item.id === product.id)) {
            this.items.push(product);
            this.save();
            Alpine.store('cart').showNotification('Added to compare list', 'success');
        }
    },
    
    remove(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
    },
    
    clear() {
        this.items = [];
        this.save();
    },
    
    save() {
        localStorage.setItem('compareList', JSON.stringify(this.items));
    },
    
    load() {
        const saved = localStorage.getItem('compareList');
        if (saved) {
            this.items = JSON.parse(saved);
        }
    }
};

// Load compare list on page load
document.addEventListener('DOMContentLoaded', () => {
    compareList.load();
});

// Product rating
function submitRating(productId, rating, review) {
    // In a real app, this would submit to the backend
    console.log('Rating submitted:', { productId, rating, review });
    Alpine.store('cart').showNotification('Thank you for your review!', 'success');
}

// Filter products
function filterProducts(filters) {
    // In a real app, this would filter products based on criteria
    console.log('Filtering products:', filters);
}

// Sort products
function sortProducts(sortBy) {
    // In a real app, this would sort products
    console.log('Sorting products by:', sortBy);
}

// Track page views (for analytics)
function trackPageView(page) {
    // In a real app, this would send to analytics service
    console.log('Page view:', page);
}

// Track events (for analytics)
function trackEvent(category, action, label) {
    // In a real app, this would send to analytics service
    console.log('Event tracked:', { category, action, label });
}

// Initialize tooltips
function initTooltips() {
    const tooltipTriggers = document.querySelectorAll('[data-tooltip]');
    
    tooltipTriggers.forEach(trigger => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip hidden';
        tooltip.textContent = trigger.dataset.tooltip;
        document.body.appendChild(tooltip);
        
        trigger.addEventListener('mouseenter', () => {
            const rect = trigger.getBoundingClientRect();
            tooltip.style.top = `${rect.top - tooltip.offsetHeight - 5}px`;
            tooltip.style.left = `${rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2)}px`;
            tooltip.classList.remove('hidden');
        });
        
        trigger.addEventListener('mouseleave', () => {
            tooltip.classList.add('hidden');
        });
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initTooltips();
    trackPageView(window.location.pathname);
});

// Handle AJAX form submissions
async function submitForm(formId, endpoint) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            return await response.json();
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        console.error('Form submission error:', error);
        throw error;
    }
}

// Export functions for use in templates
window.ShopEase = {
    formatPrice,
    formatDate,
    debounce,
    copyToClipboard,
    shareProduct,
    showQuickView,
    subscribeNewsletter,
    compareList,
    submitRating,
    filterProducts,
    sortProducts,
    trackEvent,
    submitForm,
    validateForm
};

console.log('ShopEase JavaScript loaded successfully!');
