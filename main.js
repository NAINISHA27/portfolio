document.getElementById('year').textContent = new Date().getFullYear();

// Theme Toggle Functionality
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

// Theme toggle event listener
themeToggle.addEventListener('click', () => {
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
  if (theme === 'dark') {
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
  } else {
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
  }
}

// Smooth scroll for navigation links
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

// Add scroll animation for sections
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});

// EmailJS form handling
(function() {
  // Initialize EmailJS with your public key
  emailjs.init("TyTG7h_O7EFrK8jDe"); // Your EmailJS public key
  console.log('EmailJS initialized successfully');
})();


const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent default form submission

  // Show loading state
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  // Send email using EmailJS
  emailjs.sendForm('service_op5z0uk', 'template_bhf248h', this) // Your EmailJS template ID
    .then(function() {
      // Show success message
      formMessage.style.display = 'block';
      formMessage.style.color = 'green';
      formMessage.textContent = 'Message sent successfully!';

      // Clear form
      form.reset();

      // Reset button
      submitBtn.textContent = 'Send Message';
      submitBtn.disabled = false;

      // Hide message after 5 seconds
      setTimeout(() => {
        formMessage.style.display = 'none';
      }, 5000);
    }, function(error) {
      console.log('FAILED...', error);
      console.log('Error details:', error.text || error.message);

      // Show error message with more details
      formMessage.style.display = 'block';
      formMessage.style.color = 'red';

      if (error.text && error.text.includes('Invalid service')) {
        formMessage.textContent = 'Email service configuration error. Please check your EmailJS setup.';
      } else if (error.text && error.text.includes('Template not found')) {
        formMessage.textContent = 'Email template not found. Please verify your template ID.';
      } else if (error.text && error.text.includes('Rate limit')) {
        formMessage.textContent = 'Too many requests. Please try again later.';
      } else {
        formMessage.textContent = 'Failed to send message. Please try again or contact directly.';
      }

      // Reset button
      submitBtn.textContent = 'Send Message';
      submitBtn.disabled = false;

      // Hide message after 8 seconds for error messages
      setTimeout(() => {
        formMessage.style.display = 'none';
      }, 8000);
    });
});


