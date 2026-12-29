export type FallingTokenKind = 'label' | 'checker-pink' | 'checker-blue' | 'checker-green' | 'circle';

export interface FallingToken {
  id: string;
  label?: string;
  kind: FallingTokenKind;
  bg: string;
  ink: string;
  width: number;
  height: number;
}

export const FALLING_TOKENS: FallingToken[] = [
  { id: 'rn', label: 'REACT NATIVE', kind: 'label', bg: '#38bdf8', ink: '#0a0a0c', width: 158, height: 42 },
  { id: 'react', label: 'REACT.JS', kind: 'label', bg: '#facc15', ink: '#0a0a0c', width: 120, height: 42 },
  { id: 'ts', label: 'TYPESCRIPT', kind: 'label', bg: '#2563eb', ink: '#ffffff', width: 138, height: 42 },
  { id: 'expo', label: 'EXPO', kind: 'label', bg: '#f472b6', ink: '#0a0a0c', width: 92, height: 42 },
  { id: 'redux', label: 'REDUX', kind: 'label', bg: '#fb923c', ink: '#0a0a0c', width: 100, height: 42 },
  { id: 'js', label: 'JAVASCRIPT', kind: 'label', bg: '#fde047', ink: '#0a0a0c', width: 134, height: 42 },
  { id: 'rq', label: 'REACT QUERY', kind: 'label', bg: '#4ade80', ink: '#0a0a0c', width: 146, height: 42 },
  { id: 'gql', label: 'GRAPHQL', kind: 'label', bg: '#e879f9', ink: '#0a0a0c', width: 118, height: 42 },
  { id: 'fb', label: 'FIREBASE', kind: 'label', bg: '#ef4444', ink: '#ffffff', width: 118, height: 42 },
  { id: 'swift', label: 'SWIFT', kind: 'label', bg: '#f97316', ink: '#0a0a0c', width: 94, height: 42 },
  { id: 'kotlin', label: 'KOTLIN', kind: 'label', bg: '#a78bfa', ink: '#0a0a0c', width: 104, height: 42 },
  { id: 'mmkv', label: 'MMKV', kind: 'label', bg: '#2dd4bf', ink: '#0a0a0c', width: 92, height: 42 },
  { id: 'sqlite', label: 'SQLITE', kind: 'label', bg: '#86efac', ink: '#0a0a0c', width: 100, height: 42 },
  { id: 'hermes', label: 'HERMES', kind: 'label', bg: '#f87171', ink: '#0a0a0c', width: 106, height: 42 },
  { id: 'jest', label: 'JEST', kind: 'label', bg: '#c4b5fd', ink: '#0a0a0c', width: 84, height: 42 },
  { id: 'detox', label: 'DETOX', kind: 'label', bg: '#fed7aa', ink: '#0a0a0c', width: 98, height: 42 },
  { id: 'cicd', label: 'CI/CD', kind: 'label', bg: '#bef264', ink: '#0a0a0c', width: 92, height: 42 },
  { id: 'hi', label: 'SAY HI', kind: 'label', bg: '#fb7185', ink: '#0a0a0c', width: 102, height: 42 },
  { id: 'rest', label: 'REST API', kind: 'label', bg: '#d9f99d', ink: '#0a0a0c', width: 112, height: 42 },
  { id: 'cp', kind: 'checker-pink', bg: '#f472b6', ink: '#0a0a0c', width: 78, height: 34 },
  { id: 'cb', kind: 'checker-blue', bg: '#2563eb', ink: '#0a0a0c', width: 78, height: 34 },
  { id: 'cg', kind: 'checker-green', bg: '#10b981', ink: '#0a0a0c', width: 78, height: 34 },
  { id: 'c1', kind: 'circle', bg: '#4ade80', ink: '#0a0a0c', width: 32, height: 32 },
  { id: 'c2', kind: 'circle', bg: '#facc15', ink: '#0a0a0c', width: 30, height: 30 },
  { id: 'c3', kind: 'circle', bg: '#3b82f6', ink: '#0a0a0c', width: 28, height: 28 },
  { id: 'c4', kind: 'circle', bg: '#fb7185', ink: '#0a0a0c', width: 32, height: 32 },
];
