// Initialize AOS
AOS.init({
  duration: 700,
  once: true,
  offset: 120
});

// Theme toggle with localStorage
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

// Load theme preference or system default
if (localStorage.getItem('theme') === 'dark' || 
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  htmlEl.classList.add('dark');
  themeIcon.textContent = '☀️';
} else {
  htmlEl.classList.remove('dark');
  themeIcon.textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
  htmlEl.classList.toggle('dark');
  const isDark = htmlEl.classList.contains('dark');
  themeIcon.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});


// load saved theme
const saved = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
setTheme(saved);

themeToggle.addEventListener('click', () => {
  const next = htmlEl.classList.contains('dark') ? 'light' : 'dark';
  setTheme(next);
});

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// GSAP floating animations for hero cards
if (typeof gsap !== 'undefined') {
  gsap.to('.card-1', { y: -8, x: -6, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.card-2', { y: -12, x: 8, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.card-3', { y: -6, x: -10, duration: 3.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  // small subtle hero image scale
  gsap.to('img[alt="hero"]', { scale: 1.02, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
}

// Animated counters when stats come into view
const counters = document.querySelectorAll('.stat [data-target]');
function animateCounter(el, target) {
  const start = 0;
  const duration = 1200;
  const startTime = performance.now();

  function step(now) {
    const elapsed = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(elapsed * (target - start) + start);
    el.textContent = value + (target > 9 ? '+' : '');
    if (elapsed < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function onScrollCounter() {
  const panel = document.querySelector('.stat');
  counters.forEach(c => {
    const box = c.getBoundingClientRect();
    if (box.top < window.innerHeight - 100) {
      const target = parseInt(c.getAttribute('data-target'), 10) || 0;
      // avoid reanimating by removing attribute
      if (!c.dataset.animated) {
        animateCounter(c, target);
        c.dataset.animated = 'true';
      }
    }
  });
}
window.addEventListener('scroll', onScrollCounter);
window.addEventListener('load', onScrollCounter);

// Small accessibility: close mobile menu on link click
document.querySelectorAll('#mobileMenu a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});
