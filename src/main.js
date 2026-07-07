// main.js - Core functionality for Engineering Portfolio

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initScrollEffects();
  initRevealOnScroll();
  initContactForm();
});

/**
 * Theme Toggle (Light/Dark Mode)
 */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
  const themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

  // Determine initial theme
  const savedTheme = localStorage.getItem('color-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.classList.add('dark');
    themeToggleLightIcon.classList.remove('hidden');
    themeToggleDarkIcon.classList.add('hidden');
  } else {
    document.documentElement.classList.remove('dark');
    themeToggleDarkIcon.classList.remove('hidden');
    themeToggleLightIcon.classList.add('hidden');
  }

  // Toggle theme button listener
  themeToggleBtn.addEventListener('click', () => {
    // Toggle class
    document.documentElement.classList.toggle('dark');
    
    // Update icons and localStorage
    if (document.documentElement.classList.contains('dark')) {
      localStorage.setItem('color-theme', 'dark');
      themeToggleLightIcon.classList.remove('hidden');
      themeToggleDarkIcon.classList.add('hidden');
    } else {
      localStorage.setItem('color-theme', 'light');
      themeToggleDarkIcon.classList.remove('hidden');
      themeToggleLightIcon.classList.add('hidden');
    }
  });
}

/**
 * Mobile Navigation Menu
 */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', !isExpanded);
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
  });

  // Close menu when clicking links
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.add('hidden');
      mobileMenu.classList.remove('flex');
    });
  });
}

/**
 * Scroll Effects: Sticky Header and Active Section Highlighting
 */
function initScrollEffects() {
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // 1. Sticky Header elevation on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.classList.add('shadow-md', 'bg-white/95', 'dark:bg-slate-950/95');
      header.classList.remove('bg-transparent');
    } else {
      header.classList.remove('shadow-md', 'bg-white/95', 'dark:bg-slate-950/95');
      header.classList.add('bg-transparent');
    }
  });

  // 2. Intersection Observer for Active Navigation Highlighting
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the middle of viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Update desktop links
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('text-blue-600', 'dark:text-cyan-400', 'font-semibold');
            link.classList.remove('text-slate-600', 'dark:text-slate-400');
          } else {
            link.classList.remove('text-blue-600', 'dark:text-cyan-400', 'font-semibold');
            link.classList.add('text-slate-600', 'dark:text-slate-400');
          }
        });

        // Update mobile links
        mobileNavLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('text-blue-600', 'dark:text-cyan-400', 'bg-slate-100', 'dark:bg-slate-900');
            link.classList.remove('text-slate-600', 'dark:text-slate-400');
          } else {
            link.classList.remove('text-blue-600', 'dark:text-cyan-400', 'bg-slate-100', 'dark:bg-slate-900');
            link.classList.add('text-slate-600', 'dark:text-slate-400');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/**
 * Scroll Reveal Animation (Subtle Fade-up)
 */
function initRevealOnScroll() {
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  
  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px', // Trigger slightly before element enters viewport
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve after showing to avoid recalculations
        observer.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  reveals.forEach(el => revealObserver.observe(el));
}

/**
 * Contact Form Submission with Netlify Integration via AJAX
 */
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  const formStatus = document.getElementById('form-status');
  
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show sending status
    formStatus.innerHTML = `
      <div class="flex items-center text-blue-600 dark:text-cyan-400 gap-2">
        <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Sending your message...</span>
      </div>
    `;
    formStatus.classList.remove('hidden');

    const formData = new FormData(contactForm);
    
    // Netlify form submission requirements
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString()
    })
    .then(response => {
      if (response.ok) {
        // Show success screen
        contactForm.reset();
        formStatus.innerHTML = `
          <div class="p-4 bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 rounded-xl flex items-start gap-3">
            <svg class="h-6 w-6 shrink-0 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 class="font-semibold">Message sent successfully!</h4>
              <p class="text-sm mt-1">Thank you for reaching out. I'll get back to you as soon as possible.</p>
            </div>
          </div>
        `;
      } else {
        throw new Error('Form submission failed');
      }
    })
    .catch(error => {
      // Show error state
      formStatus.innerHTML = `
        <div class="p-4 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-xl flex items-start gap-3">
          <svg class="h-6 w-6 shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h4 class="font-semibold">Oops! Something went wrong.</h4>
            <p class="text-sm mt-1">Please try again, or email me directly at the address provided.</p>
          </div>
        </div>
      `;
    });
  });
}
