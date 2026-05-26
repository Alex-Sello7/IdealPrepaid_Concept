/* ==================== LOADER ==================== */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) setTimeout(() => loader.classList.add('hidden'), 500);
});

/* ==================== NAVBAR SCROLL & MOBILE ==================== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');
if (mobileToggle && navMenu) {
  mobileToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });
}

/* ==================== ACTIVE NAV LINK ==================== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');
function setActive() {
  let current = '';
  const scrollPos = window.scrollY + 150;
  sections.forEach(section => {
    const offsetTop = section.offsetTop;
    const offsetHeight = section.offsetHeight;
    if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
      current = section.id;
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}
window.addEventListener('scroll', setActive);
setActive();

/* ==================== BACK TO TOP ==================== */
const backTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) backTop.classList.add('visible');
  else backTop.classList.remove('visible');
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ==================== REVEAL ANIMATIONS ==================== */
const reveals = document.querySelectorAll(
  '.step-card, .meter-card-type, .plan-card, .client-item, ' +
  '.recharge-item, .rating-card, .contractor-card, .ev-card'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

reveals.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(22px)';
  el.style.transition = `opacity 0.55s ease ${(i % 4) * 80}ms, transform 0.55s ease ${(i % 4) * 80}ms`;
  revealObserver.observe(el);
});

/* ==================== PARALLAX ==================== */
const parallaxBgs = document.querySelectorAll('.with-parallax .parallax-bg');

function updateParallax() {
  parallaxBgs.forEach(bg => {
    const parent = bg.closest('.with-parallax');
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const viewH = window.innerHeight;
    // Only animate when section is in (or near) view
    if (rect.bottom < -viewH || rect.top > viewH * 2) return;
    // Progress: 0 when bottom of section hits bottom of viewport, 1 when top hits top
    const progress = (viewH - rect.top) / (viewH + rect.height);
    const speed = parseFloat(bg.dataset.speed) || 0.35;
    // Shift range: ±8% of the section height — enough to see, not jarring
    const shift = (progress - 0.5) * rect.height * speed * -1;
    bg.style.transform = `translateY(${shift}px)`;
  });
}

window.addEventListener('scroll', updateParallax, { passive: true });
window.addEventListener('resize', updateParallax, { passive: true });
updateParallax();

/* ==================== ANIMATED BALANCE COUNTER ==================== */
const balanceSpan = document.getElementById('balanceValue');
if (balanceSpan) {
  let animated = false;
  const balanceObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !animated) {
      animated = true;
      let start = 0, end = 248, duration = 1600;
      let startTime = null;
      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        balanceSpan.textContent = Math.floor(ease * end);
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      balanceObserver.disconnect();
    }
  }, { threshold: 0.5 });
  balanceObserver.observe(balanceSpan);
}

/* ==================== TABS (Who Uses) ==================== */
const tabBtns = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.tab-panel');
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    panels.forEach(panel => panel.classList.remove('active'));
    const activePanel = document.getElementById(target);
    if (activePanel) activePanel.classList.add('active');
  });
});

/* ==================== FORM SUBMIT ==================== */
const form = document.getElementById('callbackForm');
const feedback = document.getElementById('formFeedback');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) {
      feedback.textContent = 'Please fill all required fields.';
      feedback.style.color = '#F25E1C';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.textContent = 'Please enter a valid email address.';
      feedback.style.color = '#F25E1C';
      return;
    }
    feedback.textContent = '✓ Request received! We\'ll be in touch shortly.';
    feedback.style.color = '#00A896';
    form.reset();
    setTimeout(() => feedback.textContent = '', 5000);
  });
}

/* ==================== SMOOTH SCROLL ==================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ==================== HERO METER LIVE UPDATE (demo) ==================== */
let meterInterval = setInterval(() => {
  const balanceElem = document.querySelector('.balance');
  if (balanceElem && window.innerWidth > 768) {
    const match = balanceElem.innerText.match(/R(\d+)\./);
    if (match) {
      let current = parseInt(match[1]);
      let change = (Math.random() - 0.5) * 3;
      let newVal = Math.max(120, Math.min(350, current + change));
      balanceElem.innerHTML = `R${Math.floor(newVal)}.${Math.floor(Math.random() * 90)}`;
    }
  }
}, 8000);

// Clean interval on page unload if needed (optional)
window.addEventListener('beforeunload', () => clearInterval(meterInterval));