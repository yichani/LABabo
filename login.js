// Login page functionality

// Sample user database (for demo - use a real backend in production)
const SAMPLE_USERS = [
  { username: 'admin', email: 'admin@lab.edu', password: 'admin123', name: 'Admin', role: 'Administrator' },
  { username: 'teacher', email: 'teacher@lab.edu', password: 'teacher123', name: 'Ms. Garcia', role: 'Teacher' },
  { username: 'labtech', email: 'labtech@lab.edu', password: 'labtech123', name: 'Lab Technician', role: 'Lab Tech' },
  { username: 'student', email: 'student@lab.edu', password: 'student123', name: 'Student', role: 'Student' },
];

document.addEventListener('DOMContentLoaded', () => {
  initPasswordToggle();
  initLoginForm();
  initLoginButtonRipple();
});

// Toggle password visibility
function initPasswordToggle() {
  const toggle = document.getElementById('passwordToggle');
  const input = document.getElementById('password');
  if (!toggle || !input) return;

  toggle.addEventListener('click', () => {
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    toggle.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
  });
}

// Form validation and submit handling
function initLoginForm() {
  const form = document.getElementById('loginForm');
  const errorEl = document.getElementById('formError');
  if (!form || !errorEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearError();

    const email = form.email.value.trim();
    const password = form.password.value;

    if (!email) {
      showError('Please enter your email or username.');
      form.email.focus();
      return;
    }

    if (!password) {
      showError('Please enter your password.');
      form.password.focus();
      return;
    }

    if (password.length < 6) {
      showError('Password must be at least 6 characters.');
      form.password.focus();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Signing in...';
    submitBtn.disabled = true;

    // Check against sample database
    const user = SAMPLE_USERS.find(
      (u) =>
        (u.username.toLowerCase() === email.toLowerCase() ||
          u.email.toLowerCase() === email.toLowerCase()) &&
        u.password === password
    );

    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;

      if (user) {
        const sessionUser = { username: user.username, name: user.name, role: user.role };
        sessionStorage.setItem('lab_user', JSON.stringify(sessionUser));
        if (form.remember?.checked) {
          localStorage.setItem('lab_user', JSON.stringify(sessionUser));
        }
        window.location.href = 'index.html';
      } else {
        showError('Invalid email/username or password.');
      }
    }, 600);
  });
}

function showError(message) {
  const errorEl = document.getElementById('formError');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  }
}

function clearError() {
  const errorEl = document.getElementById('formError');
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.remove('visible');
  }
}

// Ripple effect for login button
function initLoginButtonRipple() {
  const btn = document.querySelector('.login-form .btn');
  if (!btn) return;

  btn.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    this.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
}
