const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('#site-nav');
const year = document.querySelector('#year');

if (year) year.textContent = String(new Date().getFullYear());

function setNavOpen(isOpen) {
  if (!navToggle || !siteNav) return;
  siteNav.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.contains('open');
    setNavOpen(!isOpen);
  });

  siteNav.addEventListener('click', (e) => {
    const el = e.target;
    if (el instanceof HTMLElement && el.matches('a')) setNavOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setNavOpen(false);
  });
}

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

function setError(fieldName, message) {
  const errorEl = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorEl) errorEl.textContent = message;
}

function clearErrors() {
  ['name', 'email', 'phone', 'package', 'message'].forEach((k) => setError(k, ''));
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function setPackageValue(value) {
  const select = document.querySelector('#package');
  if (!(select instanceof HTMLSelectElement)) return;
  select.value = value;
}

function focusContact() {
  const el = document.querySelector('#contact');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const heroInquiry = document.querySelector('#hero-inquiry');
if (heroInquiry instanceof HTMLFormElement) {
  heroInquiry.addEventListener('submit', (e) => {
    e.preventDefault();
    const pkgEl = heroInquiry.querySelector('#hero-package');
    if (pkgEl instanceof HTMLSelectElement && pkgEl.value) {
      setPackageValue(pkgEl.value);
    }
    focusContact();
  });
}

document.querySelectorAll('[data-package]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const pkg = btn.getAttribute('data-package') || '';
    if (pkg) setPackageValue(pkg);
    focusContact();
  });
});

if (contactForm instanceof HTMLFormElement) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    if (formStatus) formStatus.textContent = '';

    const data = new FormData(contactForm);

    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const pkg = String(data.get('package') || '').trim();
    const message = String(data.get('message') || '').trim();

    let ok = true;

    if (name.length < 2) {
      ok = false;
      setError('name', 'Please enter your name.');
    }

    if (!isEmail(email)) {
      ok = false;
      setError('email', 'Please enter a valid email address.');
    }

    if (!pkg) {
      ok = false;
      setError('package', 'Please select a package.');
    }

    if (message.length < 10) {
      ok = false;
      setError('message', 'Please write a short message (at least 10 characters).');
    }

    if (!ok) {
      if (formStatus) formStatus.textContent = 'Please fix the highlighted fields and try again.';
      return;
    }

    const summary = `Thanks ${name}! Your message is ready to send.\n\nPackage: ${pkg}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\n\nMessage:\n${message}`;

    if (formStatus) formStatus.textContent = 'Message validated. (Demo) Copy your details below if needed.';

    alert(summary);
    contactForm.reset();
    setPackageValue('');
  });
}

// Back to top functionality
const backToTop = document.querySelector('.back-to-top');

function toggleBackToTop() {
  if (!backToTop) return;
  const scrollY = window.scrollY || document.documentElement.scrollTop;
  if (scrollY > 300) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
}

if (backToTop) {
  window.addEventListener('scroll', toggleBackToTop);
  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Scroll-responsive features
const siteHeader = document.querySelector('.site-header');
const heroBackground = document.querySelector('.hero-background');
const heroContent = document.querySelector('.hero-content');

// Header scroll effect
function updateHeaderOnScroll() {
  if (!siteHeader) return;
  const scrollY = window.scrollY || document.documentElement.scrollTop;
  
  if (scrollY > 50) {
    siteHeader.style.background = 'rgba(255, 255, 255, 0.95)';
    siteHeader.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    siteHeader.style.borderBottom = '1px solid rgba(0,0,0,0.1)';
  } else {
    siteHeader.style.background = 'rgba(255, 255, 255, 0.85)';
    siteHeader.style.boxShadow = 'none';
    siteHeader.style.borderBottom = '1px solid rgba(0,0,0,0.08)';
  }
}

// Parallax effect for hero background
function updateParallax() {
  if (!heroBackground) return;
  const scrollY = window.scrollY || document.documentElement.scrollTop;
  const parallaxSpeed = 0.5;
  heroBackground.style.transform = `translateY(${scrollY * parallaxSpeed}px)`;
}

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: [0.1, 0.9],
  rootMargin: '0px 0px -50px 0px'
};

function handleIntersection(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Element is coming into view (scrolling down or up)
      entry.target.classList.add('animate-in');
    } else {
      // Element is leaving view (scrolling up or down)
      // Remove the class to allow re-animation when it comes back
      entry.target.classList.remove('animate-in');
    }
  });
}

const observer = new IntersectionObserver(handleIntersection, observerOptions);

// Add animation classes to elements
function setupScrollAnimations() {
  // Elements to animate
  const animatedElements = [
    '.section',
    '.feature',
    '.card',
    '.quote',
    '.about-card',
    '.trust-item',
    '.info-block'
  ];
  
  animatedElements.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('animate-on-scroll');
      observer.observe(el);
    });
  });
}

// Initialize scroll features
function initScrollFeatures() {
  setupScrollAnimations();
  updateHeaderOnScroll();
  
  // Combined scroll handler
  window.addEventListener('scroll', () => {
    updateHeaderOnScroll();
    updateParallax();
    toggleBackToTop();
  });
}

// Page load animations
function initPageLoadAnimations() {
  // Hero content animation
  const heroTitle = document.querySelector('.hero-title');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroActions = document.querySelector('.hero-actions');
  
  // Set initial states
  if (heroTitle) {
    heroTitle.style.opacity = '0';
    heroTitle.style.transform = 'translateY(40px)';
    heroTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  }
  
  if (heroSubtitle) {
    heroSubtitle.style.opacity = '0';
    heroSubtitle.style.transform = 'translateY(30px)';
    heroSubtitle.style.transition = 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s';
  }
  
  if (heroActions) {
    heroActions.style.opacity = '0';
    heroActions.style.transform = 'translateY(20px)';
    heroActions.style.transition = 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s';
  }
  
  // Animate hero content on load
  setTimeout(() => {
    if (heroTitle) {
      heroTitle.style.opacity = '1';
      heroTitle.style.transform = 'translateY(0)';
    }
    if (heroSubtitle) {
      heroSubtitle.style.opacity = '1';
      heroSubtitle.style.transform = 'translateY(0)';
    }
    if (heroActions) {
      heroActions.style.opacity = '1';
      heroActions.style.transform = 'translateY(0)';
    }
  }, 300);
  
  // Animate first section (trust bar) immediately
  const trustItems = document.querySelectorAll('.trust-item');
  trustItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = `opacity 0.6s ease ${0.8 + index * 0.1}s, transform 0.6s ease ${0.8 + index * 0.1}s`;
    
    setTimeout(() => {
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, 800 + index * 100);
  });
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initScrollFeatures();
    initPageLoadAnimations();
  });
} else {
  initScrollFeatures();
  initPageLoadAnimations();
}
