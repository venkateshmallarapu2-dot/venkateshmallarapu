/* ══════════════════════════════════════════════════════════════
   avatar.js  —  Venkatesh Mallarapu Portfolio
   Realistic talking avatar: Canvas expression engine,
   Web Speech API voice, word-level lip sync, blink, head sway,
   Q&A handler, full playback controls.
   ══════════════════════════════════════════════════════════════ */
'use strict';

/* ─── Feature data: what I say about each topic ─── */
export const TOPIC_SCRIPTS = {
  intro: {
    title: 'Welcome to My Portfolio',
    chip:  'Introduction',
    text:  "Hello! Welcome to my portfolio. I'm Venkatesh Mallarapu, a 2026 Computer Science Engineering graduate and an aspiring AI and Machine Learning Engineer. I love building intelligent applications, exploring artificial intelligence, and developing innovative real-world solutions. Let me take you through my journey, my skills, and my projects!",
    bullets: []
  },
  about: {
    title: 'About Me',
    chip: 'Background',
    text: "I'm completing a B.Tech in Computer Science and Engineering at Holy Mary Institute of Technology and Science, graduating in 2026. I'm based in Khammam, India, and I have hands-on experience as a Data Science intern at Evoastra Ventures. I'm passionate about end-to-end machine learning — taking problems from raw data all the way to deployed AI products.",
    bullets: [
      { label: 'Degree',     value: 'B.Tech CSE — Holy Mary Institute of Technology and Science, 2026' },
      { label: 'Location',   value: 'Khammam, India — open to remote work worldwide' },
      { label: 'Experience', value: 'Data Science Intern at Evoastra Ventures (Feb–Apr 2026)' },
      { label: 'Passion',    value: 'End-to-end ML systems · Practical AI · Real-world impact' }
    ]
  },
  strengths: {
    title: 'My Strengths',
    chip: 'Strengths',
    text: "My strength is taking a data problem from start to finish. I enjoy exploring raw data, engineering useful features, selecting the right model, evaluating it properly, and then deploying it through an API so real users can benefit. I'm also good at explaining complex ideas clearly — which is what I'm doing right now!",
    bullets: [
      { label: 'Core strength', value: 'End-to-end ML — data → model → deployment' },
      { label: 'Technical',     value: 'Python, TensorFlow, Scikit-learn, Flask, SQL' },
      { label: 'Soft skills',   value: 'Problem solving, communication, documentation' }
    ]
  },
  goals: {
    title: 'Career Goals',
    chip: 'Goals',
    text: "I'm looking to grow as a Data Scientist or AI Engineer, collaborating with a team to build reliable, scalable machine-learning products that solve meaningful real-world problems. My goal is to work at the intersection of research and product — building AI that is both technically sound and genuinely useful to people.",
    bullets: [
      { label: 'Target role',  value: 'Data Scientist / AI Engineer — full-time or internship' },
      { label: 'Focus',        value: 'ML systems, NLP, computer vision, generative AI' },
      { label: 'Open to',      value: 'Remote, hybrid, or on-site roles worldwide' }
    ]
  },

  // Skills
  skill_programming: {
    title: 'Programming',
    chip: 'Skill',
    text: "Python is my primary language — I use it for everything from data exploration and model training to building REST APIs with Flask. I also use SQL regularly for data extraction, transformation, and analysis. These two together cover almost every step of a data science workflow.",
    bullets: [
      { label: 'Python', value: 'ML, deep learning, scripting, Flask APIs, data processing' },
      { label: 'SQL',    value: 'Data extraction, aggregation, feature computation from databases' }
    ]
  },
  skill_ml: {
    title: 'Machine Learning',
    chip: 'Skill',
    text: "Machine learning is the core of my work. I apply supervised learning — regression, classification — and unsupervised methods like clustering. My go-to algorithms include Random Forest, XGBoost, SVM, KNN, and Naive Bayes. I always cross-validate, tune hyperparameters with GridSearchCV, and evaluate using the right metrics for each problem.",
    bullets: [
      { label: 'Supervised',   value: 'Random Forest, XGBoost, SVM, KNN, Logistic Regression' },
      { label: 'Unsupervised', value: 'Clustering, dimensionality reduction' },
      { label: 'Evaluation',   value: 'Accuracy, Precision, Recall, F1, ROC-AUC, R²' }
    ]
  },
  skill_dl: {
    title: 'AI & Deep Learning',
    chip: 'Skill',
    text: "Deep learning lets me tackle complex tasks that classical ML can't — image recognition, sequence modelling, language understanding. I've built CNNs for computer vision, LSTMs for time series, and NLP pipelines for text classification. I use TensorFlow and Keras, and I apply techniques like transfer learning and fine-tuning to get great results with limited data.",
    bullets: [
      { label: 'Architectures', value: 'CNN, RNN, LSTM, Transformer (fine-tuned)' },
      { label: 'Domains',       value: 'Computer vision, NLP, time series' },
      { label: 'Frameworks',    value: 'TensorFlow, Keras, OpenCV, NLTK, HuggingFace' }
    ]
  },
  skill_mlops: {
    title: 'MLOps & CI/CD',
    chip: 'Skill',
    text: "Building a good model is only half the job — deploying it reliably and maintaining it over time is the other half. I use GitHub Actions to automate testing and deployment pipelines, version models systematically, and serve predictions through secure REST APIs built with Flask.",
    bullets: [
      { label: 'CI/CD',        value: 'GitHub Actions, automated testing, model versioning' },
      { label: 'Serving',      value: 'Flask REST APIs, secure endpoints, Pickle serialisation' },
      { label: 'Monitoring',   value: 'Drift detection, lineage tracking, model governance' }
    ]
  },
  skill_libs: {
    title: 'Libraries & Frameworks',
    chip: 'Skill',
    text: "These are the tools I use day-to-day. Pandas and NumPy for data manipulation, Scikit-learn for classical ML, TensorFlow and Keras for deep learning, Matplotlib and Seaborn for visualisation, and Flask for deploying models as web services.",
    bullets: [
      { label: 'Data',          value: 'Pandas, NumPy' },
      { label: 'ML / DL',       value: 'Scikit-learn, TensorFlow, Keras' },
      { label: 'Visualisation', value: 'Matplotlib, Seaborn' },
      { label: 'Deployment',    value: 'Flask' }
    ]
  },
  skill_eda: {
    title: 'Data Analysis',
    chip: 'Skill',
    text: "Every project starts with understanding the data. I conduct thorough exploratory data analysis — checking distributions, correlations, outliers, and missing values. Then I engineer features that capture useful signal for the model. Good feature engineering often makes more difference than the choice of algorithm.",
    bullets: [
      { label: 'EDA',               value: 'Distributions, correlations, outliers, missing values' },
      { label: 'Feature engineering', value: 'Rolling features, lag features, polynomial terms, encoding' },
      { label: 'Imbalance handling',  value: 'SMOTE, class-weight adjustment' }
    ]
  },
  skill_tools: {
    title: 'Tools & Platforms',
    chip: 'Skill',
    text: "I work in Jupyter Notebooks for fast experimentation and Google Colab when I need GPU. For version control I use Git and GitHub — including for CI/CD pipelines. My daily editor is VS Code with Python and Jupyter extensions.",
    bullets: [
      { label: 'IDEs',       value: 'VS Code, Jupyter Notebook, Google Colab' },
      { label: 'Version control', value: 'Git, GitHub — including Actions workflows' }
    ]
  },
  skill_dsa: {
    title: 'Data Structures & Algorithms',
    chip: 'Skill',
    text: "Strong fundamentals in data structures and algorithms help me write efficient code and ace technical interviews. I'm comfortable with arrays, linked lists, stacks, queues, trees, graphs, hash maps, and dynamic programming. I practice BFS and DFS for graph problems regularly.",
    bullets: [
      { label: 'Linear',       value: 'Arrays, Linked Lists, Stacks, Queues' },
      { label: 'Non-linear',   value: 'Trees, Graphs, Hash Maps' },
      { label: 'Techniques',   value: 'Dynamic Programming, BFS, DFS, Two Pointers' }
    ]
  },
  skill_genai: {
    title: 'Generative AI & LLMs',
    chip: 'Skill',
    text: "Generative AI is where I'm most excited right now. I build RAG pipelines combining retrieval with LLM generation, integrate OpenAI and HuggingFace models, design multi-step AI agents using the ReAct pattern, and use prompt engineering to get reliable structured outputs from large language models.",
    bullets: [
      { label: 'Models',         value: 'OpenAI GPT, HuggingFace Transformers' },
      { label: 'Techniques',     value: 'RAG, prompt engineering, fine-tuning, function calling' },
      { label: 'Applications',   value: 'AI agents, code generation, document Q&A' }
    ]
  },
  skill_governance: {
    title: 'Governance & Monitoring',
    chip: 'Skill',
    text: "Deploying a model is a commitment — you need to make sure it keeps working well. I implement drift detection to catch when data distributions shift, track model lineage so every version is reproducible, and apply model governance practices to ensure predictions remain fair and accurate over time.",
    bullets: [
      { label: 'Monitoring', value: 'Drift detection, performance tracking post-deployment' },
      { label: 'Governance', value: 'Lineage tracking, documentation, audit trails' }
    ]
  },
  skill_search: {
    title: 'Enterprise Search',
    chip: 'Skill',
    text: "Elasticsearch enables fast, relevant full-text search across large document collections. I've used it for indexing, relevance tuning, and log analysis. Splunk I've used for operational dashboards and real-time log monitoring — invaluable for observing system behaviour in production.",
    bullets: [
      { label: 'Search',        value: 'Elasticsearch — indexing, relevance tuning, queries' },
      { label: 'Observability', value: 'Splunk — log analysis, dashboards, alerting' }
    ]
  },

  // Experience
  experience: {
    title: 'Evoastra Ventures — Data Scientist Intern',
    chip: 'Experience',
    text: "During my internship at Evoastra Ventures, I worked on real-world AI supply chain and demand forecasting problems. I ran full EDA pipelines, built Random Forest and SVM models that improved prediction accuracy by around 15 percent, deployed them through REST APIs, and set up CI/CD automation with GitHub Actions. I also built monitoring dashboards using Matplotlib and Seaborn to present insights to stakeholders.",
    bullets: [
      { label: 'Period',        value: 'February 2026 – April 2026' },
      { label: 'Achievement',   value: '~15% improvement in demand forecast accuracy' },
      { label: 'Key work',      value: 'EDA, model training, REST API deployment, CI/CD, monitoring dashboards' },
      { label: 'Stack',         value: 'Python, Scikit-learn, Flask, GitHub Actions, Matplotlib, Seaborn' }
    ]
  },

  // Education rows
  edu_btech: {
    title: 'B.Tech — Computer Science & Engineering',
    chip: 'Education',
    text: "I'm in my final year of a B.Tech in Computer Science and Engineering at Holy Mary Institute of Technology and Science, graduating in 2026 with a current score of 75.9 percent. My coursework covers data structures, algorithms, databases, machine learning, artificial intelligence, and software engineering.",
    bullets: [
      { label: 'Institution', value: 'Holy Mary Institute of Technology and Science' },
      { label: 'Period',      value: '2022 – 2026' },
      { label: 'Score',       value: '75.9%' },
      { label: 'Focus',       value: 'AI, ML, data science, software engineering' }
    ]
  },
  edu_intermediate: {
    title: 'Intermediate — MPC',
    chip: 'Education',
    text: "I completed my Intermediate education with Mathematics, Physics, and Chemistry at TMRJC, Sathupally, scoring 84.9 percent. This strong science foundation gave me the analytical and mathematical thinking that underpins all my machine learning work today.",
    bullets: [
      { label: 'Institution', value: 'TMRJC, Sathupally' },
      { label: 'Score',       value: '84.9%' },
      { label: 'Subjects',    value: 'Mathematics, Physics, Chemistry' }
    ]
  },
  edu_ssc: {
    title: '10th Grade — SSC',
    chip: 'Education',
    text: "I achieved a perfect 100 percent score in my SSC at St. Ann's High School, Venkatapuram. This achievement reflects the discipline, hard work, and attention to detail that I bring to everything I do — including every machine learning project.",
    bullets: [
      { label: 'Institution', value: "St. Ann's High School, Venkatapuram" },
      { label: 'Score',       value: '100% 🏆 — Perfect score' }
    ]
  },

  // Certifications
  cert_ml: {
    title: 'Machine Learning, Python & AI — Visualpath',
    chip: 'Certification',
    text: "This comprehensive certification from Visualpath Data Science covered supervised and unsupervised learning, deep learning fundamentals, Python for data science, and hands-on AI project implementation. It gave me a solid structured foundation that I've applied across all my projects.",
    bullets: [
      { label: 'Provider', value: 'Visualpath Data Science' },
      { label: 'Topics',   value: 'Python, ML algorithms, Deep Learning, AI project implementation' }
    ]
  },
  cert_ds: {
    title: 'Data Science — Tutedude',
    chip: 'Certification',
    text: "This practical data science programme from Tutedude covered exploratory data analysis, statistical modelling, feature engineering, data visualisation pipelines, and end-to-end ML workflows. It sharpened my ability to take a business problem and turn it into a working data solution.",
    bullets: [
      { label: 'Provider', value: 'Tutedude' },
      { label: 'Topics',   value: 'EDA, statistics, feature engineering, visualisation, ML workflows' }
    ]
  },

  // Projects — brief auto-generated per card; fallback generic
  project: {
    title: 'Project',
    chip: 'Project',
    text: "Let me walk you through this project. I'll cover the problem it solves, the approach I took, the technologies I used, and what results it achieved.",
    bullets: []
  },

  // Contact
  contact: {
    title: "Let's Connect",
    chip: 'Contact',
    text: "I'd love to hear from you! Whether you have a job opportunity, a project you'd like to collaborate on, or just want to talk about data and AI, feel free to reach out. You can email me at venkateshmallarapu2@gmail.com, connect on LinkedIn, or check out my work on GitHub. I respond quickly and I'm always open to meaningful conversations.",
    bullets: [
      { label: 'Email',    value: 'venkateshmallarapu2@gmail.com' },
      { label: 'LinkedIn', value: 'linkedin.com/in/venkatesh-mallarapu-b69853380' },
      { label: 'GitHub',   value: 'github.com/venkateshmallarapu2-dot' },
      { label: 'Location', value: 'Khammam, India — open to remote work worldwide' }
    ]
  }
};

/* ─── Q&A Knowledge base ─── */
const QA_KB = [
  { q: ['name','who are you','introduce'],          a: "I'm Venkatesh Mallarapu, a final-year Computer Science student and aspiring AI/ML Engineer, graduating in 2026." },
  { q: ['python','programming language'],            a: "Python is my primary language. I use it for data processing, ML model building, deep learning, and Flask API development." },
  { q: ['project','github','work'],                  a: "I have 16 plus projects on GitHub covering stock prediction, fraud detection, NLP, computer vision, AI agents, and more. Click any project card to hear me explain it!" },
  { q: ['internship','experience','evoastra'],       a: "I interned at Evoastra Ventures as a Data Science intern from February to April 2026, working on supply chain optimisation with ML models that improved accuracy by about 15 percent." },
  { q: ['skill','technology','tech stack'],          a: "My core skills are Python, Machine Learning, Deep Learning with TensorFlow, NLP, Computer Vision, MLOps with GitHub Actions, and Generative AI with LLMs." },
  { q: ['education','degree','college','university'],a: "I'm completing a B.Tech in CSE at Holy Mary Institute of Technology and Science, with a score of 75.9 percent, graduating 2026." },
  { q: ['ssc','100','score','marks'],                a: "I scored a perfect 100 percent in my SSC — something I'm quite proud of! It reflects the work ethic I bring to everything." },
  { q: ['contact','email','hire','opportunity'],     a: "You can reach me at venkateshmallarapu2@gmail.com, or connect on LinkedIn. I'm open to full-time roles, internships, and freelance projects worldwide." },
  { q: ['resume','cv','download'],                   a: "You can download my resume using the Download Resume button in the Contact section or in the hero section." },
  { q: ['deep learning','neural network','cnn'],     a: "I build CNNs for image tasks — including an EMNIST handwriting recogniser with 92 percent accuracy — and LSTMs for sequence modelling." },
  { q: ['genai','llm','gpt','rag','agent'],          a: "I work with LLMs through RAG pipelines, prompt engineering, and AI agent architectures using the ReAct pattern. I've built an AI Company Intelligence Agent and an AI Interview Assistant." },
  { q: ['available','open','job','full time','remote'], a: "Yes! I'm actively looking for full-time Data Scientist or AI Engineer roles, internships, or freelance projects. I'm open to remote work worldwide." },
  { q: ['location','india','where'],                 a: "I'm based in Khammam, Telangana, India. I'm open to relocation and remote work." },
  { q: ['fraud','credit','detection'],               a: "My Credit Card Fraud Detection project uses SMOTE oversampling and a Random Forest classifier to identify fraud in highly imbalanced datasets — optimised for precision and recall on the minority fraud class." },
  { q: ['stock','market','prediction','forecast'],   a: "My Stock Market Prediction project uses a Random Forest Regressor with rolling average and lag features to forecast closing prices for MSFT, AAPL, IBM, and S&P 500, served via a Flask REST API." },
];

function findAnswer(question) {
  const q = question.toLowerCase();
  for (const item of QA_KB) {
    if (item.q.some(kw => q.includes(kw))) return item.a;
  }
  return "That's a great question! For anything specific, feel free to email me at venkateshmallarapu2@gmail.com and I'll reply promptly.";
}

/* ════════════════════════════════════════════════════════
   EXPRESSION ENGINE
   Canvas overlay — lip sync, eye blink, head sway
   ════════════════════════════════════════════════════════ */
class ExpressionEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx    = canvas.getContext('2d');
    this.speaking   = false;
    this.mouthOpen  = 0;
    this.targetMouth = 0;
    this.blinking   = false;
    this.blinkProg  = 0;
    this.nextBlink  = Date.now() + 1500 + Math.random() * 3000;
    this.headSway   = 0;
    this.headTarget = 0;
    this.headTimer  = 0;
    this.mouthPhase = 0;
    // Viseme shape intensities (simplified)
    this.viseme = { open: 0, wide: 0, round: 0 };
    this._running = false;
  }

  start() {
    if (this._running) return;
    this._running = true;
    this._loop();
  }

  stop() {
    this._running = false;
  }

  setSpeaking(val) {
    this.speaking = val;
    if (!val) this.targetMouth = 0;
  }

  // Called each animation frame with 0–1 amplitude from audio analyser
  setAmplitude(amp) {
    if (!this.speaking) { this.targetMouth = 0; return; }
    // map audio amplitude to mouth open shape
    this.targetMouth = Math.min(1, amp * 2.2);
    // vary viseme based on phase
    this.mouthPhase += 0.08;
    this.viseme.open  = Math.max(0, Math.sin(this.mouthPhase * 1.1) * 0.5 + 0.5) * this.targetMouth;
    this.viseme.wide  = Math.max(0, Math.sin(this.mouthPhase * 0.7 + 1) * 0.3 + 0.3) * this.targetMouth;
    this.viseme.round = Math.max(0, Math.sin(this.mouthPhase * 1.5 + 2) * 0.2 + 0.4) * this.targetMouth;
  }

  _resize() {
    this.canvas.width  = this.canvas.offsetWidth  || this.canvas.parentElement?.offsetWidth  || 300;
    this.canvas.height = this.canvas.offsetHeight || this.canvas.parentElement?.offsetHeight || 380;
  }

  _lerp(a, b, t) { return a + (b - a) * t; }

  _loop() {
    if (!this._running) return;
    this._resize();
    this._draw();
    requestAnimationFrame(() => this._loop());
  }

  _draw() {
    const { ctx } = this;
    const W = this.canvas.width;
    const H = this.canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Face approximate metrics — tuned for portrait photo (face centered, top 65%)
    const fX = W * 0.5;
    const fY = H * 0.37;    // face center Y
    const fS = W * 0.44;    // scale

    // ── Blink ──
    const now = Date.now();
    if (!this.blinking && now > this.nextBlink) {
      this.blinking = true; this.blinkProg = 0;
    }
    if (this.blinking) {
      this.blinkProg += 0.1;
      if (this.blinkProg >= 1) {
        this.blinking = false;
        this.nextBlink = now + 2200 + Math.random() * 4000;
        this.blinkProg = 0;
      }
    }
    const bc = this.blinking
      ? this.blinkProg < 0.5 ? this.blinkProg * 2 : (1 - this.blinkProg) * 2
      : 0;

    // Eye positions
    const eyeLX = fX - fS * 0.185;
    const eyeRX = fX + fS * 0.185;
    const eyeY  = fY - fS * 0.025;
    const eyeW  = fS * 0.092;
    const eyeH  = fS * 0.030;

    if (bc > 0.03) {
      ctx.save();
      ctx.globalAlpha = Math.min(bc, 0.96);
      // Use a neutral dark tone matching skin shadow
      ctx.fillStyle = '#1e1a16';
      const eClose = eyeH * 1.5 * bc;
      this._drawEye(ctx, eyeLX, eyeY, eyeW * 1.1, eClose);
      this._drawEye(ctx, eyeRX, eyeY, eyeW * 1.1, eClose);
      ctx.restore();
    }

    // ── Lip sync / Mouth ──
    this.mouthOpen = this._lerp(this.mouthOpen, this.targetMouth, 0.22);

    if (this.mouthOpen > 0.015) {
      const mX = fX;
      const mY = fY + fS * 0.265;
      const mW = fS * 0.135;
      const mH = mW * 0.42 * this.mouthOpen;
      const wideBonus = this.viseme.wide * mW * 0.08;

      ctx.save();
      ctx.globalAlpha = Math.min(this.mouthOpen * 0.88, 0.80);

      // Mouth interior (dark)
      ctx.fillStyle = '#0a0705';
      ctx.beginPath();
      ctx.ellipse(mX, mY + mH * 0.25, mW + wideBonus, Math.max(mH, 1.5), 0, 0, Math.PI * 2);
      ctx.fill();

      // Upper lip highlight
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = '#c08060';
      ctx.beginPath();
      ctx.ellipse(mX, mY - mH * 0.15, (mW + wideBonus) * 1.0, mH * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();

      // Lower lip
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = '#b07050';
      ctx.beginPath();
      ctx.ellipse(mX, mY + mH * 0.65, (mW + wideBonus) * 0.9, mH * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // ── Head sway (subtle rotation around photo center) ──
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t = Date.now();
      if (t > this.headTimer) {
        this.headTarget = (Math.random() - 0.5) * (this.speaking ? 0.012 : 0.006);
        this.headTimer  = t + 1800 + Math.random() * 1500;
      }
      this.headSway = this._lerp(this.headSway, this.headTarget, 0.015);
      if (Math.abs(this.headSway) > 0.0001) {
        // Apply subtle transform to the entire photo via canvas transform
        // We rotate the transparent overlay — the head tilt is implied
        // (subtle: just a 1–2px Y shift for natural alive feeling)
        const dy = Math.sin(t * 0.0007) * (this.speaking ? 1.2 : 0.5);
        this.canvas.style.transform = `translateY(${dy}px) rotate(${this.headSway}rad)`;
      }
    }
  }

  _drawEye(ctx, x, y, w, h) {
    ctx.beginPath();
    ctx.ellipse(x, y, w, Math.max(h, 0.5), 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* ════════════════════════════════════════════════════════
   AUDIO ANALYSER — drives expression from real audio
   ════════════════════════════════════════════════════════ */
class AudioAmplitudeTracker {
  constructor() {
    this.ctx      = null;
    this.analyser = null;
    this.data     = null;
    this.active   = false;
  }

  async start() {
    if (!window.AudioContext && !window.webkitAudioContext) return false;
    try {
      this.ctx      = new (window.AudioContext || window.webkitAudioContext)();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.data = new Uint8Array(this.analyser.frequencyBinCount);
      this.active = true;
      return true;
    } catch { return false; }
  }

  // Connect to a MediaElementSource (audio element) if we had one.
  // Since Web Speech API synthesis is internal, we poll analyser on a silent
  // oscillator and use boundary events for timing instead.
  getAmplitude() {
    if (!this.analyser || !this.active) return 0;
    this.analyser.getByteFrequencyData(this.data);
    let sum = 0;
    for (let i = 0; i < this.data.length; i++) sum += this.data[i];
    return sum / (this.data.length * 255);
  }

  stop() { this.active = false; }
}

/* ════════════════════════════════════════════════════════
   SPEECH ENGINE  — Web Speech API + timing-based lip sync
   ════════════════════════════════════════════════════════ */
class SpeechEngine {
  constructor() {
    this.synth    = window.speechSynthesis;
    this.muted    = false;
    this.paused   = false;
    this.current  = null;
    this.onWord   = null;   // callback(word, charIndex)
    this.onEnd    = null;
    this.onStart  = null;
    // For timing-based mouth: oscillate during speech
    this._ampInterval = null;
    this._amp = 0;
  }

  get supported() { return !!this.synth; }

  _pickVoice() {
    const voices = this.synth.getVoices();
    return voices.find(v =>
        v.lang.startsWith('en') &&
        (v.name.includes('Google') || v.name.includes('Microsoft') ||
         v.name.includes('Daniel') || v.name.includes('Alex') ||
         v.name.includes('Premium') || v.name.includes('Enhanced'))
      )
      || voices.find(v => v.lang === 'en-US' || v.lang === 'en-GB')
      || voices[0];
  }

  speak(text) {
    this.stop();
    if (this.muted || !this.synth) return;

    const utter      = new SpeechSynthesisUtterance(text);
    utter.lang       = 'en-US';
    utter.rate       = 0.93;
    utter.pitch      = 1.04;
    utter.volume     = 1;

    // Pick voice once voices are loaded
    const setVoice = () => {
      const v = this._pickVoice();
      if (v) utter.voice = v;
    };
    setVoice();
    if (!utter.voice) {
      this.synth.onvoiceschanged = () => setVoice();
    }

    utter.onstart = () => {
      this.paused = false;
      this._startAmpSim();
      if (this.onStart) this.onStart();
    };

    utter.onboundary = e => {
      if (e.name !== 'word') return;
      const word = text.slice(e.charIndex).match(/^\S+/)?.[0] || '';
      if (this.onWord) this.onWord(word, e.charIndex);
    };

    utter.onend = () => {
      this._stopAmpSim();
      if (this.onEnd) this.onEnd();
      this.current = null;
    };

    utter.onerror = () => {
      this._stopAmpSim();
      if (this.onEnd) this.onEnd();
      this.current = null;
    };

    this.current = utter;
    // Chrome bug: cancel before speak
    this.synth.cancel();
    setTimeout(() => this.synth.speak(utter), 60);
  }

  pause() {
    if (this.synth && !this.paused) { this.synth.pause(); this.paused = true; this._stopAmpSim(); }
  }

  resume() {
    if (this.synth && this.paused) { this.synth.resume(); this.paused = false; this._startAmpSim(); }
  }

  stop() {
    if (this.synth) { this.synth.cancel(); }
    this._stopAmpSim();
    this.paused  = false;
    this.current = null;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) this.stop();
    return this.muted;
  }

  // Simulate amplitude oscillation since we can't tap Web Speech internal audio
  _startAmpSim() {
    this._stopAmpSim();
    let t = 0;
    this._ampInterval = setInterval(() => {
      t += 0.08;
      // Natural speech rhythm: mix of frequencies
      this._amp = Math.max(0,
        0.35 + Math.sin(t * 2.6) * 0.25 + Math.sin(t * 5.1) * 0.12
              + Math.sin(t * 1.2) * 0.18 + (Math.random() * 0.08)
      );
      if (this._ampCb) this._ampCb(this._amp);
    }, 40);
  }

  _stopAmpSim() {
    if (this._ampInterval) { clearInterval(this._ampInterval); this._ampInterval = null; }
    this._amp = 0;
    if (this._ampCb) this._ampCb(0);
  }

  onAmplitude(cb) { this._ampCb = cb; }
}

/* ════════════════════════════════════════════════════════
   BACKGROUND PARTICLE CANVAS (inside modal)
   ════════════════════════════════════════════════════════ */
function initBgCanvas(canvas) {
  if (!canvas) return;
  const ctx    = canvas.getContext('2d');
  const pts    = [];
  const COUNT  = 35;

  function resize() {
    canvas.width  = canvas.offsetWidth  || 400;
    canvas.height = canvas.offsetHeight || 600;
  }
  window.addEventListener('resize', resize, { passive: true });
  resize();

  for (let i = 0; i < COUNT; i++) {
    pts.push({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r:  Math.random() * 1.5 + 0.3,
      a:  Math.random() * 0.3 + 0.05
    });
  }

  function draw() {
    resize();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pts.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,212,255,${p.a})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* ════════════════════════════════════════════════════════
   MAIN AVATAR MODAL CONTROLLER
   ════════════════════════════════════════════════════════ */
export class AvatarModal {
  constructor() {
    this.modal       = document.getElementById('av-modal');
    this.backdrop    = document.getElementById('av-modal-backdrop');
    this.card        = document.getElementById('av-card');
    this.exprCanvas  = document.getElementById('av-expr-canvas');
    this.bgCanvas    = document.getElementById('av-bg-canvas');
    this.waveRow     = document.getElementById('av-wave-row');
    this.badgeDot    = document.getElementById('av-badge-dot');
    this.topicChip   = document.getElementById('av-topic-chip');
    this.titleEl     = document.getElementById('av-modal-title');
    this.subtitleBox = document.getElementById('av-subtitle-box');
    this.detailsEl   = document.getElementById('av-details');
    this.qaInput     = document.getElementById('av-qa-input');
    this.qaSend      = document.getElementById('av-qa-send');
    this.qaAnswer    = document.getElementById('av-qa-answer');
    this.ctrlPlay    = document.getElementById('av-ctrl-play');
    this.ctrlPause   = document.getElementById('av-ctrl-pause');
    this.ctrlReplay  = document.getElementById('av-ctrl-replay');
    this.ctrlMute    = document.getElementById('av-ctrl-mute');
    this.closeBtn    = document.getElementById('av-close');

    this.expr    = new ExpressionEngine(this.exprCanvas);
    this.speech  = new SpeechEngine();
    this._currentScript = null;
    this._lastText      = '';

    this._init();
  }

  _init() {
    if (!this.modal) return;

    // Background particles
    initBgCanvas(this.bgCanvas);

    // Expression engine
    this.expr.start();

    // Speech amplitude → expression + wave
    this.speech.onAmplitude(amp => {
      this.expr.setAmplitude(amp);
      if (this.waveRow) this.waveRow.classList.toggle('active', amp > 0.02);
    });

    this.speech.onStart = () => this._setSpeak(true);
    this.speech.onEnd   = () => this._setSpeak(false);

    this.speech.onWord = word => {
      if (this.subtitleBox) {
        // append word by word
        const cur = this.subtitleBox.textContent;
        this.subtitleBox.textContent = (cur ? cur + ' ' : '') + word;
        // auto-scroll
        this.subtitleBox.scrollTop = this.subtitleBox.scrollHeight;
      }
    };

    // Controls
    this.ctrlPlay?.addEventListener('click', () => {
      if (this.speech.paused) {
        this.speech.resume();
      } else {
        this.speech.speak(this._lastText);
        if (this.subtitleBox) this.subtitleBox.textContent = '';
      }
      this._syncControls(true);
    });

    this.ctrlPause?.addEventListener('click', () => {
      this.speech.pause();
      this._syncControls(false);
    });

    this.ctrlReplay?.addEventListener('click', () => {
      if (this.subtitleBox) this.subtitleBox.textContent = '';
      this.speech.speak(this._lastText);
      this._syncControls(true);
    });

    this.ctrlMute?.addEventListener('click', () => {
      const m = this.speech.toggleMute();
      this.ctrlMute.classList.toggle('muted', m);
      this.ctrlMute.querySelector('i').className = m ? 'fas fa-volume-mute' : 'fas fa-volume-up';
      this.ctrlMute.querySelector('span').textContent = m ? 'Unmute' : 'Mute';
    });

    // Close
    this.closeBtn?.addEventListener('click', () => this.close());
    this.backdrop?.addEventListener('click', e => { if (e.target === this.backdrop) this.close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !this.modal.hidden) this.close(); });

    // Q&A
    this.qaSend?.addEventListener('click', () => this._handleQA());
    this.qaInput?.addEventListener('keydown', e => { if (e.key === 'Enter') this._handleQA(); });
  }

  _setSpeak(val) {
    this.expr.setSpeaking(val);
    this.card?.classList.toggle('speaking', val);
    this.badgeDot?.classList.toggle('speaking', val);
    if (!val) this._syncControls(false);
  }

  _syncControls(playing) {
    if (this.ctrlPlay)  this.ctrlPlay.disabled  =  playing;
    if (this.ctrlPause) this.ctrlPause.disabled = !playing;
  }

  open(scriptKey, overrides = {}) {
    const tpl = TOPIC_SCRIPTS[scriptKey] || TOPIC_SCRIPTS.intro;
    const title   = overrides.title   || tpl.title;
    const chip    = overrides.chip    || tpl.chip;
    const text    = overrides.text    || tpl.text;
    const bullets = overrides.bullets || tpl.bullets || [];

    this._currentScript = { scriptKey, title, chip, text, bullets };
    this._lastText = text;

    // Populate UI
    if (this.topicChip)   this.topicChip.textContent   = chip;
    if (this.titleEl)     this.titleEl.textContent      = title;
    if (this.subtitleBox) this.subtitleBox.textContent  = '';

    // Bullets
    this._populateBullets(bullets, overrides.githubUrl);

    // Q&A reset
    if (this.qaAnswer)  { this.qaAnswer.textContent = ''; this.qaAnswer.classList.remove('visible'); }
    if (this.qaInput)   this.qaInput.value = '';

    // Show modal
    this.modal.hidden = false;
    // Lock scroll
    document.body.style.overflow = 'hidden';

    // Focus close button for a11y
    requestAnimationFrame(() => this.closeBtn?.focus());

    // Autoplay speech
    this._syncControls(true);
    setTimeout(() => {
      this.speech.speak(text);
    }, 400);
  }

  close() {
    this.speech.stop();
    this._setSpeak(false);
    this.modal.hidden = true;
    document.body.style.overflow = '';
  }

  _populateBullets(bullets, githubUrl) {
    if (!this.detailsEl) return;
    this.detailsEl.innerHTML = '';
    if (!bullets.length && !githubUrl) return;

    const ul = document.createElement('ul');
    bullets.forEach(b => {
      if (!b.value) return;
      const li  = document.createElement('li');
      const s   = document.createElement('strong'); s.textContent = b.label;
      const sp  = document.createElement('span');   sp.textContent = b.value;
      li.append(s, sp);
      ul.append(li);
    });
    this.detailsEl.append(ul);

    if (githubUrl) {
      const a = document.createElement('a');
      a.className = 'av-gh-link';
      a.href = githubUrl; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = '<i class="fab fa-github" aria-hidden="true"></i> View on GitHub ↗';
      this.detailsEl.append(a);
    }
  }

  _handleQA() {
    if (!this.qaInput || !this.qaAnswer) return;
    const q = this.qaInput.value.trim();
    if (!q) return;
    const a = findAnswer(q);
    this.qaAnswer.textContent = a;
    this.qaAnswer.classList.add('visible');
    this.qaInput.value = '';
    // Speak the answer
    this._lastText = a;
    if (this.subtitleBox) this.subtitleBox.textContent = '';
    this.speech.speak(a);
    this._syncControls(true);
  }
}
