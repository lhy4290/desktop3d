// ────────────────────────────────────────────────────────────────────────────────────
//  Skill books on the desk shelf. One object = one book.
//  The certificate book is added automatically from CERTS.
//
//  spine : short text on the book spine (keep it to ~8 characters)
//  name  : full title on the cover
//  color : book color (0xRRGGBB); hex is the same color for the page UI
//  intro : one or two sentences on the left page
//  used  : projects where you used this skill (chips on the left page)
//  items : [skill, where/how you used it] — 6 rows fit on the right page
// ────────────────────────────────────────────────────────────────────────────────────
export const SKILLS = [
  {
    spine: 'DATA', name: 'Data Analysis & Visualization',
    color: 0xffe14d, hex: '#ffe14d',
    intro: 'Turning messy raw data into charts and reports people can read and act on.',
    used: ['104 Student Community Data', 'Developer Ecosystem Analysis', 'Tesla Deliveries & CRM', 'Power BI Reports', 'Falcon 9 Landing Prediction'],
    items: [
      ['Python · Pandas', 'Cleaned 30+ cross-platform social media datasets'],
      ['SQL', 'Queried SpaceX launch data for exploratory analysis'],
      ['Web scraping · REST API', 'Collected developer job-market data myself'],
      ['Power BI', 'Six interactive reports, PL-300 certified'],
      ['Plotly Dash · Streamlit', 'Built filterable interactive dashboards'],
      ['EDA · Jupyter', 'From exploration and charts to a full analysis report'],
    ],
  },
  {
    spine: 'ML · CV', name: 'Machine Learning & Computer Vision',
    color: 0x8d5cff, hex: '#b89bff',
    intro: 'Using models to predict outcomes, catch anomalies, and help computers understand what they see.',
    used: ['Real-time Screw Detection', 'Train Failure Early Warning', 'Overseas Salary Estimator', 'Digital Wallet User Value'],
    items: [
      ['YOLOv8 · OpenCV', 'Detect, count and sort screws by length in real time'],
      ['Anomaly detection · Time series', 'Spot early failure signs in train sensor data'],
      ['Classification', 'Compared SVM, decision tree and k-NN for rocket landings'],
      ['Random Forest', 'Estimate overseas salaries and percentile rank'],
      ['Clustering · LTV', 'Find high-value and high-fraud-risk users'],
      ['Model evaluation', 'LOEO cross-validation and cost-impact estimates'],
    ],
  },
  {
    spine: 'GEN AI', name: 'Generative AI & Optimization',
    color: 0x3fd9b8, hex: '#3fd9b8',
    intro: 'Letting AI understand plain language, handing it to an optimization engine for the answer, then explaining the result in plain words.',
    used: ['ISNST 2026 Paper', 'AI Route Optimization', 'AI Finance Assistant', 'Overseas Career Advice'],
    items: [
      ['LangChain', 'Chains prompts, models and output parsing'],
      ['Gemini 2.5 Pro', 'Turns delivery notes into structured constraints'],
      ['Pydantic', 'Validates AI output and blocks missing data'],
      ['Route Optimization API', 'Multi-stop fleet route optimization'],
      ['Google Maps Platform', 'Geocoding and ready-to-open map links'],
      ['Explainable AI', 'Explains “why this plan”'],
    ],
  },
  {
    spine: 'WEB DEV', name: 'Web & Systems Development',
    color: 0x4cb8ff, hex: '#4cb8ff',
    intro: 'From front-end screens to back-end APIs — turning ideas into things that actually work.',
    used: ['Taiwan Transfer Planner', 'National Subsidy Platform', '3D Business Board Game'],
    items: [
      ['HTML · CSS · JavaScript', 'Web prototypes and interactive UIs'],
      ['React', 'Map front-end for transfer planning'],
      ['FastAPI', 'Back-end for live TDX delay data'],
      ['Spring Boot', 'Eligibility-check API with 74 tests'],
      ['3D web', 'A business board game for 1–5 players'],
      ['Streamlit', 'Quickly turning AI systems into web apps'],
    ],
  },
  {
    spine: 'SYSTEMS', name: 'Systems Analysis & Project Management',
    color: 0xb8f04a, hex: '#b8f04a',
    intro: 'Thinking through users, flows and architecture first — then writing the code.',
    used: ['National Subsidy Platform', 'AI Finance Assistant', 'HackRail Hackathon'],
    items: [
      ['User flows', 'Mapping every step from the applicant’s view'],
      ['System architecture', 'How modules split and how data flows'],
      ['SDLC decisions', 'Choosing a method and explaining why'],
      ['Wireframes', 'Sketching screens before discussing them'],
      ['Agile project management', 'Google Project Management certificate'],
      ['Git · GitHub', 'Version control across 19 public repos'],
    ],
  },
  {
    spine: 'BUSINESS', name: 'Business, Finance & Marketing Data',
    color: 0xff8a3d, hex: '#ff8a3d',
    intro: 'A finance and information-management background, plus hands-on social media and marketing data work at real companies.',
    used: ['104 Job Bank', 'SPONYA', 'UNIQLO', 'Digital Wallet User Value'],
    items: [
      ['Social media marketing analytics', '104 Job Bank, SPONYA'],
      ['Employer branding', 'UNIQLO'],
      ['Finance & information management', 'NTUT, Information & Finance Management'],
      ['CRM · Customer segmentation', 'Tesla customer-relationship strategy report'],
      ['Fraud-risk analysis', 'Digital wallet incentive simulator'],
      ['Digital marketing', 'Google Digital Marketing certificate'],
    ],
  },
];

export const CERTS = [
  'Microsoft Power BI (PL-300)',
  'IBM Data Science',
  'IBM Data Analyst',
  'IBM AI Developer (GenAI Apps)',
  'Google AI',
  'Google Data Analytics',
  'Google Project Management',
  'Google Digital Marketing',
  'Google Cybersecurity',
  'Meta Data Analyst',
  'NVIDIA Networking',
  'AWS Cloud Practitioner Essentials'
];
