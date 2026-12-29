'use strict';

// 1. Theme toggle: remembers the visitor's choice in localStorage.
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-mode', isDark);
  themeIcon.textContent = isDark ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
  applyTheme(nextTheme);
  localStorage.setItem('portfolioTheme', nextTheme);
}

const savedTheme = localStorage.getItem('portfolioTheme');
applyTheme(savedTheme || 'light');
themeToggle.addEventListener('click', toggleTheme);

// 2. Mobile navigation: open/close the menu and close it after a link is chosen.
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

function closeMenu() {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

// 3. About section: show/hide extra information.
const moreAboutBtn = document.getElementById('moreAboutBtn');
const moreAbout = document.getElementById('moreAbout');

function toggleAboutDetails() {
  const isHidden = moreAbout.hidden;
  moreAbout.hidden = !isHidden;
  moreAboutBtn.setAttribute('aria-expanded', String(isHidden));
  moreAboutBtn.innerHTML = isHidden ? 'Show less <span aria-hidden="true">−</span>' : 'A little more about me <span aria-hidden="true">＋</span>';
}
moreAboutBtn.addEventListener('click', toggleAboutDetails);

// 4. Project filter: show only cards matching the selected category.
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const filterStatus = document.getElementById('filterStatus');

function filterProjects(category) {
  let visibleCount = 0;
  projectCards.forEach((card) => {
    const shouldShow = category === 'all' || card.dataset.category === category;
    card.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });
  filterStatus.textContent = category === 'all' ? 'Showing all projects.' : `Showing ${visibleCount} ${category === 'web' ? 'web development' : 'concept'} project(s).`;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    filterProjects(button.dataset.filter);
  });
});

// 5. Contact form: validate fields and show helpful inline error messages.
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const fields = {
  name: document.getElementById('name'),
  email: document.getElementById('email'),
  message: document.getElementById('message')
};
const errors = {
  name: document.getElementById('nameError'),
  email: document.getElementById('emailError'),
  message: document.getElementById('messageError')
};

function setFieldError(fieldName, message) {
  errors[fieldName].textContent = message;
  fields[fieldName].classList.toggle('invalid', Boolean(message));
  fields[fieldName].setAttribute('aria-invalid', String(Boolean(message)));
}

function validateField(fieldName) {
  const value = fields[fieldName].value.trim();
  let errorMessage = '';

  if (fieldName === 'name' && value.length < 2) {
    errorMessage = 'Please enter at least 2 characters for your name.';
  } else if (fieldName === 'email') {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(value)) errorMessage = 'Please enter a valid email address.';
  } else if (fieldName === 'message' && value.length < 10) {
    errorMessage = 'Your message must contain at least 10 characters.';
  }

  setFieldError(fieldName, errorMessage);
  return errorMessage === '';
}

function validateForm(event) {
  event.preventDefault();
  const results = Object.keys(fields).map(validateField);
  const isValid = results.every(Boolean);

  if (isValid) {
    formFeedback.textContent = 'Success! Your message has been validated successfully. Thank you for contacting me!';
  formFeedback.classList.add('success');
  } else {
    formFeedback.textContent = 'Please correct the highlighted fields and try again.';
    formFeedback.classList.remove('success');
    const firstInvalidField = Object.keys(fields).find((fieldName) => errors[fieldName].textContent);
    fields[firstInvalidField].focus();
  }
}

Object.keys(fields).forEach((fieldName) => {
  fields[fieldName].addEventListener('input', () => {
    if (errors[fieldName].textContent) validateField(fieldName);
    formFeedback.classList.remove('success');
  });
  fields[fieldName].addEventListener('blur', () => {
    if (fields[fieldName].value.trim()) validateField(fieldName);
  });
});
contactForm.addEventListener('submit', validateForm);

// Dynamic footer year.
document.getElementById('currentYear').textContent = new Date().getFullYear();
