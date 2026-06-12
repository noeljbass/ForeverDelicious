// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form Handling
const orderForm = document.getElementById('orderForm');
const successModal = document.getElementById('successModal');

orderForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(orderForm);
    const orderData = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        product: formData.get('product'),
        pickup: formData.get('pickup'),
        notes: formData.get('notes'),
        timestamp: new Date().toLocaleString()
    };

    // Save to localStorage (simulating order storage)
    let orders = JSON.parse(localStorage.getItem('aliceOrders') || '[]');
    orders.push(orderData);
    localStorage.setItem('aliceOrders', JSON.stringify(orders));

    // Show success modal
    successModal.classList.remove('hidden');

    // Reset form
    orderForm.reset();

    // Log order (in a real app, this would send to a server)
    console.log('New Order:', orderData);
});

// Close Modal Function
function closeModal() {
    successModal.classList.add('hidden');
}

// Close modal when clicking outside
successModal.addEventListener('click', function (e) {
    if (e.target === successModal) {
        closeModal();
    }
});

// Navbar Scroll Effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        nav.classList.add('shadow-md');
    } else {
        nav.classList.remove('shadow-md');
    }

    lastScroll = currentScroll;
});

// Add floating animation to elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe product cards and sections
document.querySelectorAll('.group, #about img, #order form').forEach((el) => {
    observer.observe(el);
});

// Input validation enhancements
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', function (e) {
    // Simple phone formatting (US format)
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 6) {
        value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
    } else if (value.length >= 3) {
        value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
    }
    e.target.value = value;
});