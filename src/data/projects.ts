export type ProjectFilter = 'Apps' | 'Websites' | 'All';
export type ProjectCategory = 'Government' | 'FinTech' | 'Web & Mobile';

export interface ProjectScreenPoster {
  headlineTop: string;
  headlineBottom: string;
  gradientBottom: string;
  accentColor: string;
  uiKind: 'grid' | 'chart' | 'auth' | 'list' | 'cards' | 'code' | 'pills' | 'folders';
  screenTitle: string;
  items: Array<{ label: string; value: string }>;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  organization: string;
  period: string;
  yearLabel: string;
  years: Array<'2026' | '2025'>;
  types: Array<'Apps' | 'Websites'>;
  category: ProjectCategory;
  badge: string;
  role: string;
  status: string;
  image: string;
  accentFrom: string;
  accentTo: string;
  accentInk: string;
  platform: string;
  summary: string;
  bullets: string[];
  stack: string[];
  posters: ProjectScreenPoster[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'moei',
    title: 'MOEI — Ministry of Energy & Infrastructure',
    shortTitle: 'MOEI Digital Services',
    organization: 'UAE Gov',
    period: 'Mar 2026 – Dec 2026',
    yearLabel: '2026',
    years: ['2026'],
    types: ['Apps', 'Websites'],
    category: 'Government',
    badge: 'UAE Government',
    role: 'Sr. RN Dev',
    status: 'Live',
    image: './projects/moei.jpg',
    accentFrom: '#eef4ff',
    accentTo: '#dbeafe',
    accentInk: '#1d4ed8',
    platform: 'iOS · Android · Web',
    summary:
      'Digital government platform for energy, infrastructure, housing, and transportation services for citizens.',
    bullets: [
      'Engineered cross-platform mobile application features using TypeScript, managing UAT cycles and App Store releases.',
      'Collaborated with backend teams to integrate RESTful APIs for web and mobile platforms, ensuring seamless end-to-end data delivery.',
    ],
    stack: ['React Native', 'TypeScript', 'REST APIs', 'App Store CI/CD', 'Web'],
    posters: [
      {
        headlineTop: 'Digital gov',
        headlineBottom: 'services hub',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #dbeafe 100%)',
        accentColor: '#2563eb',
        uiKind: 'grid',
        screenTitle: 'Citizen Services',
        items: [
          { label: 'Energy', value: 'Active' },
          { label: 'Housing', value: 'Apply' },
          { label: 'Roads', value: 'Track' },
          { label: 'Support', value: '24/7' },
        ],
      },
      {
        headlineTop: 'Built with',
        headlineBottom: 'TypeScript',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #e0e7ff 100%)',
        accentColor: '#4f46e5',
        uiKind: 'list',
        screenTitle: 'My Requests',
        items: [
          { label: 'Solar Permit', value: 'Approved' },
          { label: 'Housing File', value: 'In Review' },
          { label: 'EV Station', value: 'Verified' },
        ],
      },
      {
        headlineTop: 'Seamless',
        headlineBottom: 'REST APIs',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #cffafe 100%)',
        accentColor: '#0284c7',
        uiKind: 'chart',
        screenTitle: 'Service Status',
        items: [
          { label: 'Uptime', value: '99.9%' },
          { label: 'Sync', value: 'Live' },
          { label: 'Latency', value: 'Fast' },
        ],
      },
      {
        headlineTop: 'Smooth UAT',
        headlineBottom: '& releases',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #d1fae5 100%)',
        accentColor: '#059669',
        uiKind: 'auth',
        screenTitle: 'Release Check',
        items: [
          { label: 'iOS Build', value: 'Passed' },
          { label: 'Android', value: 'Passed' },
          { label: 'UAT Cycle', value: 'Signed' },
        ],
      },
      {
        headlineTop: 'App Store',
        headlineBottom: 'CI/CD flow',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #f3e8ff 100%)',
        accentColor: '#7c3aed',
        uiKind: 'cards',
        screenTitle: 'Store Pipeline',
        items: [
          { label: 'TestFlight', value: 'Live' },
          { label: 'Play Store', value: 'Live' },
          { label: 'Actions', value: 'Auto' },
        ],
      },
    ],
  },
  {
    id: 'doe',
    title: 'DoE — Department of Energy',
    shortTitle: 'DoE Energy Platform',
    organization: 'Abu Dhabi Gov',
    period: 'Sep 2024 – Mar 2026',
    yearLabel: '2024–26',
    years: ['2026', '2025'],
    types: ['Apps', 'Websites'],
    category: 'Government',
    badge: 'Abu Dhabi Gov',
    role: 'Sr. RN Dev',
    status: 'Delivered',
    image: './projects/doe.svg',
    accentFrom: '#ecfdf5',
    accentTo: '#d1fae5',
    accentInk: '#047857',
    platform: 'iOS · Android · Web',
    summary:
      'Regulating energy and water sectors across Abu Dhabi with real-time fuel price analytics and parity.',
    bullets: [
      'Architected an interactive fuel price management platform tailored for the UAE Government, incorporating real-time data analytics for operational decision-making.',
      'Delivered responsive web and mobile interfaces to ensure optimized performance and feature parity across digital channels.',
    ],
    stack: ['React Native', 'React.js', 'Real-time Analytics', 'TypeScript', 'Redux Toolkit'],
    posters: [
      {
        headlineTop: 'Energy & water',
        headlineBottom: 'analytics',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #d1fae5 100%)',
        accentColor: '#059669',
        uiKind: 'chart',
        screenTitle: 'Live Overview',
        items: [
          { label: 'Grid', value: 'Optimal' },
          { label: 'Water', value: '98.4%' },
          { label: 'Trend', value: '+4.2%' },
        ],
      },
      {
        headlineTop: 'Interactive',
        headlineBottom: 'price control',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #bae6fd 100%)',
        accentColor: '#0284c7',
        uiKind: 'cards',
        screenTitle: 'Fuel Rates',
        items: [
          { label: 'Super 98', value: 'Live' },
          { label: 'Special 95', value: 'Live' },
          { label: 'Diesel', value: 'Updated' },
        ],
      },
      {
        headlineTop: 'Web & mobile',
        headlineBottom: 'feature parity',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #e0f2fe 100%)',
        accentColor: '#0d9488',
        uiKind: 'grid',
        screenTitle: 'Channels',
        items: [
          { label: 'iOS App', value: 'Synced' },
          { label: 'Android', value: 'Synced' },
          { label: 'Web', value: 'Synced' },
          { label: 'API', value: 'v2' },
        ],
      },
      {
        headlineTop: 'Operational',
        headlineBottom: 'decisions',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #fef3c7 100%)',
        accentColor: '#d97706',
        uiKind: 'list',
        screenTitle: 'Insights',
        items: [
          { label: 'Reports', value: 'Monthly' },
          { label: 'Alerts', value: 'Real-time' },
          { label: 'Access', value: 'Role-based' },
        ],
      },
      {
        headlineTop: 'Fast Hermes',
        headlineBottom: 'performance',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #dcfce7 100%)',
        accentColor: '#16a34a',
        uiKind: 'auth',
        screenTitle: 'Perf Check',
        items: [
          { label: 'Startup', value: 'Fast' },
          { label: 'Frame Rate', value: '60 fps' },
          { label: 'Memory', value: 'Optimized' },
        ],
      },
    ],
  },
  {
    id: 'fuelprice',
    title: 'FuelPrice — Dubai Government',
    shortTitle: 'UAE FuelPrice',
    organization: 'Dubai Gov',
    period: 'Dec 2023 – Jan 2026',
    yearLabel: '2023–26',
    years: ['2026', '2025'],
    types: ['Apps', 'Websites'],
    category: 'Government',
    badge: 'UAE PASS Auth',
    role: 'RN Developer',
    status: 'Delivered',
    image: './projects/fuelprice.jpg',
    accentFrom: '#fff7ed',
    accentTo: '#ffedd5',
    accentInk: '#c2410c',
    platform: 'iOS · Android · Web',
    summary:
      'Monthly UAE fuel pricing platform with ministerial digital signature approvals via UAE PASS.',
    bullets: [
      'Engineered a UAE fuel pricing mobile and web application featuring push notifications, UAE Pass login, offline synchronization, and real-time backend integration.',
      'Optimized application architecture across web and mobile ecosystems for continuous data syncing and fast response times.',
    ],
    stack: ['React Native', 'UAE PASS', 'FCM Push', 'Offline Sync', 'MMKV / SQLite'],
    posters: [
      {
        headlineTop: 'Monthly UAE',
        headlineBottom: 'fuel pricing',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #ffedd5 100%)',
        accentColor: '#ea580c',
        uiKind: 'cards',
        screenTitle: 'Fuel Summary',
        items: [
          { label: 'Super 98', value: 'AED' },
          { label: 'Special 95', value: 'AED' },
          { label: 'E-Plus 91', value: 'AED' },
        ],
      },
      {
        headlineTop: 'UAE PASS',
        headlineBottom: 'digital sign',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #dcfce7 100%)',
        accentColor: '#16a34a',
        uiKind: 'auth',
        screenTitle: 'Approval Flow',
        items: [
          { label: 'Identity', value: 'Verified' },
          { label: 'Signature', value: 'Digital' },
          { label: 'Audit', value: 'Logged' },
        ],
      },
      {
        headlineTop: 'Offline-first',
        headlineBottom: 'data sync',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #fef9c3 100%)',
        accentColor: '#ca8a04',
        uiKind: 'chart',
        screenTitle: 'Sync Engine',
        items: [
          { label: 'MMKV', value: 'Cached' },
          { label: 'SQLite', value: 'Synced' },
          { label: 'Queue', value: '0 Pending' },
        ],
      },
      {
        headlineTop: 'Instant FCM',
        headlineBottom: 'push alerts',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #ffe4e6 100%)',
        accentColor: '#e11d48',
        uiKind: 'list',
        screenTitle: 'Notifications',
        items: [
          { label: 'Rate Update', value: 'Now' },
          { label: 'Sign Request', value: '2m ago' },
          { label: 'Published', value: 'Live' },
        ],
      },
      {
        headlineTop: 'Multi-channel',
        headlineBottom: 'UAE rollout',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #e0f2fe 100%)',
        accentColor: '#0284c7',
        uiKind: 'grid',
        screenTitle: 'Ecosystem',
        items: [
          { label: 'iOS', value: 'Live' },
          { label: 'Android', value: 'Live' },
          { label: 'Web', value: 'Live' },
          { label: 'API', value: 'Synced' },
        ],
      },
    ],
  },
  {
    id: 'portfolio',
    title: 'Interactive Developer Portfolio (Web & WebView)',
    shortTitle: 'Interactive Portfolio',
    organization: 'Personal',
    period: 'Dec 2026',
    yearLabel: '2026',
    years: ['2026'],
    types: ['Websites'],
    category: 'Web & Mobile',
    badge: 'Personal Build',
    role: 'Creator',
    status: 'Live',
    image: './projects/portfolio.jpg',
    accentFrom: '#f5f3ff',
    accentTo: '#ede9fe',
    accentInk: '#6d28d9',
    platform: 'Web · Mobile WebView',
    summary:
      'Single-codebase React.js portfolio with cursor-tracking eyes, flying birds, folders & physics pills.',
    bullets: [
      'Built modular screen-per-folder architecture connected in Home with fluid typography and safe-area support for mobile WebViews.',
      'Engineered custom interactive physics and ambient animations with Framer Motion, Matter.js, and requestAnimationFrame.',
    ],
    stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Matter.js'],
    posters: [
      {
        headlineTop: 'Cursor eyes',
        headlineBottom: '& micro-joy',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #dbeafe 100%)',
        accentColor: '#2563eb',
        uiKind: 'code',
        screenTitle: 'EyeTracker.tsx',
        items: [
          { label: 'Shape', value: 'Squircle' },
          { label: 'Pointer', value: 'Tracked' },
          { label: 'Mobile', value: 'Tilt/Idle' },
        ],
      },
      {
        headlineTop: 'Off the clock',
        headlineBottom: 'folders',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #ede9fe 100%)',
        accentColor: '#7c3aed',
        uiKind: 'folders',
        screenTitle: 'Folders',
        items: [
          { label: 'Photos', value: 'Gallery' },
          { label: 'Me', value: 'Facts' },
          { label: 'Stack', value: 'Tools' },
          { label: 'Feed', value: 'Notes' },
        ],
      },
      {
        headlineTop: 'Matter.js',
        headlineBottom: 'falling pills',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #fce7f3 100%)',
        accentColor: '#db2777',
        uiKind: 'pills',
        screenTitle: 'Skill Pit',
        items: [
          { label: 'React Native', value: 'Physics' },
          { label: 'TypeScript', value: 'Drag' },
          { label: 'Expo', value: 'Bounce' },
        ],
      },
      {
        headlineTop: 'WebView',
        headlineBottom: 'ready build',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #dcfce7 100%)',
        accentColor: '#059669',
        uiKind: 'grid',
        screenTitle: 'Responsive',
        items: [
          { label: 'Desktop', value: '1440px' },
          { label: 'Mobile', value: '390px' },
          { label: 'Safe Area', value: 'Yes' },
          { label: 'Bundle', value: 'Vite' },
        ],
      },
      {
        headlineTop: 'Light & dark',
        headlineBottom: 'two themes',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #ffedd5 100%)',
        accentColor: '#ea580c',
        uiKind: 'list',
        screenTitle: 'Theme Engine',
        items: [
          { label: 'Light Mode', value: 'Active' },
          { label: 'Dark Mode', value: 'Active' },
          { label: 'Scroll Spy', value: 'Synced' },
        ],
      },
    ],
  },
  {
    id: 'boj',
    title: 'BOJ App — Bank of Jordan',
    shortTitle: 'Bank of Jordan Mobile',
    organization: 'Bank of Jordan',
    period: 'May 2023 – Dec 2023',
    yearLabel: '2023',
    years: [],
    types: ['Apps'],
    category: 'FinTech',
    badge: 'SSL Pinned Banking',
    role: 'RN Developer',
    status: 'Shipped',
    image: './projects/boj.jpg',
    accentFrom: '#fdf2f8',
    accentTo: '#fce7f3',
    accentInk: '#be185d',
    platform: 'iOS · Android',
    summary:
      'Secure retail banking app for accounts, fund transfers, bill payments, biometrics & SSL pinning.',
    bullets: [
      'Engineered secure mobile banking features for real-time account management, fund transfers, transaction history, and bill payments.',
      'Implemented biometric authentication, SSL pinning, and secure payment gateway integrations to comply with retail banking security standards.',
    ],
    stack: ['React Native', 'Biometrics', 'SSL Pinning', 'Keychain', 'Payment Gateway'],
    posters: [
      {
        headlineTop: 'Real-time',
        headlineBottom: 'accounts',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #fce7f3 100%)',
        accentColor: '#be185d',
        uiKind: 'cards',
        screenTitle: 'My Accounts',
        items: [
          { label: 'Savings', value: 'Active' },
          { label: 'Current', value: 'Active' },
          { label: 'Cards', value: 'Protected' },
        ],
      },
      {
        headlineTop: 'Biometric &',
        headlineBottom: 'SSL security',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #ede9fe 100%)',
        accentColor: '#6d28d9',
        uiKind: 'auth',
        screenTitle: 'Security Vault',
        items: [
          { label: 'Face / Touch', value: 'Enabled' },
          { label: 'SSL Pinning', value: 'Strict' },
          { label: 'Keychain', value: 'Encrypted' },
        ],
      },
      {
        headlineTop: 'Instant fund',
        headlineBottom: 'transfers',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #dbeafe 100%)',
        accentColor: '#2563eb',
        uiKind: 'list',
        screenTitle: 'Transfers',
        items: [
          { label: 'Local Bank', value: 'Instant' },
          { label: 'Bill Pay', value: 'Verified' },
          { label: 'History', value: 'Live' },
        ],
      },
      {
        headlineTop: 'Retail banking',
        headlineBottom: 'reliability',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #d1fae5 100%)',
        accentColor: '#059669',
        uiKind: 'grid',
        screenTitle: 'Features',
        items: [
          { label: 'Gateway', value: 'Secure' },
          { label: 'Receipts', value: 'PDF' },
          { label: 'Alerts', value: 'Push' },
          { label: 'QA', value: 'Tested' },
        ],
      },
      {
        headlineTop: 'Fast bill pay',
        headlineBottom: '& tx history',
        gradientBottom: 'linear-gradient(180deg, #ffffff 36%, #fef3c7 100%)',
        accentColor: '#d97706',
        uiKind: 'chart',
        screenTitle: 'Spending',
        items: [
          { label: 'Bills', value: 'Paid' },
          { label: 'History', value: 'Real-time' },
          { label: 'Statements', value: 'Ready' },
        ],
      },
    ],
  },
];
