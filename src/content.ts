// Everything act two says. Every number here is copied from the project's own
// results files (named in `source`); nothing is rounded up or estimated.

export type Tag = "MEASURED" | "MODELLED" | "SYNTHETIC" | "HOLDOUT";

export interface Stat {
  value: string;
  label: string;
  tag?: Tag;
}

export interface Segment {
  name: string;
  does: string;
  owner?: string; // set when it is a teammate's part, not mine
}

export interface Media {
  src: string;
  alt: string;
  caption: string;
  kind?: "image" | "figure" | "phone";
}

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  hook: string;
  tags: string[];
  meta: [string, string][];
  why: string;
  what: string;
  video?: { src: string; poster: string; caption: string };
  youtube?: { id: string; caption: string };
  media: Media[];
  segmentsTitle: string;
  segments: Segment[];
  stats: Stat[];
  statsNote: string;
  misses?: string[];
  links: Link[];
  note?: string;
}

const PF_RELEASE = "https://github.com/Parth-rait/parc-ferme/releases/tag/demo-v1";

export const PROJECTS: Project[] = [
  {
    id: "parc-ferme",
    index: "01",
    title: "Parc Fermé",
    hook: "A Formula 1 engineering system where every number says where it came from.",
    tags: ["Simulation", "Optimisation", "HPC", "Agents"],
    meta: [
      ["My part", "Track B: the simulated World, the optimisation Lab and the run platform"],
      ["Context", "Plaksha University · 2026"],
      ["Stack", "Python · CasADi / IPOPT · Rust · three.js · Slurm"],
      ["Team", "Two tracks; Track A (telemetry, Pit Wall) by Neeti"],
    ],
    why: "Race strategy is decided by simulators nobody audits, and language models will happily invent a lap time. Parc Fermé is built the other way round: every number comes from a simulator, a measurement or a cited source, and every simulated number is labelled as simulated.",
    what: "A full-physics 2026 World (a LibreCorsa fork) runs race weekends on the cluster. A Python Lab optimises against it: a quasi-steady lap solver, an ideal-driver optimal-control problem, an energy-deployment OCP and a race-strategy search. One run platform submits every engine, and a bridge sets real races beside their simulated replays.",
    video: { src: "media/parc-ferme-demo.mp4", poster: "media/parc-ferme-poster.jpg", caption: "Demo: the portal, the World, the race UI, a verified HPC lap replayed, and the Halo Spark workbench." },
    media: [
      { src: "media/pf-hud.jpg", alt: "Driving HUD in the simulated World at the Rise Motordrome", caption: "The World: practice lap with live HUD (MODELLED)" },
      { src: "media/pf-world-hub.jpg", alt: "Parc Fermé game hub with race weekend, teams and quick race tiles", caption: "World home hub" },
      { src: "media/pf-pit-wall.jpg", alt: "Pit Wall Replay of the 2024 Italian Grand Prix with timing tower", caption: "Pit Wall Replay, 2024 Monza (Track A, Neeti)" },
    ],
    segmentsTitle: "How the system is split",
    segments: [
      { name: "World", does: "Full-physics simulated 2026 season: cars, tracks, rules, AI drivers. Exports a g-g-v envelope per car." },
      { name: "Lab", does: "QSS lap solver, ideal driver and energy OCP in CasADi / IPOPT, Monte Carlo race strategy with SC / VSC scenarios." },
      { name: "Platform", does: "One Rust run service and Slurm jobs on Plaksha HPC for every engine, with hashed inputs and provenance." },
      { name: "Bridge", does: "Sets each real race beside its simulated replay, with a frozen comparison rule decided before any run." },
      { name: "Pit Wall & agent", does: "Replay with an enforced knowledge cut, FIA rules retrieval with checked citations, an MCP tool server.", owner: "Track A · Neeti" },
    ],
    stats: [
      { value: "0.661 s", label: "Rest-of-stint lap-time error at lap 10, over 342 driver-cuts (2022–24 dev races)", tag: "MEASURED" },
      { value: "68 / 68", label: "Races accounted for: 53 built, 15 refused with a reason code, 0 errors", tag: "MEASURED" },
      { value: "1,066", label: "Driver-cuts scored, 1,000 simulated runs each, seed fixed", tag: "MODELLED" },
      { value: "0.008 %", label: "Lap-time agreement between a 720- and a 5,200-segment solve (2.9 s per lap)", tag: "SYNTHETIC" },
      { value: "15", label: "IPOPT iterations to solve the energy-deployment OCP", tag: "SYNTHETIC" },
      { value: "46", label: "Lab tests passing, plus architecture, ownership and import checks", tag: "MEASURED" },
    ],
    statsNote: "From docs/handover/evaluation_report.md and docs/IMPLEMENTATION_STATUS.md. 2025 is held out and has never been opened.",
    misses: [
      "Lap-5 error is 5.47 s: five races drive almost all of it. It is flagged in the report, not averaged away.",
      "Our weekend-prior idea made error worse (+0.26 s), so the frozen rule rejected it and it stays off.",
    ],
    links: [
      { label: "Code on GitHub", href: "https://github.com/Parth-rait/parc-ferme" },
      { label: "Demo video (GitHub release)", href: PF_RELEASE },
    ],
  },
  {
    id: "reasoning-loops",
    index: "02",
    title: "Probe + Edit",
    hook: "Finding the direction inside a language model that makes it think in circles, and editing it out.",
    tags: ["Interpretability", "LLMs", "Weight editing", "HPC"],
    meta: [
      ["My part", "Detect: the semantic loop labeler and detectors D0–D8"],
      ["Context", "Deep Learning (P5), Plaksha · 120 GPU-hours"],
      ["Stack", "PyTorch · vLLM · Qwen3.5-0.8B / 2B · Slurm"],
      ["Team", "Ajay Sharma · Ishan Jawale · Parth Rait · Sarthak"],
    ],
    why: "Small reasoning models often never finish thinking: Qwen3.5-0.8B loops on 92.2 % of hard maths problems at a 32k-token budget, and gets 7.2 % right. We wanted to know if the loop is visible in the activations before the text repeats, what drives it, and whether a tiny weight edit can fix it.",
    what: "Generate thousands of traces with vLLM, label loops with a semantic labeler tuned against hand labels, extract activations, and train probes against entropy, similarity and n-gram baselines. Then test one 'loop direction' for necessity and sufficiency, and edit it out with rank-one down_proj changes, with random-direction controls, dose-response and side-effect checks. Every comparison was pre-registered.",
    media: [
      { src: "figures/p5-dose.png", alt: "Loop rate falling as edit strength and neuron count increase", caption: "Dose response: loops fall smoothly as the edit grows", kind: "figure" },
      { src: "figures/p5-detection.png", alt: "Detector comparison curves", caption: "Detection: probes vs simple signals", kind: "figure" },
      { src: "figures/p5-layers.png", alt: "Single-layer edit sweep across 24 layers", caption: "Layer sweep: only layer 15 clearly helps", kind: "figure" },
    ],
    segmentsTitle: "The pipeline",
    segments: [
      { name: "Generate", does: "Resumable vLLM queue on 24 GB slices: 2,878 tokens/s at the 8k cap." },
      { name: "Label", does: "Semantic loop labeler, gated on F1 ≥ 0.85 against hand labels, then frozen." },
      { name: "Detect", does: "Probes D7 / D8 on activations vs entropy CUSUM, similarity and n-gram baselines (my module)." },
      { name: "Explain", does: "Is the loop one direction? Add it to healthy traces, remove it from looping ones." },
      { name: "Edit & cost", does: "Rank-one edits along it; KL, GSM8K and IFEval to measure what breaks." },
    ],
    stats: [
      { value: "92.8 → 41.2 %", label: "Loop rate after our rank-one edit (MATH-500, 32k)", tag: "MEASURED" },
      { value: "6.4 → 34.6 %", label: "Accuracy after the same edit", tag: "MEASURED" },
      { value: "−0.2 pts", label: "Loop change from a random edit of the same size: the direction matters, not the size", tag: "MEASURED" },
      { value: "0.820", label: "Probe AUROC vs 0.742 for the best simple signal (shuffled-label control 0.528)", tag: "MEASURED" },
      { value: "0.69 / 0.73", label: "|cos| between our direction and the released fix's at layers 15 / 19 (random 0.03)", tag: "MEASURED" },
      { value: "13.6 → 59.4 %", label: "GSM8K accuracy, thinking on, our best edit (the released fix reaches 65.8 %)", tag: "MEASURED" },
    ],
    statsNote: "From results/SUMMARY.md (frozen 3 Dec 2026). Brackets and paired tests are in the paper draft.",
    misses: [
      "Probes beat baselines by +0.078 AUROC, short of the pre-registered +0.05 margin after correction (p 0.121): not met.",
      "Median warning time is −430 tokens: the probe detects a loop, it does not forecast one.",
      "Stronger edits push loops past </think> into the answer. That is the main open limitation.",
    ],
    links: [],
    note: "The code is private while the work is prepared for a research submission. I'm happy to walk through it, the data and the pre-registration on request.",
  },
  {
    id: "yatri-bandhu",
    index: "03",
    title: "Yatri Bandhu",
    hook: "Don't make students understand the transport system. Make the system understandable to students.",
    tags: ["HCI", "Routing", "Maps", "Product"],
    meta: [
      ["My part", "Design and build, end to end"],
      ["Context", "HCI course project, Plaksha · Chandigarh & Mohali"],
      ["Stack", "Python · Flask · Leaflet · OpenStreetMap"],
      ["Data", "CTU timetable as on 25.07.2026, all 68 routes"],
    ],
    why: "Getting from campus to the city by bus means decoding 68 routes, timetables and changes nobody explains. Students default to expensive cabs, not because the bus is bad, but because it is unreadable.",
    what: "A route planner that ranks options by what the student says matters (cheapest, fastest, fewest changes, least walking), shows a numbered journey with a map only where it helps, and answers 'I have ₹20 and 30 minutes: where can I go?'. It runs offline from a prebuilt network, has a light and dark theme, and ships with a usability-test console and SUS questionnaire.",
    media: [
      { src: "media/yb-home.jpg", alt: "Yatri Bandhu home screen with destination search and saved places", caption: "Plan: where are you going?", kind: "phone" },
      { src: "media/yb-journey.jpg", alt: "Journey view for route 38B with stops, times and fare", caption: "Journey: numbered steps, fare, CO₂ saved", kind: "phone" },
      { src: "media/yb-lines.jpg", alt: "All routes list with nearby and explore shortcuts", caption: "Lines: all 68 routes", kind: "phone" },
      { src: "media/yb-landing.jpg", alt: "Yatri Bandhu landing page", caption: "Landing", kind: "phone" },
    ],
    segmentsTitle: "What it does",
    segments: [
      { name: "Planner", does: "Route search over the full CTU network with 5 ranking modes and filters for budget, walking and changes." },
      { name: "Journey", does: "Map plus numbered itinerary, live trip view with a 'get ready' alert before your stop." },
      { name: "Explore", does: "Budget- or time-boxed discovery: every place reachable within ₹20 or 30 minutes." },
      { name: "Study kit", does: "Built-in usability console, SUS questionnaire and CSV export for testing with real students." },
    ],
    stats: [
      { value: "68", label: "Bus routes modelled from the official timetable" },
      { value: "25+", label: "Screens, phone-first, light and dark, accessible" },
      { value: "₹25", label: "Campus → Sector 17 by bus in 111 min, shown beside cab estimates" },
    ],
    statsNote: "From the app's prebuilt network (data/build/network.json).",
    links: [{ label: "Code on GitHub", href: "https://github.com/Parth-rait/yatri_bandhu" }],
  },
  {
    id: "mini-finrl",
    index: "04",
    title: "mini-FinRL",
    hook: "Do deep-RL trading rankings survive a different market path, or are they luck of one history?",
    tags: ["Reinforcement learning", "Finance", "Synthetic data"],
    meta: [
      ["My part", "Everything: my first full ML system"],
      ["Context", "Independent project"],
      ["Stack", "Stable-Baselines3 · Gymnasium · hmmlearn · pandas"],
      ["Agents", "PPO and SAC vs non-RL baselines"],
    ],
    why: "Most trading-agent papers train and test on the one market history that actually happened. If PPO beats SAC there, is that skill, or that path?",
    what: "One agent wrapper, two algorithms (PPO, SAC), two applications (stock trading and portfolio allocation), evaluated on historical data and on synthetic paths sampled from a fitted Gaussian HMM regime model, across multiple seeds. Strict layering: data → environments → agents → evaluation, so swapping a data source never touches the RL code.",
    youtube: { id: "yNb6URCGGPw", caption: "Five-minute walkthrough: what was built, what was found, what I'd do differently." },
    media: [],
    segmentsTitle: "Layers",
    segments: [
      { name: "meta/", does: "Data download, technical indicators, HMM regime fit and synthetic path generation." },
      { name: "envs/", does: "Gymnasium environments: one for single-stock trading, one for portfolio weights." },
      { name: "agents/", does: "SB3 wrapper for PPO / SAC plus buy-and-hold and equal-weight baselines." },
      { name: "eval/", does: "Backtests, metrics and multi-seed aggregation with rank stability across paths." },
    ],
    stats: [
      { value: "2 × 2 × 3", label: "Algorithms × applications × seeds in the full grid" },
      { value: "2", label: "Evaluation worlds: the real history and resampled regime paths" },
    ],
    statsNote: "Results are discussed in the walkthrough; the repo's tables regenerate with scripts/05_report.py.",
    links: [
      { label: "Code on GitHub", href: "https://github.com/Parth-rait/mini-finace-deep-rl" },
      { label: "Watch on YouTube", href: "https://www.youtube.com/watch?v=yNb6URCGGPw" },
    ],
  },
];

// the smaller things, lower on the page
export interface Minor {
  title: string;
  kicker: string;
  body: string;
  stat?: string;
  image?: string;
  links: Link[];
}

export const MINOR: Minor[] = [
  {
    title: "DeFi APY Mirage",
    kicker: "Team ML project · Plaksha · repo by Ishan Jawale",
    body: "A treasury can fund 30 DeFi pools a month. Headline APY says 231 %; those pools paid 172 %. Our LightGBM yield-minus-collapse-risk model beat the headline rule by +5.6 APY points [2.9, 8.5] on 22 locked, held-out months, winning 17 of them.",
    stat: "+5.6 pts · 17 / 22 months",
    image: "figures/defi-gap.png",
    links: [{ label: "GitHub", href: "https://github.com/IshanJawale/defi-apy-mirage" }],
  },
];

// economics field research, carried over from the earlier site
export const FIELD: { tag: string; title: string; body: string; href: string }[] = [
  { tag: "Research", title: "Economics of Rural India", body: "Wanegaon's economic structure, consumer and producer preferences, and where MSP policy fails.", href: "https://parth-rait.github.io/Economics-Of-Rural-India-/" },
  { tag: "Ethnography", title: "Wanegaon: the story of every village", body: "Socio-economic change and stratification, from field experiments.", href: "https://www.researchgate.net/publication/389514813_Wanegaon_-_The_Story_of_every_village" },
  { tag: "Finance", title: "Banking and psychometrics", body: "Why rural account ownership doesn't become active use, measured with psychometric surveys.", href: "https://parth-rait.github.io/Banking-and-Finance-A-Psychometric-Analysis-of-Banking-in-India/" },
  { tag: "Labour", title: "The urban idea of working", body: "Rural youth's urban aspirations against the reality of gig work.", href: "https://parth-rait.github.io/urban-idea-of-working-/" },
  { tag: "Infrastructure", title: "Indian urban transport", body: "Metro efficiency and last-mile connectivity in Indian cities.", href: "https://parth-rait.github.io/Indian-Urban-Transport/" },
];

export const SCORES: { value: string; unit: string; label: string; note: string }[] = [
  { value: "99.97", unit: "percentile", label: "CUET", note: "Common University Entrance Test" },
  { value: "93.4", unit: "percentile", label: "CAT", note: "Common Admission Test" },
  { value: "405", unit: "AIR", label: "GATE Economics", note: "Qualified · All India Rank 405" },
  { value: "100th", unit: "of 3,310", label: "Kaggle · Notebooks Expert", note: "Top 3 % finish · 6 medals" },
];

export const EDUCATION: { when: string; what: string; where: string; detail: string }[] = [
  { when: "2023 – 2026", what: "B.A. Economics", where: "Tata Institute of Social Sciences", detail: "Minor in Sociology · CGPA 7.8" },
  { when: "2024", what: "Professional Certificate in AI & ML", where: "IIT Guwahati", detail: "Minor in Mathematics · CGPA 7.1" },
  { when: "2025", what: "Quantum Computing", where: "C-DAC & IIT Roorkee", detail: "Ministry of Electronics & IT" },
];

export const EXPERIENCE: { when: string; role: string; where: string; detail: string }[] = [
  { when: "2024 –", role: "Notebooks Expert", where: "Kaggle", detail: "Best finish 100th of 3,310 (top 3 %); 6 medals; highest global rank 1,886. Three solo competitions." },
  { when: "Apr – May 2025", role: "ML & NLP Research Intern", where: "Edunet Foundation × Microsoft", detail: "WhatsApp sentiment pipeline; 4 classifiers benchmarked to ≈82 % accuracy; K-Means theme discovery." },
  { when: "Dec 2024 – Feb 2025", role: "Social Science Research Trainee", where: "TISS", detail: "Mixed-methods analysis in pandas / NumPy; focus groups with 180+ participants; policy recommendations." },
  { when: "Mar 2024 –", role: "Finance Head & Founding Member", where: "Career Guidance Cell, TISS", detail: "Managed a ₹2 lakh+ annual fund; career fairs and workshops for 100+ students." },
];

export const CONTACT = {
  email: "parthrait2006@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/Parth-rait" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/parth-rait-3a1989267" },
    { label: "Kaggle", href: "https://www.kaggle.com/parthrait" },
    { label: "ResearchGate", href: "https://www.researchgate.net/publication/389514813_Wanegaon_-_The_Story_of_every_village" },
  ],
};

// Kaggle, as shown on kaggle.com/parthrait (December 2026)
export const KAGGLE = {
  profile: "https://www.kaggle.com/parthrait",
  tier: "Notebooks Expert",
  stats: [
    { value: "100th", label: "of 3,310 teams", note: "Best finish · top 3 %" },
    { value: "6", label: "medals", note: "Notebooks" },
    { value: "1,886", label: "highest global rank", note: "Notebooks ranking" },
    { value: "3,119", label: "of 56,742 today", note: "Top 5.5 %" },
  ],
  activity: "10 public notebooks · 97 upvotes · 32 forks",
  competitions: [
    {
      title: "Predict Podcast Listening Time",
      series: "Playground S5E4",
      rank: 100,
      of: 3310,
      metric: "Private RMSE 11.68 min",
      body: "LightGBM over 91 target-encoded feature crosses: every 2-, 3- and 4-way combination of seven columns such as episode length, host popularity and ad count. The final entry blended two prediction sets 55 / 45.",
      href: "https://www.kaggle.com/code/parthrait/predict-podcast-listening-time-l1-soln",
    },
    {
      title: "Regression with an Insurance Dataset",
      series: "Playground S4E12",
      rank: 651,
      of: 2390,
      metric: "RMSLE 1.046",
      body: "CatBoost on a log-transformed premium with 5-fold CV and early stopping. The policy date became year, month, week and cyclical sine / cosine terms; categorical columns were frequency-encoded.",
      href: "https://www.kaggle.com/code/parthrait/regression-but-i-finally-use-categorical-data",
    },
    {
      title: "Predict Calorie Expenditure",
      series: "Playground S5E5",
      rank: 1426,
      of: 4316,
      metric: "RMSLE 0.0573",
      body: "XGBoost on log calories from age, height, weight, duration, heart rate and body temperature, 3-fold CV with 2,000 trees and early stopping.",
      href: "https://www.kaggle.com/code/parthrait/predict-calorie-t1-0-05726",
    },
  ],
};
