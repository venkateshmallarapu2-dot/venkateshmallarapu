/* ══════════════════════════════════════════════════════════════
   script.js — Venkatesh Mallarapu Portfolio
   Nav · Cursor · Particles · Parallax · Scroll reveal ·
   Project tilt · Avatar modal wiring · Floating assistant ·
   Intro voice
   ══════════════════════════════════════════════════════════════ */
'use strict';

import { AvatarModal, TOPIC_SCRIPTS } from './avatar.js';

/* ─── Utility ─── */
const $  = id  => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ════════════════════════════════
   1. CUSTOM CURSOR
   ════════════════════════════════ */
(function initCursor() {
  if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
  const dot  = $('cursor-dot');
  const ring = $('cursor-ring');
  if (!dot || !ring) return;
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });
  (function animRing() {
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  })();
  document.addEventListener('mousedown', () => ring.style.transform = 'translate(-50%,-50%) scale(0.7)');
  document.addEventListener('mouseup',   () => ring.style.transform = 'translate(-50%,-50%) scale(1)');
})();

/* ════════════════════════════
   2. NAVIGATION
   ════════════════════════════ */
const navEl    = $('nav');
const burger   = $('burger');
const navLinks = $('n-links');

window.addEventListener('scroll', () => navEl.classList.toggle('scrolled', window.scrollY > 30), { passive: true });

burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

if ('IntersectionObserver' in window) {
  const sObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.querySelectorAll('a:not(.n-cta)').forEach(a => {
        a.hash === '#' + e.target.id
          ? a.setAttribute('aria-current', 'location')
          : a.removeAttribute('aria-current');
      });
    });
  }, { threshold: 0.4 });
  $$('section[id]').forEach(s => sObs.observe(s));
}

/* ════════════════════════════
   3. HERO PARTICLE CANVAS
   ════════════════════════════ */
(function initParticles() {
  if (reducedMotion) return;
  const canvas = $('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const pts = [];

  function resize() { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }
  window.addEventListener('resize', resize, { passive: true });
  resize();

  for (let i = 0; i < 65; i++) pts.push({
    x: Math.random() * canvas.width,  y: Math.random() * canvas.height,
    vx: (Math.random()-.5)*.28,       vy: (Math.random()-.5)*.28,
    r: Math.random()*1.8+.4,          a: Math.random()*.4+.08
  });

  (function draw() {
    resize();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pts.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(0,212,255,${p.a})`; ctx.fill();
    });
    for (let i = 0; i < pts.length; i++) for (let j = i+1; j < pts.length; j++) {
      const d = Math.hypot(pts[i].x-pts[j].x, pts[i].y-pts[j].y);
      if (d < 100) {
        ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
        ctx.strokeStyle = `rgba(0,212,255,${.07*(1-d/100)})`; ctx.lineWidth=.5; ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  })();
})();

/* ════════════════════════════════════════
   4. AVATAR 3D PARALLAX (hero)
   ════════════════════════════════════════ */
(function initParallax() {
  if (reducedMotion) return;
  const frame = document.querySelector('.avatar-frame');
  if (!frame) return;
  let tx = 0, ty = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => {
    tx = ((e.clientX/window.innerWidth )-.5)*12;
    ty = ((e.clientY/window.innerHeight)-.5)*-8;
  });
  (function anim() {
    cx += (tx-cx)*.06; cy += (ty-cy)*.06;
    frame.style.transform = `perspective(1200px) rotateY(${cx}deg) rotateX(${cy}deg)`;
    requestAnimationFrame(anim);
  })();
})();

/* ════════════════════════════
   5. SCROLL REVEAL
   ════════════════════════════ */
const revealEls = $$(
  '.sk-card,.p-card,.edu-row,.exp-card,.about-text,.sec-head,' +
  '.h-badge,.h1,.h-role,.h-sub,.h-cta,.h-soc,.cert-card,.contact-layout'
);
revealEls.forEach(el => el.classList.add('appear'));
if ('IntersectionObserver' in window && !reducedMotion) {
  const rObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); rObs.unobserve(e.target); }});
  }, { threshold: 0.07 });
  revealEls.forEach(el => rObs.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('show'));
}

/* ════════════════════════════
   6. CARD GLOW ON HOVER
   ════════════════════════════ */
$$('.sk-card, .p-card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const b = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX-b.left)/b.width *100)+'%');
    card.style.setProperty('--my', ((e.clientY-b.top )/b.height*100)+'%');
  });
});

/* ════════════════════════════════════════════════════
   7. AVATAR MODAL + ALL INTERACTIVE TRIGGERS
   ════════════════════════════════════════════════════ */
const avatar = new AvatarModal();

// Map skill card index → script key
const SKILL_KEYS = [
  'skill_programming','skill_ml','skill_dl','skill_mlops','skill_libs',
  'skill_eda','skill_tools','skill_dsa','skill_genai','skill_governance','skill_search'
];

// About highlights
$$('.about-highlight').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.guideKey || 'about';
    avatar.open(key);
  });
});

// Skill cards
$$('.sk-card').forEach((card, i) => {
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', 'Click to hear about ' + (card.querySelector('h3')?.textContent || 'this skill'));
  const handler = () => avatar.open(SKILL_KEYS[i] || 'about');
  card.addEventListener('click', handler);
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }
  });
});

// Project cards — build script dynamically from card content
$$('.p-card').forEach(card => {
  card.setAttribute('aria-label', 'Click to hear about ' + (card.querySelector('h3')?.textContent || 'this project'));
  card.addEventListener('click', e => {
    if (e.target.closest('a')) return;   // let GitHub link through
    const title    = card.querySelector('h3')?.textContent?.trim() || 'Project';
    const pText    = card.querySelector('p')?.textContent?.trim() || '';
    const tags     = [...card.querySelectorAll('.p-tags span')].map(s => s.textContent).join(', ');
    const ghAnchor = card.querySelector('.p-link');
    const ghUrl    = ghAnchor?.href || '';

    // Build a readable script from the paragraph
    const sents = pText.match(/[^.!?]+[.!?]+/g) || [pText];
    const intro  = sents.slice(0, 2).join(' ').trim();
    const detail = sents.slice(2, 5).join(' ').trim();
    const speakText = `${title}. ${intro} ${detail ? 'Here is more detail: ' + detail : ''} The technologies I used include: ${tags}.`;

    const bullets = [
      { label: 'Overview',   value: sents[0]?.trim() },
      { label: 'Approach',   value: sents.slice(1,3).join(' ').trim() },
      { label: 'Tech stack', value: tags }
    ].filter(b => b.value);

    // Find a result sentence
    const outcome = sents.find(s => /\b(achiev|accuracy|r²|f1|percent|result|deliver)\w*/i.test(s));
    if (outcome) bullets.push({ label: 'Result', value: outcome.trim() });

    avatar.open('project', { title, chip: 'Project', text: speakText, bullets, githubUrl: ghUrl });
  });
});

// Experience card
$$('.exp-card').forEach(card => {
  card.addEventListener('click', e => {
    if (e.target.closest('a,button')) return;
    avatar.open('experience');
  });
});

// Education rows
const eduKeys = ['edu_btech', 'edu_intermediate', 'edu_ssc'];
$$('.edu-row').forEach((row, i) => {
  row.tabIndex = 0;
  row.setAttribute('role', 'button');
  row.setAttribute('aria-label', 'Click to hear about ' + (row.querySelector('h3')?.textContent || 'this qualification'));
  const handler = () => avatar.open(eduKeys[i] || 'edu_btech');
  row.addEventListener('click', handler);
  row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }});
});

// Certification cards
const certKeys = ['cert_ml', 'cert_ds'];
$$('.cert-card').forEach((card, i) => {
  card.setAttribute('aria-label', 'Click to hear about this certification');
  const handler = () => avatar.open(certKeys[i] || 'cert_ml');
  card.addEventListener('click', handler);
});

// Contact section links
$$('.contact-link-item').forEach(item => {
  item.addEventListener('click', e => {
    // Only open modal if it's not a real download/external link
    const href = item.getAttribute('href') || '';
    if (!href.startsWith('mailto') && !href.startsWith('http') && !href.endsWith('.pdf')) return;
    // Let the browser handle it; also narrate contact info once
  });
});

/* ════════════════════════════════════════
   8. FLOATING AI ASSISTANT (bottom-right)
   ════════════════════════════════════════ */
(function initFloatingAssistant() {
  const bubble  = $('ai-bubble');
  const panel   = $('ai-panel');
  const closeBtn = $('ai-close');
  if (!bubble) return;

  bubble.addEventListener('click', () => {
    // Toggle the small panel first
    const open = panel.classList.toggle('open');
    bubble.setAttribute('aria-expanded', String(open));
  });

  // "Open full avatar" from panel — open intro modal
  $('ai-replay')?.addEventListener('click', () => {
    panel.classList.remove('open');
    bubble.setAttribute('aria-expanded', 'false');
    avatar.open('intro');
  });

  $('ai-stop')?.addEventListener('click', () => {
    speechSynthesis?.cancel();
    panel.classList.remove('open');
    bubble.setAttribute('aria-expanded', 'false');
  });

  if (closeBtn) closeBtn.addEventListener('click', () => {
    panel.classList.remove('open');
    bubble.setAttribute('aria-expanded', 'false');
  });
})();

/* ════════════════════════════════════════
   9. HERO INTRO VOICE (auto-play once)
      Lightweight — speaks without opening modal
   ════════════════════════════════════════ */
(function initIntroVoice() {
  let played = false;
  const introText = "Hello! Welcome to my portfolio. I'm Venkatesh Mallarapu, a 2026 Computer Science Engineering graduate and an aspiring AI and Machine Learning Engineer. Click any section below to hear me explain it!";

  function playIntro() {
    if (played || !window.speechSynthesis) return;
    played = true;

    const subtitleEl = $('intro-subtitle');
    const waveEl     = $('speak-wave');

    const utter      = new SpeechSynthesisUtterance(introText);
    utter.lang       = 'en-US';
    utter.rate       = 0.93;
    utter.pitch      = 1.04;
    utter.volume     = 1;

    // Pick best voice
    const pickVoice = () => {
      const voices = speechSynthesis.getVoices();
      return voices.find(v => v.lang.startsWith('en') &&
        (v.name.includes('Google') || v.name.includes('Microsoft') || v.name.includes('Natural')))
        || voices.find(v => v.lang.startsWith('en-US'))
        || null;
    };
    const v = pickVoice();
    if (v) utter.voice = v;
    else speechSynthesis.onvoiceschanged = () => { const vv = pickVoice(); if (vv) utter.voice = vv; };

    utter.onstart = () => {
      if (waveEl) waveEl.classList.add('active');
      if (subtitleEl) subtitleEl.classList.add('visible');
    };
    utter.onboundary = e => {
      if (e.name !== 'word' || !subtitleEl) return;
      const word = introText.slice(e.charIndex).match(/^\S+/)?.[0] || '';
      subtitleEl.textContent = subtitleEl.textContent
        ? subtitleEl.textContent + ' ' + word
        : word;
    };
    utter.onend = () => {
      if (waveEl) waveEl.classList.remove('active');
      setTimeout(() => { if (subtitleEl) subtitleEl.classList.remove('visible'); }, 1500);
    };

    speechSynthesis.cancel();
    setTimeout(() => speechSynthesis.speak(utter), 60);
  }

  // Auto-play when hero is visible
  if ('IntersectionObserver' in window) {
    const heroEl = document.getElementById('hero');
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { obs.disconnect(); setTimeout(playIntro, 1400); }
    }, { threshold: 0.5 });
    if (heroEl) obs.observe(heroEl);
  }

  $('btn-replay')?.addEventListener('click', () => {
    played = false;
    speechSynthesis.cancel();
    const sub = $('intro-subtitle');
    if (sub) sub.textContent = '';
    playIntro();
  });

  $('btn-stop')?.addEventListener('click', () => {
    speechSynthesis.cancel();
    const sub = $('intro-subtitle');
    if (sub) { sub.classList.remove('visible'); sub.textContent = ''; }
    const wv = $('speak-wave');
    if (wv) wv.classList.remove('active');
  });

  $('btn-mute')?.addEventListener('click', function() {
    // Toggle: if speech running, cancel it
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
      this.innerHTML = '<i class="fas fa-volume-mute" aria-hidden="true"></i> Unmute';
      this.classList.add('active');
      this.dataset.muted = '1';
    } else if (this.dataset.muted === '1') {
      this.innerHTML = '<i class="fas fa-volume-up" aria-hidden="true"></i> Mute';
      this.classList.remove('active');
      delete this.dataset.muted;
    }
  });
})();

/* ════════════════════════════
   10. SHOW / HIDE ALL PROJECTS
   ════════════════════════════ */
const projGrid = document.querySelector('.proj-grid');
const projMore = document.querySelector('.projects-more');
if (projMore && projGrid) {
  projMore.addEventListener('click', () => {
    const exp = projGrid.classList.toggle('show-all');
    projMore.setAttribute('aria-expanded', String(exp));
    projMore.innerHTML = exp
      ? 'Show featured <span aria-hidden="true">↑</span>'
      : 'Show all projects <span aria-hidden="true">↓</span>';
  });
}

/* ─── Footer year ─── */
const yr = $('current-year');
if (yr) yr.textContent = new Date().getFullYear();
