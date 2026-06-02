/**
 * SRC SPORTS ACADEMY — MAIN SCRIPT
 * Handles: Nav, Search, Visitor Counter, Scroll Reveal,
 *          Forms, Validation, CAPTCHA, FAQ, Time Slots, Toast, Loader
 */

/* ============================================================
   PAGE LOADER
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('pageLoader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 1400);
  }

  initNavbar();
  initSearch();
  initScrollReveal();
  initVisitorCounter();
  initFAQ();
  initForms();
  initTimeSlots();
  initSportsTabs();
  initSmoothScroll();
});

/* ============================================================
   NAVBAR
   ============================================================ */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  if (!navbar) return;

  // Scroll class
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Hamburger
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  // Mark active link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ============================================================
   SEARCH — jQuery-powered inline filter + dropdown
   ============================================================ */
function initSearch() {
  const siteData = [
    { text: 'Football Training',   url: 'new-activities.html' },
    { text: 'Wrestling Classes',   url: 'new-activities.html' },
    { text: 'Taekwondo Program',   url: 'new-activities.html' },
    { text: 'Judo Sessions',       url: 'new-activities.html' },
    { text: 'Volleyball Drills',   url: 'new-activities.html' },
    { text: 'Book a Session',      url: 'booking.html'        },
    { text: 'Upcoming Events',     url: 'events.html'         },
    { text: 'Blog & News',         url: 'blog.html'           },
    { text: 'Register Now',        url: 'register.html'       },
    { text: 'About the Academy',   url: 'about.html'          },
    { text: 'Rugby Schedule',      url: 'events.html'         },
    { text: 'Ballet Classes',      url: 'new-activities.html' },
    { text: 'Table Tennis',        url: 'new-activities.html' },
    { text: 'Gymnastics',          url: 'new-activities.html' },
    { text: 'Handball',            url: 'new-activities.html' },
  ];

  function buildSearch(inputEl, resultsEl) {
    if (!inputEl || !resultsEl) return;

    inputEl.addEventListener('input', function () {
      const q = this.value.trim().toLowerCase();
      if (!q) { resultsEl.classList.remove('show'); resultsEl.innerHTML = ''; return; }

      const matches = siteData.filter(d => d.text.toLowerCase().includes(q));
      if (!matches.length) { resultsEl.classList.remove('show'); return; }

      resultsEl.innerHTML = matches.map(m =>
        `<div class="search-result-item" data-url="${m.url}">
           <span>🔍</span> ${m.text}
         </div>`
      ).join('');

      resultsEl.classList.add('show');

      resultsEl.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
          window.location.href = item.dataset.url;
        });
      });
    });

    document.addEventListener('click', e => {
      if (!inputEl.contains(e.target) && !resultsEl.contains(e.target)) {
        resultsEl.classList.remove('show');
      }
    });

    inputEl.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const first = resultsEl.querySelector('.search-result-item');
        if (first) window.location.href = first.dataset.url;
      }
    });
  }

  // Desktop search
  const desktopInput   = document.getElementById('desktopSearch');
  const desktopResults = document.getElementById('desktopSearchResults');
  buildSearch(desktopInput, desktopResults);

  // Mobile search
  const mobileInput   = document.getElementById('mobileSearch');
  const mobileResults = document.getElementById('mobileSearchResults');
  buildSearch(mobileInput, mobileResults);

  // Page-level blog/event search (jQuery if available)
  if (typeof $ !== 'undefined') {
    $('#blogSearch').on('input', function () {
      const q = $(this).val().toLowerCase();
      $('.blog-card').each(function () {
        const txt = $(this).text().toLowerCase();
        $(this).closest('.blog-card').toggle(txt.includes(q));
      });
    });

    $('#eventSearch').on('input', function () {
      const q = $(this).val().toLowerCase();
      $('.event-card').each(function () {
        $(this).toggle($(this).text().toLowerCase().includes(q));
      });
    });
  }
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(el => observer.observe(el));
}

/* ============================================================
   VISITOR COUNTER
   ============================================================ */
function initVisitorCounter() {
  const counterEl = document.getElementById('visitorCount');
  if (!counterEl) return;

  let count = parseInt(localStorage.getItem('src_visits') || '1847', 10);
  count++;
  localStorage.setItem('src_visits', count);

  // Animate count up
  let display = count - 120;
  const target = count;
  const duration = 1800;
  const steps = 60;
  const increment = (target - display) / steps;
  let step = 0;

  const timer = setInterval(() => {
    display += increment;
    step++;
    counterEl.textContent = Math.round(display).toLocaleString();
    if (step >= steps) {
      counterEl.textContent = target.toLocaleString();
      clearInterval(timer);
    }
  }, duration / steps);
}

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      // Open clicked
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ============================================================
   TIME SLOTS (Booking)
   ============================================================ */
function initTimeSlots() {
  document.querySelectorAll('.time-slot:not(.unavailable)').forEach(slot => {
    slot.addEventListener('click', () => {
      const group = slot.closest('.time-slots');
      if (group) group.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');

      const hiddenInput = document.getElementById('selectedTimeSlot');
      if (hiddenInput) hiddenInput.value = slot.textContent.trim();
    });
  });
}

/* ============================================================
   SPORTS TABS (Home)
   ============================================================ */
function initSportsTabs() {
  const tabs  = document.querySelectorAll('.sport-tab');
  const cards = document.querySelectorAll('.sport-card[data-cat]');

  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const cat = tab.dataset.cat;
      cards.forEach(card => {
        if (cat === 'all' || card.dataset.cat === cat) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ============================================================
   SMOOTH SCROLL
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id  = a.getAttribute('href').slice(1);
      const el  = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ============================================================
   FORM VALIDATION
   ============================================================ */
function initForms() {
  /* ── Registration Form ── */
  const regForm = document.getElementById('registrationForm');
  if (regForm) {
    regForm.addEventListener('submit', e => {
      e.preventDefault();
      if (!validateForm(regForm)) return;

      const captcha = document.getElementById('captchaCheck');
      if (captcha && !captcha.checked) {
        showToast('Verification Required', 'Please complete the CAPTCHA check.', 'error');
        return;
      }

      showToast('Registration Successful! 🎉', 'Welcome to SRC Sports Academy. Check your email for confirmation.', 'success');
      regForm.reset();
    });
  }

  /* ── Booking Form ── */
  const bookForm = document.getElementById('bookingForm');
  if (bookForm) {
    bookForm.addEventListener('submit', e => {
      e.preventDefault();
      if (!validateForm(bookForm)) return;

      const captcha = document.getElementById('captchaCheckBook');
      if (captcha && !captcha.checked) {
        showToast('Verification Required', 'Please complete the CAPTCHA check.', 'error');
        return;
      }

      showToast('Booking Confirmed! 📅', 'Your session has been booked. A confirmation email will be sent shortly.', 'success');
      bookForm.reset();
      document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
    });
  }

  /* ── Newsletter Form ── */
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!input || !input.value.trim()) {
        showToast('Error', 'Please enter a valid email address.', 'error');
        return;
      }
      showToast('Subscribed! 📬', 'You\'ll receive the latest updates from SRC Sports Academy.', 'success');
      input.value = '';
    });
  });
}

function validateForm(form) {
  let valid = true;

  form.querySelectorAll('[required]').forEach(field => {
    const errorEl = field.parentElement.querySelector('.form-error');
    field.classList.remove('error', 'success');

    if (!field.value.trim()) {
      field.classList.add('error');
      if (errorEl) { errorEl.textContent = 'This field is required.'; errorEl.classList.add('show'); }
      valid = false;
    } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
      field.classList.add('error');
      if (errorEl) { errorEl.textContent = 'Please enter a valid email address.'; errorEl.classList.add('show'); }
      valid = false;
    } else if (field.type === 'tel' && field.value.trim() && !/^[\d\s\+\-\(\)]{7,}$/.test(field.value)) {
      field.classList.add('error');
      if (errorEl) { errorEl.textContent = 'Please enter a valid phone number.'; errorEl.classList.add('show'); }
      valid = false;
    } else {
      field.classList.add('success');
      if (errorEl) errorEl.classList.remove('show');
    }
  });

  if (!valid) showToast('Form Error', 'Please fix the highlighted fields and try again.', 'error');
  return valid;
}

/* ── Real-time field validation ── */
document.querySelectorAll('.form-control[required]').forEach(field => {
  field.addEventListener('blur', () => {
    const errorEl = field.parentElement.querySelector('.form-error');
    field.classList.remove('error', 'success');

    if (!field.value.trim()) {
      field.classList.add('error');
      if (errorEl) { errorEl.textContent = 'This field is required.'; errorEl.classList.add('show'); }
    } else {
      field.classList.add('success');
      if (errorEl) errorEl.classList.remove('show');
    }
  });
});

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
function showToast(title, message, type = 'success') {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast';
    toast.innerHTML = '<div class="toast-title"></div><div class="toast-msg"></div>';
    document.body.appendChild(toast);
  }

  toast.querySelector('.toast-title').textContent = title;
  toast.querySelector('.toast-msg').textContent   = message;
  toast.style.borderLeftColor = type === 'error' ? '#e05050' : 'var(--yellow)';
  toast.querySelector('.toast-title').style.color = type === 'error' ? '#e05050' : 'var(--yellow)';

  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4500);
}

/* ============================================================
   CAPTCHA CHECKBOX SIMULATION
   ============================================================ */
document.querySelectorAll('.captcha-box input[type="checkbox"]').forEach(cb => {
  cb.addEventListener('change', function () {
    const label = this.closest('.captcha-box').querySelector('label');
    if (this.checked) {
      label.textContent = '✅ Verified — You are human!';
    } else {
      label.textContent = "I'm not a robot";
    }
  });
});