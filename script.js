/* ============================
   Portfolio — Interactive Script
   ============================ */

'use strict';

// ---- Mobile nav toggle ----
(function initNav() {
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  // Close menu when a link is clicked
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// ---- Skill bar animation on scroll ----
(function initSkillBars() {
  const cards = document.querySelectorAll('.skill-card[data-skill]');
  if (!cards.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      const bar  = card.querySelector('.skill-card__bar');
      if (bar) bar.style.width = card.dataset.skill + '%';
      observer.unobserve(card);
    });
  }, { threshold: 0.3 });

  cards.forEach(card => observer.observe(card));
})();

// ---- Animated counters ----
(function initCounters() {
  const nums = document.querySelectorAll('[data-count]');
  if (!nums.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      let current  = 0;
      const step   = Math.max(1, Math.ceil(target / 40));
      const timer  = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current + suffix;
      }, 35);
      observer.unobserve(el);
    });
  }, { threshold: 0.6 });

  nums.forEach(el => observer.observe(el));
})();

// ---- Project filter ----
(function initFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const grid = document.getElementById('projectsGrid');
  if (!btns.length || !grid) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      grid.querySelectorAll('.project-card').forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.transition = 'opacity .3s, transform .3s';
        if (show) {
          card.style.opacity    = '1';
          card.style.transform  = 'scale(1)';
          card.style.pointerEvents = '';
          card.removeAttribute('hidden');
        } else {
          card.style.opacity    = '0';
          card.style.transform  = 'scale(.95)';
          card.style.pointerEvents = 'none';
        }
      });
    });
  });
})();

// ---- Fade-up on scroll ----
(function initFadeUp() {
  const targets = document.querySelectorAll(
    '.skill-card, .project-card, .stat, .about__text, .contact-form'
  );
  if (!targets.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.style.animationDelay  = (i % 4) * 0.1 + 's';
      el.classList.add('fade-up');
      observer.unobserve(el);
    });
  }, { threshold: 0.15 });

  targets.forEach(el => observer.observe(el));
})();

// ---- Contact form (demo) ----
(function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const btn = form.querySelector('[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Message envoyé ✓';
    btn.disabled = true;
    btn.style.background = 'var(--accent-3)';

    setTimeout(() => {
      btn.textContent = orig;
      btn.disabled = false;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
})();

// ---- Smooth active nav link highlight on scroll ----
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks  = document.querySelectorAll('.nav__links a');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
})();
