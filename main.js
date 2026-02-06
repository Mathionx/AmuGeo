// Main JavaScript for Geography Exam Prep Homepage
document.addEventListener('DOMContentLoaded', function() {
  console.log("🌍 Geography Exam Prep loaded successfully!");
  
  // Initialize the page
  initializePage();
  
  // Add event listeners
  setupEventListeners();
  
  // Animate elements on scroll
  setupScrollAnimations();
});

// Initialize page elements
function initializePage() {
  console.log("Initializing Geography Exam Prep...");
  
  // Add animation classes to elements
  animateYearCards();
  
  // Set current year in footer (optional)
  setCurrentYear();
  
  // Add floating effect to compass
  createFloatingEffect();
}

// Setup event listeners
function setupEventListeners() {
  // Year card hover effects
  const yearCards = document.querySelectorAll('.year-card');
  yearCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.zIndex = '1';
    });
    
    // Add click animation
    card.addEventListener('click', function(e) {
      // Add ripple effect
      createRippleEffect(e, this);
      
      // Add loading animation
      const badge = this.querySelector('.year-badge');
      badge.style.transform = 'scale(0.9)';
      setTimeout(() => {
        badge.style.transform = 'scale(1)';
      }, 200);
    });
  });
  
  // Feature item interactions
  const featureItems = document.querySelectorAll('.feature-item');
  featureItems.forEach(item => {
    item.addEventListener('click', function() {
      this.style.transform = 'translateX(0) scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'translateX(0) scale(1)';
      }, 150);
    });
  });
  
  // Footer link interactions
  const footerLinks = document.querySelectorAll('.footer-links a');
  footerLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      alert('This feature is coming soon! 🗺️');
    });
  });
}

// Animate year cards on load
function animateYearCards() {
  const yearCards = document.querySelectorAll('.year-card');
  yearCards.forEach((card, index) => {
    // Set initial state
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    
    // Animate in with delay
    setTimeout(() => {
      card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 100 * (index + 1));
  });
}

// Create ripple effect on click
function createRippleEffect(event, element) {
  const ripple = document.createElement('span');
  const rect = element.getBoundingClientRect();
  
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;
  
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = x + 'px';
  ripple.style.top = y + 'px';
  ripple.style.position = 'absolute';
  ripple.style.borderRadius = '50%';
  ripple.style.backgroundColor = 'rgba(52, 152, 219, 0.3)';
  ripple.style.transform = 'scale(0)';
  ripple.style.animation = 'ripple 0.6s linear';
  
  element.style.position = 'relative';
  element.style.overflow = 'hidden';
  element.appendChild(ripple);
  
  // Remove ripple after animation
  setTimeout(() => {
    ripple.remove();
  }, 600);
}

// Add CSS for ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Create floating animation for compass
function createFloatingEffect() {
  const compass = document.querySelector('.compass');
  if (compass) {
    setInterval(() => {
      compass.style.transform = `translateY(-50%) rotate(${Date.now() / 100}deg)`;
    }, 50);
  }
}

// Set current year in footer
function setCurrentYear() {
  const yearElements = document.querySelectorAll('.current-year');
  const currentYear = new Date().getFullYear();
  
  yearElements.forEach(element => {
    element.textContent = currentYear;
  });
}

// Setup scroll animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);
  
  // Observe elements that should animate on scroll
  const animatedElements = document.querySelectorAll('.feature-item, .tip, .map-legend');
  animatedElements.forEach(el => observer.observe(el));
}

// Add smooth scrolling to all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Add page load animation
window.addEventListener('load', function() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});

// Add geolocation feature (optional - for fun)
function getGeolocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log(`📍 Your location: ${position.coords.latitude}, ${position.coords.longitude}`);
        // Could add a fun feature like "Study Geography from [City Name]!"
      },
      (error) => {
        console.log("Location access denied or unavailable");
      }
    );
  }
}

// Uncomment to enable geolocation feature
// getGeolocation();

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
  // Number keys 1-4 to navigate to exam years
  if (e.key >= '1' && e.key <= '4') {
    const index = parseInt(e.key) - 1;
    const yearCards = document.querySelectorAll('.year-card');
    
    if (yearCards[index]) {
      yearCards[index].focus();
      yearCards[index].click();
    }
  }
  
  // Escape key to reset animations
  if (e.key === 'Escape') {
    document.querySelectorAll('.year-card').forEach(card => {
      card.style.transform = '';
    });
  }
});

// Add console greeting
console.log(`
╔══════════════════════════════════════════╗
║    🌍 GEOGRAPHY EXAM PREPARATION 🌍     ║
║                                          ║
║   Navigate your way to success!         ║
║   Ready to explore the world of         ║
║   Geography? Let's begin!               ║
║                                          ║
╚══════════════════════════════════════════╝
`);// Simple Main JavaScript for Geography Exam Prep
document.addEventListener('DOMContentLoaded', function() {
  console.log("🌍 Geography Exam Prep loaded!");
  
  // Simple hover effects for year cards
  const yearCards = document.querySelectorAll('.year-card');
  
  yearCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
    
    // Simple click animation
    card.addEventListener('click', function() {
      const badge = this.querySelector('.year-badge');
      badge.style.transform = 'scale(0.9)';
      badge.style.transition = 'transform 0.2s ease';
      
      setTimeout(() => {
        badge.style.transform = 'scale(1)';
      }, 200);
    });
  });
  
  // Page load animation
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.3s ease';
  
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
  
  // Simple console greeting
  console.log(`
    ╔══════════════════════════╗
    ║  Geography Exam Prep     ║
    ║  Ready to study!         ║
    ╚══════════════════════════╝
    `);
});