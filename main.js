'use strict';

const rm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;



/* ── Nav scroll ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Mobile menu ── */
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');
burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

/* ── Active nav link ── */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.querySelectorAll('a').forEach(a => {
        a.hash === '#' + e.target.id
          ? a.setAttribute('aria-current', 'location')
          : a.removeAttribute('aria-current');
      });
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('section[id]').forEach(s => io.observe(s));
}

/* ── Intro animation ── */
(function initIntro() {
  const seq = [
    { sel: '.hero-status',  delay: 0    },
    { sel: '.h1-line-1',    delay: 120  },
    { sel: '.h1-line-2',    delay: 240  },
    { sel: '.h1-line-3',    delay: 360  },
    { sel: '.hero-roles',   delay: 480  },
    { sel: '.hero-bio',     delay: 580  },
    { sel: '.hero-actions', delay: 680  },
    { sel: '.hero-socials', delay: 780  },
    { sel: '.hero-visual',  delay: 180  },
    { sel: '.scroll-hint',  delay: 1050 },
  ];

  if (rm) return; // skip if reduced motion preference

  seq.forEach(({ sel }) => {
    const el = document.querySelector(sel);
    if (el) el.classList.add('intro-hidden');
  });

  const run = () => seq.forEach(({ sel, delay }) => {
    const el = document.querySelector(sel);
    if (!el) return;
    setTimeout(() => {
      el.classList.remove('intro-hidden');
      el.classList.add('intro-visible');
    }, delay);
  });

  document.readyState === 'loading'
    ? document.addEventListener('DOMContentLoaded', run)
    : setTimeout(run, 50);
})();

/* ── Scroll reveal ── */
(function initReveal() {
  document.querySelectorAll('.skills-grid .skill-card').forEach((el, i) => {
    el.classList.add('reveal', `reveal-d${(i % 4) + 1}`);
  });
  document.querySelectorAll('.projects-grid .proj-card').forEach((el, i) => {
    el.classList.add('reveal', `reveal-d${(i % 3) + 1}`);
  });
  document.querySelectorAll(
    '.section-head, .about-grid, .exp-entry, .contact-wrap, .edu-item, .cert-card'
  ).forEach(el => {
    if (!el.classList.contains('reveal')) el.classList.add('reveal');
  });

  if (!('IntersectionObserver' in window) || rm) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        ro.unobserve(e.target);
      }
    });
  }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => ro.observe(el));
})();

/* ── Card mouse glow ── */
document.querySelectorAll('.skill-card, .proj-card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const b = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX - b.left) / b.width  * 100) + '%');
    card.style.setProperty('--my', ((e.clientY - b.top)  / b.height * 100) + '%');
  });
});

/* ── Projects expand/collapse ── */
const toggleBtn = document.getElementById('toggle-projects');
const projGrid  = document.getElementById('projects-grid');
if (toggleBtn && projGrid) {
  toggleBtn.addEventListener('click', () => {
    const exp = projGrid.classList.toggle('expanded');
    toggleBtn.setAttribute('aria-expanded', String(exp));
    toggleBtn.querySelector('.toggle-label').textContent = exp
      ? 'Show fewer'
      : 'Show all 16 projects';
    const svg = toggleBtn.querySelector('svg');
    if (svg) svg.style.transform = exp ? 'rotate(180deg)' : '';
  });
}

/* ── Footer year ── */
const yr = document.getElementById('yr');
if (yr) yr.textContent = new Date().getFullYear();