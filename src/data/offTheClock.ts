export interface FolderPreviewCard {
  label: string;
  gradient: string;
  accent: string;
}

export interface FolderContentItem {
  title: string;
  meta: string;
  note: string;
  gradient: string;
}

export interface OffTheClockFolder {
  id: 'desk' | 'reading' | 'experiments' | 'ai' | 'certificates';
  title: string;
  subtitle: string;
  icon: 'laptop' | 'book' | 'flask' | 'sparkles' | 'award';
  previews: FolderPreviewCard[];
  items: FolderContentItem[];
}

export const OFF_THE_CLOCK_FOLDERS: OffTheClockFolder[] = [
  {
    id: 'desk',
    title: 'Desk & Gear',
    subtitle: 'My setup, editor tools, and everyday dev essentials',
    icon: 'laptop',
    previews: [
      { label: 'MAC', gradient: 'linear-gradient(135deg, #fb923c, #f43f5e)', accent: '#fff' },
      { label: 'IDE', gradient: 'linear-gradient(135deg, #38bdf8, #2563eb)', accent: '#fff' },
      { label: 'CLI', gradient: 'linear-gradient(135deg, #a78bfa, #ec4899)', accent: '#fff' },
    ],
    items: [
      {
        title: 'Mac & Mobile Simulators',
        meta: 'Workstation',
        note: 'Xcode + Android Studio side by side for testing React Native UI, deep links, and smooth 60fps gestures on real devices.',
        gradient: 'linear-gradient(135deg, #f97316, #db2777)',
      },
      {
        title: 'Editor & Terminal Setup',
        meta: 'Workflow',
        note: 'Clean monospace fonts, minimal extensions, fast keyboard shortcuts, and Git + Chrome DevTools always within reach.',
        gradient: 'linear-gradient(135deg, #0ea5e9, #1d4ed8)',
      },
      {
        title: 'Debugging Toolkit',
        meta: 'Craft',
        note: 'Flipper, React Native Debugger, Hermes profiler, and Detox scripts to catch regressions before releases ship.',
        gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
      },
    ],
  },
  {
    id: 'reading',
    title: 'Reading & Learning',
    subtitle: 'Articles, engineering notes, and courses I keep returning to',
    icon: 'book',
    previews: [
      { label: 'SYS', gradient: 'linear-gradient(135deg, #10b981, #059669)', accent: '#fff' },
      { label: 'RN', gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)', accent: '#fff' },
      { label: 'AI', gradient: 'linear-gradient(135deg, #18181b, #52525b)', accent: '#fff' },
    ],
    items: [
      {
        title: 'Mobile Architecture Deep Dives',
        meta: 'Reading',
        note: 'Exploring offline-first caching, Hermes internals, memory tuning, and reliable cross-platform navigation patterns.',
        gradient: 'linear-gradient(135deg, #10b981, #0f766e)',
      },
      {
        title: 'AI & LLM Certifications',
        meta: '2025 – 2026',
        note: 'Completed Generative AI (Cisco) and Google Toolkit LLMs while applying practical prompt workflows day to day.',
        gradient: 'linear-gradient(135deg, #2563eb, #7c3aed)',
      },
      {
        title: 'UI & Motion Inspiration',
        meta: 'Design taste',
        note: 'Studying clean editorial typography, tactile micro-interactions, and responsive mobile-first layouts.',
        gradient: 'linear-gradient(135deg, #27272a, #09090b)',
      },
    ],
  },
  {
    id: 'experiments',
    title: 'Side Experiments',
    subtitle: 'Weekend prototypes across React Native, web & interactions',
    icon: 'flask',
    previews: [
      { label: 'UI', gradient: 'linear-gradient(135deg, #06b6d4, #2563eb)', accent: '#fff' },
      { label: '2D', gradient: 'linear-gradient(135deg, #2563eb, #1e40af)', accent: '#fff' },
      { label: 'WEB', gradient: 'linear-gradient(135deg, #f59e0b, #ea580c)', accent: '#fff' },
    ],
    items: [
      {
        title: 'Physics & Motion Sandboxes',
        meta: 'Experiment',
        note: 'Playing with Matter.js gravity pits, cursor-tracking eye squircles, and lightweight SVG flight paths.',
        gradient: 'linear-gradient(135deg, #06b6d4, #1d4ed8)',
      },
      {
        title: 'Reusable Component Kits',
        meta: 'React Native',
        note: 'Prototyping crisp card decks, App Store preview carousels, and safe-area-aware WebView layouts.',
        gradient: 'linear-gradient(135deg, #3b82f6, #4f46e5)',
      },
      {
        title: 'Mini Automation Scripts',
        meta: 'Productivity',
        note: 'Testing small CLI helpers and Python utilities that speed up repetitive testing and build checks.',
        gradient: 'linear-gradient(135deg, #f59e0b, #dc2626)',
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI Playground',
    subtitle: 'Python Gen AI explorations, LLM prompts & smart app ideas',
    icon: 'sparkles',
    previews: [
      { label: 'LLM', gradient: 'linear-gradient(135deg, #ec4899, #f43f5e)', accent: '#fff' },
      { label: 'PY', gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)', accent: '#fff' },
      { label: 'GEN', gradient: 'linear-gradient(135deg, #14b8a6, #0ea5e9)', accent: '#fff' },
    ],
    items: [
      {
        title: 'Python + Gen AI Prototypes',
        meta: 'AI Lab',
        note: 'Building small Python scripts to test structured prompting, summarization, and developer productivity helpers.',
        gradient: 'linear-gradient(135deg, #ec4899, #e11d48)',
      },
      {
        title: 'LLM-Powered Mobile UX',
        meta: 'Exploration',
        note: 'Exploring clean ways to bring fast, helpful AI assistants and smart search into cross-platform mobile apps.',
        gradient: 'linear-gradient(135deg, #6366f1, #7c3aed)',
      },
      {
        title: 'Prompt & Eval Notes',
        meta: 'Learnings',
        note: 'Keeping concise notes on grounding outputs, handling edge cases, and measuring real usefulness over hype.',
        gradient: 'linear-gradient(135deg, #14b8a6, #0284c7)',
      },
    ],
  },
  {
    id: 'certificates',
    title: 'Certificates',
    subtitle: 'Verified credentials in Generative AI, LLMs, and typing proficiency',
    icon: 'award',
    previews: [
      { label: 'LLM', gradient: 'linear-gradient(135deg, #0ea5e9, #1d4ed8)', accent: '#fff' },
      { label: 'AI', gradient: 'linear-gradient(135deg, #f59e0b, #d97706)', accent: '#fff' },
      { label: 'TYP', gradient: 'linear-gradient(135deg, #10b981, #0d9488)', accent: '#fff' },
    ],
    items: [
      {
        title: 'Generative AI — Cisco',
        meta: 'Jan 2026',
        note: 'Fundamentals of generative AI models, prompt engineering, and responsible AI workflows.',
        gradient: 'linear-gradient(135deg, #0f172a, #0284c7)',
      },
      {
        title: "Google Toolkit LLM's — Google",
        meta: 'Aug 2025',
        note: 'Core concepts for building, evaluating, and applying large language models with Google tools.',
        gradient: 'linear-gradient(135deg, #2563eb, #10b981)',
      },
      {
        title: 'Advanced Typing Certificate — Typing.com',
        meta: 'Certified',
        note: 'Demonstrated fast touch-typing speed, accuracy, and keyboard proficiency in advanced drills.',
        gradient: 'linear-gradient(135deg, #f59e0b, #ea580c)',
      },
    ],
  },
];
