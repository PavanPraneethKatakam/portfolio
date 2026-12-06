const CONTENT = {
  "person": {
    "name": "Pavan Praneeth Katakam",
    "role": "ML & AI Systems Engineer",
    "tagline": "I build AI systems and test them properly, from image-captioning models to a security gateway for AI agents.",
    "status": "MS Computer Science @ Purdue University Northwest · graduating May 2027 · open to internships & full-time roles",
    "location": "Hammond, IN · United States",
    "email": "praneethkataka@gmail.com",
    "github": "https://github.com/PavanPraneethKatakam",
    "linkedin": "https://www.linkedin.com/in/pavan-praneeth-katakam/",
    "huggingface": "https://huggingface.co/pavanpraneeth"
  },
  "about": [
    "I'm a graduate student at Purdue University Northwest working across the ML stack: model architecture, training, retrieval pipelines, evaluation and deployment.",
    "Lately I've been working on the security of AI agents: when an LLM calls a tool, something should check that call before it runs. I care about numbers I can defend: pre-registered gates, held-out test sets, and test suites that pass on a fresh clone."
  ],
  "stats": [
    {
      "value": "1,111",
      "label": "tests passing in the MCP gateway"
    },
    {
      "value": "0.990",
      "label": "attack recall, 1.2% benign FPR"
    },
    {
      "value": "75,727",
      "label": "wind turbines in a 3NF MySQL + ML system"
    },
    {
      "value": "0.930",
      "label": "Dice on ISIC 2018 lesion segmentation"
    }
  ],
  "projects": [
    {
      "id": "mcp-gateway",
      "featured": true,
      "title": "Adaptive MCP Security Gateway",
      "kicker": "AI agent security",
      "period": "Sep – Nov 2026",
      "summary": "A policy enforcement point that sits between AI agents and their tools. Every MCP tool call passes through six parallel, fail-closed analyzers before it is allowed, logged, sent for human approval or blocked.",
      "highlights": [
        "Six analyzers (tool risk, permission scope, DLP + redaction, prompt injection, behavioral anomaly, external risk) feed one composite score, with policy floors and four decision tiers.",
        "Learned prompt-injection cascade (DistilBERT + BGE-small guard + embedding probe + NLI) behind a 7-step Unicode/obfuscation canonicalizer; the 14th candidate was the first to pass a pre-registered promotion gate.",
        "200-tree Isolation Forest over 28 behavioral features: 0.990 precision, 0.943 recall, 87% of attacks caught at or before the first harmful call.",
        "HMAC + Fernet-encrypted human approvals with two-person sign-off for high-risk tools, and a SHA-256 hash-chained, tamper-evident audit log.",
        "Across 1,000 end-to-end traces: attack recall 0.79 → 0.990, injection recall 0.000 → 1.000, benign FPR 1.2%, 14.5 ms mean latency per call."
      ],
      "metrics": [
        {
          "value": "0.990",
          "label": "attack recall"
        },
        {
          "value": "1.2%",
          "label": "benign FPR"
        },
        {
          "value": "14.5 ms",
          "label": "latency / call"
        },
        {
          "value": "1,111",
          "label": "tests passing"
        }
      ],
      "stack": [
        "Python",
        "FastAPI",
        "LangGraph",
        "DistilBERT",
        "scikit-learn",
        "Redis",
        "SQLite",
        "OpenTelemetry",
        "Docker",
        "Keycloak/OIDC",
        "Azure"
      ],
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/PavanPraneethKatakam/mcp-security-gateway"
        },
        {
          "label": "Interactive talk",
          "url": "https://github.com/PavanPraneethKatakam/mcp-gateway-presentation"
        }
      ],
      "shots": [
        {
          "src": "shots/mcp-risk-by-call.webp",
          "w": 1400,
          "h": 445,
          "alt": "Risk-by-call bar chart and decision mix from the gateway console after running the seven attack scenarios",
          "caption": "Risk per call across the seven built-in attack scenarios (7/7 behaved as expected)."
        },
        {
          "src": "shots/mcp-blocked-call.webp",
          "w": 1120,
          "h": 1440,
          "alt": "MCP Gateway security console: a send_email call from research-agent blocked at risk 0.97, with all six signal scores shown",
          "caption": "The gateway's own console: a blocked call, with every analyzer's score and how the final 0.97 was computed."
        }
      ]
    },
    {
      "id": "uswtdb",
      "featured": true,
      "title": "USWTDB Wind Turbine Capacity Database & ML",
      "kicker": "Database systems + ML",
      "period": "Nov 2026",
      "summary": "A normalized MySQL database and ML pipeline over every U.S. wind turbine in the USWTDB: 75,727 turbines across 1,967 derived projects, with an analytics dashboard on top.",
      "highlights": [
        "3NF schema: 16 tables, 6 views, 18 foreign keys, 29 CHECK constraints, 28 indexes, loaded by an idempotent SQL-first ETL.",
        "Eight live analytical queries using CTEs, RANK(), LAG(), ROW_NUMBER() quartiles and an in-SQL Pearson correlation.",
        "An EXPLAIN ANALYZE index study, which ended with rejecting a candidate index once its write overhead was measured.",
        "Random Forest trained with project-level GroupShuffleSplit + 5-fold GroupKFold: test R² 0.949, MAE 80.9 kW, 93% of predictions within ±250 kW.",
        "272 checks across five test suites, plus a verified mysqldump restore."
      ],
      "metrics": [
        {
          "value": "0.949",
          "label": "test R²"
        },
        {
          "value": "75,727",
          "label": "turbines"
        },
        {
          "value": "272",
          "label": "checks passing"
        }
      ],
      "stack": [
        "MySQL 8",
        "Python",
        "SQLAlchemy",
        "pandas",
        "scikit-learn",
        "Plotly",
        "Streamlit",
        "Docker",
        "GitHub Actions"
      ],
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/fleckjr/-uswtdb-wind-turbine-capacity-analysis"
        }
      ],
      "shots": [
        {
          "src": "shots/uswtdb-dashboard.webp",
          "w": 1139,
          "h": 1060,
          "alt": "USWTDB Streamlit dashboard: database totals (75,727 turbines, 1,967 projects) and the selected Random Forest model metrics",
          "caption": "Dashboard: every number is read live from MySQL."
        },
        {
          "src": "shots/uswtdb-models.webp",
          "w": 1139,
          "h": 1000,
          "alt": "Model performance page comparing Random Forest, Gradient Boosting, Decision Tree, Linear Regression and a mean baseline",
          "caption": "Model comparison, chosen by cross-validated R² on project-grouped folds; the test set was not used for selection."
        }
      ]
    },
    {
      "id": "dermascan",
      "featured": true,
      "title": "DermaScan AI",
      "kicker": "Medical image segmentation",
      "period": "Mar – May 2026",
      "summary": "A custom 4-stage PyTorch U-Net for skin-lesion segmentation on ISIC 2018, deployed as an app that turns a mask into ABCDE melanoma indicators.",
      "highlights": [
        "U-Net vs a no-skip baseline CNN, mixed-precision training, Albumentations elastic augmentation, 50/50 BCE + Dice loss.",
        "Dice 0.930 ± 0.062 and IoU 0.874 on 568 ISIC 2018 image pairs (397 / 85 / 86 split), vs 0.921 Dice for the baseline.",
        "Streamlit + Gradio apps with ABCDE metrics, lesion geometry, Grad-CAM heatmaps, longitudinal tracking and PDF reports."
      ],
      "metrics": [
        {
          "value": "0.930",
          "label": "Dice"
        },
        {
          "value": "0.874",
          "label": "IoU"
        }
      ],
      "stack": [
        "PyTorch",
        "Albumentations",
        "Grad-CAM",
        "Streamlit",
        "Gradio",
        "Hugging Face Spaces"
      ],
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/PavanPraneethKatakam/DermaScan"
        },
        {
          "label": "Live demo",
          "url": "https://huggingface.co/spaces/pavanpraneeth/isic-segmentation"
        }
      ],
      "shots": [
        {
          "src": "shots/dermascan-predictions.webp",
          "w": 1400,
          "h": 973,
          "alt": "Three ISIC 2018 test images with ground-truth masks, U-Net predicted masks and predicted-edge overlays",
          "caption": "Held-out ISIC 2018 test images: ground truth, U-Net prediction, and the predicted edge drawn on the lesion."
        }
      ]
    },
    {
      "id": "agent-orchestrator",
      "featured": true,
      "title": "Agent Orchestrator",
      "kicker": "Multi-agent coding runtime",
      "period": "Oct 2026",
      "summary": "A supervisor–worker runtime where one model plans, escalates and audits while concurrent LLM workers write code in isolated git worktrees.",
      "highlights": [
        "DAG dependency scheduling with file-overlap exclusion, so parallel workers never edit the same files.",
        "Evidence-gated finish: a task only completes with passing tests and a real git commit; failed integration merges auto-revert.",
        "Docker sandbox with no network and all capabilities dropped, secret scrubbing, budget tracking and crash-resume.",
        "Offline test suite of ~470 tests, including 96 security/sandbox tests."
      ],
      "metrics": [
        {
          "value": "~470",
          "label": "tests"
        },
        {
          "value": "96",
          "label": "sandbox tests"
        }
      ],
      "stack": [
        "Python",
        "Pydantic",
        "FastAPI",
        "SQLite",
        "Git worktrees",
        "Docker"
      ],
      "links": [],
      "shots": [
        {
          "src": "shots/orch-tests.webp",
          "w": 2084,
          "h": 1012,
          "alt": "Terminal output: the 96 sandbox and security tests pass, then the full offline suite reports 467 passed, 2 deselected",
          "caption": "The offline suite on a fresh copy: 96 sandbox/security tests, 467 in total (every 7th sandbox line shown)."
        },
        {
          "src": "shots/orch-arch.webp",
          "w": 1228,
          "h": 2044,
          "alt": "Architecture diagram from the README: planner, scheduler, worker, gitops, validation, reviewer and supervisor stages with store, llm, usage and sandbox modules",
          "caption": "Architecture, from the README. Models plan and review; tests, lint, build and git state decide whether a task is done."
        }
      ]
    },
    {
      "id": "captioniq",
      "title": "CaptionIQ",
      "kicker": "Attention-based image captioning",
      "period": "Mar – Apr 2026",
      "summary": "A CNN-LSTM captioner that looks at where it is describing: Bahdanau attention over 7×7 spatial VGG16/VGG19 feature maps, beam search, and BLIP-teacher re-ranking on Flickr8k.",
      "highlights": [
        "Spatial (49 × 512) block5 features instead of a single flat vector, so each word attends to image regions.",
        "Streamlit app with 7×7 attention heatmaps per word, word clouds and side-by-side model comparison."
      ],
      "stack": [
        "TensorFlow",
        "Keras",
        "VGG16/VGG19",
        "LSTM",
        "BLIP",
        "Streamlit"
      ],
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/PavanPraneethKatakam/CaptionIQ"
        },
        {
          "label": "Live demo",
          "url": "https://huggingface.co/spaces/pavanpraneeth/CaptionIQ"
        }
      ]
    },
    {
      "id": "medical-rag",
      "title": "Multi-Agent Disease Progression Modeling",
      "kicker": "RAG + causal graphs",
      "period": "Dec 2025",
      "summary": "Three cooperating agents for knowledge synthesis, causal discovery and decision making model probabilistic disease progression over synthetic patient histories. Includes PDF RAG and DAGs a clinician can edit.",
      "highlights": [
        "5,000 synthetic MIMIC-like patients; Sentence-Transformers retrieval + FLAN-T5, with a local Ollama adapter.",
        "68.5% top-3 accuracy vs a 52.8% Markov baseline on the synthetic benchmark; ablations show the contribution of RAG and the LLM."
      ],
      "stack": [
        "Python",
        "FastAPI",
        "Sentence-Transformers",
        "FLAN-T5",
        "Ollama",
        "Mermaid.js",
        "Docker"
      ],
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/PavanPraneethKatakam/medical-diagnosis-ai"
        },
        {
          "label": "Live demo",
          "url": "https://huggingface.co/spaces/pavanpraneeth/medical-diagnosis-ai"
        }
      ]
    },
    {
      "id": "jarvis",
      "title": "JARVIS for Android",
      "kicker": "Voice assistant + device relay",
      "period": "Nov 2026",
      "summary": "An offline wake-word voice assistant for Android that can drive a second phone, a Mac and a TV over an encrypted LAN relay. Guardrails refuse destructive actions like factory resets.",
      "highlights": [
        "Three-layer safety guardrails blocking factory reset, wipes and bulk deletion at the request, tool-argument and live-screen levels.",
        "HMAC-SHA256 + AES-256-GCM encrypted RPC discovered over mDNS; macOS companion for lock, volume, apps, Shortcuts and notification mirroring."
      ],
      "stack": [
        "Kotlin",
        "Vosk",
        "LLM tool-calling",
        "AccessibilityService",
        "mDNS",
        "AES-GCM",
        "Swift"
      ],
      "links": []
    },
    {
      "id": "diwali",
      "title": "Event Ticketing & QR Gate",
      "kicker": "Full-stack, edge",
      "period": "Oct – Nov 2026",
      "summary": "Replaced a spreadsheet-based workflow for a university Diwali event with a ticketing system: emailed QR tickets, live camera check-in at the gate, and a generated stage backdrop video.",
      "highlights": [
        "Next.js + React 19 on Cloudflare Workers with D1 and Drizzle; atomic, concurrency-safe admission tested with 10 simultaneous scans.",
        "Group passes, CSV import with de-duplication, staff roles, and 76 passing unit, workflow and Worker-runtime tests.",
        "Programmatic 300 DPI ticket generator and a one-hour 1080p generative fireworks-and-diyas video rendered with NumPy + FFmpeg."
      ],
      "stack": [
        "Next.js",
        "React",
        "TypeScript",
        "Cloudflare Workers",
        "D1",
        "Drizzle",
        "Python",
        "FFmpeg"
      ],
      "links": []
    },
    {
      "id": "hri",
      "title": "Covering Up or Owning Up",
      "kicker": "Human–robot interaction research",
      "period": "Oct – Nov 2026",
      "summary": "An online 3 × 3 mixed-design experiment on whether a hospital UV-C robot that conceals, admits or explains its mistakes keeps people's trust.",
      "highlights": [
        "Built in psiTurk with an animated Canvas scenario and synthesized speech; deployed on Render with PostgreSQL.",
        "Automated multi-persona test bots, MDMT and Godspeed trust scales, and an APA-7 PDF pipeline for the write-up."
      ],
      "stack": [
        "psiTurk",
        "JavaScript",
        "Canvas",
        "Python",
        "PostgreSQL",
        "Docker",
        "Render"
      ],
      "links": []
    },
    {
      "id": "omnirna",
      "title": "OmniRNA Multi-Task Benchmark",
      "kicker": "Bioinformatics",
      "period": "May – Aug 2026",
      "summary": "A seven-task RNA benchmark suite covering family classification, secondary and tertiary structure, phylogeny, fitness and m6A. Built on LightGBM, ViennaRNA folding energetics and Smith-Waterman alignment.",
      "highlights": [
        "Feature pipelines from RNA folding (minimum free energy, base-pair probabilities) and sequence alignment over 47,163 test rows."
      ],
      "stack": [
        "Python",
        "LightGBM",
        "ViennaRNA",
        "Biopython"
      ],
      "links": []
    },
    {
      "id": "graphs",
      "title": "US Highway Graph Algorithms",
      "kicker": "Algorithms",
      "period": "Apr – May 2026",
      "summary": "BFS, DFS, Prim, Kruskal, Bellman-Ford and Dijkstra over 38 US cities, with a weather-risk and elevation-adjusted fuel model and a six-tab profiling dashboard.",
      "highlights": [],
      "stack": [
        "Python",
        "Streamlit",
        "Plotly",
        "psutil"
      ],
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/PavanPraneethKatakam/algo-pro-3"
        }
      ]
    }
  ],
  "experience": [
    {
      "role": "AI-ML Virtual Intern",
      "org": "Google for Developers – India Edu Program",
      "period": "Apr 2024 – May 2024",
      "location": "India",
      "points": [
        "Structured training in supervised learning workflows, feature engineering and evaluation metrics.",
        "Implemented predictive models with Python ML libraries across the full lifecycle: preprocessing, training, testing and interpretation."
      ]
    },
    {
      "role": "Web Development Intern",
      "org": "Bharat Intern",
      "period": "Mar 2023 – Apr 2023",
      "location": "India",
      "points": [
        "Built responsive components in HTML, CSS and JavaScript and worked with REST APIs and JSON data.",
        "Collaborated remotely on structured development tasks with version-control workflows."
      ]
    }
  ],
  "education": [
    {
      "school": "Purdue University Northwest",
      "place": "Hammond, IN",
      "degree": "Master of Science in Computer Science",
      "period": "Aug 2025 – May 2027",
      "gpa": "3.67 / 4.00"
    },
    {
      "school": "Bharath Institute of Technology and Research",
      "place": "Chennai, India",
      "degree": "Bachelor of Technology in Computer Science",
      "period": "Jun 2021 – Jun 2025",
      "gpa": "3.47 / 4.00"
    }
  ],
  "skills": [
    {
      "group": "Languages",
      "items": [
        "Python",
        "Java",
        "C++",
        "Go",
        "Rust",
        "JavaScript",
        "TypeScript",
        "SQL",
        "Bash"
      ]
    },
    {
      "group": "Frameworks",
      "items": [
        "React",
        "Node.js",
        "Express",
        "FastAPI",
        "Flask",
        "Django",
        "Spring Boot",
        "Hibernate",
        "GraphQL",
        "LangGraph",
        "Streamlit"
      ]
    },
    {
      "group": "Machine Learning",
      "items": [
        "TensorFlow",
        "Keras",
        "PyTorch",
        "scikit-learn",
        "pandas",
        "NumPy",
        "Jupyter",
        "MLflow",
        "Kubeflow"
      ]
    },
    {
      "group": "AI Engineering",
      "items": [
        "Generative AI",
        "LLM applications",
        "AI agents",
        "pgvector",
        "Pinecone",
        "hybrid search",
        "reranking",
        "LLM evals"
      ]
    },
    {
      "group": "Data Engineering",
      "items": [
        "Kafka",
        "Spark (PySpark)",
        "Airflow",
        "ETL/ELT pipelines",
        "data ingestion"
      ]
    },
    {
      "group": "Databases",
      "items": [
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "SQLite",
        "Redis"
      ]
    },
    {
      "group": "Cloud & DevOps",
      "items": [
        "AWS (EC2, S3, Lambda, RDS)",
        "Docker",
        "Kubernetes",
        "Terraform",
        "Jenkins"
      ]
    },
    {
      "group": "QA & Monitoring",
      "items": [
        "Pytest",
        "JUnit",
        "Mockito",
        "Selenium",
        "load testing",
        "Prometheus",
        "Grafana",
        "Datadog",
        "performance profiling"
      ]
    }
  ]
};

/* ============================================================
   0. Environment, helpers, tokens
   ============================================================ */
const doc = document;
const html = doc.documentElement;

const qs = (sel, root) => (root || doc).querySelector(sel);
const qsa = (sel, root) => Array.prototype.slice.call((root || doc).querySelectorAll(sel));

const TIERS = ['allow', 'log', 'approve', 'block'];
const TIER_HEX = { allow: '#5FD39A', log: '#E5B64C', approve: '#86A6FF', block: '#FF7A63' };
const TIER_HEX_D = { allow: '#5FD39A', log: '#E5B64C', approve: '#86A6FF', block: '#FF7A63' };
const INK = '#ECE8DD';
const PAPER = '#000000';
const MUTED = '#9D988C';

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const g = window.gsap;
const ST = window.ScrollTrigger;
const HAS_GSAP = !!(g && ST);
const LENIS_CTOR = window.Lenis;
const ANIMATE = HAS_GSAP && !REDUCED;

if (HAS_GSAP) {
  g.registerPlugin(ST);
  g.defaults({ ease: 'expo.out', duration: 0.9 });
}

if (REDUCED) html.classList.add('is-reduced');

function el(tag, cls, text) {
  const n = doc.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

function esc(v) {
  return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function extLink(href, label, cls) {
  const a = el('a', cls || '', label);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

function tierAt(i) { return TIERS[i % TIERS.length]; }
function pad2(n) { return String(n).padStart(2, '0'); }
function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

let lenis = null;
let menuOpen = false;
let closeMenuFn = null;
let heroIntroDone = false;
let traceTL = null;
let traceGeom = null;
let blinkTween = null;

const SKIP_LOADER = (function () {
  if (REDUCED || !HAS_GSAP) return true;
  try { return !!sessionStorage.getItem('ppk-loaded'); } catch (e) { return false; }
})();

/* ============================================================
   1. RENDER
   ============================================================ */

function renderHero() {
  const p = CONTENT.person;

  const roleEl = qs('#hero-role');
  if (roleEl) {
    roleEl.textContent = '';
    roleEl.textContent = p.role;
  }

  const locEl = qs('#hero-location');
  if (locEl) {
    locEl.textContent = '';
    locEl.textContent = p.location;
  }

  const statusEl = qs('#hero-status-text');
  if (statusEl) {
    statusEl.textContent = '';
    statusEl.textContent = p.status;
  }

  const tagEl = qs('#hero-tagline');
  if (tagEl) {
    tagEl.textContent = '';
    const words = String(p.tagline).split(/\s+/).filter(Boolean);
    words.forEach(function (word, i) {
      const mask = el('span', 'word');
      mask.appendChild(el('span', 'word__inner', word));
      tagEl.appendChild(mask);
      if (i < words.length - 1) tagEl.appendChild(doc.createTextNode(' '));
    });
  }

  renderTrace();
}

const TRACE_CALLS = [
  { text: 'fs.read("notes.md")', tier: 'allow' },
  { text: 'http.get("status")', tier: 'log' },
  { text: 'db.drop("users")', tier: 'block' },
  { text: 'mail.send(all)', tier: 'approve' },
  { text: 'search("docs")', tier: 'allow' },
  { text: 'shell.run("rm -rf")', tier: 'block' },
  { text: 'calendar.read()', tier: 'log' },
  { text: 'payments.refund()', tier: 'approve' }
];

function renderTrace() {
  const mount = qs('#trace-chips');
  if (!mount) return;
  mount.textContent = '';
  mount.setAttribute('aria-hidden', 'true');
  mount.style.position = 'absolute';
  mount.style.inset = '0';
  mount.style.pointerEvents = 'none';

  TRACE_CALLS.forEach(function (c) {
    const chip = el('span', 'call call--' + c.tier);
    chip.setAttribute('data-tier', c.tier);
    const tag = el('span', 'tier tier--' + c.tier + ' call__tag', c.tier.toUpperCase());
    tag.setAttribute('aria-hidden', 'true');
    chip.appendChild(tag);
    chip.appendChild(doc.createTextNode(c.text));
    mount.appendChild(chip);
  });
}

function renderBrief() {
  const wrap = qs('#brief-copy');
  if (!wrap) return;
  wrap.textContent = '';
  const lead = el('p', 'brief__lead', CONTENT.about[0]);
  lead.setAttribute('data-reveal', '');
  const body = el('p', 'brief__body', CONTENT.about[1]);
  body.setAttribute('data-reveal', '');
  wrap.appendChild(lead);
  wrap.appendChild(body);
}

function renderStats() {
  const wrap = qs('#stats');
  if (!wrap) return;
  wrap.textContent = '';
  CONTENT.stats.forEach(function (s, i) {
    const t = tierAt(i);
    const cell = el('div', 'stat');
    cell.setAttribute('data-tier', t);

    const value = el('div', 'stat__value');
    value.setAttribute('data-count', s.value);

    const sr = el('span', 'sr-only', s.value);
    const num = el('span', 'stat__num', s.value);
    num.setAttribute('aria-hidden', 'true');
    value.appendChild(sr);
    value.appendChild(num);

    const label = el('p', 'stat__label');
    const dot = el('span', 'stat__dot stat__dot--' + t);
    dot.setAttribute('aria-hidden', 'true');
    label.appendChild(dot);
    label.appendChild(doc.createTextNode(' ' + s.label));

    cell.appendChild(value);
    cell.appendChild(label);
    wrap.appendChild(cell);
  });
}

function buildPanel(p, i) {
  const t = tierAt(i);
  const panel = el('article', 'panel');
  panel.setAttribute('data-tier', t);
  panel.id = 'panel-' + p.id;

  const index = el('span', 'panel__index', pad2(i + 1));
  index.setAttribute('aria-hidden', 'true');

  /* left column */
  const left = el('div', 'panel__left');

  const top = el('div', 'panel__top');
  top.appendChild(el('span', 'tier tier--' + t + '-d panel__tag', 'case ' + pad2(i + 1)));
  top.appendChild(el('p', 'panel__kicker', p.kicker));
  top.appendChild(el('p', 'panel__period', p.period));

  const mid = el('div', 'panel__mid');
  mid.appendChild(el('h3', 'panel__title', p.title));
  mid.appendChild(el('p', 'panel__summary', p.summary));

  const bottom = el('div', 'panel__bottom');
  const sheetId = 'sheet-' + p.id;
  const btn = el('button', 'btn btn--outline panel__toggle');
  btn.type = 'button';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', sheetId);
  btn.setAttribute('data-cursor-label', 'Open');
  btn.appendChild(el('span', 'panel__toggle-text', 'Open the trace'));
  const plus = el('span', 'panel__plus');
  plus.setAttribute('aria-hidden', 'true');
  btn.appendChild(plus);

  const linksRow = el('div', 'panel__links');
  (p.links || []).forEach(function (l) {
    const a = extLink(l.url, l.label, 'panel__link');
    a.setAttribute('data-roll', '');
    linksRow.appendChild(a);
  });

  bottom.appendChild(btn);
  if ((p.links || []).length) bottom.appendChild(linksRow);

  left.appendChild(top);
  left.appendChild(mid);
  left.appendChild(bottom);

  /* right column */
  const right = el('div', 'panel__right');
  const metrics = el('div', 'panel__metrics');
  (p.metrics || []).forEach(function (m) {
    const cell = el('div', 'metric');
    const value = el('div', 'metric__value');
    value.setAttribute('data-count', m.value);
    value.appendChild(el('span', 'sr-only', m.value));
    const num = el('span', 'metric__num', m.value);
    num.setAttribute('aria-hidden', 'true');
    value.appendChild(num);
    cell.appendChild(value);
    cell.appendChild(el('p', 'metric__label', m.label));
    metrics.appendChild(cell);
  });
  right.appendChild(metrics);

  const stack = el('div', 'panel__stack');
  (p.stack || []).forEach(function (s) {
    stack.appendChild(el('span', 'chip chip--dark', s));
  });
  right.appendChild(stack);

  /* trace sheet */
  const sheet = el('div', 'sheet');
  sheet.id = sheetId;
  sheet.setAttribute('role', 'region');
  sheet.setAttribute('aria-label', p.title + ' highlights');
  sheet.setAttribute('aria-hidden', 'true');
  sheet.setAttribute('inert', '');
  sheet.setAttribute('data-lenis-prevent', '');

  const sheetTop = el('div', 'sheet__top');
  sheetTop.appendChild(el('p', 'sheet__label', 'the trace · ' + p.title));
  const closeBtn = el('button', 'btn btn--outline sheet__close', 'Close trace');
  closeBtn.type = 'button';
  sheetTop.appendChild(closeBtn);
  sheet.appendChild(sheetTop);

  const list = el('ol', 'sheet__list');
  (p.highlights || []).forEach(function (h, hi) {
    const li = el('li', 'sheet__item');
    li.setAttribute('data-tier', tierAt(hi));
    li.appendChild(el('span', 'sheet__num', pad2(hi + 1)));
    li.appendChild(el('p', 'sheet__text', h));
    list.appendChild(li);
  });
  sheet.appendChild(list);

  if ((p.shots || []).length) {
    const shots = el('div', 'sheet__shots');
    p.shots.forEach(function (s) {
      const ratio = s.w && s.h ? s.w / s.h : 1;
      const fig = el('figure', 'sheet__shot' + (ratio >= 1.8 ? ' sheet__shot--wide' : ratio < 0.85 ? ' sheet__shot--tall' : ''));
      const img = document.createElement('img');
      img.src = s.src;
      img.alt = s.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      if (s.w) img.width = s.w;
      if (s.h) img.height = s.h;
      const zoom = document.createElement('a');
      zoom.className = 'sheet__shot-link';
      zoom.href = s.src;
      zoom.target = '_blank';
      zoom.rel = 'noopener';
      zoom.setAttribute('aria-label', 'Open full-size image: ' + s.alt);
      zoom.appendChild(img);
      fig.appendChild(zoom);
      if (s.caption) fig.appendChild(el('figcaption', 'sheet__shot-cap', s.caption));
      shots.appendChild(fig);
    });
    sheet.appendChild(shots);

    const jump = el('button', 'sheet__jump', 'Screenshots ↓');
    jump.type = 'button';
    jump.addEventListener('click', function () {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (sheet.scrollHeight > sheet.clientHeight + 4) {
        /* pinned desktop: the sheet is its own scroller; never move the page (that would slide the panels) */
        sheet.scrollTo({ top: shots.offsetTop - 16, behavior: reduce ? 'auto' : 'smooth' });
      } else {
        const y = shots.getBoundingClientRect().top + window.scrollY - 90;
        if (lenis && !reduce) lenis.scrollTo(y, { duration: 0.8 }); else window.scrollTo(0, y);
      }
      const first = shots.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    });
    sheetTop.insertBefore(jump, closeBtn);
  }

  if ((p.links || []).length) {
    const sheetLinks = el('div', 'sheet__links');
    (p.links || []).forEach(function (l) {
      sheetLinks.appendChild(extLink(l.url, l.label, 'sheet__link'));
    });
    sheet.appendChild(sheetLinks);
  }

  panel.appendChild(index);
  panel.appendChild(left);
  panel.appendChild(right);
  panel.appendChild(sheet);
  return panel;
}

function renderFeatured() {
  const track = qs('#featured-track');
  if (!track) return;
  track.textContent = '';
  CONTENT.projects.filter(function (p) { return p.featured; }).forEach(function (p, i) {
    track.appendChild(buildPanel(p, i));
  });
}

function buildRow(p, i) {
  const t = tierAt(i);
  const row = el('article', 'row');
  row.setAttribute('data-tier', t);

  const bodyId = 'row-body-' + p.id;

  const bg = el('span', 'row__bg');
  bg.setAttribute('aria-hidden', 'true');
  row.appendChild(bg);
  const rule = el('span', 'row__rule');
  rule.setAttribute('aria-hidden', 'true');
  row.appendChild(rule);

  const head = el('h3', 'row__head');
  const btn = el('button', 'row__btn');
  btn.type = 'button';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', bodyId);
  btn.setAttribute('data-cursor-label', 'OPEN');

  btn.appendChild(el('span', 'row__index', pad2(i + 1)));
  btn.appendChild(el('span', 'row__title', p.title));
  btn.appendChild(el('span', 'row__kicker', p.kicker));
  btn.appendChild(el('span', 'row__period', p.period));
  const plus = el('span', 'row__plus');
  plus.setAttribute('aria-hidden', 'true');
  btn.appendChild(plus);

  head.appendChild(btn);
  row.appendChild(head);

  const body = el('div', 'row__body');
  body.id = bodyId;
  body.hidden = true;
  body.setAttribute('aria-hidden', 'true');
  body.setAttribute('inert', '');

  const inner = el('div', 'row__body-inner');
  const main = el('div', 'row__main');
  main.appendChild(el('p', 'row__summary', p.summary));
  if ((p.highlights || []).length) {
    const ul = el('ul', 'row__highlights');
    (p.highlights || []).forEach(function (h) {
      ul.appendChild(el('li', 'row__highlight', h));
    });
    main.appendChild(ul);
  }

  const side = el('div', 'row__side');
  if ((p.stack || []).length) {
    const stack = el('div', 'row__stack');
    (p.stack || []).forEach(function (s) { stack.appendChild(el('span', 'chip', s)); });
    side.appendChild(stack);
  }
  if ((p.links || []).length) {
    const linksRow = el('div', 'row__links');
    (p.links || []).forEach(function (l) {
      const a = extLink(l.url, l.label, 'row__link');
      a.setAttribute('data-roll', '');
      linksRow.appendChild(a);
    });
    side.appendChild(linksRow);
  }

  inner.appendChild(main);
  inner.appendChild(side);
  body.appendChild(inner);
  row.appendChild(body);
  return row;
}

function renderLedger() {
  const wrap = qs('#ledger');
  if (!wrap) return;
  wrap.textContent = '';
  CONTENT.projects.filter(function (p) { return !p.featured; }).forEach(function (p, i) {
    wrap.appendChild(buildRow(p, i));
  });
}

function renderRecord() {
  const tl = qs('#timeline');
  if (tl) {
    tl.textContent = '';
    const line = el('span', 'tl__line');
    line.setAttribute('aria-hidden', 'true');
    tl.appendChild(line);

    CONTENT.experience.forEach(function (x) {
      const entry = el('article', 'tl__entry');
      const node = el('span', 'tl__node');
      node.setAttribute('aria-hidden', 'true');
      entry.appendChild(node);

      entry.appendChild(el('p', 'tl__period', x.period));
      entry.appendChild(el('h3', 'tl__role', x.role));

      const org = el('p', 'tl__org');
      org.appendChild(doc.createTextNode(x.org));
      if (x.location) org.appendChild(el('span', 'tl__loc', ' · ' + x.location));
      entry.appendChild(org);

      if ((x.points || []).length) {
        const pts = el('div', 'tl__points');
        (x.points || []).forEach(function (pt) { pts.appendChild(el('p', 'tl__point', pt)); });
        entry.appendChild(pts);
      }

      tl.appendChild(entry);
    });
  }

  const eduWrap = qs('#education-list');
  if (eduWrap) {
    eduWrap.textContent = '';
    CONTENT.education.forEach(function (x) {
      const item = el('article', 'edu');
      item.appendChild(el('p', 'edu__period', x.period));
      item.appendChild(el('h3', 'edu__school', x.school));
      item.appendChild(el('p', 'edu__degree', x.degree));
      item.appendChild(el('p', 'edu__place', x.place));

      const gpa = el('p', 'edu__gpa');
      gpa.appendChild(el('span', 'edu__gpa-label', 'GPA'));
      gpa.appendChild(doc.createTextNode(' ' + x.gpa));
      item.appendChild(gpa);

      eduWrap.appendChild(item);
    });
  }
}

function renderSkills() {
  const wrap = qs('#skills-list');
  if (!wrap) return;
  wrap.textContent = '';

  CONTENT.skills.forEach(function (group) {
    const row = el('div', 'skrow');
    row.appendChild(el('p', 'skrow__group', group.group));

    const chips = el('div', 'skrow__chips');
    (group.items || []).forEach(function (item) {
      const chip = el('span', 'chip chip--skill');
      const dot = el('span', 'chip__dot');
      dot.setAttribute('aria-hidden', 'true');
      chip.appendChild(dot);
      chip.appendChild(doc.createTextNode(item));
      chips.appendChild(chip);
    });

    const scan = el('span', 'skrow__scan');
    scan.setAttribute('aria-hidden', 'true');
    chips.appendChild(scan);

    row.appendChild(chips);
    wrap.appendChild(row);
  });
}

function renderContact() {
  const linksWrap = qs('#contact-links');
  if (linksWrap) {
    linksWrap.textContent = '';
    [
      ['GitHub', CONTENT.person.github],
      ['LinkedIn', CONTENT.person.linkedin],
      ['Hugging Face', CONTENT.person.huggingface]
    ].forEach(function (pair, i) {
      const a = extLink(pair[1], pair[0], 'clink');
      a.setAttribute('data-tier', tierAt(i));
      a.setAttribute('data-roll', '');
      linksWrap.appendChild(a);
    });
  }

  const meta = qs('#contact-meta');
  if (meta) {
    meta.textContent = '';
    meta.appendChild(el('span', 'contact__meta-line', CONTENT.person.location));
    meta.appendChild(el('span', 'contact__meta-line', CONTENT.person.status));
  }
}

function renderMenu() {
  const loc = qs('#menu-location');
  if (loc) {
    loc.textContent = '';
    loc.textContent = CONTENT.person.location;
  }

  const meta = qs('#menu-meta');
  if (meta) {
    const hrefs = qsa('a', meta).map(function (a) { return a.getAttribute('href'); });
    [
      ['LinkedIn', CONTENT.person.linkedin],
      ['Hugging Face', CONTENT.person.huggingface]
    ].forEach(function (pair) {
      if (hrefs.indexOf(pair[1]) !== -1) return;
      const a = extLink(pair[1], pair[0], 'menu__meta-link');
      const ext = el('span', 'ext', ' ↗');
      ext.setAttribute('aria-hidden', 'true');
      a.appendChild(ext);
      meta.appendChild(a);
    });
  }
}

function renderAll() {
  renderHero();
  renderBrief();
  renderStats();
  renderFeatured();
  renderLedger();
  renderRecord();
  renderSkills();
  renderContact();
  renderMenu();
}

/* ============================================================
   2. Text-roll + heading splits
   ============================================================ */

function initRoll() {
  qsa('[data-roll]').forEach(function (node) {
    if (node.getAttribute('data-roll-done') === '1') return;
    const text = (node.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) return;
    node.setAttribute('data-roll-done', '1');
    node.textContent = '';

    const roll = el('span', 'roll');
    const a = el('span', 'roll-a', text);
    const b = el('span', 'roll-b', text);
    b.setAttribute('aria-hidden', 'true');
    roll.appendChild(a);
    roll.appendChild(b);
    node.appendChild(roll);
  });
}

function setRollText(host, text) {
  const a = qs('.roll-a', host);
  const b = qs('.roll-b', host);
  if (a && b) {
    a.textContent = text;
    b.textContent = text;
  } else {
    host.textContent = text;
  }
}

function splitWords(node) {
  const text = (node.textContent || '').trim();
  if (!text) return [];
  node.textContent = '';
  const words = text.split(/\s+/);
  words.forEach(function (word, i) {
    const mask = el('span', 'mask-word');
    mask.appendChild(el('span', 'mask-word-inner', word));
    node.appendChild(mask);
    if (i < words.length - 1) node.appendChild(doc.createTextNode(' '));
  });
  return qsa('.mask-word-inner', node);
}

/* ============================================================
   3. Count-up
   ============================================================ */

function parseCount(raw) {
  const str = String(raw);
  const m = str.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
  if (!m) return { prefix: '', num: 0, suffix: str, decimals: 0, comma: false };
  const numStr = m[2];
  const dot = numStr.indexOf('.');
  const decimals = dot === -1 ? 0 : numStr.length - dot - 1;
  return {
    prefix: m[1],
    num: parseFloat(numStr.replace(/,/g, '')) || 0,
    suffix: m[3],
    decimals: decimals,
    comma: numStr.indexOf(',') !== -1
  };
}

function fmtCount(n, p) {
  if (p.comma) {
    return n.toLocaleString('en-US', {
      minimumFractionDigits: p.decimals,
      maximumFractionDigits: p.decimals
    });
  }
  if (p.decimals > 0) return n.toFixed(p.decimals);
  return String(Math.round(n));
}

function countUp(numEl, raw, opts) {
  if (!numEl) return;
  const options = opts || {};
  const p = parseCount(raw);
  const finalText = String(raw);
  if (!ANIMATE) {
    numEl.textContent = finalText;
    return;
  }
  const state = { n: 0 };
  numEl.textContent = p.prefix + fmtCount(0, p) + p.suffix;
  g.to(state, {
    n: p.num,
    duration: options.duration || 1.6,
    ease: 'power3.out',
    delay: options.delay || 0,
    onUpdate: function () {
      numEl.textContent = p.prefix + fmtCount(state.n, p) + p.suffix;
    },
    onComplete: function () {
      numEl.textContent = finalText;
    }
  });
}

/* ============================================================
   4. Progress bar
   ============================================================ */

function initProgress() {
  const segs = qsa('.progress__seg');
  if (!segs.length) return;

  function apply(progress) {
    const p = clamp(progress, 0, 1);
    segs.forEach(function (seg, i) {
      const local = clamp((p - i * 0.25) / 0.25, 0, 1);
      seg.style.transformOrigin = 'left center';
      seg.style.transform = 'scaleX(' + local + ')';
    });
  }

  apply(0);

  if (HAS_GSAP && !REDUCED) {
    const proxy = { p: 0 };
    g.to(proxy, {
      p: 1,
      ease: 'none',
      onUpdate: function () { apply(proxy.p); },
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        invalidateOnRefresh: true
      }
    });
  } else if (HAS_GSAP) {
    ST.create({
      start: 0,
      end: 'max',
      onUpdate: function (self) { apply(self.progress); }
    });
  } else {
    const onScroll = function () {
      const h = doc.documentElement.scrollHeight - window.innerHeight;
      apply(h > 0 ? window.scrollY / h : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }
}

/* ============================================================
   5. Lenis + anchors
   ============================================================ */

function initLenis() {
  if (REDUCED || !LENIS_CTOR) return;
  lenis = new LENIS_CTOR({
    duration: 1.1,
    easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
    smoothWheel: true
  });

  if (HAS_GSAP) {
    lenis.on('scroll', ST.update);
    g.ticker.add(function (t) { lenis.raf(t * 1000); });
    g.ticker.lagSmoothing(0);
  } else {
    const raf = function (t) { lenis.raf(t); window.requestAnimationFrame(raf); };
    window.requestAnimationFrame(raf);
  }
}

function scrollToTarget(target, offset) {
  const off = typeof offset === 'number' ? offset : -72;
  if (lenis) {
    lenis.scrollTo(target, { offset: off, duration: 1.4 });
    return;
  }
  const y = window.scrollY + target.getBoundingClientRect().top + off;
  window.scrollTo({ top: Math.max(0, y), behavior: REDUCED ? 'auto' : 'smooth' });
}

function initAnchors() {
  doc.addEventListener('click', function (e) {
    const a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#' || href.length < 2) return;
    const target = qs(href);
    if (!target) return;
    e.preventDefault();
    const wasMenuOpen = menuOpen;
    if (wasMenuOpen && closeMenuFn) closeMenuFn(true);
    if (wasMenuOpen) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
    scrollToTarget(target);
  });
}

/* ============================================================
   6. Header (hide/show + active section)
   ============================================================ */

function initHeader() {
  const header = qs('#site-header');
  if (!header) return;

  if (HAS_GSAP && !REDUCED) {
    let hidden = false;
    ST.create({
      start: 0,
      end: 'max',
      onUpdate: function (self) {
        const y = self.scroll();
        const down = self.direction === 1;
        const focusInside = header.contains(doc.activeElement);
        if (y > 120 && down && !hidden && !focusInside && !menuOpen) {
          hidden = true;
          header.style.pointerEvents = 'none';
          g.to(header, { yPercent: -115, duration: 0.4, ease: 'power3.inOut', overwrite: true });
        } else if ((!down || y <= 120) && hidden) {
          hidden = false;
          header.style.pointerEvents = 'auto';
          g.to(header, { yPercent: 0, duration: 0.4, ease: 'power3.inOut', overwrite: true });
        }
      }
    });

    header.addEventListener('focusin', function () {
      hidden = false;
      header.style.pointerEvents = 'auto';
      g.to(header, { yPercent: 0, duration: 0.3, ease: 'power3.inOut', overwrite: true });
    });
  }

  initNavIndicator();
}

function initNavIndicator() {
  const links = qsa('.site-nav__link');
  if (!links.length || !HAS_GSAP) return;

  const byHref = {};
  links.forEach(function (a) {
    byHref[a.getAttribute('href')] = a;
    const ind = qs('.site-nav__indicator', a);
    if (ind) g.set(ind, { scaleX: 0, transformOrigin: 'left center' });
  });

  function setActive(href, active) {
    const a = byHref[href];
    if (!a) return;
    const ind = qs('.site-nav__indicator', a);
    a.classList.toggle('is-active', active);
    if (ind) g.to(ind, { scaleX: active ? 1 : 0, duration: 0.3, ease: 'power3.out', overwrite: true });
  }

  ['#work', '#also', '#record', '#skills', '#contact'].forEach(function (href) {
    const section = qs(href);
    if (!section) return;
    ST.create({
      trigger: section,
      start: 'top 45%',
      end: 'bottom 45%',
      onToggle: function (self) { setActive(href, self.isActive); }
    });
  });
}

/* ============================================================
   7. Mobile menu
   ============================================================ */

function initMenu() {
  const menu = qs('#menu');
  const openBtn = qs('#menu-open');
  const closeBtn = qs('#menu-close');
  if (!menu || !openBtn || !closeBtn) return;

  menu.style.clipPath = 'inset(0 0 100% 0)';
  let lastFocused = null;

  function focusables() {
    return qsa('a[href], button:not([disabled])', menu).filter(function (n) {
      return n.offsetParent !== null;
    });
  }

  function open() {
    if (menuOpen) return;
    menuOpen = true;
    lastFocused = doc.activeElement;
    menu.removeAttribute('inert');
    menu.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    doc.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();

    if (HAS_GSAP && !REDUCED) {
      g.killTweensOf(menu);
      g.set(menu, { clipPath: 'inset(0 0 100% 0)' });
      g.to(menu, { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: 'power3.inOut', overwrite: true });
      g.fromTo(qsa('.menu__text', menu), { yPercent: 100 }, {
        yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.07, delay: 0.25, overwrite: true
      });
    } else {
      menu.style.clipPath = 'inset(0 0 0% 0)';
    }

    closeBtn.focus({ preventScroll: true });
  }

  function finishClose() {
    if (menuOpen) return;
    menu.setAttribute('aria-hidden', 'true');
    menu.setAttribute('inert', '');
    doc.body.style.overflow = '';
    if (lenis) lenis.start();
    const toFocus = lastFocused && lastFocused.focus ? lastFocused : openBtn;
    try { toFocus.focus({ preventScroll: true }); } catch (e) { openBtn.focus(); }
  }

  function close(immediate) {
    if (!menuOpen) return;
    menuOpen = false;
    openBtn.setAttribute('aria-expanded', 'false');
    doc.body.style.overflow = '';
    if (lenis) lenis.start();

    if (HAS_GSAP && !REDUCED && !immediate) {
      g.to(menu, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.5,
        ease: 'power3.inOut',
        overwrite: true,
        onComplete: finishClose
      });
    } else {
      menu.style.clipPath = 'inset(0 0 100% 0)';
      finishClose();
    }
  }

  closeMenuFn = close;

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', function () { close(false); });

  qsa('.menu__link', menu).forEach(function (a) {
    a.addEventListener('click', function () { close(true); });
  });

  menu.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      close(false);
      return;
    }
    if (e.key !== 'Tab') return;
    const f = focusables();
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && doc.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuOpen) close(false);
  });
}

/* ============================================================
   8. Hero intro + checkpoint trace
   ============================================================ */

function prepareHero() {
  if (!ANIMATE) return;
  const lines = qsa('.hero__line-inner');
  const meta = qsa('.hero__meta-item');
  const words = qsa('.hero__tagline .word__inner');
  const status = qs('#hero-status');
  const actions = qsa('.hero__actions .btn');
  const traceWrap = qs('.hero__trace-wrap');
  const rails = qsa('.trace__rail');

  if (lines.length) g.set(lines, { yPercent: 110, rotate: 3, transformOrigin: 'left bottom' });
  if (meta.length) g.set(meta, { opacity: 0, y: 12 });
  if (words.length) g.set(words, { yPercent: 100 });
  if (status) g.set(status, { opacity: 0 });
  if (actions.length) g.set(actions, { opacity: 0, y: 16 });
  if (traceWrap) g.set(traceWrap, { clipPath: 'inset(0 100% 0 0)' });
  if (rails.length) g.set(rails, { scaleX: 0, transformOrigin: 'left center' });
}

function heroIntro() {
  if (!ANIMATE) {
    heroIntroDone = true;
    return;
  }

  const lines = qsa('.hero__line-inner');
  const meta = qsa('.hero__meta-item');
  const words = qsa('.hero__tagline .word__inner');
  const status = qs('#hero-status');
  const actions = qsa('.hero__actions .btn');
  const traceWrap = qs('.hero__trace-wrap');
  const rails = qsa('.trace__rail');

  const tl = g.timeline({
    onComplete: function () {
      heroIntroDone = true;
      startTrace();
    }
  });

  if (lines.length) {
    tl.to(lines, { yPercent: 0, rotate: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12 }, 0);
  }
  if (meta.length) {
    tl.to(meta, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.1 }, '-=0.7');
  }
  if (words.length) {
    tl.to(words, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.025 }, '<');
  }
  if (status) {
    tl.to(status, { opacity: 1, duration: 0.6, ease: 'power2.out' }, '<0.2');
  }
  if (actions.length) {
    tl.to(actions, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.1 }, '<');
  }
  if (traceWrap) {
    tl.to(traceWrap, { clipPath: 'inset(0 0% 0 0)', duration: 0.65, ease: 'power3.out' }, 0);
  }
  if (rails.length) {
    tl.to(rails, { scaleX: 1, duration: 0.8, ease: 'power3.out', stagger: 0.08 }, '<0.3');
  }
}

function measureTrace() {
  const trace = qs('.trace');
  if (!trace) return null;
  const r = trace.getBoundingClientRect();
  if (r.width < 40 || r.height < 40) return null;
  const W = r.width;
  const H = r.height;

  let gateX = W * (W < 560 ? 0.4 : 0.46);
  const gateEl = qs('.trace__gate', trace);
  if (gateEl) {
    const gr = gateEl.getBoundingClientRect();
    const gx = gr.left - r.left;
    if (isFinite(gx) && gx > W * 0.1 && gx < W * 0.9) gateX = gx;
  }

  const frac = [0.125, 0.375, 0.625, 0.875];
  const rails = {};
  TIERS.forEach(function (t, i) {
    let y = H * frac[i];
    const rel = qs('.trace__rail--' + t, trace);
    if (rel) {
      const rr = rel.getBoundingClientRect();
      const yy = rr.top - r.top + rr.height / 2;
      if (isFinite(yy) && yy > 0 && yy < H) y = yy;
    }
    rails[t] = y;
  });

  return { w: W, h: H, gateX: gateX, rails: rails };
}

function clearTraceMarks() {
  qsa('.trace__log-tick, .trace__wall').forEach(function (n) { n.remove(); });
}

function addLogTick(x, y, t) {
  const trace = qs('.trace');
  if (!trace) return;
  const tick = el('span', 'trace__log-tick');
  tick.style.position = 'absolute';
  tick.style.left = x + 'px';
  tick.style.top = (y - 7) + 'px';
  tick.style.width = '1px';
  tick.style.height = '14px';
  tick.style.background = TIER_HEX[t] || INK;
  tick.style.pointerEvents = 'none';
  trace.appendChild(tick);
  if (HAS_GSAP) g.fromTo(tick, { opacity: 0 }, { opacity: 1, duration: 0.2 });
}

function addWall(x, y) {
  const trace = qs('.trace');
  if (!trace) return;
  const wall = el('span', 'trace__wall');
  wall.style.position = 'absolute';
  wall.style.left = x + 'px';
  wall.style.top = (y - 12) + 'px';
  wall.style.width = '2px';
  wall.style.height = '24px';
  wall.style.background = TIER_HEX.block;
  wall.style.pointerEvents = 'none';
  trace.appendChild(wall);
  if (HAS_GSAP) g.fromTo(wall, { opacity: 0, scaleY: 0.4 }, { opacity: 1, scaleY: 1, duration: 0.2 });
}

function gateScan(geom) {
  const tl = g.timeline();
  const boxes = qsa('.trace__analyzer-box');
  const gateEl = qs('.trace__gate');
  if (boxes.length) {
    tl.to(boxes, {
      backgroundColor: INK,
      duration: 0.12,
      ease: 'none',
      stagger: { each: 0.07, yoyo: true, repeat: 1 }
    }, 0);
  }
  if (gateEl) {
    tl.to(gateEl, {
      scaleX: 1.08,
      duration: 0.15,
      yoyo: true,
      repeat: 1,
      ease: 'power2.out',
      transformOrigin: 'left center'
    }, 0);
  }
  tl.to({}, { duration: 0.5 });
  return tl;
}

function chipSequence(chip, t, geom) {
  const tl = g.timeline();
  const w = chip.offsetWidth || 140;
  const gateX = geom.gateX;
  const railY = geom.rails[t];
  const tag = qs('.call__tag', chip);
  const col = TIER_HEX[t];
  const minOutX = gateX + 8;
  const xOutAllow = Math.max(minOutX, geom.w * 0.84 - w);
  const xOutLog = Math.max(minOutX, geom.w * 0.7 - w);
  const xOutApprove = Math.max(minOutX, geom.w * 0.62 - w);

  tl.call(function () {
    chip.style.borderColor = '';
    chip.style.color = '';
    chip.style.borderStyle = '';
    chip.style.textDecoration = 'none';
    chip.style.background = '';
  }, null, 0);

  tl.set(chip, { x: -w - 20, y: geom.h / 2, yPercent: -50, opacity: 0, scaleX: 1, scale: 1 });
  if (tag) tl.set(tag, { opacity: 0, y: 4 });

  tl.to(chip, { opacity: 1, duration: 0.2 }, 0);
  tl.to(chip, { x: gateX - w - 12, duration: 1.1, ease: 'power2.out' }, 0);

  tl.add(gateScan(geom), 1.1);

  tl.call(function () {
    chip.style.borderColor = col;
    chip.style.color = col;
  }, null, 1.55);
  if (tag) tl.to(tag, { opacity: 1, y: 0, duration: 0.2 }, 1.55);

  if (t === 'allow') {
    tl.to(chip, { x: xOutAllow, y: railY, duration: 0.6, ease: 'power3.inOut' }, 1.6);
    tl.to(chip, { opacity: 0, x: xOutAllow + 16, duration: 0.4 }, 2.6);
  } else if (t === 'log') {
    tl.to(chip, { x: xOutLog, y: railY, duration: 0.6, ease: 'power3.inOut' }, 1.6);
    tl.call(function () { addLogTick(xOutLog + w, railY, 'log'); }, null, 2.2);
    tl.to(chip, { opacity: 0, duration: 0.4 }, 2.5);
  } else if (t === 'approve') {
    tl.to(chip, { x: xOutApprove, y: railY, duration: 0.6, ease: 'power3.inOut' }, 1.6);
    tl.call(function () { chip.style.borderStyle = 'dashed'; }, null, 2.2);
    tl.to(chip, { opacity: 0.55, duration: 0.5, yoyo: true, repeat: 1 }, 2.3);
    tl.call(function () {
      chip.style.borderStyle = 'solid';
      chip.style.borderColor = TIER_HEX.allow;
      chip.style.color = TIER_HEX.allow;
    }, null, 3.4);
    tl.to(chip, { x: xOutAllow, duration: 0.6, ease: 'power3.inOut' }, 3.4);
    tl.to(chip, { opacity: 0, duration: 0.4 }, 4.2);
  } else {
    tl.to(chip, { x: gateX + geom.w * 0.06, y: railY, duration: 0.5, ease: 'power3.inOut' }, 1.6);
    tl.call(function () { addWall(gateX + geom.w * 0.06, railY); }, null, 2.1);
    tl.to(chip, { x: '+=4', duration: 0.06, yoyo: true, repeat: 5, ease: 'power1.inOut' }, 2.1);
    tl.call(function () { chip.style.textDecoration = 'line-through'; }, null, 2.5);
    tl.to(chip, {
      scaleX: 0,
      opacity: 0,
      transformOrigin: 'left center',
      duration: 0.35,
      ease: 'power2.in'
    }, 2.6);
  }

  return tl;
}

function buildTrace() {
  const trace = qs('.trace');
  if (!trace || !HAS_GSAP) return;
  const chips = qsa('.call', trace);
  if (!chips.length) return;

  if (traceTL) {
    traceTL.kill();
    traceTL = null;
  }
  clearTraceMarks();

  const geom = measureTrace();
  if (!geom) return;
  traceGeom = geom;

  const narrow = window.innerWidth < 720;

  chips.forEach(function (chip, i) {
    if (i >= 4 && narrow) {
      chip.style.display = 'none';
      return;
    }
    chip.style.display = '';
    chip.style.position = 'absolute';
    chip.style.left = '0';
    chip.style.top = '0';
    chip.style.whiteSpace = 'nowrap';
    g.set(chip, { x: -400, y: geom.h / 2, yPercent: -50, opacity: 0 });
    const tag = qs('.call__tag', chip);
    if (tag) g.set(tag, { opacity: 0, y: 4 });
  });

  const tl = g.timeline({
    repeat: -1,
    repeatDelay: 1.5,
    paused: true,
    onRepeat: clearTraceMarks
  });

  chips.forEach(function (chip, i) {
    if (i >= 4 && narrow) return;
    const t = chip.getAttribute('data-tier') || 'allow';
    tl.add(chipSequence(chip, t, geom), i * 1.05);
  });

  traceTL = tl;
}

function startTrace() {
  if (!ANIMATE) return;
  if (!traceTL) buildTrace();
  if (traceTL) traceTL.play();
}

function mountTraceObserver() {
  const trace = qs('.trace');
  if (!trace) return;

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!traceTL) return;
        if (entry.isIntersecting) {
          if (heroIntroDone && !doc.hidden) traceTL.play();
        } else {
          traceTL.pause();
        }
      });
    }, { threshold: 0 });
    io.observe(trace);
  }

  doc.addEventListener('visibilitychange', function () {
    if (!traceTL) return;
    if (doc.hidden) traceTL.pause();
    else if (heroIntroDone) traceTL.play();
  });

  if (FINE && ANIMATE) {
    let speed = null;
    trace.addEventListener('pointerenter', function () {
      if (!traceTL) return;
      if (speed) speed.kill();
      speed = g.to(traceTL, { timeScale: 0.35, duration: 0.4, ease: 'power2.out', overwrite: true });
    });
    trace.addEventListener('pointerleave', function () {
      if (!traceTL) return;
      if (speed) speed.kill();
      speed = g.to(traceTL, { timeScale: 1, duration: 0.4, ease: 'power2.out', overwrite: true });
    });
  }
}

function staticTrace() {
  const trace = qs('.trace');
  if (!trace) return;
  const chips = qsa('.call', trace);
  if (!chips.length) return;

  const geom = measureTrace();
  const gates = qsa('.trace__analyzer-box');
  gates.forEach(function (b) { b.style.background = INK; });

  chips.forEach(function (chip) {
    chip.style.display = 'none';
    chip.style.position = 'absolute';
    chip.style.left = '0';
    chip.style.top = '0';
    chip.style.whiteSpace = 'nowrap';
    chip.style.transform = 'translateY(-50%)';
    const tag = qs('.call__tag', chip);
    if (tag) { tag.style.opacity = '1'; tag.style.transform = 'none'; }
  });

  if (!geom) {
    [0, 1, 3, 2].forEach(function (idx) { if (chips[idx]) chips[idx].style.display = ''; });
    return;
  }

  const minOut = geom.gateX + 8;
  const picks = [
    { idx: 0, targetRight: geom.w * 0.84, rail: 'allow' },
    { idx: 1, targetRight: geom.w * 0.7, rail: 'log' },
    { idx: 3, targetRight: geom.w * 0.62, rail: 'approve' },
    { idx: 2, targetLeft: minOut, rail: 'block' }
  ];

  picks.forEach(function (pick) {
    const chip = chips[pick.idx];
    if (!chip) return;
    chip.style.display = '';
    const w = chip.offsetWidth || 140;
    const x = pick.targetLeft !== undefined ? pick.targetLeft : Math.max(minOut, pick.targetRight - w);
    chip.style.left = x + 'px';
    chip.style.top = geom.rails[pick.rail] + 'px';
    chip.style.borderColor = TIER_HEX[pick.rail];
    chip.style.color = TIER_HEX[pick.rail];
    if (pick.rail === 'block') chip.style.textDecoration = 'line-through';
    if (pick.rail === 'approve') chip.style.borderStyle = 'dashed';
  });
}

function initHero() {
  prepareHero();

  if (!ANIMATE) {
    heroIntroDone = true;
    staticTrace();
    mountTraceObserver();
    let staticResizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(staticResizeTimer);
      staticResizeTimer = window.setTimeout(staticTrace, 260);
    });
    return;
  }

  mountTraceObserver();
  buildTrace();

  /* hero scroll-out (desktop, scrub) */
  if (window.matchMedia('(min-width: 1000px)').matches) {
    g.to('.hero__name', {
      yPercent: -12,
      ease: 'none',
      scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: 0.6 }
    });
    g.to('.hero__trace-wrap', {
      y: -40,
      ease: 'none',
      scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: 0.6 }
    });
  }

  let resizeTimer = null;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      if (!heroIntroDone) return;
      buildTrace();
      const trace = qs('.trace');
      const tr = trace ? trace.getBoundingClientRect() : null;
      const visible = tr && tr.bottom > 0 && tr.top < window.innerHeight;
      if (traceTL && visible && !doc.hidden) traceTL.play();
    }, 260);
  });
}

/* ============================================================
   9. Loader
   ============================================================ */

function initLoader(done) {
  const loader = qs('#loader');
  if (!loader) {
    done();
    return;
  }

  if (SKIP_LOADER) {
    loader.style.display = 'none';
    try { sessionStorage.setItem('ppk-loaded', '1'); } catch (e) {}
    done();
    return;
  }

  if (lenis) lenis.stop();

  const ticks = qsa('.loader__tick', loader);
  const counter = qs('#loader-counter', loader);
  const line = qs('#loader-line', loader);
  const verdict = qs('#loader-verdict', loader);
  const bar = qs('.hero__bar');

  g.set(ticks, { scaleX: 0, transformOrigin: 'left center' });
  if (verdict) g.set(verdict, { opacity: 0, y: 6 });

  if (bar) {
    g.set(bar, { opacity: 1 });
    blinkTween = g.to(bar, {
      opacity: 0,
      duration: 0.01,
      repeat: -1,
      yoyo: true,
      repeatDelay: 0.52,
      ease: 'steps(1)'
    });
  }

  let finished = false;

  function complete() {
    if (finished) return;
    finished = true;
    loader.style.display = 'none';
    if (blinkTween) { blinkTween.kill(); blinkTween = null; }
    if (bar) g.set(bar, { opacity: 1 });
    if (lenis) lenis.start();
    if (ST) ST.refresh();
    try { sessionStorage.setItem('ppk-loaded', '1'); } catch (e) {}
  }

  const state = { n: 0 };
  const tl = g.timeline();

  if (ticks.length) {
    tl.to(ticks, { scaleX: 1, duration: 0.15, stagger: 0.07, ease: 'power2.out' }, 0);
  }
  if (counter) {
    tl.to(state, {
      n: 100,
      duration: 0.55,
      ease: 'power2.inOut',
      onUpdate: function () {
        counter.textContent = String(Math.round(state.n)).padStart(3, '0');
      }
    }, 0);
  }
  tl.call(function () {
    if (line) line.textContent = 'verdict:';
  }, null, 0.58);
  if (verdict) {
    tl.to(verdict, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.58);
  }
  tl.to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 0.5, ease: 'power3.inOut' }, 0.75);
  tl.call(function () { done(); }, null, 0.8);
  tl.call(complete, null, 1.25);

  window.setTimeout(function () {
    if (loader.style.display !== 'none') {
      done();
      complete();
    }
  }, 4000);
}

/* ============================================================
   10. Reveal system
   ============================================================ */

function initReveals() {
  if (!HAS_GSAP) return;

  qsa('[data-reveal]').forEach(function (node) {
    if (node.getAttribute('data-reveal') === 'mask') return;
    if (REDUCED) return;
    g.set(node, { opacity: 0, y: 32 });
    ST.create({
      trigger: node,
      start: 'top 86%',
      once: true,
      onEnter: function () {
        g.to(node, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' });
      }
    });
  });

  if (REDUCED) return;

  qsa('.rule').forEach(function (rule) {
    g.set(rule, { scaleX: 0, transformOrigin: 'left center' });
    ST.create({
      trigger: rule,
      start: 'top 90%',
      once: true,
      onEnter: function () {
        g.to(rule, { scaleX: 1, duration: 1.2, ease: 'power3.inOut' });
      }
    });
  });

  qsa('.sec-head__title').forEach(function (h) {
    const inners = splitWords(h);
    if (!inners.length) return;
    g.set(inners, { yPercent: 105 });
    g.to(inners, {
      yPercent: 0,
      duration: 0.9,
      ease: 'expo.out',
      stagger: 0.04,
      scrollTrigger: { trigger: h, start: 'top 85%', once: true }
    });
  });

  const contactLines = qsa('#contact-title .contact__line-inner');
  if (contactLines.length) {
    g.set(contactLines, { yPercent: 110, rotate: 2, transformOrigin: 'left bottom' });
    g.to(contactLines, {
      yPercent: 0,
      rotate: 0,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: { trigger: '#contact-title', start: 'top 85%', once: true }
    });
  }

  window.setTimeout(function () {
    qsa('[data-reveal]').forEach(function (n) {
      const r = n.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        if (parseFloat(window.getComputedStyle(n).opacity) === 0) {
          n.style.opacity = '1';
          n.style.transform = 'none';
        }
      }
    });
  }, 3000);
}

/* ============================================================
   11. Stats counters
   ============================================================ */

function initStats() {
  if (!HAS_GSAP) return;
  qsa('.stat__value').forEach(function (value, i) {
    const num = qs('.stat__num', value);
    if (!num) return;
    const raw = value.getAttribute('data-count');
    if (REDUCED) { num.textContent = raw; return; }

    g.set(num, { color: MUTED });

    if (!ST) { countUp(num, raw, { duration: 0.6, delay: i * 0.05 }); return; }

    ST.create({
      trigger: value,
      start: 'top 95%',
      once: true,
      onEnter: function () {
        countUp(num, raw, { duration: 0.6, delay: i * 0.05 });
        g.to(num, { color: INK, duration: 0.3, delay: 0.6 + i * 0.05 });
      }
    });
  });
}

/* ============================================================
   12. Featured / pinned horizontal track + sheets
   ============================================================ */

const isDesktopSheet = function () {
  return HAS_GSAP && !REDUCED && window.matchMedia('(min-width: 1000px)').matches;
};

function openPanels() {
  return qsa('#featured-track .panel').filter(function (p) {
    const b = qs('.panel__toggle', p);
    return b && b.getAttribute('aria-expanded') === 'true';
  });
}

function setSheet(panel, open) {
  const sheet = qs('.sheet', panel);
  const btn = qs('.panel__toggle', panel);
  if (!sheet || !btn) return;

  const expanded = btn.getAttribute('aria-expanded') === 'true';
  if (expanded === open) return;

  btn.setAttribute('aria-expanded', String(open));
  btn.setAttribute('data-cursor-label', open ? 'Close' : 'Open');
  const txt = qs('.panel__toggle-text', btn);
  if (txt) txt.textContent = open ? 'Close the trace' : 'Open the trace';

  sheet.setAttribute('aria-hidden', String(!open));
  if (open) sheet.removeAttribute('inert');
  else sheet.setAttribute('inert', '');

  if (isDesktopSheet()) {
    [qs('.panel__left', panel), qs('.panel__right', panel)].forEach(function (col) {
      if (!col) return;
      col.setAttribute('aria-hidden', String(open));
      if (open) col.setAttribute('inert', '');
      else col.removeAttribute('inert');
    });
    g.to(sheet, {
      y: 0,
      yPercent: open ? 0 : 101,
      duration: open ? 0.7 : 0.5,
      ease: 'power3.inOut'
    });
    if (open) {
      g.fromTo(qsa('.sheet__item', sheet), { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.6, ease: 'expo.out', stagger: 0.07, delay: 0.35
      });
      if (lenis) lenis.stop();
      window.setTimeout(function () {
        const c = qs('.sheet__close', sheet);
        if (c) c.focus({ preventScroll: true });
      }, 120);
    } else {
      if (lenis && !menuOpen) lenis.start();
      btn.focus({ preventScroll: true });
    }
    return;
  }

  if (HAS_GSAP && !REDUCED) {
    g.killTweensOf(sheet);
    if (open) {
      sheet.hidden = false;
      g.fromTo(sheet, { height: 0, paddingTop: 0, paddingBottom: 0, overflow: 'hidden' }, {
        height: 'auto',
        paddingTop: '',
        paddingBottom: '',
        duration: 0.5,
        ease: 'power3.inOut',
        onComplete: function () {
          g.set(sheet, { clearProps: 'height,paddingTop,paddingBottom,overflow' });
          if (ST) ST.refresh();
        }
      });
      g.fromTo(qsa('.sheet__item', sheet), { opacity: 0, y: 12 }, {
        opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', stagger: 0.05, delay: 0.15
      });
      window.setTimeout(function () {
        const c = qs('.sheet__close', sheet);
        if (c) c.focus({ preventScroll: true });
      }, 50);
    } else {
      g.to(sheet, {
        height: 0,
        paddingTop: 0,
        paddingBottom: 0,
        overflow: 'hidden',
        duration: 0.4,
        ease: 'power3.inOut',
        onComplete: function () {
          sheet.hidden = true;
          g.set(sheet, { clearProps: 'height,paddingTop,paddingBottom,overflow' });
          if (ST) ST.refresh();
        }
      });
      btn.focus({ preventScroll: true });
    }
  } else {
    sheet.hidden = !open;
    if (open) {
      window.setTimeout(function () {
        const c = qs('.sheet__close', sheet);
        if (c) c.focus({ preventScroll: true });
      }, 0);
    } else {
      btn.focus({ preventScroll: true });
    }
  }
}

function initFeatured() {
  const track = qs('#featured-track');
  if (!track) return;
  const panels = qsa('.panel', track);
  if (!panels.length) return;

  panels.forEach(function (panel) {
    const btn = qs('.panel__toggle', panel);
    if (btn) {
      btn.addEventListener('click', function () {
        setSheet(panel, btn.getAttribute('aria-expanded') !== 'true');
      });
    }
    const closeBtn = qs('.sheet__close', panel);
    if (closeBtn) {
      closeBtn.addEventListener('click', function () { setSheet(panel, false); });
    }
  });

  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    const open = openPanels();
    if (open.length) {
      e.preventDefault();
      setSheet(open[0], false);
    }
  });

  const tabsWrap = qs('#work-tabs');
  const prevBtn = qs('#work-prev');
  const nextBtn = qs('#work-next');
  const featured = CONTENT.projects.filter(function (p) { return p.featured; });
  let pinST = null;
  let activeIdx = 0;

  function setActiveTab(idx) {
    const next = clamp(idx, 0, panels.length - 1);
    activeIdx = next;
    if (!tabsWrap) return;
    qsa('.work-hud__tab', tabsWrap).forEach(function (tab, i) {
      const on = i === next;
      tab.classList.toggle('is-active', on);
      if (on) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    });
  }

  function goToPanel(idx) {
    const targetIdx = clamp(idx, 0, panels.length - 1);
    setActiveTab(targetIdx);
    if (html.classList.contains('has-pin') && pinST) {
      const targetY = pinST.start + (targetIdx / Math.max(1, panels.length - 1)) * (pinST.end - pinST.start);
      if (lenis) lenis.scrollTo(targetY, { duration: 1.1 });
      else window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      panels[targetIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (tabsWrap) {
    tabsWrap.textContent = '';
    featured.forEach(function (p, i) {
      const tab = el('button', 'work-hud__tab');
      tab.type = 'button';
      tab.setAttribute('aria-label', 'Case ' + (i + 1) + ': ' + p.title);
      tab.textContent = pad2(i + 1);
      tab.addEventListener('click', function () { goToPanel(i); });
      tabsWrap.appendChild(tab);
    });
    setActiveTab(0);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () { goToPanel(activeIdx - 1); });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function () { goToPanel(activeIdx + 1); });
  }

  if ('IntersectionObserver' in window) {
    const tabsIO = new IntersectionObserver(function (entries) {
      if (html.classList.contains('has-pin')) return;
      let best = null;
      entries.forEach(function (entry) {
        if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) best = entry;
      });
      if (best) setActiveTab(panels.indexOf(best.target));
    }, { threshold: [0.25, 0.5, 0.75] });
    panels.forEach(function (panel) { tabsIO.observe(panel); });
  }

  if (!HAS_GSAP) {
    panels.forEach(function (p) {
      const s = qs('.sheet', p);
      if (s) s.hidden = true;
    });
    return;
  }

  if (REDUCED) {
    panels.forEach(function (p) {
      const s = qs('.sheet', p);
      if (s) s.hidden = true;
    });
    return;
  }

  const hudSegs = qsa('.work-hud__seg');
  const hudCue = qs('.work-hud__cue');

  function updateHUD(progress) {
    const n = panels.length;
    const p = clamp(progress, 0, 1);
    const idx = clamp(Math.round(p * (n - 1)), 0, n - 1);
    setActiveTab(idx);
    hudSegs.forEach(function (seg, i) {
      const local = clamp((p - i / n) * n, 0, 1);
      seg.style.transformOrigin = 'left center';
      seg.style.transform = 'scaleX(' + local + ')';
    });
    if (hudCue) hudCue.style.opacity = p > 0.02 ? '0' : '1';
  }
  updateHUD(0);

  const mm = g.matchMedia();

  mm.add('(min-width: 1000px)', function () {
    html.classList.add('has-pin');
    const n = panels.length;

    panels.forEach(function (p) {
      const s = qs('.sheet', p);
      if (s) {
        s.hidden = false;
        g.set(s, { yPercent: 101 });
      }
      g.set(p, { opacity: 1, y: 0 });
    });

    const dist = function () {
      const padRight = parseFloat(window.getComputedStyle(track).paddingRight) || 24;
      return Math.max(0, track.scrollWidth - window.innerWidth + padRight);
    };

    const scrollTween = g.to(track, {
      x: function () { return -dist(); },
      ease: 'none',
      scrollTrigger: {
        trigger: '#work',
        start: 'top top',
        end: function () { return '+=' + (dist() + 200); },
        pin: '.work-pin',
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: {
          snapTo: function (value) {
            if (openPanels().length) return value;
            return Math.round(value * (n - 1)) / (n - 1);
          },
          duration: { min: 0.2, max: 0.6 },
          ease: 'power2.inOut',
          delay: 0.08
        },
        onUpdate: function (self) { updateHUD(self.progress); }
      }
    });
    pinST = scrollTween.scrollTrigger;

    const workPin = qs('.work-pin');
    const onTrackFocusIn = function (e) {
      const panel = e.target.closest && e.target.closest('.panel');
      if (!panel || !scrollTween.scrollTrigger) return;
      if (workPin) workPin.scrollLeft = 0;
      const idx = panels.indexOf(panel);
      if (idx === -1) return;
      const st = scrollTween.scrollTrigger;
      const targetY = st.start + (idx / Math.max(1, n - 1)) * (st.end - st.start);
      if (lenis) lenis.scrollTo(targetY, { duration: 0.6 });
      else window.scrollTo({ top: targetY, behavior: 'smooth' });
    };
    track.addEventListener('focusin', onTrackFocusIn);

    panels.forEach(function (panel) {
      const indexNode = qs('.panel__index', panel);
      if (indexNode) {
        g.fromTo(indexNode, { x: 80 }, {
          x: -80,
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            containerAnimation: scrollTween,
            start: 'left 100%',
            end: 'right 0%',
            scrub: true
          }
        });
      }

      const cols = [qs('.panel__left', panel), qs('.panel__right', panel)].filter(Boolean);
      if (cols.length) {
        g.fromTo(cols, { opacity: 0.55 }, {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            containerAnimation: scrollTween,
            start: 'left 95%',
            end: 'left 40%',
            scrub: true
          }
        });
      }

      qsa('.metric__value', panel).forEach(function (value) {
        const num = qs('.metric__num', value);
        const raw = value.getAttribute('data-count');
        if (num) num.textContent = String(raw);
      });
    });

    return function () {
      pinST = null;
      g.set(track, { clearProps: 'transform' });
      if (lenis && !menuOpen) lenis.start();
      panels.forEach(function (panel) {
        const s = qs('.sheet', panel);
        const btn = qs('.panel__toggle', panel);
        if (s) {
          g.killTweensOf(s);
          g.set(s, { clearProps: 'transform,height,overflow' });
          s.setAttribute('aria-hidden', 'true');
          s.setAttribute('inert', '');
        }
        if (btn) {
          btn.setAttribute('aria-expanded', 'false');
          btn.setAttribute('data-cursor-label', 'Open');
          const txt = qs('.panel__toggle-text', btn);
          if (txt) txt.textContent = 'Open the trace';
        }
        const indexNode = qs('.panel__index', panel);
        if (indexNode) g.set(indexNode, { clearProps: 'transform' });
        [qs('.panel__left', panel), qs('.panel__right', panel)].forEach(function (col) {
          if (col) {
            g.set(col, { clearProps: 'opacity' });
            col.removeAttribute('inert');
            col.setAttribute('aria-hidden', 'false');
          }
        });
      });
      track.removeEventListener('focusin', onTrackFocusIn);
      html.classList.remove('has-pin');
    };
  });

  mm.add('(max-width: 999px)', function () {
    panels.forEach(function (panel) {
      const s = qs('.sheet', panel);
      if (s) {
        s.hidden = true;
        g.set(s, { clearProps: 'transform' });
      }
      const btn = qs('.panel__toggle', panel);
      if (btn) {
        btn.setAttribute('aria-expanded', 'false');
        const txt = qs('.panel__toggle-text', btn);
        if (txt) txt.textContent = 'Open the trace';
      }
    });

    panels.forEach(function (panel) {
      g.fromTo(panel, { y: 40, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: panel, start: 'top 88%', once: true }
      });

      qsa('.metric__value', panel).forEach(function (value) {
        const num = qs('.metric__num', value);
        const raw = value.getAttribute('data-count');
        if (num) num.textContent = String(raw);
      });
    });

    return function () {
      panels.forEach(function (panel) {
        g.set(panel, { clearProps: 'transform,opacity' });
        const s = qs('.sheet', panel);
        if (s) g.set(s, { clearProps: 'height,transform' });
      });
    };
  });
}

/* ============================================================
   13. Other-projects ledger
   ============================================================ */

let openRow = null;

function setRow(row, open) {
  const btn = qs('.row__btn', row);
  const body = qs('.row__body', row);
  if (!btn || !body) return;

  btn.setAttribute('aria-expanded', String(open));
  btn.setAttribute('data-cursor-label', open ? 'CLOSE' : 'OPEN');
  body.setAttribute('aria-hidden', String(!open));
  if (open) body.removeAttribute('inert');
  else body.setAttribute('inert', '');

  if (!HAS_GSAP || REDUCED) {
    body.hidden = !open;
    return;
  }

  g.killTweensOf(body);
  if (open) {
    body.hidden = false;
    g.set(body, { height: 0, overflow: 'hidden' });
    g.to(body, {
      height: 'auto',
      duration: 0.6,
      ease: 'power3.inOut',
      onComplete: function () {
        g.set(body, { clearProps: 'height,overflow' });
        if (ST) ST.refresh();
      }
    });
    g.fromTo(qsa('.row__summary, .row__highlight, .row__stack, .row__links', body), { opacity: 0, y: 12 }, {
      opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', stagger: 0.05, delay: 0.15
    });
  } else {
    g.set(body, { overflow: 'hidden' });
    g.to(body, {
      height: 0,
      duration: 0.5,
      ease: 'power3.inOut',
      onComplete: function () {
        body.hidden = true;
        g.set(body, { clearProps: 'height,overflow' });
        if (ST) ST.refresh();
      }
    });
  }
}

function initLedger() {
  const rows = qsa('.row');
  if (!rows.length) return;

  rows.forEach(function (row) {
    const btn = qs('.row__btn', row);
    if (!btn) return;
    btn.addEventListener('click', function () {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        setRow(row, false);
        openRow = null;
        return;
      }
      if (openRow && openRow !== row) setRow(openRow, false);
      setRow(row, true);
      openRow = row;
    });
  });

  if (!HAS_GSAP) return;

  if (!REDUCED) {
    rows.forEach(function (row) {
      const bg = qs('.row__bg', row);
      const title = qs('.row__title', row);
      const index = qs('.row__index', row);
      const plus = qs('.row__plus', row);
      const t = row.getAttribute('data-tier') || 'allow';

      if (bg) g.set(bg, { scaleX: 0, transformOrigin: 'left center' });

      function enter() {
        if (bg) g.to(bg, { scaleX: 1, duration: 0.45, ease: 'power3.out', overwrite: true });
        if (title) g.to(title, { x: 16, duration: 0.45, ease: 'power3.out', overwrite: true });
        if (plus) g.to(plus, { rotate: 90, duration: 0.45, ease: 'power3.out', overwrite: true });
        if (index) g.to(index, { color: TIER_HEX[t], duration: 0.3, overwrite: true });
      }

      function leave() {
        if (bg) g.to(bg, { scaleX: 0, duration: 0.45, ease: 'power3.out', overwrite: true });
        if (title) g.to(title, { x: 0, duration: 0.45, ease: 'power3.out', overwrite: true });
        if (plus) g.to(plus, { rotate: 0, duration: 0.45, ease: 'power3.out', overwrite: true });
        if (index) g.to(index, { color: '', duration: 0.3, overwrite: true });
      }

      const btn = qs('.row__btn', row);
      if (FINE && btn) {
        row.addEventListener('pointerenter', enter);
        row.addEventListener('pointerleave', leave);
      }
      if (btn) {
        btn.addEventListener('focus', enter);
        btn.addEventListener('blur', leave);
      }
    });

    g.set(rows, { opacity: 0, y: 24 });
    qsa('.row__rule').forEach(function (r) { g.set(r, { scaleX: 0, transformOrigin: 'left center' }); });

    ST.batch(rows, {
      start: 'top 90%',
      once: true,
      onEnter: function (batch) {
        g.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06 });
        batch.forEach(function (row) {
          const rule = qs('.row__rule', row);
          if (rule) g.to(rule, { scaleX: 1, duration: 1.2, ease: 'power3.inOut' });
        });
      }
    });
  }
}

/* ============================================================
   14. Record (timeline + education)
   ============================================================ */

function initRecord() {
  const nodes = qsa('.tl__node');
  const entries = qsa('.tl__entry');
  const edus = qsa('.edu');
  const line = qs('.tl__line');

  if (!HAS_GSAP || REDUCED) {
    nodes.forEach(function (n) { n.style.background = TIER_HEX.approve; });
    return;
  }

  if (line && qs('#timeline')) {
    g.set(line, { scaleY: 0, transformOrigin: 'top center' });
    g.to(line, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: '#timeline', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 }
    });
  }

  entries.forEach(function (entry, i) {
    g.set(entry, { opacity: 0, y: 28 });
    ST.create({
      trigger: entry,
      start: 'top 88%',
      once: true,
      onEnter: function () {
        g.to(entry, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', delay: i * 0.1 });
      }
    });

    const node = qs('.tl__node', entry);
    if (node) {
      ST.create({
        trigger: entry,
        start: 'top 60%',
        once: true,
        onEnter: function () {
          g.to(node, { backgroundColor: TIER_HEX.approve, duration: 0.3 });
        }
      });
    }
  });

  edus.forEach(function (item) {
    g.set(item, { opacity: 0, y: 24 });
    ST.create({
      trigger: item,
      start: 'top 88%',
      once: true,
      onEnter: function () {
        g.to(item, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' });
      }
    });
  });
}

/* ============================================================
   15. Skills inspection
   ============================================================ */

function initSkills() {
  const rows = qsa('.skrow');
  if (!rows.length) return;

  rows.forEach(function (row, ri) {
    const chips = qsa('.chip--skill', row);
    const dots = qsa('.chip__dot', row);
    const scan = qs('.skrow__scan', row);
    const chipWrap = qs('.skrow__chips', row);

    function finalise() {
      chips.forEach(function (c) {
        c.style.borderColor = TIER_HEX.allow;
        c.style.color = INK;
      });
      dots.forEach(function (d) {
        d.style.width = '6px';
        d.style.opacity = '1';
        d.style.transform = 'none';
      });
    }

    if (!HAS_GSAP || REDUCED) {
      finalise();
      return;
    }

    g.set(chips, { borderColor: 'rgba(236,232,221,.35)', color: MUTED });
    g.set(dots, { width: 0, opacity: 0 });

    const tl = g.timeline({ delay: ri * 0.15, scrollTrigger: { trigger: '#skills-list', start: 'top 85%', once: true } });

    if (scan && chipWrap) {
      const width = chipWrap.offsetWidth || 320;
      g.set(scan, { x: 0, opacity: 0 });
      tl.set(scan, { opacity: 1 }, 0);
      tl.to(scan, { x: width, duration: 0.6, ease: 'power2.inOut' }, 0);
      tl.to(scan, { opacity: 0, duration: 0.15, ease: 'power1.out' }, 0.45);
      tl.set(scan, { opacity: 0 }, 0.6);
    }

    tl.to(chips, { borderColor: TIER_HEX.allow, color: INK, duration: 0.25, stagger: 0.04 }, 0.15);
    tl.to(dots, { width: 6, opacity: 1, duration: 0.25, stagger: 0.04 }, 0.15);
  });
}

/* ============================================================
   16. Contact copy + back to top
   ============================================================ */

function initCopy() {
  const btn = qs('#copy-email');
  const status = qs('#copy-status');
  if (!btn) return;

  const original = 'Copy address';
  const confirmText = 'Copied. Logged.';
  let timer = null;

  btn.addEventListener('click', function () {
    const email = CONTENT.person.email;

    function done(ok) {
      setRollText(btn, ok ? confirmText : email);
      btn.classList.add('is-copied');
      if (status) status.textContent = ok ? 'Email address copied' : email;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        setRollText(btn, original);
        btn.classList.remove('is-copied');
        if (status) status.textContent = '';
      }, 2000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () { done(true); }, function () { fallback(); });
    } else {
      fallback();
    }

    function fallback() {
      let ok = false;
      try {
        const ta = doc.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        doc.body.appendChild(ta);
        ta.select();
        ok = doc.execCommand('copy');
        ta.remove();
      } catch (e) { ok = false; }
      done(ok);
    }
  });
}

function initBackToTop() {
  const btn = qs('.site-footer__top');
  if (!btn) return;
  btn.addEventListener('click', function () {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
    }
  });
}

/* ============================================================
   17. Custom cursor
   ============================================================ */

function isDarkSurface(node) {
  return false; /* AMOLED theme: every surface is dark, cursor always uses INK */
}

function initCursor() {
  return;
  if (!FINE || REDUCED || !HAS_GSAP) return;
  const wrap = qs('#cursor');
  if (!wrap) return;
  const dot = qs('.cursor__dot', wrap);
  const box = qs('.cursor__box', wrap);
  const label = qs('.cursor__label', wrap);
  if (!dot || !box) return;

  html.classList.add('has-cursor');
  g.set([dot, box], { xPercent: -50, yPercent: -50, opacity: 0 });
  if (label) g.set(label, { opacity: 0 });

  const dotX = g.quickSetter(dot, 'x', 'px');
  const dotY = g.quickSetter(dot, 'y', 'px');
  const boxX = g.quickTo(box, 'x', { duration: 0.35, ease: 'power3.out' });
  const boxY = g.quickTo(box, 'y', { duration: 0.35, ease: 'power3.out' });

  let shown = false;
  let current = null;

  window.addEventListener('pointermove', function (e) {
    if (!shown) {
      shown = true;
      g.to([dot, box], { opacity: 1, duration: 0.2 });
    }
    dotX(e.clientX);
    dotY(e.clientY);
    boxX(e.clientX);
    boxY(e.clientY);
    const darkAtPoint = isDarkSurface(e.target);
    g.set(dot, { backgroundColor: darkAtPoint ? PAPER : INK });
    if (!current) g.set(box, { borderColor: darkAtPoint ? PAPER : INK });
  }, { passive: true });

  function resetBox(dark) {
    g.to(box, {
      width: 36,
      height: 36,
      scale: 1,
      borderColor: dark ? PAPER : INK,
      backgroundColor: 'rgba(236,232,221,0)',
      duration: 0.35,
      ease: 'expo.out',
      overwrite: true
    });
    g.to(dot, { scale: 1, duration: 0.35, ease: 'expo.out', overwrite: true });
    if (label) g.to(label, { opacity: 0, duration: 0.2, overwrite: true });
  }

  doc.addEventListener('pointerover', function (e) {
    const t = e.target.closest ? e.target.closest('a, button, [data-cursor], [data-cursor-label]') : null;
    if (t === current) return;
    current = t;
    if (!t) { resetBox(isDarkSurface(e.target)); return; }

    const tierHost = t.closest('[data-tier]');
    const dark = isDarkSurface(t);
    const tier = tierHost ? tierHost.getAttribute('data-tier') : '';
    const palette = dark ? TIER_HEX_D : TIER_HEX;
    const col = tier ? (palette[tier] || (dark ? PAPER : INK)) : (dark ? PAPER : INK);
    const labelText = t.getAttribute('data-cursor-label') || '';

    if (labelText) {
      g.to(box, {
        width: 64,
        height: 28,
        scale: 1,
        borderColor: col,
        backgroundColor: 'rgba(236,232,221,0)',
        duration: 0.35,
        ease: 'expo.out',
        overwrite: true
      });
      if (label) {
        label.style.color = dark ? PAPER : INK;
        label.textContent = labelText.toUpperCase();
        g.to(label, { opacity: 1, duration: 0.25, overwrite: true });
      }
      g.to(dot, { scale: 0.5, duration: 0.35, overwrite: true });
      return;
    }

    g.to(box, {
      width: 36,
      height: 36,
      scale: 1.6,
      borderColor: col,
      backgroundColor: 'rgba(236,232,221,0.08)',
      duration: 0.35,
      ease: 'expo.out',
      overwrite: true
    });
    if (label) g.to(label, { opacity: 0, duration: 0.2, overwrite: true });
    g.to(dot, { scale: 0.5, duration: 0.35, overwrite: true });
  });

  doc.addEventListener('pointerdown', function () {
    g.to(box, { scale: 0.85, duration: 0.2, overwrite: true });
  });
  doc.addEventListener('pointerup', function () {
    if (current) g.to(box, { scale: current.getAttribute('data-cursor-label') ? 1 : 1.6, duration: 0.2, overwrite: true });
    else g.to(box, { scale: 1, duration: 0.2, overwrite: true });
  });

  doc.addEventListener('mouseleave', function () {
    g.to([dot, box], { opacity: 0, duration: 0.2 });
    shown = false;
  });
}

/* ============================================================
   18. Magnetic
   ============================================================ */

function initMagnetic() {
  if (!FINE || REDUCED || !HAS_GSAP) return;
  qsa('[data-magnetic]').forEach(function (node) {
    const xTo = g.quickTo(node, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = g.quickTo(node, 'y', { duration: 0.5, ease: 'power3.out' });

    node.addEventListener('pointermove', function (e) {
      const r = node.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = clamp((e.clientX - cx) * 0.3, -14, 14);
      const dy = clamp((e.clientY - cy) * 0.3, -14, 14);
      xTo(dx);
      yTo(dy);
    });

    node.addEventListener('pointerleave', function () {
      g.to(node, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1,0.5)', overwrite: true });
    });
  });
}

/* ============================================================
   19. Boot
   ============================================================ */

function forceVisible() {
  qsa('[data-reveal]').forEach(function (n) {
    n.style.opacity = '1';
    n.style.transform = 'none';
  });
  if (HAS_GSAP) {
    g.set('.hero__line-inner, .hero__meta-item, .hero__actions .btn, #hero-status', {
      clearProps: 'opacity,transform'
    });
    g.set('.hero__tagline .word__inner', { clearProps: 'transform' });
    g.set('.trace__rail', { clearProps: 'transform' });
    g.set('.hero__trace-wrap', { clearProps: 'clipPath' });
    g.set('.rule', { clearProps: 'transform' });
    g.set('.tl__entry, .edu, .stat__num, .metric__num', { clearProps: 'opacity,transform' });
  }
  qsa('.tl__node').forEach(function (n) { n.style.background = TIER_HEX.approve; });
}

function initAnimations() {
  initLenis();
  initProgress();
  initAnchors();
  initMenu();
  initHeader();
  initHero();
  initReveals();
  initStats();
  initFeatured();
  initLedger();
  initRecord();
  initSkills();
  initCopy();
  initBackToTop();
  initCursor();
  initMagnetic();

  initLoader(function () { heroIntro(); });

  if (HAS_GSAP && ST) {
    window.addEventListener('load', function () { ST.refresh(); });
    if (doc.fonts && doc.fonts.ready && doc.fonts.ready.then) {
      doc.fonts.ready.then(function () {
        ST.refresh();
        if (heroIntroDone) {
          buildTrace();
          if (traceTL) traceTL.play();
        }
      });
    }
  }

  if (window.matchMedia) {
    const rmq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = function (e) {
      if (e.matches) window.location.reload();
    };
    if (rmq.addEventListener) rmq.addEventListener('change', onChange);
    else if (rmq.addListener) rmq.addListener(onChange);
  }
}

function boot() {
  try {
    renderAll();
  } catch (e) {
    if (window.console) console.error('[render]', e);
  }

  try {
    initRoll();
  } catch (e) {
    if (window.console) console.error('[roll]', e);
  }

  try {
    initAnimations();
  } catch (e) {
    if (window.console) console.error('[anim]', e);
    try { forceVisible(); } catch (err) {}
  } finally {
    html.classList.add('is-ready');
    html.classList.remove('js-booting');
  }
}

if (doc.readyState === 'loading') {
  doc.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

/* ============================================================
   CLASSES CREATED BY JS (not present in index.html) — for styles.css
   ------------------------------------------------------------
   word                          inline-block mask around each hero tagline word (overflow hidden)
   word__inner                   inner span of .word that slides from yPercent 100 → 0
   brief__lead                   first about paragraph (display / --t-lead size)
   brief__body                   second about paragraph (body size)
   stat                          one stats-ledger cell (ruled grid cell)
   stat__value                   numeral wrapper carrying data-count
   stat__num                     visible numeral animated by count-up
   stat__label                   stat caption with tier square
   stat__dot                     the 6px tier square before a stat label
   stat__dot--allow/log/approve/block   tier color variants of that square
   panel                         a featured "case file" panel (one per featured project)
   panel__index                  giant outlined index numeral, parallaxed horizontally
   panel__left                   left column of a panel (line 1–6 of the 12-col grid)
   panel__right                  right column of a panel (metrics + stack)
   panel__top                    tag + kicker + period row
   panel__tag                    "case 01" tier tag on a panel
   panel__kicker                 mono uppercase kicker
   panel__period                 mono period string
   panel__mid                    title + summary block
   panel__title                  project h3 in display face
   panel__summary                project summary paragraph
   panel__bottom                 toggle button + links row at the bottom of the left column
   panel__toggle                 "Open the trace" button (aria-expanded / aria-controls)
   panel__toggle-text            label span inside the toggle button (text swaps)
   panel__plus                   CSS-drawn "+" glyph that rotates 45° when open
   panel__links                  row of project links
   panel__link                   single project link (text-roll, underlined, mono)
   panel__metrics                2×2 metrics grid inside the right column
   metric                        one metric cell (top rule + value + label)
   metric__value                 metric numeral wrapper carrying data-count
   metric__num                   visible metric numeral animated by count-up
   metric__label                 mono uppercase metric caption
   panel__stack                  stack chips row inside the right column
   chip                          base stack chip (mono, 1px border, square)
   chip--dark                    stack chip variant for ink sections
   chip--skill                   skill chip that gets "inspected"
   chip__dot                     6px allow square revealed before a skill chip's text
   sheet                         the paper-inverse "trace" sheet inside a panel
   sheet__top                    sheet header row (label + close)
   sheet__label                  "the trace · <title>" mono label
   sheet__close                  "Close trace" button
   sheet__list                   ordered list of highlights
   sheet__item                   one highlight row (number + text, tier left border)
   sheet__num                    mono 01-style highlight number
   sheet__text                   highlight paragraph
   sheet__links                  repeated project links inside the sheet
   sheet__link                   single link inside the sheet
   row                           one ledger row for a non-featured project
   row__bg                       hover sweep layer (scaleX 0→1, paper-2)
   row__rule                     top hairline that draws in per row
   row__head                     h3 wrapper around the row button
   row__btn                      full-row toggle button (aria-expanded / aria-controls)
   row__index                    mono index "01".."07"
   row__title                    project title in display face
   row__kicker                   mono uppercase kicker
   row__period                   mono period string
   row__plus                     CSS-drawn plus glyph that rotates 90° on hover / 45° open
   row__body                     collapsible panel (height 0 → auto, inert when closed)
   row__body-inner               two-column inner grid of the expanded panel
   row__main                     left column: summary + highlights
   row__summary                  expanded summary paragraph
   row__highlights               highlight list
   row__highlight                one highlight bullet (em-dash marker)
   row__side                     right column: stack + links
   row__stack                    stack chips of a ledger row
   row__links                    links of a ledger row
   row__link                     single ledger-row link (text-roll)
   tl__line                      vertical 1px experience rule (scaleY scrub)
   tl__entry                     one experience entry
   tl__node                      9px square node on the experience line (fills approve)
   tl__period                    mono period
   tl__role                      experience role in display face
   tl__org                       organisation + location line
   tl__loc                       muted " · location" span inside tl__org
   tl__points                    container for entry bullet paragraphs
   tl__point                     single bullet paragraph (em-dash marker)
   edu                           one education block (ruled block)
   edu__period                   mono period
   edu__school                   school name in display face
   edu__degree                   degree line
   edu__place                    place, muted small
   edu__gpa                      "GPA <value>" mono line
   edu__gpa-label                muted "GPA" label inside edu__gpa
   skrow                         one skills row (group label + chips)
   skrow__group                  mono uppercase group name
   skrow__chips                  chip flex container (position: relative for the scan)
   skrow__scan                   2px allow scan line that sweeps the chips container
   clink                         contact link row (GitHub / LinkedIn / Hugging Face)
   contact__meta-line            each line of location + status in the contact aside
   mask-word                     overflow-hidden inline mask around a heading word
   mask-word-inner               inner span of .mask-word (yPercent 105 → 0)
   roll                          text-roll wrapper (overflow hidden)
   roll-a                        front copy of the rolled text
   roll-b                        back (aria-hidden) copy that slides in on hover/focus
   call                          one trace call chip (illustrative tool call)
   call--allow/log/approve/block chip variant matching its decision tier
   call__tag                     mono tier tag attached above-left of a chip
   trace__log-tick               temporary 1px LOG tick left on a rail during a cycle
   trace__wall                   temporary 2px BLOCK wall shown at a blocked chip's stop point
   has-cursor                    html class enabling `cursor: none` when the custom cursor runs
   is-reduced                    html class flagging prefers-reduced-motion (stacked fallbacks)
   is-ready                      html class added at the end of boot: content must be visible
   is-active                     nav link class for the section currently in view
   is-copied                     copy-email button class during the 2s confirmation flash
   ============================================================ */