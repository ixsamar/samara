export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  logo: string;
  linkedinUrl: string;
  location: string;
  period: string;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  logo: string;
  shortLabel: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  description: string;
  logo?: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'innovatech',
    role: 'Software Developer',
    company: 'Innovatech Technology Solutions',
    logo: './companies/innovatech.png',
    linkedinUrl: 'https://www.linkedin.com/company/innovatechs/people/',
    location: 'Hyderabad',
    period: 'Dec 2023 – Dec 2026',
    bullets: [
      'Built cross-platform iOS & Android apps with React Native CLI, Expo, TypeScript, and Hermes-tuned native modules.',
      'Architected React Navigation, offline sync, GraphQL & REST APIs, and Redux Toolkit state for fast UI updates.',
      'Integrated UAE PASS digital signatures, Firebase messaging & analytics, and Keychain for secure token storage.',
      'Managed Google Play and App Store releases via automated CI/CD pipelines with GitHub Actions, Git, and UAT.',
    ],
    tags: [
      'React Native',
      'Expo',
      'TypeScript',
      'Redux Toolkit',
      'GraphQL',
      'UAE PASS',
      'Firebase',
      'MMKV',
      'Hermes',
      'Keychain',
      'GitHub Actions',
      'Git',
    ],
  },
  {
    id: 'techpanda',
    role: 'Junior Software Developer',
    company: 'TechPanda IT Solutions',
    logo: './companies/techpanda.png',
    linkedinUrl: 'https://www.linkedin.com/company/techpanda-it-solution/home/',
    location: 'Indore',
    period: 'Jul 2022 – Dec 2023',
    bullets: [
      'Built reusable UI components and integrated Google Maps, deep linking, and Firebase (FCM) push notifications.',
      'Wrote automated unit and end-to-end UI tests with Jest and Detox to catch and prevent production regressions.',
      'Integrated REST & GraphQL APIs, biometric login, SSL pinning, and Firebase Crashlytics for banking security.',
      'Collaborated with UI/UX designers and backend teams through Git code reviews, Agile sprints, and JIRA tasks.',
    ],
    tags: [
      'React Native',
      'JavaScript',
      'GraphQL',
      'REST APIs',
      'Firebase',
      'Google Maps',
      'Deep Linking',
      'SSL Pinning',
      'Jest',
      'Detox',
      'Git',
      'JIRA',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech, EEE',
    institution: 'JNTUA University | SVCET College, Chittoor',
    period: 'Jun 2018 – Jun 2022',
    score: 'First Class with Distinction · 72%',
    logo: 'https://rvsu.ac.in/assets/rvs-official-logo-CEp7ZfMS.png',
    shortLabel: 'B.Tech',
  },
  {
    degree: 'Intermediate, MPC',
    institution: 'Narayana Junior College, Tirupati',
    period: 'Jun 2016 – Jun 2018',
    score: 'Graduated with Honors · 80%',
    logo: 'https://bieap-gov.org/wp-content/uploads/2021/09/apbise.png',
    shortLabel: 'MPC',
  },
  {
    degree: '10th, SSC',
    institution: 'Gowtham High School, Galiveedu',
    period: 'Jun 2015 – Jun 2016',
    score: 'Passed with High Distinction · 92%',
    logo: 'https://media.licdn.com/dms/image/v2/D4D0BAQFSxnzqr3iaCA/company-logo_200_200/company-logo_200_200/0/1694861504681?e=2147483647&v=beta&t=5f0-fR9TxxaS6O4MyQTmZ8DH7oXrX58tdAUYsTpBDfY',
    shortLabel: 'SSC',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Generative AI',
    issuer: 'Cisco',
    date: 'Jan 2026',
    description:
      'Fundamentals of generative AI models, prompt engineering, and responsible AI workflows.',
    logo: 'https://lh3.googleusercontent.com/a-/ALV-UjX908pSaaVg0X3VG07bGKrK0JnSG5WxXx9a7fEdW_bv6d5tI7k=s180',
  },
  {
    title: "Google Toolkit LLM's",
    issuer: 'Google',
    date: 'Aug 2025',
    description:
      'Core concepts for building, evaluating, and applying large language models with Google tools.',
  },
  {
    title: 'Advanced Typing Certificate',
    issuer: 'Typing.com',
    date: 'Certified',
    description:
      'Demonstrated fast touch-typing speed, accuracy, and keyboard proficiency in advanced drills.',
    logo: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAMAAABF0y+mAAAAbFBMVEXe3t7f39/g4ODi4uLn4+Dh4eG5zeBwrd6Mud4xmN0akdsultwAjtvk5OS2zeHm5ub07OVkqd5Vo97n5+fq6urr6+vp6emOvOPs7Ozt7e2uy+Xy8vLv7+/e5evu7u7z8/Px8fHM3OqAteL09PT5dWVrAAAAyUlEQVR4AbSQxXUDAQxEZ7QyMxSQ/vvKOcyx5Gea5aP/RYy4DyT6cdYToxYspEZB8M+qwZDKgmSMPiEMFYgYo4JPlcYfAN9TTtqV9kUDOKcPFeQKFwbxTZzg17xVSQiXctP4Pj/NHGEwTm/ducok8n1K6zglEwDGg+h6AhM4nfLf9duCenDjt2JPz45KnI7ny8rzoOBAQY5PtzzbRi4LwRUBMFw+g/gPy0xY7VXisCj+x4/rPzn4gCrpwKFRKajICf9DP34cC7mSAAnWQgmOH2AQAAAAAElFTkSuQmCC',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Programming Skills',
    items: [
      'React Native',
      'React.js',
      'JavaScript & TypeScript',
      'Expo & React Native CLI',
      'React Navigation & Deep Linking',
      'Redux & Context API',
      'Native Modules (Swift/Kotlin)',
    ],
  },
  {
    title: 'API & Backend Integration',
    items: [
      'REST & GraphQL APIs',
      'CRUD Workflows',
      'React Query',
      'MMKV & SQLite',
      'Firebase (Crashlytics, Messaging, Analytics)',
    ],
  },
  {
    title: 'Third-Party Integrations',
    items: [
      'Razorpay (Payments)',
      'Google SDKs',
      'Google Maps',
      'Image Picker',
      'Document Picker',
      'React Native Keychain',
    ],
  },
  {
    title: 'Development & Collaboration',
    items: ['Git & GitHub', 'Jenkins & GitHub Actions (CI/CD)', 'Android Studio & Xcode', 'Code Reviews & QA', 'JIRA'],
  },
  {
    title: 'Debugging & Testing Tools',
    items: ['Jest & Detox', 'React Native Debugger & Hermes', 'Chrome DevTools', 'Flipper'],
  },
];
