// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    html.classList.add('dark');
}

updateThemeIcon();

themeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    const currentTheme = html.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
});

function updateThemeIcon() {
    const icon = themeToggle.querySelector('svg');
    const isCurrentlyDark = html.classList.contains('dark');

    if (isCurrentlyDark) {
        // Currently dark theme - show sun icon (to switch to light)
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>';
    } else {
        // Currently light theme - show moon icon (to switch to dark)
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>';
    }
}

// Mobile menu functionality
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking on a link
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Cost calculator functionality
const calculatorForm = document.getElementById('cost-calculator');
const calculatorResult = document.getElementById('calculator-result');
const totalCostElement = document.getElementById('total-cost');

calculatorForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(calculatorForm);
    let totalCost = 0;

    // Base cost based on pages
    const pages = parseInt(formData.get('pages'));
    switch (pages) {
        case 1:
            totalCost = 50000;
            break;
        case 5:
            totalCost = 120000;
            break;
        case 10:
            totalCost = 200000;
            break;
        case 15:
            totalCost = 280000;
            break;
        case 20:
            totalCost = 350000;
            break;
    }

    // Design cost
    const design = formData.get('design');
    if (design === 'from-scratch') {
        totalCost += 50000; // Additional cost for design from scratch
    }

    // Additional features cost
    const features = formData.getAll('features');
    features.forEach(feature => {
        switch (feature) {
            case 'cms':
                totalCost += 30000;
                break;
            case 'payment':
                totalCost += 40000;
                break;
            case 'auth':
                totalCost += 25000;
                break;
            case 'api':
                totalCost += 35000;
                break;
            case 'admin':
                totalCost += 45000;
                break;
            case 'seo':
                totalCost += 20000;
                break;
        }
    });

    // Display result
    totalCostElement.textContent = totalCost.toLocaleString('ru-RU') + ' ₽';
    calculatorResult.classList.remove('hidden');
    calculatorResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Portfolio modal functionality
const portfolioItems = document.querySelectorAll('.portfolio-item');
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modal-image');
const closeModal = document.getElementById('close-modal');

portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        modalImage.src = img.src;
        modalImage.alt = img.alt;
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    });
});

closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
});

// Scroll to top functionality
const scrollToTopButton = document.getElementById('scroll-to-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopButton.classList.add('show');
    } else {
        scrollToTopButton.classList.remove('show');
    }
});

scrollToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Contact form functionality
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;

    // Show loading state
    submitButton.disabled = true;
    submitButton.textContent = 'Отправка...';

    try {
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message')
        };

        // Simulate form submission (replace with actual API call)
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Show success message
        alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');

        // Reset form
        contactForm.reset();

    } catch (error) {
        alert('Произошла ошибка при отправке сообщения. Попробуйте еще раз.');
    } finally {
        // Reset button state
        submitButton.disabled = false;
        submitButton.textContent = originalText;
    }
});

// Smooth scrolling for navigation links
const navLinks = document.querySelectorAll('nav a[href^="#"]');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe sections for animations
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    observer.observe(section);
});

// Initialize animations for elements already in viewport
window.addEventListener('load', () => {
    const elements = document.querySelectorAll('section');
    elements.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            element.classList.add('fade-in-up');
        }
    });
});