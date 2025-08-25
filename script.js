// FAQ Accordion Functionality
function toggleFAQ(index) {
    const answer = document.getElementById(`answer-${index}`);
    const icon = document.getElementById(`icon-${index}`);
    
    // Toggle the current FAQ item
    if (answer.classList.contains('active')) {
        answer.classList.remove('active');
        icon.textContent = '▼';
        icon.style.transform = 'rotate(0deg)';
    } else {
        // Close all other FAQ items first
        const allAnswers = document.querySelectorAll('.faq-answer');
        const allIcons = document.querySelectorAll('.faq-icon');
        
        allAnswers.forEach((item, i) => {
            if (i !== index) {
                item.classList.remove('active');
                allIcons[i].textContent = '▼';
                allIcons[i].style.transform = 'rotate(0deg)';
            }
        });
        
        // Open the clicked FAQ item
        answer.classList.add('active');
        icon.textContent = '▲';
        icon.style.transform = 'rotate(180deg)';
    }
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling behavior
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add click event to CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Add your inscription logic here
            alert('Redirecionando para página de inscrição...');
            // window.location.href = 'https://your-registration-page.com';
        });
    }
    
    // Add click events to support link
    const supportLink = document.querySelector('.faq-cta-link');
    if (supportLink) {
        supportLink.addEventListener('click', function(e) {
            e.preventDefault();
            // Add your support contact logic here
            alert('Redirecionando para suporte...');
            // window.location.href = 'mailto:suporte@example.com';
        });
    }
});

// Add fade-in animation on scroll
function fadeInOnScroll() {
    const elements = document.querySelectorAll('.bonus-section, .faq-section, .footer');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    // Set initial state for animations
    const animatedElements = document.querySelectorAll('.bonus-section, .faq-section, .footer');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Trigger animations on load
    setTimeout(fadeInOnScroll, 100);
});

// Add scroll event listener for animations
window.addEventListener('scroll', fadeInOnScroll);

// Add loading animation for video
document.addEventListener('DOMContentLoaded', function() {
    const videoWrapper = document.querySelector('.video-wrapper');
    const iframe = videoWrapper.querySelector('iframe');
    
    // Add loading state
    videoWrapper.style.backgroundColor = 'hsl(0, 0%, 15%)';
    
    iframe.addEventListener('load', function() {
      });  videoWrapper.style.backgroundColor = 'transparent';
    });