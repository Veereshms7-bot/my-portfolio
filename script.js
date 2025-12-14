// ==================== NAVBAR FUNCTIONALITY ====================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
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

// Close mobile menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ==================== TYPING EFFECT ====================
const typingText = document.getElementById('typingText');
const roles = [
    'Java Backend Developer',
    'React Frontend Developer',
    'REST API & MySQL Developer',
    'Full Stack Developer'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }
    
    // When word is complete
    if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // Pause before starting new word
    }
    
    setTimeout(typeEffect, typingSpeed);
}

// Start typing effect
typeEffect();

// ==================== CIRCULAR PROGRESS BARS ====================
function animateCircularProgress() {
    const progressCircles = document.querySelectorAll('.progress-ring-circle-fill');
    
    progressCircles.forEach(circle => {
        const percent = circle.getAttribute('data-percent');
        const radius = circle.r.baseVal.value;
        const circumference = 2 * Math.PI * radius;
        
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = circumference;
        
        // Animate when in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const offset = circumference - (percent / 100) * circumference;
                    circle.style.strokeDashoffset = offset;
                    observer.unobserve(circle);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(circle);
    });
}

// Initialize circular progress
animateCircularProgress();

// ==================== SCROLL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe skill items
const skillItems = document.querySelectorAll('.skill-item');
skillItems.forEach(item => {
    observer.observe(item);
});

// Observe timeline items
const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach(item => {
    observer.observe(item);
});

// Observe achievement cards
const achievementCards = document.querySelectorAll('.achievement-card');
achievementCards.forEach(card => {
    observer.observe(card);
});

// ==================== CONTACT FORM VALIDATION ====================
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successPopup = document.getElementById('successPopup');
const closePopup = document.getElementById('closePopup');

// Validation functions
function validateName(name) {
    return name.trim().length >= 2;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

// Show error
function showError(input, message) {
    const formGroup = input.parentElement;
    formGroup.classList.add('error');
    const errorMessage = formGroup.querySelector('.error-message');
    errorMessage.textContent = message;
}

// Clear error
function clearError(input) {
    const formGroup = input.parentElement;
    formGroup.classList.remove('error');
}

// Input event listeners
nameInput.addEventListener('input', () => {
    if (nameInput.value.trim().length > 0) {
        clearError(nameInput);
    }
});

emailInput.addEventListener('input', () => {
    if (emailInput.value.trim().length > 0) {
        clearError(emailInput);
    }
});

messageInput.addEventListener('input', () => {
    if (messageInput.value.trim().length > 0) {
        clearError(messageInput);
    }
});

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Validate name
    if (!validateName(nameInput.value)) {
        showError(nameInput, 'Please enter a valid name (at least 2 characters)');
        isValid = false;
    } else {
        clearError(nameInput);
    }
    
    // Validate email
    if (!validateEmail(emailInput.value)) {
        showError(emailInput, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError(emailInput);
    }
    
    // Validate message
    if (!validateMessage(messageInput.value)) {
        showError(messageInput, 'Please enter a message (at least 10 characters)');
        isValid = false;
    } else {
        clearError(messageInput);
    }
    
    // If all valid, show success popup
    if (isValid) {
        successPopup.classList.add('show');
        contactForm.reset();
    }
});

// Close success popup
closePopup.addEventListener('click', () => {
    successPopup.classList.remove('show');
});

// Close popup on outside click
successPopup.addEventListener('click', (e) => {
    if (e.target === successPopup) {
        successPopup.classList.remove('show');
    }
});

// ==================== SMOOTH SCROLL FOR SAFARI ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ==================== LOADING ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
// Observe education cards
const educationCards = document.querySelectorAll('.education-card');
educationCards.forEach(card => {
    observer.observe(card);
});

// Observe certification cards
const certificationCards = document.querySelectorAll('.certification-card');
certificationCards.forEach(card => {
    observer.observe(card);
});

// Observe resume preview
const resumePreview = document.querySelector('.resume-preview');
if (resumePreview) {
    observer.observe(resumePreview);
}

// Observe resume actions
const resumeActions = document.querySelector('.resume-actions');
if (resumeActions) {
    observer.observe(resumeActions);
}




 document.addEventListener("DOMContentLoaded", function () {

  // ✅ CORRECT initialization for @emailjs/browser
  emailjs.init({
    publicKey: "lPx_5jiXOtZAGuiqI"
  });

  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.send(
      "service_ds9or8h",
      "template_dqtzb8j",
      {
        from_name: form.from_name.value,
        from_email: form.from_email.value,
        message: form.message.value
      }
    ).then(
      function () {
        console.log("Message sent successfully");
        form.reset();
      },
      function (error) {
        console.error("EmailJS Error:", error);
      }
    );
  });

});
