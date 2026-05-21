// Global Variables
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

// Initialize App
document.addEventListener('DOMContentLoaded', function () {
    initializeNavigation();
    initializeVirtualTours();
    initializeTransportation();
    initializeCulturalCalendar();
    initializeBooking();
    initializeGallery();
    initializeModals();
    initializeAnimations();
    initializeSignIn();
    initializeDarkMode();
    console.log('Monastery360 interactivity initialized');
});

// Navigation Functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    if (navLinks.length && hamburger && navMenu) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Virtual Tours
function initializeVirtualTours() {
    const tourButtons = document.querySelectorAll('.tour-btn');

    if (!tourButtons.length) {
        return;
    }

    tourButtons.forEach(button => {
        button.addEventListener('click', () => {
            let tour = button.dataset.tour;

            if (!tour) {
                tour = button.closest('.tour-card')?.querySelector('h3')?.innerText || 'Monastery';
            }

            openTourModal(tour);
        });
    });
}

// Transportation
function initializeTransportation() {
    console.log('Transportation initialized');
}

// Cultural Calendar
function initializeCulturalCalendar() {
    console.log('Calendar initialized');
}

// Booking
function initializeBooking() {
    const bookingForm = document.getElementById('booking-form');

    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Booking submitted successfully!');
        });
    }
}

// Gallery
function initializeGallery() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (!filterButtons.length || !galleryItems.length) {
        return;
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.filter;

            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Modals
function initializeModals() {
    const closeButtons = document.querySelectorAll(
        '.modal .close, .signin-close, .air-close, .snt-close, .cab-close'
    );

    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal, .signin-modal, .air-modal, .snt-modal, .cab-modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });

    console.log('Modals initialized');
}

// Animations
function initializeAnimations() {
    console.log('Animations initialized');
}

// Sign In
function initializeSignIn() {
    console.log('Sign in initialized');
}

// Dark Mode
function initializeDarkMode() {
    const themeToggle = document.getElementById('theme-toggle');

    if (!themeToggle) {
        return;
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });

    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

// Open Tour Modal
function openTourModal(tour) {
    const modal = document.getElementById('tour-modal');

    if (!modal) {
        console.warn('Tour modal not found');
        return;
    }

    modal.style.display = 'flex';

    const title = document.getElementById('tour-title');

    if (title) {
        title.innerText = `${tour} Virtual Tour`;
    }
}

// Open Sign In Modal
function openSignInModal() {
    const modal = document.getElementById('signin-modal');

    if (modal) {
        modal.style.display = 'flex';
    } else {
        console.warn('Sign in modal not found');
    }
}

// Open Transportation Modals
function openAirModal() {
    toggleModal('air-modal');
}

function openSNTModal() {
    toggleModal('snt-modal');
}

function openCabModal() {
    toggleModal('cab-modal');
}

function toggleModal(modalId) {
    const modal = document.getElementById(modalId);

    if (modal) {
        modal.style.display = 'flex';
    } else {
        console.warn(`Modal '${modalId}' not found`);
    }
}

// Close Modal by clicking outside
window.addEventListener('click', function (e) {
    const modals = document.querySelectorAll('.modal, .signin-modal, .air-modal, .snt-modal, .cab-modal');

    modals.forEach(modal => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});