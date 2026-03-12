/* ===========================
   Portfolio JavaScript
   =========================== */

// ── Navbar scroll effect ──────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveNav();
}, { passive: true });

// ── Mobile menu toggle ────────────────────────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ── Active nav link on scroll ─────────────────────────────────────────────────
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY  = window.scrollY + 100;

  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);

    if (link) {
      link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    }
  });
}

// ── Typing animation ──────────────────────────────────────────────────────────
const phrases = [
  'Frontend Developer',
  'UI/UX Enthusiast',
  'Full Stack Developer',
  'React Developer',
  'Web Designer',
];

let phraseIndex  = 0;
let charIndex    = 0;
let isDeleting   = false;
const typedEl    = document.getElementById('typedText');
const typeSpeed  = 90;
const deleteSpeed = 55;
const pauseDelay  = 1800;

function type() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    typedEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? deleteSpeed : typeSpeed;

  if (!isDeleting && charIndex === currentPhrase.length) {
    delay = pauseDelay;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }

  setTimeout(type, delay);
}

type();

// ── Scroll-reveal animations ──────────────────────────────────────────────────
const animateElements = document.querySelectorAll('[data-animate]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger delay based on position within parent
      const siblings = Array.from(entry.target.parentElement.children);
      const index    = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${index * 80}ms`;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

animateElements.forEach(el => observer.observe(el));

// ── Project filter ────────────────────────────────────────────────────────────
const filterBtns   = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

// ── Contact form validation ───────────────────────────────────────────────────
const contactForm  = document.getElementById('contactForm');
const formSuccess  = document.getElementById('formSuccess');

function showError(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.add('error');
  error.textContent = message;
  return false;
}

function clearError(fieldId, errorId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.remove('error');
  error.textContent = '';
}

function validateField(fieldId, errorId, rules) {
  clearError(fieldId, errorId);
  const value = document.getElementById(fieldId).value.trim();

  if (rules.required && !value) {
    return showError(fieldId, errorId, 'This field is required.');
  }
  if (rules.email && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return showError(fieldId, errorId, 'Please enter a valid email address.');
    }
  }
  if (rules.minLength && value.length < rules.minLength) {
    return showError(fieldId, errorId, `Must be at least ${rules.minLength} characters.`);
  }
  return true;
}

['name', 'email', 'subject', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => clearError(id, `${id}Error`));
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const validations = [
    validateField('name',    'nameError',    { required: true, minLength: 2 }),
    validateField('email',   'emailError',   { required: true, email: true }),
    validateField('subject', 'subjectError', { required: true }),
    validateField('message', 'messageError', { required: true, minLength: 10 }),
  ];

  if (validations.some(v => !v)) return;

  // Simulate form submission (replace with actual endpoint / fetch call)
  const btnText    = contactForm.querySelector('.btn-text');
  const btnLoading = contactForm.querySelector('.btn-loading');
  const submitBtn  = contactForm.querySelector('button[type="submit"]');

  submitBtn.disabled = true;
  btnText.hidden     = true;
  btnLoading.hidden  = false;

  setTimeout(() => {
    submitBtn.disabled = false;
    btnText.hidden     = false;
    btnLoading.hidden  = true;
    formSuccess.hidden = false;
    contactForm.reset();

    setTimeout(() => { formSuccess.hidden = true; }, 5000);
  }, 1200);
});

// ── Footer year ───────────────────────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── Project card → detail page ────────────────────────────────────────────────
document.querySelectorAll('.project-card[data-id]').forEach(card => {
  card.style.cursor = 'pointer';
  card.addEventListener('click', (e) => {
    // Let overlay link clicks (GitHub / Live Demo) pass through normally
    if (e.target.closest('.project-overlay')) return;
    window.location.href = `project.html?id=${card.dataset.id}`;
  });
});
