// GSAP Animations Integrations for Swimwear & Sports Store

document.addEventListener('DOMContentLoaded', () => {
  // Gracefully handle case where GSAP is not loaded or blocked by ad blockers
  if (typeof gsap === 'undefined') {
    console.warn('GSAP animation library not detected. Running fallback CSS transitions.');
    // Add styling fallback
    document.querySelectorAll('.gsap-fade-up, .hero-subtitle, .hero-title, .hero-desc, .hero-buttons .btn, .hero-features-badge').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
    return;
  }

  // Register ScrollTrigger if available
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  initHeroAnimations();
  initScrollAnimations();
  initCounterAnimations();
});

/* Hero Entrance Animations */
function initHeroAnimations() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 } });
  
  if (document.querySelector('.hero-title')) {
    tl.fromTo('.hero-subtitle', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
      .fromTo('.hero-title', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.4')
      .fromTo('.hero-desc', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.5')
      .fromTo('.hero-buttons .btn', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, duration: 0.5 }, '-=0.4')
      .fromTo('.hero-features-badge', { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5 }, '-=0.3');
  }
}

/* Scroll Triggered Animations for Cards and Sections */
function initScrollAnimations() {
  if (typeof ScrollTrigger === 'undefined') return;

  // Stagger reveal product cards
  const productGrids = document.querySelectorAll('.product-stagger-grid');
  productGrids.forEach(grid => {
    const cards = grid.querySelectorAll('.product-card-col');
    if (cards.length > 0) {
      gsap.from(cards, {
        scrollTrigger: {
          trigger: grid,
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
      });
    }
  });

  // Category banners fade-up
  const categories = document.querySelectorAll('.category-stagger-grid .category-card');
  if (categories.length > 0) {
    gsap.from(categories, {
      scrollTrigger: {
        trigger: '.category-stagger-grid',
        start: 'top 80%'
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power2.out'
    });
  }

  // Section Headers Reveal
  const sectionHeaders = document.querySelectorAll('.section-header-gsap');
  sectionHeaders.forEach(header => {
    gsap.from(header, {
      scrollTrigger: {
        trigger: header,
        start: 'top 85%'
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    });
  });

  // Promotional Banner Reveal
  const promoBanner = document.querySelector('.promo-banner-gsap');
  if (promoBanner) {
    gsap.from(promoBanner, {
      scrollTrigger: {
        trigger: promoBanner,
        start: 'top 85%'
      },
      scale: 0.95,
      opacity: 0,
      duration: 1,
      ease: 'power2.out'
    });
  }
}

/* Stats Counter Increments */
function initCounterAnimations() {
  const counters = document.querySelectorAll('.counter-val');
  if (counters.length === 0) return;

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target')) || 0;
    const duration = parseFloat(counter.getAttribute('data-duration')) || 2;
    
    // GSAP ScrollTrigger numeric update
    gsap.fromTo(counter, {
      textContent: '0'
    }, {
      textContent: target,
      duration: duration,
      ease: 'power1.out',
      snap: { textContent: 1 },
      scrollTrigger: {
        trigger: counter,
        start: 'top 90%'
      },
      onUpdate: function() {
        // Formats output with commas or pluses
        const val = parseInt(counter.textContent);
        if (counter.classList.contains('counter-plus')) {
          counter.textContent = val.toLocaleString() + '+';
        } else {
          counter.textContent = val.toLocaleString();
        }
      }
    });
  });
}
