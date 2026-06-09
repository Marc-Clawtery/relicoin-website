// RELIcoin Website Scripts
// Mobile-first, smooth interactions

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger to X
            const spans = navToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.section-header, .feature, .step, .testimonial, .faq-item');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in', 'visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
        el.classList.add('fade-in');
        revealObserver.observe(el);
    });
    
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add parallax effect to clouds
    const clouds = document.querySelectorAll('.cloud');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        
        clouds.forEach((cloud, index) => {
            const speed = 0.5 + (index * 0.1);
            cloud.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // Token price fetch (optional - can be enabled later)
    // Uncomment when ready to show live price
    /*
    async function fetchTokenPrice() {
        try {
            const response = await fetch('https://api.dexscreener.com/latest/dex/tokens/9xYgNkcTBATfnPKYMNxhXeQStp4DewNbEBeqkvDjjupx');
            const data = await response.json();
            if (data.pairs && data.pairs[0]) {
                const price = parseFloat(data.pairs[0].priceUsd).toFixed(6);
                console.log('RELI Price:', price);
                // Update price display if element exists
                const priceElement = document.querySelector('.reli-price');
                if (priceElement) {
                    priceElement.textContent = '$' + price;
                }
            }
        } catch (error) {
            console.error('Error fetching price:', error);
        }
    }
    
    fetchTokenPrice();
    setInterval(fetchTokenPrice, 60000); // Update every minute
    */
});

// Utility: Debounce function for performance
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