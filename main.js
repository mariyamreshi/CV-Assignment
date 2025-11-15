// ================= JavaScript =================

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Mobile Navigation Toggle =====
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

if (navToggle && navMobile) {
  navToggle.addEventListener('click', () => {
    // Show or hide mobile nav
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMobile.hidden = expanded;
  });
}

// ===== FAQ Accordion =====
const accButtons = document.querySelectorAll('.acc-btn');

// Close all accordion panels
function closeAllAcc() {
  accButtons.forEach(btn => {
    btn.setAttribute('aria-expanded', 'false');
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (panel) panel.hidden = true;
  });
}

// Toggle accordion on click
accButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    closeAllAcc();
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      document.getElementById(btn.getAttribute('aria-controls')).hidden = false;
    }
  });
});

// ===== Modal (Reserve a Table Button) =====
// Open modal when button is clicked
document.addEventListener('click', (e) => {
  const opener = e.target.closest('[data-open]');
  if (!opener) return;
  const dlg = document.getElementById(`modal-${opener.getAttribute('data-open')}`);
  if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
});

// Close modal when clicking outside
document.querySelectorAll('dialog').forEach(dlg => {
  dlg.addEventListener('click', e => {
    const r = dlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
      dlg.close();
    }
  });
});

// ===== Menu Slider =====
const track = document.querySelector('.slider-track');
const cards = document.querySelectorAll('.slider .card');
const prevBtn = document.querySelector('[data-prev]');
const nextBtn = document.querySelector('[data-next]');
let currentIndex = 0;
const cardsPerView = 3;

// Slide movement
function updateSlider() {
  const cardWidth = cards[0].offsetWidth + 16;
  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}
updateSlider();

// Next slide
nextBtn?.addEventListener('click', () => {
  if (currentIndex < cards.length - cardsPerView) {
    currentIndex++;
    updateSlider();
  }
});

// Previous slide
prevBtn?.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlider();
  }
});

// ===== Contact Form Popup =====
const form = document.querySelector('form[novalidate]');
const popup = document.getElementById('successPopup');
if (form) {
  popup.hidden = true;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const { name, email, message } = form.elements;
    const error = document.getElementById('formErr');

    // Validate form fields
    if (!name.value || !email.value.includes('@') || message.value.length < 5) {
      error.textContent = "Please fill out all fields correctly ♡";
      error.hidden = false;
      return;
    }

    error.hidden = true;
    popup.hidden = false; 
  });
}

// Close popup
document.getElementById('closePopup').addEventListener('click', () => {
  popup.hidden = true;
  form.reset();
});

// ===== Theme Toggle =====
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});
