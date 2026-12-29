export interface ProfileData {
  name: string;
  brandMark: string;
  role: string;
  location: string;
  timezone: string;
  email: string;
  phone: string;
  linkedin: string;
  linkedinLabel: string;
  github: string;
  twitter: string;
  summary: string;
  heroIntroLine: string;
  organizations: Array<{
    name: string;
    subtitle: string;
    tag: string;
  }>;
  highlights: Array<{
    value: string;
    label: string;
  }>;
}

export const PROFILE: ProfileData = {
  name: 'Samara',
  brandMark: 'SAM.',
  role: 'Senior Software Developer — React Native & Gen AI',
  location: 'Bangalore, India',
  timezone: 'Asia/Kolkata',
  email: 'samarareddy437@gmail.com',
  phone: '+91 6305784457',
  linkedin: 'https://www.linkedin.com/in/samarareddy437',
  linkedinLabel: 'linkedin.com/in/samarareddy437',
  github: 'https://github.com/ixsamar',
  twitter: 'https://x.com',
  summary:
    'React Native Developer with 4+ years of experience architecting cross-platform mobile applications for iOS and Android and responsive web solutions. Expertise in React Navigation, deep linking, state management, native module integration, and CI/CD automated store releases.',
  heroIntroLine: "I'm Samara",
  organizations: [
    { name: 'MOEI UAE', subtitle: 'Ministry of Energy & Infrastructure', tag: 'Gov' },
    { name: 'DoE Abu Dhabi', subtitle: 'Department of Energy', tag: 'Gov' },
    { name: 'FuelPrice', subtitle: 'Dubai Government', tag: 'Gov' },
    { name: 'Bank of Jordan', subtitle: 'Retail Digital Banking', tag: 'FinTech' },
    { name: 'Innovatech', subtitle: 'Technology Solutions', tag: 'Product' },
    { name: 'TechPanda', subtitle: 'IT Solutions', tag: 'Engineering' },
  ],
  highlights: [
    { value: '4+', label: 'Years building mobile & web apps' },
    { value: '3', label: 'UAE Government digital platforms' },
    { value: 'iOS & Android', label: 'CI/CD automated store releases' },
    { value: 'FinTech', label: 'Biometric & SSL-pinned banking' },
  ],
};
