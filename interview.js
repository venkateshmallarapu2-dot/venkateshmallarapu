/* ═══════════════════════════════════════════════════════════
   interview.js — AI Speaker Panel
   3D photo + voice beside explanation, works on all devices.
   Vanilla JS. No frameworks. No external APIs.
   ═══════════════════════════════════════════════════════════ */
'use strict';

(function () {

/* ════════════════════════════════════════
   1. TOPIC SCRIPTS
   ════════════════════════════════════════ */
const SCRIPTS = {
  home: {
    chip: 'Welcome', title: "Hi, I'm Venkatesh Mallarapu",
    text: "Hello and welcome to my portfolio! I'm Venkatesh Mallarapu — a 2026 Computer Science Engineering graduate and an aspiring AI and Machine Learning Engineer. I love building intelligent applications, working with data, and creating real-world solutions. Feel free to explore my work, and ask me anything using the input below!",
    bullets: []
  },
  about: {
    chip: 'About Me', title: 'Let me introduce myself',
    text: "I'm Venkatesh Mallarapu, a final-year Computer Science Engineering student at Holy Mary Institute of Technology and Science, graduating in 2026. I'm based in Khammam, India, and I'm passionate about AI, Machine Learning, and building intelligent software. I completed a Data Science internship at Evoastra Ventures, where I worked on supply chain optimisation and demand forecasting using real-world data.",
    bullets: [
      {l:'Degree',   v:'B.Tech CSE — Holy Mary Institute of Technology and Science, 2026'},
      {l:'Location', v:'Khammam, India — open to remote work worldwide'},
      {l:'Intern',   v:'Data Scientist @ Evoastra Ventures (Feb–Apr 2026)'},
      {l:'Looking',  v:'Full-time Data Scientist or AI/ML Engineer role'}
    ]
  },
  skills: {
    chip: 'Skills', title: 'What I work with',
    text: "My core language is Python — I use it for data processing, ML model training, and building REST APIs with Flask. For Machine Learning I work with Random Forest, XGBoost, SVM, and neural networks using Scikit-learn, TensorFlow, and Keras. I build CNNs for computer vision and LSTMs for sequence tasks. I'm also working with Generative AI — building RAG pipelines and AI agents using large language models. I deploy everything with CI/CD via GitHub Actions.",
    bullets: [
      {l:'Languages', v:'Python, SQL'},
      {l:'ML / DL',   v:'Scikit-learn, TensorFlow, Keras, Random Forest, XGBoost, SVM'},
      {l:'AI',        v:'NLP, Computer Vision, LLMs, RAG, Prompt Engineering, AI Agents'},
      {l:'DevOps',    v:'Flask, GitHub Actions, CI/CD, REST APIs'},
      {l:'Data',      v:'Pandas, NumPy, Matplotlib, Seaborn, EDA, Feature Engineering'}
    ]
  },
  projects: {
    chip: 'Projects', title: 'My featured work',
    text: "I've built over 16 projects across machine learning, deep learning, computer vision, NLP, and generative AI. My Stock Market Prediction system forecasts prices for MSFT, AAPL, and S&P 500 using Random Forest, served through a Flask API. My Handwritten Character Recognition CNN achieves 92 percent accuracy on the EMNIST dataset. I also built an AI Company Intelligence Agent using a ReAct loop, and an AI Interview Assistant powered by LLMs with speech recognition.",
    bullets: [
      {l:'Total',   v:'16+ projects on GitHub'},
      {l:'Featured',v:'Stock Prediction, Handwriting CNN, AI Agent, Fraud Detection'},
      {l:'Stack',   v:'Python, TensorFlow, Flask, Node.js, TypeScript'},
      {l:'Domains', v:'ML, Deep Learning, NLP, Computer Vision, Generative AI'}
    ]
  },
  experience: {
    chip: 'Experience', title: 'Evoastra Ventures — Data Scientist Intern',
    text: "I completed a two-month Data Science internship at Evoastra Ventures from February to April 2026. I ran full EDA pipelines on real business datasets, built Random Forest and SVM models for supply chain optimisation that improved forecast accuracy by about 15 percent, and deployed them through Flask REST APIs. I also set up CI/CD pipelines using GitHub Actions and built dashboards in Matplotlib and Seaborn for stakeholders.",
    bullets: [
      {l:'Company',     v:'Evoastra Ventures'},
      {l:'Role',        v:'Data Scientist Intern'},
      {l:'Period',      v:'February 2026 – April 2026'},
      {l:'Achievement', v:'~15% improvement in demand forecasting accuracy'},
      {l:'Stack',       v:'Python, Scikit-learn, Flask, GitHub Actions, Pandas, Seaborn'}
    ]
  },
  education: {
    chip: 'Education', title: 'My academic background',
    text: "I'm completing my B.Tech in Computer Science at Holy Mary Institute of Technology and Science, graduating in 2026 with 75.9 percent. Before that I scored 84.9 percent in Intermediate MPC at TMRJC Sathupally. And I'm very proud of my SSC result — I scored a perfect 100 percent at St. Ann's High School in Venkatapuram. That perfect score reflects the work ethic I bring to everything I do.",
    bullets: [
      {l:'B.Tech CSE', v:'Holy Mary Institute — 75.9% — 2022–2026'},
      {l:'Intermediate',v:'TMRJC Sathupally — 84.9% — MPC'},
      {l:'SSC',        v:"St. Ann's High School, Venkatapuram — 100% 🏆 Perfect score"}
    ]
  },
  certifications: {
    chip: 'Certifications', title: 'My credentials',
    text: "I hold two key certifications. The first is from Visualpath Data Science, covering Machine Learning, Python, and AI — including supervised and unsupervised learning and deep learning fundamentals. The second is from Tutedude, a practical Data Science programme covering EDA, statistical modelling, feature engineering, and end-to-end ML workflows. These complement my degree and hands-on project experience.",
    bullets: [
      {l:'Cert 1', v:'Machine Learning, Python & AI — Visualpath Data Science'},
      {l:'Cert 2', v:'Data Science — Tutedude'},
      {l:'Topics', v:'ML, DL, EDA, Statistics, Feature Engineering, AI Projects'}
    ]
  },
  contact: {
    chip: 'Contact', title: "Let's connect",
    text: "I'm open to full-time roles, internships, and freelance projects in Data Science and AI — remote or on-site. You can email me at venkateshmallarapu2 at gmail dot com, connect with me on LinkedIn, or check out my work on GitHub. I respond quickly and I'm always excited to talk about data, AI, and technology.",
    bullets: [
      {l:'Email',    v:'venkateshmallarapu2@gmail.com'},
      {l:'LinkedIn', v:'linkedin.com/in/venkatesh-mallarapu-b69853380'},
      {l:'GitHub',   v:'github.com/venkateshmallarapu2-dot'},
      {l:'Open to',  v:'Full-time, Internship, Freelance — Remote worldwide'}
    ]
  }
};

/* ════════════════════════════════════════
   2. Q&A KNOWLEDGE BASE
   ════════════════════════════════════════ */
const QA = [
  {k:['hello','hi','hey','greet'],          a:"Hi there! I'm Venkatesh Mallarapu. Feel free to explore my portfolio and ask me anything!"},
  {k:['name','who are you','introduce'],    a:"I'm Venkatesh Mallarapu, a 2026 CSE graduate and aspiring AI/ML Engineer from Khammam, India."},
  {k:['background','about yourself'],       a:"I'm a final-year B.Tech CSE student passionate about AI and Machine Learning. I interned at Evoastra Ventures as a Data Scientist, working on real-world forecasting problems."},
  {k:['python','programming','language'],   a:"Python is my primary language — I use it for data processing, ML model training, Flask APIs, and automation. I also work with SQL for database queries."},
  {k:['machine learning','ml','model'],     a:"I work with Random Forest, XGBoost, SVM, KNN, and Naive Bayes for classification and regression tasks, using Scikit-learn with cross-validation and GridSearchCV tuning."},
  {k:['deep learning','neural','cnn','lstm'],a:"I build CNNs for computer vision tasks — including a handwriting recogniser at 92% accuracy — and LSTMs for time series. I use TensorFlow and Keras."},
  {k:['nlp','text','language model','llm'], a:"I work with NLP for text classification and LLM integration. I've built an AI Interview Assistant using LLMs with speech recognition and an AI Agent with a ReAct reasoning loop."},
  {k:['generative','rag','agent','gpt'],    a:"I build RAG pipelines combining retrieval with LLM generation, design AI agents using the ReAct pattern, and use prompt engineering for structured outputs."},
  {k:['computer vision','image','opencv'],  a:"I've built CNNs for image classification, a plant disease detector, and a real-time person tracking system using OpenCV and deep learning."},
  {k:['flask','api','deploy','rest'],       a:"I deploy ML models as Flask REST APIs with Pickle serialisation, secure endpoints, and CI/CD automation via GitHub Actions for reproducible deployments."},
  {k:['tensorflow','keras','framework'],    a:"I use TensorFlow and Keras for building and training deep learning models — CNNs, RNNs, and LSTMs — with data augmentation and batch normalisation."},
  {k:['sql','database','data'],             a:"I use SQL for data extraction, aggregation, and analysis. Combined with Pandas and NumPy, it covers my full data processing pipeline."},
  {k:['evoastra','internship','experience'],a:"At Evoastra Ventures I ran EDA pipelines, built Random Forest and SVM models for supply chain optimisation that improved accuracy by ~15%, and deployed them via Flask REST APIs."},
  {k:['education','degree','college','university','btech'],a:"I'm completing B.Tech CSE at Holy Mary Institute of Technology and Science, graduating in 2026 with 75.9%. I scored 100% in SSC and 84.9% in Intermediate."},
  {k:['ssc','100','perfect','school'],      a:"I scored a perfect 100% in my SSC at St. Ann's High School in Venkatapuram — something I'm very proud of. It reflects my work ethic and attention to detail."},
  {k:['certification','certificate'],       a:"I hold certifications from Visualpath Data Science (ML, Python & AI) and Tutedude (Data Science) covering EDA, ML workflows, and AI project implementation."},
  {k:['project','github','work','build'],   a:"I've built 16+ projects including Stock Market Prediction, Handwritten Character Recognition (92% accuracy), AI Company Intelligence Agent, Credit Card Fraud Detection, and more — all on GitHub."},
  {k:['stock','market','prediction'],       a:"My Stock Market Prediction project uses a Random Forest Regressor with rolling average and lag features to forecast prices for MSFT, AAPL, IBM, and S&P 500, served via a Flask REST API."},
  {k:['fraud','credit card'],               a:"My Credit Card Fraud Detection system uses SMOTE oversampling and Random Forest with 200 estimators, optimised for Precision and Recall on the minority fraud class — which is less than 0.2% of data."},
  {k:['handwriting','character','emnist'],  a:"My Handwritten Character Recognition CNN is trained on the EMNIST Balanced dataset — 814,000 images across 62 character classes — achieving 92% top-1 accuracy with sub-100ms inference."},
  {k:['contact','email','reach','hire','connect'],a:"You can reach me at venkateshmallarapu2@gmail.com, connect on LinkedIn at venkatesh-mallarapu-b69853380, or check my work on GitHub at venkateshmallarapu2-dot."},
  {k:['available','open','job','full time','remote','opportunity'],a:"Yes! I'm actively looking for full-time Data Scientist or AI/ML Engineer roles, internships, or freelance projects. I'm open to remote work worldwide."},
  {k:['location','india','where','based'],  a:"I'm based in Khammam, Telangana, India. I'm open to relocation and remote work."},
  {k:['skill','technology','tech'],         a:"My core skills are Python, Machine Learning, Deep Learning (TensorFlow/Keras), NLP, Computer Vision, Generative AI with LLMs, MLOps with GitHub Actions, and Flask REST APIs."},
  {k:['strongest','best at','expert'],      a:"My strongest skills are end-to-end ML engineering — taking a problem from raw data all the way to a deployed API — and deep learning for computer vision and NLP tasks."},
  {k:['goal','aim','plan','future'],        a:"My goal is to work as a Data Scientist or AI Engineer, building production ML systems that solve real-world problems at scale."},
  {k:['challenge','difficult','hard'],      a:"One of my biggest learning challenges was handling class imbalance in fraud detection. I used SMOTE oversampling and optimised for F1-score rather than accuracy, which was a key insight."},
  {k:['team','work with','collaborate'],    a:"I enjoy working in teams — I believe good ML products come from clear communication between data scientists, engineers, and stakeholders."},
  {k:['why hire','value','contribute'],     a:"I bring a full-stack ML mindset — I can explore data, build a model, evaluate it properly, and deploy it as a production API. I learn fast and work with real-world constraints in mind."},
  {k:['resume','cv','download'],            a:"You can download my resume from the Download CV button on the homepage, or from the contact section."},
  {k:['thanks','thank you','great'],        a:"Thank you! It's great talking with you. Feel free to ask anything else or explore my projects on GitHub."}
];

function findAnswer(question) {
  const q = question.toLowerCase().trim();
  let best = null, bestScore = 0;
  for (const item of QA) {
    let score = 0;
    for (const kw of item.k) {
      if (q.includes(kw)) score += kw.split(' ').length > 1 ? 3 : 1;
    }
    if (score > bestScore) { bestScore = score; best = item; }
  }
  if (best && bestScore > 0) return best.a;
  // contextual fallback
  const ctx = currentTopic ? SCRIPTS[currentTopic] : null;
  if (ctx) return `That's a great question! In the context of ${ctx.chip}: ${ctx.text.slice(0, 150)}...`;
  return "Great question! For anything specific, feel free to email me at venkateshmallarapu2@gmail.com and I'll reply promptly.";
}

/* ════════════════════════════════════════
   3. DOM REFS
   ════════════════════════════════════════ */
const panel       = document.getElementById('iv-panel');
const fab         = document.getElementById('iv-fab');
const closeBtn    = document.getElementById('iv-close-btn');
const chipEl      = document.getElementById('iv-chip-el');
const titleEl     = document.getElementById('iv-title-el');
const bulletsEl   = document.getElementById('iv-bullets-el');
const subtitleEl  = document.getElementById('iv-subtitle-el');
const waveEl      = document.getElementById('iv-wave-el');
const badgeDotEl  = document.getElementById('iv-badge-dot');
const qaField     = document.getElementById('iv-qa-field');
const qaSendBtn   = document.getElementById('iv-qa-send-btn');
const micBtn      = document.getElementById('iv-mic-btn-el');
const qaAnswerEl  = document.getElementById('iv-qa-answer-el');
const ctrlPlay    = document.getElementById('iv-ctrl-play');
const ctrlPause   = document.getElementById('iv-ctrl-pause');
const ctrlReplay  = document.getElementById('iv-ctrl-replay');
const ctrlMute    = document.getElementById('iv-ctrl-mute');
const exprCanvas  = document.getElementById('iv-expr-canvas');
const fabRing     = fab ? fab.querySelector('.iv-fab-ring') : null;
const frameInner  = document.querySelector('.iv-frame-inner');

let currentTopic  = null;
let currentText   = '';
let muted         = false;
let recognizing   = false;
let recog         = null;
let lastFocus     = null;

/* ════════════════════════════════════════
   4. SPEECH ENGINE
   ════════════════════════════════════════ */
const synth = window.speechSynthesis;

function pickVoice() {
  if (!synth) return null;
  const voices = synth.getVoices();
  // Priority: Google/Microsoft natural male voices first
  const pref = ['Google UK English Male','Microsoft Ryan','Google US English',
                 'Daniel','Alex','Google','Microsoft','Premium','Enhanced','Natural'];
  for (const p of pref) {
    const v = voices.find(v => v.name.includes(p) && v.lang.startsWith('en'));
    if (v) return v;
  }
  return voices.find(v => v.lang.startsWith('en-')) || voices[0] || null;
}

// Voices load async on some browsers
if (synth && synth.onvoiceschanged !== undefined) {
  synth.onvoiceschanged = () => {}; // trigger load
}

let ampInterval = null;
let currentAmp  = 0;

function startAmpSim() {
  stopAmpSim();
  let t = 0;
  ampInterval = setInterval(() => {
    t += 0.1;
    currentAmp = Math.max(0,
      0.3 + Math.sin(t * 2.5) * 0.25
          + Math.sin(t * 5.2) * 0.12
          + Math.sin(t * 1.1) * 0.18
          + (Math.random() * 0.08)
    );
  }, 40);
}
function stopAmpSim() {
  if (ampInterval) { clearInterval(ampInterval); ampInterval = null; }
  currentAmp = 0;
}

function setSpeaking(val) {
  panel.classList.toggle('iv-speaking', val);
  waveEl && waveEl.classList.toggle('iv-active', val);
  if (fab) fab.classList.toggle('iv-fab-speaking', val);
  if (frameInner) frameInner.classList.toggle('iv-speaking-tilt', val);
  if (val) startAmpSim(); else stopAmpSim();
  syncControls(val);
}

function syncControls(playing) {
  if (ctrlPlay)  ctrlPlay.disabled  = playing;
  if (ctrlPause) ctrlPause.disabled = !playing;
}

function speak(text) {
  if (!synth || muted) return;
  synth.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang   = 'en-US';
  utter.rate   = 0.92;
  utter.pitch  = 1.03;
  utter.volume = 1;
  const v = pickVoice();
  if (v) utter.voice = v;

  if (subtitleEl) subtitleEl.textContent = '';

  utter.onboundary = e => {
    if (e.name !== 'word' || !subtitleEl) return;
    const word = text.slice(e.charIndex).match(/^\S+/)?.[0] || '';
    subtitleEl.textContent = subtitleEl.textContent
      ? subtitleEl.textContent + ' ' + word
      : word;
  };
  utter.onstart = () => setSpeaking(true);
  utter.onend   = () => { setSpeaking(false); if (subtitleEl) setTimeout(() => { subtitleEl.textContent = ''; }, 1500); };
  utter.onerror = () => setSpeaking(false);

  // Chrome bug workaround
  setTimeout(() => synth.speak(utter), 60);
}

function stopSpeech() {
  if (synth) synth.cancel();
  setSpeaking(false);
}

/* ════════════════════════════════════════
   5. EXPRESSION ENGINE (Canvas)
   ════════════════════════════════════════ */
(function ExprEngine() {
  if (!exprCanvas) return;
  const ctx = exprCanvas.getContext('2d');
  let blinking = false, blinkProg = 0, nextBlink = Date.now() + 2000 + Math.random() * 3000;
  let mouthOpen = 0, headDy = 0, running = false;

  function resize() {
    const p = exprCanvas.parentElement;
    exprCanvas.width  = p.offsetWidth  || 200;
    exprCanvas.height = p.offsetHeight || 260;
  }

  function lerp(a, b, t) { return a + (b - a) * t; }

  function drawFrame() {
    if (!running) return;
    resize();
    const W = exprCanvas.width, H = exprCanvas.height;
    ctx.clearRect(0, 0, W, H);

    // Face metrics (percentage-based, tuned for portrait photo)
    const eyeLX = W * 0.42, eyeRX = W * 0.58, eyeY = H * 0.355;
    const eyeW  = W * 0.090, eyeH  = H * 0.028;
    const mX    = W * 0.50,  mY    = H * 0.620;
    const mW    = W * 0.130;

    // ── Blink ──
    const now = Date.now();
    if (!blinking && now > nextBlink) { blinking = true; blinkProg = 0; }
    if (blinking) {
      blinkProg += 0.1;
      if (blinkProg >= 1) {
        blinking = false;
        nextBlink = now + 2200 + Math.random() * 4000;
        blinkProg = 0;
      }
    }
    const bc = blinking ? (blinkProg < 0.5 ? blinkProg * 2 : (1 - blinkProg) * 2) : 0;
    if (bc > 0.03) {
      ctx.save();
      ctx.globalAlpha = Math.min(bc * 0.94, 0.92);
      ctx.fillStyle = '#1a1510'; // neutral shadow tone matching portrait
      const eh = eyeH * 1.5 * bc;
      ctx.beginPath(); ctx.ellipse(eyeLX, eyeY, eyeW * 1.1, Math.max(eh, 0.5), 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(eyeRX, eyeY, eyeW * 1.1, Math.max(eh, 0.5), 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // ── Mouth / Lip sync ──
    mouthOpen = lerp(mouthOpen, Math.min(currentAmp, 1), 0.2);
    if (mouthOpen > 0.015) {
      const mH = mW * 0.42 * mouthOpen;
      ctx.save();
      ctx.globalAlpha = Math.min(mouthOpen * 0.85, 0.78);
      // dark mouth interior
      ctx.fillStyle = '#0a0705';
      ctx.beginPath(); ctx.ellipse(mX, mY + mH * 0.25, mW, Math.max(mH, 1), 0, 0, Math.PI * 2); ctx.fill();
      // upper lip highlight
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = '#c08060';
      ctx.beginPath(); ctx.ellipse(mX, mY - mH * 0.1, mW * 1.0, mH * 0.28, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // ── Subtle head sway via canvas transform ──
    const t = Date.now();
    const targetDy = Math.sin(t * 0.0007) * (panel.classList.contains('iv-speaking') ? 1.4 : 0.5);
    headDy = lerp(headDy, targetDy, 0.04);
    exprCanvas.style.transform = `translateY(${headDy.toFixed(2)}px)`;

    requestAnimationFrame(drawFrame);
  }

  // Start/stop with panel visibility
  const startExpr = () => { if (!running) { running = true; drawFrame(); } };
  const stopExpr  = () => { running = false; };

  window._ivExprStart = startExpr;
  window._ivExprStop  = stopExpr;
})();

/* ════════════════════════════════════════
   6. SPEECH RECOGNITION
   ════════════════════════════════════════ */
(function initRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR || !micBtn) return;

  recog = new SR();
  recog.lang = 'en-US';
  recog.interimResults = false;
  recog.maxAlternatives = 1;

  recog.onresult = e => {
    const transcript = e.results[0][0].transcript;
    if (qaField) qaField.value = transcript;
    submitQA(transcript);
  };
  recog.onerror = e => {
    recognizing = false;
    micBtn.classList.remove('iv-mic-active');
    if (qaAnswerEl) {
      qaAnswerEl.textContent = 'Mic error: ' + (e.error === 'not-allowed'
        ? 'Please allow microphone access.'
        : e.error);
      qaAnswerEl.classList.add('iv-visible');
    }
  };
  recog.onend = () => {
    recognizing = false;
    micBtn.classList.remove('iv-mic-active');
  };

  micBtn.addEventListener('click', () => {
    if (!recognizing) {
      try { recog.start(); recognizing = true; micBtn.classList.add('iv-mic-active'); }
      catch (err) { console.warn('Recognition start error:', err); }
    } else {
      recog.stop();
    }
  });
})();

/* ════════════════════════════════════════
   7. Q&A HANDLER
   ════════════════════════════════════════ */
function submitQA(question) {
  if (!question.trim()) return;
  const answer = findAnswer(question);
  if (qaAnswerEl) {
    qaAnswerEl.textContent = answer;
    qaAnswerEl.classList.add('iv-visible');
  }
  if (subtitleEl) subtitleEl.textContent = '';
  speak(answer);
  if (qaField) qaField.value = '';
}

if (qaSendBtn) qaSendBtn.addEventListener('click', () => submitQA(qaField?.value || ''));
if (qaField)   qaField.addEventListener('keydown', e => { if (e.key === 'Enter') submitQA(qaField.value); });

/* ════════════════════════════════════════
   8. OPEN / CLOSE
   ════════════════════════════════════════ */
function openPanel(topic) {
  const script = SCRIPTS[topic] || SCRIPTS.home;
  currentTopic = topic;
  currentText  = script.text;

  // populate chip + title
  if (chipEl)  chipEl.textContent  = script.chip;
  if (titleEl) titleEl.textContent = script.title;

  // populate bullets
  if (bulletsEl) {
    bulletsEl.innerHTML = '';
    script.bullets.forEach(b => {
      const row = document.createElement('div');
      row.className = 'iv-bullet';
      row.innerHTML = `<span class="iv-bullet-label">${b.l}</span><span>${b.v}</span>`;
      bulletsEl.appendChild(row);
    });
  }

  // reset Q&A
  if (qaField)    qaField.value = '';
  if (qaAnswerEl) { qaAnswerEl.textContent = ''; qaAnswerEl.classList.remove('iv-visible'); }
  if (subtitleEl) subtitleEl.textContent = '';

  // show panel
  panel.hidden = false;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => panel.classList.add('iv-open'));
  });
  document.body.style.overflow = '';  // don't lock scroll — panel is bottom corner, not fullscreen
  if (fab) { fab.style.opacity = '0'; fab.style.pointerEvents = 'none'; }

  // start expression engine
  if (window._ivExprStart) window._ivExprStart();

  // speak after short delay
  setTimeout(() => speak(script.text), 500);

  // focus close button
  requestAnimationFrame(() => closeBtn?.focus());
  lastFocus = document.activeElement;
}

function closePanel() {
  stopSpeech();
  if (recog && recognizing) { recog.stop(); }
  if (window._ivExprStop) window._ivExprStop();
  panel.classList.remove('iv-open');
  setTimeout(() => { panel.hidden = true; }, 350);
  if (fab) { fab.style.opacity = ''; fab.style.pointerEvents = ''; }
  if (lastFocus?.isConnected) lastFocus.focus();
}

// Close triggers
if (closeBtn) closeBtn.addEventListener('click', closePanel);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) closePanel(); });

// ── Controls ──
if (ctrlPlay) ctrlPlay.addEventListener('click', () => {
  if (synth?.paused) synth.resume();
  else { if (subtitleEl) subtitleEl.textContent = ''; speak(currentText); }
  syncControls(true);
});
if (ctrlPause) ctrlPause.addEventListener('click', () => {
  synth?.pause(); stopAmpSim(); setSpeaking(false);
});
if (ctrlReplay) ctrlReplay.addEventListener('click', () => {
  if (subtitleEl) subtitleEl.textContent = '';
  speak(currentText);
});
if (ctrlMute) ctrlMute.addEventListener('click', function() {
  muted = !muted;
  this.classList.toggle('iv-muted', muted);
  this.textContent = muted ? '🔇 Unmute' : '🔊 Mute';
  if (muted) stopSpeech();
});

// FAB opens home topic
if (fab) fab.addEventListener('click', () => openPanel(currentTopic || 'home'));

/* ════════════════════════════════════════
   9. WIRE PORTFOLIO TRIGGERS
   ════════════════════════════════════════ */
// Map URL hash → topic key
const HASH_MAP = {
  about:'about', skills:'skills', projects:'projects',
  experience:'experience', education:'education',
  certifications:'certifications', contact:'contact'
};

// Nav links
document.querySelectorAll('.nav-links a, #nav-links a').forEach(a => {
  a.addEventListener('click', e => {
    const hash = (new URL(a.href, location.href)).hash.replace('#','');
    const topic = HASH_MAP[hash];
    if (topic) {
      e.preventDefault();
      // scroll to section AND open panel
      const sec = document.getElementById(hash);
      if (sec) sec.scrollIntoView({behavior:'smooth', block:'start'});
      setTimeout(() => openPanel(topic), 300);
    }
  });
});

// Logo → home
document.querySelectorAll('.nav-logo, [href="#hero"], [href="#"]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    window.scrollTo({top:0, behavior:'smooth'});
    openPanel('home');
  });
});

// Hire Me / Get In Touch / Contact buttons
document.querySelectorAll('.nav-hire, [href="#contact"]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    const sec = document.getElementById('contact');
    if (sec) sec.scrollIntoView({behavior:'smooth', block:'start'});
    setTimeout(() => openPanel('contact'), 300);
  });
});

// Hero action buttons
document.querySelectorAll('a[href="#projects"], .btn-primary').forEach(el => {
  if (!el.closest('#iv-panel')) {
    el.addEventListener('click', e => {
      e.preventDefault();
      const sec = document.getElementById('projects');
      if (sec) sec.scrollIntoView({behavior:'smooth', block:'start'});
      setTimeout(() => openPanel('projects'), 300);
    });
  }
});

// Section labels (click "About Me" label → open about)
document.querySelectorAll('.section-label').forEach(el => {
  el.style.cursor = 'pointer';
  el.setAttribute('title', 'Click to hear about this section');
  el.addEventListener('click', () => {
    const sec = el.closest('section');
    if (!sec) return;
    const id = sec.id;
    const topic = HASH_MAP[id] || id;
    if (SCRIPTS[topic]) openPanel(topic);
  });
});

// About stats → about
document.querySelectorAll('.about-stat').forEach(el => {
  el.style.cursor = 'pointer';
  el.addEventListener('click', () => openPanel('about'));
});

// Skill cards
document.querySelectorAll('.skill-card').forEach(el => {
  el.style.cursor = 'pointer';
  el.addEventListener('click', () => openPanel('skills'));
});

// Project cards
document.querySelectorAll('.proj-card').forEach(el => {
  el.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    openPanel('projects');
  });
});

// Edu rows
document.querySelectorAll('.edu-item').forEach(el => {
  el.style.cursor = 'pointer';
  el.addEventListener('click', () => openPanel('education'));
});

// Cert items
document.querySelectorAll('.cert-item').forEach(el => {
  el.style.cursor = 'pointer';
  el.addEventListener('click', () => openPanel('certifications'));
});

// Experience
document.querySelectorAll('.exp-entry, .exp-body').forEach(el => {
  el.style.cursor = 'pointer';
  el.addEventListener('click', e => {
    if (e.target.closest('a,button')) return;
    openPanel('experience');
  });
});

// Contact links
document.querySelectorAll('.contact-link').forEach(el => {
  el.addEventListener('click', () => openPanel('contact'));
});

// Expose globally for debugging
window.ivOpen = openPanel;
window.ivClose = closePanel;

})(); // end IIFE
