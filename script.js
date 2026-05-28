/* ═══════════════════════════════════════════════════════════════════
   CROWNED · MASTER BARBERS
   Interactions
   ═══════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── PAGE LOADER ─── */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('hide'), 600);
  });

  /* ─── HEADER SCROLL STATE ─── */
  const header = document.getElementById('header');
  const setScrolled = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });

  /* ─── MOBILE MENU ─── */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.remove('open');
    mobileMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const open = !menuToggle.classList.contains('open');
      menuToggle.classList.toggle('open', open);
      mobileMenu.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileMenu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ─── WORD-STAGGER ON BIG TITLES ─── */
  // Splits each section-title into <span class="word"> elements so CSS can
  // stagger them with --word-i. Hero tagline is pre-split in HTML to avoid flash.
  document.querySelectorAll('.section-title').forEach(el => {
    if (el.dataset.split) return;
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach((word, i) => {
      const span = document.createElement('span');
      span.className = 'word';
      span.style.setProperty('--word-i', i);
      span.textContent = word;
      el.appendChild(span);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    el.dataset.split = '1';
  });

  /* ─── SCROLL REVEAL ─── */
  const revealEls = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ─── TESTIMONIALS CAROUSEL ─── */
  const stage = document.getElementById('testimonialStage');
  const dotsWrap = document.getElementById('testimonialDots');
  if (stage && dotsWrap) {
    const slides = Array.from(stage.querySelectorAll('.testimonial'));
    const dots = Array.from(dotsWrap.querySelectorAll('.dot'));
    let idx = 0;
    let timer;

    const show = (n) => {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === idx));
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    };
    const next = () => show(idx + 1);
    const start = () => { stop(); timer = setInterval(next, 6500); };
    const stop  = () => { if (timer) clearInterval(timer); };

    dots.forEach((d, i) => d.addEventListener('click', () => { show(i); start(); }));
    stage.addEventListener('mouseenter', stop);
    stage.addEventListener('mouseleave', start);

    // Match height to tallest slide so absolute positioning doesn't collapse
    const sizeStage = () => {
      let max = 0;
      slides.forEach(s => {
        s.style.position = 'static';
        max = Math.max(max, s.offsetHeight);
        s.style.position = '';
      });
      stage.style.minHeight = max + 'px';
    };
    sizeStage();
    window.addEventListener('resize', sizeStage);

    start();
  }

  /* ─── BOOKING (WhatsApp + email delivery) ─── */
  // ░░ SET THESE TWO VALUES ░░
  const WHATSAPP_NUMBER = '91XXXXXXXXXX';        // country code + number, digits only — e.g. 919876543210
  const WEB3FORMS_KEY   = 'YOUR-WEB3FORMS-KEY';  // free key from https://web3forms.com — emails each booking to you

  const form = document.getElementById('bookingForm');
  const modal = document.getElementById('modal');
  const confirmNum = document.getElementById('confirmNumber');
  const waConfirm = document.getElementById('waConfirm');

  const openModal = () => {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (modal) {
    modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }

  if (form) {
    // Restrict the date picker to today onward
    const dateInput = form.querySelector('input[name="date"]');
    if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

    const field = n => (form.elements[n] && form.elements[n].value ? form.elements[n].value.trim() : '');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const ref = 'CRWN-' + Math.floor(100000 + Math.random() * 900000);
      const data = {
        Reference: ref,
        Name: field('name'),
        Phone: field('phone'),
        Email: field('email'),
        Date: field('date'),
        Time: field('time'),
        Notes: field('notes') || '—'
      };

      // 1) Arm the modal's WhatsApp button with a pre-filled message to the shop
      const waLines = [
        `*New booking — ${ref}*`,
        `Name: ${data.Name}`,
        `Phone: ${data.Phone}`,
        `Email: ${data.Email}`,
        `When: ${data.Date} at ${data.Time}`,
        data.Notes !== '—' ? `Notes: ${data.Notes}` : null
      ].filter(Boolean);
      if (waConfirm) {
        waConfirm.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waLines.join('\n'))}`;
      }

      // 2) Email the booking via Web3Forms (silent; runs only once a real key is set)
      if (WEB3FORMS_KEY && WEB3FORMS_KEY.indexOf('YOUR-') !== 0) {
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          keepalive: true,
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `New booking ${ref} — Crowned`,
            from_name: 'Crowned Website',
            ...data
          })
        }).catch(() => { /* email is best-effort; WhatsApp remains the instant channel */ });
      }

      // 3) Confirm on screen
      if (confirmNum) confirmNum.textContent = ref;
      openModal();
      form.reset();
    });
  }

  /* ─── SCROLL PROGRESS FILAMENT ─── */
  const progress = document.getElementById('scrollProgress');
  if (progress) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      progress.style.transform = `scaleX(${pct})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  /* ─── CINEMATIC SMOOTH SCROLL (anchor links) ─── */
  const easeOutQuart = t => 1 - Math.pow(1 - t, 4);
  function smoothScrollTo(targetY, duration = 1100) {
    const startY = window.scrollY;
    const distance = targetY - startY;
    const startTime = performance.now();
    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      window.scrollTo(0, startY + distance * easeOutQuart(t));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const headerH = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH + 1;
      smoothScrollTo(top, 1100);
    });
  });

  /* ─── IMAGE HOT-SWAP HELPER ─── */
  // When images are added to assets/images/ matching data-replace="key",
  // they will swap in automatically if the file exists.
  // Naming convention: data-replace="about-portrait" → assets/images/about.jpg
  // For barbers/gallery use the literal key as filename (barber-1.jpg, gallery-3.jpg)
  const swapMap = {
    'about-portrait': 'assets/images/about.jpg'
  };
  document.querySelectorAll('[data-replace]').forEach(el => {
    const key = el.dataset.replace;
    const src = swapMap[key] || `assets/images/${key}.jpg`;
    const probe = new Image();
    probe.onload = () => {
      el.style.backgroundImage = `url(${src})`;
      el.style.backgroundSize = 'cover';
      el.style.backgroundPosition = 'center';
      el.querySelectorAll('.frame-placeholder, .frame-inner').forEach(p => p.style.display = 'none');
    };
    probe.onerror = () => { /* keep placeholder */ };
    probe.src = src;
  });

})();
