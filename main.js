/**
 * MAIN.JS — Ultra-Premium Interaction Layer
 * Aesthetic: Apple / Vercel (Minimalist, Fluid, Physics-based)
 * Architecture: Vanilla ES6+, Zero Dependencies, Performance-first
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. APPLE-STYLE SCROLL REVEAL (Intersection Observer)
  // ==========================================================================
  // We inject the base CSS dynamically so you don't have to touch your style.css
  const style = document.createElement('style');
  style.textContent = `
    .reveal-element {
      opacity: 0;
      transform: translateY(24px) scale(0.99);
      transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
      will-change: opacity, transform;
    }
    .reveal-element.is-visible {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  `;
  document.head.appendChild(style);

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Triggers when 15% of the element is visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Unobserve after revealing to save browser memory (elite performance)
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Target specific elements to animate smoothly
  const elementsToReveal = document.querySelectorAll('.project-card, .link-card, .section-header, .profile-summary');
  elementsToReveal.forEach(el => {
    el.classList.add('reveal-element');
    observer.observe(el);
  });


  // ==========================================================================
  // 2. MAGNETIC HOVER EFFECT (The "Ferrari" tactile feel)
  // ==========================================================================
  const magneticElements = document.querySelectorAll('.btn-primary, .link-card');
  
  magneticElements.forEach(elem => {
    elem.addEventListener('mousemove', (e) => {
      const rect = elem.getBoundingClientRect();
      // Calculate mouse position relative to the center of the element
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Apply a subtle, physics-based transform
      elem.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    });

    elem.addEventListener('mouseleave', () => {
      // Snap back to original position smoothly
      elem.style.transform = 'translate(0px, 0px)';
      elem.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
    });
    
    elem.addEventListener('mouseenter', () => {
      // Remove CSS transition during hover so the element tracks the mouse instantly
      elem.style.transition = 'none';
    });
  });


  // ==========================================================================
  // 3. ELEGANT FORM SUBMISSION
  // ==========================================================================
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault(); // Stop the page from reloading
      
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      
      // Loading State
      btn.textContent = 'Sending...';
      btn.style.opacity = '0.7';
      btn.style.pointerEvents = 'none';

      // Simulate a network request (1.2 seconds)
      setTimeout(() => {
        // Success State
        btn.textContent = 'Message Sent ✓';
        btn.style.backgroundColor = '#10b981'; // Minimalist success green
        btn.style.color = '#fff';
        btn.style.opacity = '1';
        form.reset();

        // Reset the button back to normal after 3 seconds
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.backgroundColor = '';
          btn.style.color = '';
          btn.style.pointerEvents = 'auto';
        }, 3000);
      }, 1200);
    });
  }
});