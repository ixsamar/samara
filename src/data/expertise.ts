export interface ExpertiseItem {
  id: string;
  titleTop: string;
  titleHighlight: string;
  markerClass: 'marker-pink' | 'marker-blue' | 'marker-orange';
  icon: 'monitor' | 'atom' | 'smartphone';
  description: string;
  tags: string[];
}

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'mobile',
    titleTop: 'React Native',
    titleHighlight: 'Android, iOS',
    markerClass: 'marker-orange',
    icon: 'smartphone',
    description:
      '4+ years architecting cross-platform mobile apps with React Native CLI, Expo, TypeScript, Hermes optimization, and custom Swift/Kotlin native modules.',
    tags: ['React Navigation', 'Deep Linking', 'FCM Push', 'MMKV'],
  },
  {
    id: 'frontend',
    titleTop: 'Frontend Dev',
    titleHighlight: 'React, TypeScript',
    markerClass: 'marker-blue',
    icon: 'atom',
    description:
      'Passionate about responsive UI/UX and feature parity across web and mobile. Skilled in React.js, Redux Toolkit, React Query, REST, and GraphQL APIs.',
    tags: ['React.js', 'Redux Toolkit', 'GraphQL', 'Responsive UI'],
  },
  {
    id: 'engineering',
    titleTop: 'Security & CI/CD',
    titleHighlight: 'Store Releases',
    markerClass: 'marker-pink',
    icon: 'monitor',
    description:
      'Delivered banking-grade security with biometrics, Keychain, and SSL pinning alongside Jest/Detox testing and automated Play Store & App Store pipelines.',
    tags: ['SSL Pinning', 'Jest & Detox', 'GitHub Actions', 'Jenkins'],
  },
];
