// Single source of truth for the solar system and the list view.
// The scene is a solar system: the me node is the sun, each category in
// PLANETS is a planet orbiting it, and every item node is a moon of its
// category planet. All orbit parameters are hand-set: radius (world units),
// angle0 (degrees at t=0), speed (radians per second). Deterministic, no
// runtime randomness.

// Category colors modeled on the 4 rocky inner planets: Experience/Mars,
// Projects/Earth, Education/Mercury, Skills/Venus. Moons vary within their
// planet's family (see `color` on each moon node below) instead of
// inheriting one flat hue.
export const TYPES = {
  me:         { color: 0xe9d9b8, label: '' },
  experience: { color: 0xb5451f, label: 'Experience' }, // Mars
  project:    { color: 0x3f7ea6, label: 'Projects' },   // Earth
  education:  { color: 0x8c8072, label: 'Education' },  // Mercury
  skills:     { color: 0xd6c07a, label: 'Skills' },     // Venus
};

// One planet per category. Education and skills (fewer moons) sit on the
// inner, tighter orbits; experience and projects (more moons) sit outer
// where there's room to spread out. Inclination tilts each orbit plane at a
// noticeably distinct angle (mixed signs) so the four planes visibly cross
// rather than reading as one flat disc.
export const PLANETS = [
  { type: 'education',  size: 0.75, radius: 5.5,  angle0: 25,  speed: 0.032, incl: 0.2094 },  // 12°
  { type: 'skills',     size: 0.7,  radius: 9.5,  angle0: 150, speed: 0.021, incl: -0.3142 }, // -18°
  { type: 'experience', size: 0.85, radius: 13.0, angle0: 275, speed: 0.015, incl: 0.1396 },  // 8°
  { type: 'project',    size: 0.9,  radius: 16.0, angle0: 70,  speed: 0.011, incl: -0.2618 }, // -15°
];

export const NODES = [
  {
    id: 'me', type: 'me', size: 1.5,
    label: 'Suprasidh', sub: 'ML & search',
    title: 'Suprasidh',
    period: 'Bengaluru · Chennai',
    body: [
      'I\'m a chemical engineer turned ML engineer. At Brivo I design the ranking and evaluation behind natural-language video search. On my own I study how models store what they know, most recently by reproducing ROME model editing on transformer world models.',
      'B.Tech from IIT Madras, class of 2026. Currently working on ranking algorithms and evaluation for natural-language video search at Brivo (formerly Eagle Eye Networks).',
      'This site is a small solar system because my work orbits a few fixed ideas. Every moon is real work; drag, click, and explore.',
    ],
    tech: [],
    links: [
      { label: 'GitHub', url: 'https://github.com/suprxsidh' },
      { label: 'Email', url: 'mailto:suprasidh.das@gmail.com' },
      { label: 'Resume', url: 'assets/resume.pdf' },
    ],
  },

  // ---- Experience ----
  {
    id: 'een', type: 'experience', size: 0.52, color: 0xc1440e,
    orbit: { radius: 1.5, angle0: 0, speed: 0.28 },
    label: 'Brivo', sub: 'SDE I · video search',
    title: 'Brivo (formerly Eagle Eye Networks)',
    period: 'Jun 2026 · Present — Bengaluru',
    body: [
      'Natural-language search over CCTV footage at cloud scale. I work on how results are ranked and how we know they are right.',
      'Designed the z-score fusion algorithm that is now the default production ranking, and trained the query router that ships with it.',
      'Built the evaluation stack: a 600-query ground-truth set over 1.3M frames and pre-registered experiments with significance tests.',
    ],
    tech: ['CLIP', 'Rank fusion', 'Evaluation', 'Python'],
    links: [],
  },
  {
    id: 'danone', type: 'experience', size: 0.46, color: 0xe08850,
    orbit: { radius: 2.0, angle0: 100, speed: 0.22 },
    label: 'Danone', sub: 'Digital Operations Intern',
    title: 'Danone',
    period: 'May 2025 · Nov 2025 — Hybrid',
    body: [
      'Led the factory project to cut barcode rejections on 3 packaging lines at the Lalru factory. Re-engineered camera placement, lighting and carton design (over 80% fewer false rejections), and automated QC reporting (40% faster analysis).',
      'Prototyped an on-premise factory assistant on CPU-only hardware: LoRA fine-tuning of an open-source LLM on SOPs plus a Neo4j knowledge graph. Presented a 3-phase roadmap to factory leadership.',
      'Awarded a pre-placement offer.',
    ],
    tech: ['Neo4j', 'GraphRAG', 'LoRA', 'Python'],
    links: [],
  },
  {
    id: 'vyomalabs', type: 'experience', size: 0.44, color: 0xcf8b3d,
    orbit: { radius: 3.3, angle0: 150, speed: 0.13 },
    label: 'Vyoma Linguistic Labs', sub: 'Volunteer',
    title: 'Vyoma Linguistic Labs',
    period: 'May 2026 · Jul 2026 — volunteer',
    body: [
      'Volunteer AI developer on Sanskrit knowledge retrieval: BHAI-Se-Poocho, a RAG system over Indian Knowledge System scriptures. Full write-up on the Vyoma project moon.',
    ],
    tech: ['FastAPI', 'ChromaDB', 'RAG', 'Sanskrit NLP'],
    links: [],
  },
  {
    id: 'blueocean', type: 'experience', size: 0.46, color: 0xd2691e,
    orbit: { radius: 2.5, angle0: 200, speed: 0.18 },
    label: 'Blue Ocean', sub: 'Freelance',
    title: 'Blue Ocean',
    period: 'Apr 2026 · Jul 2026 — Remote, freelance',
    body: [
      'Automated venture research. Sole developer of a four-agent system that runs due diligence, landscape mapping, and competitor analysis for VC workflows.',
      'Agents execute asynchronously through n8n flows with dynamic routing between them.',
      'Self-correcting validation loops and human-in-the-loop feedback keep hallucinations out of the reports.',
    ],
    tech: ['Multi-agent systems', 'n8n', 'LLMs'],
    links: [],
  },
  {
    id: 'hypergro', type: 'experience', size: 0.42, color: 0x8b3a1f,
    orbit: { radius: 2.9, angle0: 300, speed: 0.15 },
    label: 'Hypergro', sub: 'Freelance',
    title: 'Hypergro',
    period: 'Jan 2026 · Mar 2026 — Remote, freelance',
    body: [
      'Hyper-personalized video ads. Built a LatentSync pipeline that lip-syncs a viewer’s own name into base footage.',
      'Integrated GFPGAN facial restoration to remove artifacts and hold broadcast-level clarity.',
      'Reworked preprocessing and inference paths for a 30% gain in speed and sync accuracy.',
    ],
    tech: ['LatentSync', 'GFPGAN', 'PyTorch'],
    links: [],
  },

  // ---- Projects ----
  {
    id: 'rome', type: 'project', size: 0.48, color: 0x4a8fc4,
    orbit: { radius: 5.0, angle0: 285, speed: 0.08 },
    label: 'ROME on World Models', sub: 'Model-editing reproduction',
    title: 'Reproducing ROME on Transformer World Models',
    period: 'Nov 2026',
    body: [
      'An independent reproduction of ROME (Meng et al., 2022): causal tracing and rank-one MLP editing on GPT-2 (CounterFact, 500 cases: efficacy 100%, paraphrase 99%).',
      'Then tested whether the paper’s claims hold for 6-layer world models trained on three simulated worlds, including a lane-crossing world of my own design. 3 seeds, with pass criteria fixed before the multi-seed runs.',
      'Localisation and specificity transferred, but ROME’s edge over fine-tuning did not. The layer causal tracing pointed to was never the best layer to edit, and edits fixed single cases rather than whole rules.',
    ],
    tech: ['PyTorch', 'Causal tracing', 'Model editing', 'World models'],
    links: [{ label: 'GitHub', url: 'https://github.com/suprxsidh/rome-reproduction-world-models' }],
  },
  {
    id: 'chemgpt', type: 'project', size: 0.5, color: 0x2f6690,
    orbit: { radius: 1.5, angle0: 0, speed: 0.26 },
    label: 'ChemGPT', sub: 'Agentic GraphRAG',
    title: 'ChemGPT',
    period: 'Jul 2025 · Nov 2025',
    body: [
      'An agentic GraphRAG system for chemical engineering knowledge, built on iterative hypergraph reasoning.',
      'Hits 92% retrieval accuracy, with an ontology extraction layer holding 88% precision across five scientific domains.',
    ],
    tech: ['GraphRAG', 'Hypergraphs', 'Ontology extraction'],
    links: [],
  },
  {
    id: 'kai', type: 'project', size: 0.48, color: 0x3f9e8f,
    orbit: { radius: 1.9, angle0: 52, speed: 0.22 },
    label: 'Kai', sub: 'Always-on macOS companion',
    title: 'Project Kai',
    period: 'Ongoing',
    body: [
      'An always-on macOS companion that remembers, plans, and pushes back, not a chatbot wrapper. Runs as a native background process with its own panel UI and a persistent memory layer that survives across sessions.',
      'Delegates reasoning to whichever provider is cheapest and available rather than running models locally. An earlier local-MLX version hit a RAM wall on real hardware; the redesign traded local inference for API delegation and got its reliability back.',
    ],
    tech: ['macOS', 'PyObjC', 'Agent orchestration', 'Multi-provider LLM'],
    links: [],
  },
  {
    id: 'speechgraph', type: 'project', size: 0.46, color: 0x5b8c5a,
    orbit: { radius: 2.3, angle0: 104, speed: 0.19 },
    label: 'Speech-to-Graph', sub: 'Edge AI · Android',
    title: 'Edge AI Speech-to-Graph Engine',
    period: 'Ongoing',
    body: [
      'A fully offline Android app that listens, transcribes with whisper.cpp over JNI, summarizes with TinyLlama, and builds a knowledge graph from what it heard.',
      'Entity timelines render on a Compose canvas; clean architecture with MVVM and Hilt underneath.',
    ],
    tech: ['whisper.cpp', 'TinyLlama', 'Kotlin', 'Compose'],
    links: [],
  },
  {
    id: 'contentengine', type: 'project', size: 0.42, color: 0x6fb8d1,
    orbit: { radius: 2.7, angle0: 156, speed: 0.17 },
    label: 'Content Engine', sub: 'Multi-agent video pipeline',
    title: 'Automated GenAI Content Engine',
    period: 'Jul 2025 · Dec 2025',
    body: [
      'A multi-agent pipeline (LLM scripting, TTS, word-level subtitles, assembly, upload) that cut production time by over 90%.',
      'About 1,180 Shorts published across 3 channels (about 88,000 views), which gave a real engagement dataset from YouTube Analytics.',
    ],
    tech: ['Multi-agent', 'LLMs', 'TTS', 'ffmpeg'],
    links: [],
  },
  {
    id: 'boardom', type: 'project', size: 0.4, color: 0x8fd9c4,
    orbit: { radius: 3.0, angle0: 208, speed: 0.15 },
    label: 'boardom', sub: 'Two strangers, one canvas',
    title: 'boardom',
    period: 'Ongoing',
    body: [
      'Anonymous real-time collaborative drawing. Two strangers get matched, share one canvas, no names, no accounts — fully ephemeral by default.',
      'Rebuilt from an earlier prototype (a traditional Express/Socket.io/Prisma server stack) around WebRTC peer connections with Supabase handling matchmaking and signaling instead.',
      'Built to see how little interface two people need to make something together.',
    ],
    tech: ['Next.js', 'WebRTC', 'Supabase', 'Canvas'],
    links: [{ label: 'GitHub', url: 'https://github.com/suprxsidh/boardom' }],
  },
  {
    id: 'fintrack', type: 'project', size: 0.4, color: 0x3a5a8c,
    orbit: { radius: 3.3, angle0: 260, speed: 0.13 },
    label: 'FinTrack', sub: 'Local-first finance',
    title: 'FinTrack',
    period: '2026',
    body: [
      'A local-first Android finance tracker that reads Indian bank SMS automatically. No cloud, no account, your data never leaves the phone.',
    ],
    tech: ['Flutter', 'Dart', 'On-device parsing'],
    links: [{ label: 'GitHub', url: 'https://github.com/suprxsidh/fintrack' }],
  },
  {
    id: 'hopalong', type: 'project', size: 0.36, color: 0xd8e4e0,
    orbit: { radius: 3.6, angle0: 312, speed: 0.11 },
    label: 'Cosmic Voyager', sub: 'Procedural attractor art',
    title: 'Hopalong Cosmic Voyager',
    period: '2025',
    body: [
      'An endless flythrough of Hopalong attractor point clouds, rendered on plain Canvas 2D at 60fps.',
      'Math as scenery. No libraries, no shaders, just orbits.',
    ],
    tech: ['JavaScript', 'Canvas 2D', 'Generative math'],
    links: [{ label: 'GitHub', url: 'https://github.com/suprxsidh/hopalong-cosmic-voyager' }],
  },
  {
    id: 'vyoma', type: 'project', size: 0.46, color: 0xd9a441,
    orbit: { radius: 3.9, angle0: 30, speed: 0.10 },
    label: 'Vyoma', sub: 'Semantic-bridge RAG · Indian Knowledge Systems',
    title: 'Vyoma — BHAI-Se-Poocho',
    period: '2026',
    body: [
      'An AI system that runs RAG over Indian Knowledge System scriptures, starting with the Arthashastra. Describe a work problem and it finds the passage that applies.',
      'The key idea is the semantic bridge: it maps "my boss is micromanaging me" to raja-amatya power dynamics before retrieval.',
    ],
    tech: ['FastAPI', 'ChromaDB', 'RAG', 'React', 'Sanskrit NLP'],
    links: [],
  },
  {
    id: 'gravbox', type: 'project', size: 0.42, color: 0x5a4fcf,
    orbit: { radius: 4.2, angle0: 85, speed: 0.095 },
    label: 'gravbox', sub: 'Universe Sandbox, lite',
    title: 'gravbox',
    period: '2026',
    body: [
      'A browser-based N-body gravity sandbox: resize a planet, collapse the sun into a black hole, drop in a rogue star, and watch the rest of the system respond live.',
      'Deep-time bakes run the system forward up to 5 million years (a 1 Myr bake takes about 3.5 minutes, energy drift held around 1e-8), then scrub through the baked timeline frame by frame.',
      'Velocity-Verlet integration with adaptive timestep and sub-step collision detection, so a fast pass can’t tunnel through a body undetected.',
    ],
    tech: ['Three.js', 'N-body integration', 'WebGL'],
    links: [{ label: 'GitHub', url: 'https://github.com/suprxsidh/gravbox' }],
  },
  {
    id: 'fretcoach', type: 'project', size: 0.4, color: 0xb5834a,
    orbit: { radius: 4.5, angle0: 140, speed: 0.09 },
    label: 'Fretcoach', sub: 'Guitar tabs you can practice against',
    title: 'Fretcoach',
    period: '2026',
    body: [
      'A guitar tab learner with real-time, mic-based pitch detection: play along and get per-note scoring against the tab instead of a static chord diagram.',
      'Ships with hand-transcribed tabs for six songs and autoscrolling playback synced to where you actually are in the song.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Web Audio API'],
    links: [{ label: 'GitHub', url: 'https://github.com/suprxsidh/guitar-app' }],
  },
  {
    id: 'velanthor', type: 'project', size: 0.44, color: 0x8b2635,
    orbit: { radius: 4.8, angle0: 235, speed: 0.085 },
    label: 'Velanthor', sub: 'Terminal RPG · Crown of the Dead God',
    title: 'Velanthor: The Crown of the Dead God',
    period: '2025 · 2026',
    body: [
      'A dark-fantasy, choice-based terminal RPG in pure Python stdlib: 5 playable characters, 714 scenes, 2,136 choices, 81 endings.',
      'Turn-based combat telegraphs enemy specials one turn ahead so a well-timed stun can cancel a windup, and damage resolves into contextual prose instead of bare numbers.',
    ],
    tech: ['Python', 'Narrative graph design', 'Terminal UI'],
    links: [{ label: 'GitHub', url: 'https://github.com/suprxsidh/velanthor-rpg' }],
  },

  {
    id: 'outlier', type: 'project', size: 0.4, color: 0x7a9fd1,
    orbit: { radius: 5.4, angle0: 335, speed: 0.075 },
    label: 'Outlier', sub: 'Offline social deduction · Android',
    title: 'Outlier: Sample Space',
    period: '2026',
    body: [
      'A fully offline, Android-only social deduction game in the undercover party-game style. One device, passed around the table.',
      'Defaults to 7 players with 2 undercovers and 1 Mr White, configurable from 4 to 15. Ships 650 family-friendly word pairs. All game state stays on the device.',
      'Open source under MIT. Signed APKs build and publish through GitHub Actions and Releases.',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Android'],
    links: [{ label: 'GitHub', url: 'https://github.com/suprxsidh/outlier' }],
  },

  // ---- Education ----
  {
    id: 'iitm', type: 'education', size: 0.5, color: 0x8c8072,
    orbit: { radius: 1.4, angle0: 0, speed: 0.24 },
    label: 'IIT Madras', sub: 'B.Tech · CGPA 9.01',
    title: 'Indian Institute of Technology, Madras',
    period: 'Nov 2022 · May 2026 — Chennai',
    body: [
      'B.Tech in Chemical Engineering, CGPA 9.01 of 10.',
      'Thesis (grade A): symbolic regression with PySR for pressure-drop modelling in packed beds, using Buckingham-Pi dimensionless groups as priors. It recovered known laws (the Ergun constants 150 and 1.75) from noisy synthetic data.',
      'Coursework includes machine learning, digital video processing, multivariate data analysis, scientific computing, and probability and statistics.',
    ],
    tech: ['PySR', 'Symbolic regression'],
    links: [],
  },
  {
    id: 'dpssouth', type: 'education', size: 0.4, color: 0xa39684,
    orbit: { radius: 2.0, angle0: 130, speed: 0.19 },
    label: 'DPS South', sub: 'CBSE · 98.2% in Class 12 boards',
    title: 'Delhi Public School South',
    period: 'Classes 11 and 12 · CBSE',
    body: [
      'Senior secondary, Classes 11 and 12.',
      'Scored 98.2% in the Class 12 board examinations.',
    ],
    tech: [],
    links: [],
  },
  {
    id: 'nhvps', type: 'education', size: 0.38, color: 0x6e6357,
    orbit: { radius: 2.5, angle0: 250, speed: 0.16 },
    label: 'National Hill View', sub: 'CBSE · 96.4% in Class 10 boards',
    title: 'National Hill View Public School',
    period: 'Through Class 10 · CBSE',
    body: [
      'Schooling through Class 10.',
      'Scored 96.4% in the Class 10 board examinations.',
    ],
    tech: [],
    links: [],
  },

  // ---- Skills ----
  {
    id: 'skills-ai', type: 'skills', size: 0.34, color: 0xd6c07a,
    orbit: { radius: 1.4, angle0: 40, speed: 0.22 },
    label: 'AI / ML', sub: 'Libraries and frameworks',
    title: 'AI / ML',
    period: '',
    body: ['The modeling stack I reach for daily.'],
    tech: ['PyTorch', 'TensorFlow', 'MLX', 'LangChain', 'Whisper.cpp', 'OpenCV', 'scikit-learn', 'PySR', 'Pandas'],
    links: [],
  },
  {
    id: 'skills-sys', type: 'skills', size: 0.34, color: 0xc9a35a,
    orbit: { radius: 1.9, angle0: 220, speed: 0.18 },
    label: 'Systems', sub: 'Languages and infra',
    title: 'Systems',
    period: '',
    body: ['Languages and infrastructure I ship with.'],
    tech: ['Python', 'C++', 'Go', 'TypeScript', 'SQL', 'Bash', 'Docker', 'AWS', 'Azure', 'Databricks', 'Tailscale', 'Git'],
    links: [],
  },
];

// Cross-links that encode real relationships between items. Hidden by
// default in the scene; revealed when a planet or moon is focused.
export const EDGES = [
  ['danone', 'chemgpt'],        // GraphRAG lineage
  ['een', 'chemgpt'],           // retrieval accuracy work
  ['kai', 'speechgraph'],       // local-first AI
  ['hypergro', 'contentengine'],// generative video
  ['skills-ai', 'kai'],
  ['skills-ai', 'vyoma'],       // RAG lineage
  ['vyomalabs', 'vyoma'],       // volunteer work -> the product built there
  ['skills-sys', 'fintrack'],
  ['iitm', 'chemgpt'],          // chemE + AI
];

export const ORDER = ['experience', 'project', 'education', 'skills'];
