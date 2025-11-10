document.addEventListener('DOMContentLoaded', function() {
// Improved mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    
    // Toggle mobile menu
    mobileMenuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking links
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.mobile-menu') && !e.target.closest('.mobile-menu-btn')) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});
    
    // Menu Tabs Functionality
    const tabs = document.querySelectorAll('.tab');
    const dishesAreas = document.querySelectorAll('.dishes-area');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Get the tab data
            const tabId = this.getAttribute('data-tab');
            
            // Hide all dishes areas
            dishesAreas.forEach(area => {
                area.classList.remove('active');
            });
            
            // Show the selected dishes area
            const selectedArea = document.getElementById(tabId);
            if (selectedArea) {
                selectedArea.classList.add('active');
            }
        });
    });
    
    // Gallery Lightbox Functionality
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    let currentImageIndex = 0;
    
    // Open lightbox when gallery item is clicked
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            currentImageIndex = index;
            const imgSrc = this.querySelector('img').getAttribute('src');
            lightboxImg.setAttribute('src', imgSrc);
            lightbox.classList.add('active');
            document.body.classList.add('modal-open');
        });
    });
    
    // Close lightbox
    lightboxClose.addEventListener('click', function() {
        lightbox.classList.remove('active');
        document.body.classList.remove('modal-open');
    });
    
    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.classList.remove('modal-open');
        }
    });
    
    // Navigate lightbox images
    lightboxPrev.addEventListener('click', function(e) {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
        const imgSrc = galleryItems[currentImageIndex].querySelector('img').getAttribute('src');
        lightboxImg.setAttribute('src', imgSrc);
    });
    
    lightboxNext.addEventListener('click', function(e) {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
        const imgSrc = galleryItems[currentImageIndex].querySelector('img').getAttribute('src');
        lightboxImg.setAttribute('src', imgSrc);
    });
    
    // Load More Gallery Items
    const loadMoreBtn = document.getElementById('load-more');
    let currentItems = 8;
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            const galleryItems = document.querySelectorAll('.gallery-item');
            for (let i = currentItems; i < currentItems + 4; i++) {
                if (galleryItems[i]) {
                    galleryItems[i].style.display = 'block';
                }
            }
            currentItems += 4;
            
            // Hide button if all items are visible
            if (currentItems >= galleryItems.length) {
                loadMoreBtn.style.display = 'none';
            }
        });
    }
    
    // Initially hide some gallery items
    const allGalleryItems = document.querySelectorAll('.gallery-item');
    for (let i = 8; i < allGalleryItems.length; i++) {
        allGalleryItems[i].style.display = 'none';
    }
    
    // Order Modal Functionality - FIXED SCROLLING ISSUE
    const orderButtons = document.querySelectorAll('.booking');
    const orderModal = document.getElementById('order-modal');
    const orderDetails = document.getElementById('order-details');
    const orderForm = document.getElementById('order-form');
    const closeModal = document.querySelector('.close');
    
    orderButtons.forEach(button => {
        button.addEventListener('click', function() {
            const dish = this.closest('.dish');
            const dishName = dish.querySelector('h3').textContent;
            const dishPrice = dish.querySelector('.price').textContent;
            
            // Populate order details
            orderDetails.innerHTML = `
                <h3>${dishName}</h3>
                <p>Price: ${dishPrice}</p>
            `;
            
            // Show the modal - FIX: Use class instead of inline style
            orderModal.style.display = 'block';
            document.body.classList.add('modal-open');
        });
    });
    
    // Close modal when clicking X
    closeModal.addEventListener('click', function() {
        orderModal.style.display = 'none';
        document.body.classList.remove('modal-open');
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === orderModal) {
            orderModal.style.display = 'none';
            document.body.classList.remove('modal-open');
        }
    });
    
    // Order Form Submission
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const phone = formData.get('phone');
        
        // In a real application, you would send this data to a server
        // For demo purposes, we'll just show a confirmation
        
        // Close order modal
        orderModal.style.display = 'none';
        document.body.classList.remove('modal-open');
        
        // Show confirmation
        showConfirmation(`Thank you, ${name}! Your order has been placed. We will contact you at ${phone} for confirmation.`);
        
        // Reset form
        this.reset();
    });
    
    // Reservation Form Submission
    const bookingForm = document.getElementById('booking-form');
    
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const date = formData.get('date');
        const time = formData.get('time');
        const guests = formData.get('guests');
        
        // In a real application, you would send this data to a server
        // For demo purposes, we'll just show a confirmation
        
        // Show confirmation
        showConfirmation(`Thank you, ${name}! Your table for ${guests} has been reserved for ${date} at ${time}.`);
        
        // Reset form
        this.reset();
    });
    
    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        
        // In a real application, you would send this data to a server
        // For demo purposes, we'll just show a confirmation
        
        // Show confirmation
        showConfirmation(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`);
        
        // Reset form
        this.reset();
    });
    
    // Confirmation Modal Functionality
    const confirmationModal = document.getElementById('confirmation-modal');
    const confirmationMessage = document.getElementById('confirmation-message');
    const closeConfirmation = document.getElementById('close-confirmation');
    
    function showConfirmation(message) {
        confirmationMessage.textContent = message;
        confirmationModal.style.display = 'block';
        document.body.classList.add('modal-open');
    }
    
    closeConfirmation.addEventListener('click', function() {
        confirmationModal.style.display = 'none';
        document.body.classList.remove('modal-open');
    });
    
    // Navigation to Reservation Section
    const navBookBtn = document.getElementById('nav-book-btn');
    const reserveNowBtn = document.querySelector('.reserve-now-btn');
    const viewMenuBtn = document.querySelector('.view-menu-btn');
    
    if (navBookBtn) {
        navBookBtn.addEventListener('click', function() {
            document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    if (reserveNowBtn) {
        reserveNowBtn.addEventListener('click', function() {
            document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    if (viewMenuBtn) {
        viewMenuBtn.addEventListener('click', function() {
            document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                mobileMenu.classList.remove('active');
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('nav.top');
        if (window.scrollY > 50) {
            nav.style.padding = '10px 60px';
            nav.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        } else {
            nav.style.padding = '18px 60px';
            nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });
    
    // Animation on scroll
    function animateOnScroll() {
        const elements = document.querySelectorAll('.dish, .About, .text1, .reservation-form, .contact-info, .gallery-item');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Set initial state for animated elements
    document.querySelectorAll('.dish, .About, .text1, .reservation-form, .contact-info, .gallery-item').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Run on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Set minimum date for reservation to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').setAttribute('min', today);
});

// Add this to your existing JavaScript

// Improved mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu improvements
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    
    // Toggle mobile menu
    mobileMenuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking links
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.mobile-menu') && !e.target.closest('.mobile-menu-btn')) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Prevent body scroll when mobile menu is open
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'class') {
                document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
            }
        });
    });
    
    observer.observe(mobileMenu, {
        attributes: true,
        attributeFilter: ['class']
    });
    
    // Improved touch handling for lightbox
    let touchStartX = 0;
    let touchEndX = 0;
    
    lightbox.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    lightbox.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe left - next image
            currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
            updateLightboxImage();
        }
        
        if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe right - previous image
            currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
            updateLightboxImage();
        }
    }
    
    function updateLightboxImage() {
        const imgSrc = galleryItems[currentImageIndex].querySelector('img').getAttribute('src');
        lightboxImg.setAttribute('src', imgSrc);
    }
});