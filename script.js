/* ========================================================
   ROYAL CAFE — script.js
   ======================================================== */

'use strict';

/* ── Loader ──────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1900);
});

/* ── Custom Cursor (desktop only) ───────────────────── */
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

if (window.matchMedia('(hover: hover)').matches) {
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    if (cursor) {
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    }
  });

  function animateFollower() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    if (follower) {
      follower.style.left = fx + 'px';
      follower.style.top  = fy + 'px';
    }
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.querySelectorAll('a, button, .gallery-item, .menu-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (cursor)   cursor.style.transform   = 'translate(-50%,-50%) scale(2)';
      if (follower) follower.style.transform  = 'translate(-50%,-50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
      if (cursor)   cursor.style.transform   = 'translate(-50%,-50%) scale(1)';
      if (follower) follower.style.transform  = 'translate(-50%,-50%) scale(1)';
    });
  });
}

/* ── Scroll Progress Bar ─────────────────────────────── */
const progressBar = document.getElementById('scrollProgress');

function updateProgress() {
  const scrollTop  = document.documentElement.scrollTop;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = pct + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });

/* ── Navbar ──────────────────────────────────────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

function handleNavScroll() {
  if (!navbar) return;
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/* ── Active Nav Link on Scroll ───────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const h   = sec.offsetHeight;
    if (scrollY >= top && scrollY < top + h) {
      navLinkEls.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + sec.id) {
          link.classList.add('active');
        }
      });
    }
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ── Dark Mode ───────────────────────────────────────── */
const darkToggle  = document.getElementById('darkToggle');
const toggleIcon  = document.getElementById('toggleIcon');
const body        = document.body;

const savedTheme = localStorage.getItem('rcTheme');
if (savedTheme === 'dark') {
  body.classList.replace('light-mode', 'dark-mode');
  if (toggleIcon) toggleIcon.textContent = '☀️';
}

if (darkToggle) {
  darkToggle.addEventListener('click', () => {
    const isDark = body.classList.contains('dark-mode');
    if (isDark) {
      body.classList.replace('dark-mode', 'light-mode');
      if (toggleIcon) toggleIcon.textContent = '🌙';
      localStorage.setItem('rcTheme', 'light');
    } else {
      body.classList.replace('light-mode', 'dark-mode');
      if (toggleIcon) toggleIcon.textContent = '☀️';
      localStorage.setItem('rcTheme', 'dark');
    }
  });
}

/* ── Scroll Reveal (Intersection Observer) ───────────── */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ── Animated Counters ───────────────────────────────── */
function animateCounter(el) {
  const target  = parseFloat(el.dataset.target);
  const decimal = parseInt(el.dataset.decimal || '0');
  const suffix  = el.dataset.suffix || '';
  const duration = 1500;
  const start    = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const val  = target * ease;
    el.textContent = val.toFixed(decimal) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));

/* ── Menu Category Filter ────────────────────────────── */
const tabBtns  = document.querySelectorAll('.tab-btn');
const menuCards = document.querySelectorAll('.menu-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.cat;

    // Update active tab
    tabBtns.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    // Filter cards with a small stagger animation
    menuCards.forEach((card, i) => {
      const match = cat === 'all' || card.dataset.cat === cat;
      card.classList.toggle('hidden', !match);
      if (match) {
        card.style.animationDelay = (i * 0.06) + 's';
        card.style.animation = 'none';
        requestAnimationFrame(() => {
          card.style.animation = 'fade-in .4s ease forwards';
        });
      }
    });
  });
});

/* ── Ripple Effect ───────────────────────────────────── */
document.querySelectorAll('.ripple').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect   = this.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);
    const x      = e.clientX - rect.left - size / 2;
    const y      = e.clientY - rect.top  - size / 2;
    const ripple = document.createElement('span');
    ripple.classList.add('ripple-effect');
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

/* ── Gallery Lightbox ────────────────────────────────── */
const galleryItems  = Array.from(document.querySelectorAll('.gallery-item'));
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxCap   = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev  = document.getElementById('lightboxPrev');
const lightboxNext  = document.getElementById('lightboxNext');

let currentLightboxIdx = 0;

function openLightbox(idx) {
  const item    = galleryItems[idx];
  const emoji   = item.querySelector('.gallery-placeholder span')?.textContent || '🖼️';
  const caption = item.dataset.caption || '';

  currentLightboxIdx = idx;
  if (lightboxImg) lightboxImg.textContent = emoji;
  if (lightboxCap) lightboxCap.textContent = caption;
  if (lightbox)    { lightbox.hidden = false; document.body.style.overflow = 'hidden'; }
}

function closeLightbox() {
  if (lightbox) { lightbox.hidden = true; document.body.style.overflow = ''; }
}

galleryItems.forEach((item, idx) => {
  item.addEventListener('click', () => openLightbox(idx));
});

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

if (lightboxPrev) {
  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    openLightbox((currentLightboxIdx - 1 + galleryItems.length) % galleryItems.length);
  });
}
if (lightboxNext) {
  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    openLightbox((currentLightboxIdx + 1) % galleryItems.length);
  });
}
document.addEventListener('keydown', (e) => {
  if (!lightbox || lightbox.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') openLightbox((currentLightboxIdx - 1 + galleryItems.length) % galleryItems.length);
  if (e.key === 'ArrowRight') openLightbox((currentLightboxIdx + 1) % galleryItems.length);
});

/* ── Review Slider ───────────────────────────────────── */
const reviewCards = document.querySelectorAll('.review-card');
const dotsWrap    = document.getElementById('reviewDots');
const prevBtn     = document.getElementById('reviewPrev');
const nextBtn     = document.getElementById('reviewNext');
let   currentReview = 0;
let   reviewTimer   = null;

function buildDots() {
  if (!dotsWrap) return;
  dotsWrap.innerHTML = '';
  reviewCards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('review-dot');
    dot.setAttribute('aria-label', `Go to review ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToReview(i));
    dotsWrap.appendChild(dot);
  });
}

function goToReview(idx) {
  reviewCards[currentReview].classList.remove('active');
  dotsWrap?.querySelectorAll('.review-dot')[currentReview]?.classList.remove('active');
  currentReview = (idx + reviewCards.length) % reviewCards.length;
  reviewCards[currentReview].classList.add('active');
  dotsWrap?.querySelectorAll('.review-dot')[currentReview]?.classList.add('active');
}

function startAutoSlide() {
  clearInterval(reviewTimer);
  reviewTimer = setInterval(() => goToReview(currentReview + 1), 5000);
}

buildDots();
startAutoSlide();

if (prevBtn) prevBtn.addEventListener('click', () => { goToReview(currentReview - 1); startAutoSlide(); });
if (nextBtn) nextBtn.addEventListener('click', () => { goToReview(currentReview + 1); startAutoSlide(); });

/* ── Contact Form ────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function validateField(id, errorId, validator) {
  const field = document.getElementById(id);
  const error = document.getElementById(errorId);
  if (!field || !error) return true;
  const msg = validator(field.value.trim());
  if (msg) {
    field.classList.add('error');
    error.textContent = msg;
    return false;
  }
  field.classList.remove('error');
  error.textContent = '';
  return true;
}

if (contactForm) {
  // Live validation
  contactForm.addEventListener('input', (e) => {
    const id = e.target.id;
    if (id === 'name')    validateField('name',    'nameError',    v => v.length < 2 ? 'Please enter your name.' : '');
    if (id === 'email')   validateField('email',   'emailError',   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address.');
    if (id === 'message') validateField('message', 'messageError', v => v.length < 10 ? 'Please write a little more (at least 10 chars).' : '');
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameOk = validateField('name',    'nameError',    v => v.length < 2    ? 'Please enter your name.' : '');
    const mailOk = validateField('email',   'emailError',   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address.');
    const msgOk  = validateField('message', 'messageError', v => v.length < 10   ? 'Please write a little more.' : '');

    if (!nameOk || !mailOk || !msgOk) return;

    // Simulate success
    const btn = contactForm.querySelector('button[type="submit"]');
    if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }

    setTimeout(() => {
      contactForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    }, 900);
  });
}

/* ── Back to Top ─────────────────────────────────────── */
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  if (!backTop) return;
  if (window.scrollY > 400) {
    backTop.classList.add('visible');
  } else {
    backTop.classList.remove('visible');
  }
}, { passive: true });

if (backTop) {
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── Smooth anchor scrolling ─────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = navbar ? navbar.offsetHeight : 0;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── Lazy Image (placeholder) loading ────────────────── */
// Gallery items load as they enter viewport
const lazyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      lazyObserver.unobserve(entry.target);
    }
  });
}, { rootMargin: '100px' });

document.querySelectorAll('.gallery-placeholder').forEach(el => {
  el.style.opacity = '0';
  el.style.transition = 'opacity .6s ease';
  lazyObserver.observe(el);
});
