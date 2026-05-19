// Boeck Properties — shared site scripts

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav toggle
const toggle = document.getElementById('menuToggle');
const navList = document.getElementById('navList');
if (toggle && navList) {
  toggle.addEventListener('click', () => navList.classList.toggle('open'));
  navList.addEventListener('click', e => {
    if (e.target.tagName === 'A') navList.classList.remove('open');
  });
}

// Form submission placeholder — wire to an email service to receive real submissions
function handleSubmit(e, statusId) {
  e.preventDefault();
  const status = document.getElementById(statusId || 'formStatus');
  if (status) {
    status.textContent = "Thanks — we'll be in touch as soon as possible.";
  }
  e.target.reset();
}
