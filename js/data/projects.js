// ─────────────────────────────────────────────────────────────
//  Project cards on the computer screen.
//  To add a new project, copy this template to the TOP of the list
//  (newest first) and fill it in:
//
//  {
//    repo: 'my-new-repo',            // GitHub repo name → github.com/<githubUser>/<repo>
//    title: 'My New Project',        // card title
//    cat: 'ai',                      // one of the keys in CATEGORIES below
//    lang: 'Python',                 // optional: main language (colored dot)
//    badge: 'Hackathon',             // optional: small label in the corner
//    url: 'https://...',             // optional: link somewhere other than the repo
//    sum: 'One or two sentences on what it does.',
//    tags: ['Tag 1', 'Tag 2'],       // optional: small chips
//  },
// ─────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    repo: 'HackRail-TransferPlatform',
    title: 'Taiwan Multimodal Transfer Planner',
    cat: 'sys',
    lang: 'Python',
    badge: 'HackRail Hackathon',
    sum: 'Plans transfers across the MRT, TRA and High Speed Rail. Pulls live delays from the TDX API, predicts the risk of missing a connection and shows it on a map; includes a demo mode that needs no API key.',
    tags: ['FastAPI', 'React', 'TDX API'],
  },
  {
    repo: 'ScrewSense',
    title: 'Real-time Screw Detection & Sorting',
    cat: 'ai',
    lang: 'Python',
    sum: 'Uses YOLOv8 and OpenCV to detect screws on camera in real time, count them automatically and sort them by length.',
    tags: ['YOLOv8', 'OpenCV', 'Computer Vision'],
  },
  {
    repo: 'PrecogRail',
    title: 'Train Failure Early Warning',
    cat: 'ai',
    lang: 'Python',
    badge: 'HackRail Hackathon',
    sum: 'A five-stage pipeline for train equipment sensor data: cleaning, feature engineering, anomaly detection, supervised classification and LOEO evaluation, first validated on the public MetroPT-3 dataset.',
    tags: ['Anomaly Detection', 'Time Series', 'Machine Learning'],
  },
  {
    repo: 'financial-assistant',
    title: 'AI Finance Assistant',
    cat: 'sys',
    lang: 'HTML',
    sum: 'A neutral savings tool for people with only NT$1,000–5,000 left each month: compares odd-lot stocks, ETFs, funds, gold passbooks and time deposits side by side, explains jargon in plain words with AI, and can “break down a sentence” — but never decides for you.',
    tags: ['Systems Analysis & Design', 'AI', 'Prototype'],
  },
  {
    repo: 'SubsidySystem',
    title: 'National Subsidy Application Platform',
    cat: 'sys',
    lang: 'JavaScript',
    sum: 'Covers user flows, system architecture, SDLC decisions, wireframes and data-retention specs, plus a Spring Boot eligibility-check API with 74 tests.',
    tags: ['Spring Boot', 'System Architecture', 'Testing'],
  },
  {
    repo: 'Optimization',
    title: 'AI Logistics Route Optimization',
    cat: 'ai',
    lang: 'Python',
    sum: 'Describe delivery needs in plain language; Gemini interprets them and calls Google Cloud Route Optimization to produce optimal multi-stop routes with ready-to-open Google Maps links.',
    tags: ['Gemini', 'Google Cloud', 'Route Planning'],
  },
  {
    repo: 'global_placement',
    title: 'Overseas Salary & Career Analysis',
    cat: 'ai',
    lang: 'Jupyter Notebook',
    sum: 'Predicts overseas salaries and percentile rank with a random forest, works backward to what it takes to reach a target salary, compares real income across countries using purchasing power parity, and gives career advice with Gemini.',
    tags: ['Random Forest', 'PPP', 'Gemini API'],
  },
  {
    repo: 'FinTech',
    title: 'Digital Wallet User Value Analysis',
    cat: 'data',
    lang: 'Jupyter Notebook',
    sum: 'Segments South Asian digital-wallet users by customer lifetime value (LTV) to find high-value and high-fraud-risk groups, with an interactive simulator for incentive and anti-fraud decisions.',
    tags: ['Segmentation', 'LTV', 'Anti-fraud'],
  },
  {
    repo: 'SpaceDataCollection',
    title: 'Falcon 9 Landing Prediction',
    cat: 'data',
    lang: 'Jupyter Notebook',
    badge: 'IBM Capstone',
    sum: 'Predicts whether a Falcon 9 first stage will land, using SpaceX launch data: SQL and visual exploration, a Plotly Dash dashboard, and SVM, decision-tree and k-NN models compared with cost-impact estimates.',
    tags: ['Plotly Dash', 'SQL', 'Classification'],
  },
  {
    repo: 'Tesla-Customer-Relationship-Analysis',
    title: 'Tesla Deliveries & CRM Analysis',
    cat: 'data',
    lang: 'Jupyter Notebook',
    sum: 'A Streamlit dashboard of Tesla deliveries from 2015 to 2025, filterable by year and model, with a market-positioning and customer-relationship strategy report.',
    tags: ['Streamlit', 'Dashboard', 'CRM'],
  },
  {
    repo: 'Comprehensive-Developer-Ecosystem-Analysis',
    title: 'Developer Ecosystem Analysis',
    cat: 'data',
    lang: 'Jupyter Notebook',
    badge: 'IBM Course',
    sum: 'Collected data with REST APIs and web scraping to analyse the developer job market and programming-language ecosystem, then cleaned, explored and charted it into a full report.',
    tags: ['Web Scraping', 'EDA', 'Data Visualization'],
  },
  {
    repo: '104-Community-Data-Analysis',
    title: '104 Student Community Data',
    cat: 'data',
    lang: 'Python',
    sum: 'Cleaned 30+ cross-platform raw datasets from the 104 student community with Pandas and turned them into usable business-insight metrics.',
    tags: ['Pandas', 'ETL', 'Social Data'],
  },
  {
    repo: 'PowerBI',
    title: 'Power BI Report Portfolio',
    cat: 'data',
    sum: 'A series of interactive Power BI report exercises, with six .pbix files and screenshots.',
    tags: ['Power BI', 'Business Intelligence'],
  },
  {
    repo: 'WhoisBoss',
    title: 'Who’s the Boss: 3D Business Board Game',
    cat: 'sys',
    lang: 'HTML',
    sum: 'A 3D web board game for 1–5 players: roll the dice in a big city, draw financial-news cards, trade financial products and fight for control of companies.',
    tags: ['3D', 'Web Game', 'JavaScript'],
  },
];

// Filter buttons above the cards: [key, label]. 'all' must stay first.
export const CATEGORIES = [['all','All'],['ai','AI & ML'],['data','Data'],['sys','Systems & Web']];

// Colors for the language dot on each card. Add a language here if it shows grey.
export const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Go: '#00ADD8',
  Rust: '#dea584',
  Vue: '#41b883',
  Dart: '#00B4AB',
  'Jupyter Notebook': '#DA5B0B',
  Shell: '#89e051'
};
