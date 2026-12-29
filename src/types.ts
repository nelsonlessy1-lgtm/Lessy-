export type DomainId =
  | 'marketing'
  | 'croissance'
  | 'informatique'
  | 'mode'
  | 'beaute'
  | 'finance'
  | 'productivite'
  | 'carriere'
  | 'sante';

export type GuideLevel = 'Fondamental' | 'Intermédiaire' | 'Avancé';

export type AppView =
  | 'home'
  | 'videos'
  | 'library'
  | 'reader'
  | 'tools'
  | 'glossary'
  | 'quiz'
  | 'bookmarks'
  | 'sheets'
  | 'workspace'
  | 'playstore'
  | 'support';

export interface DomainInfo {
  id: DomainId;
  index: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  imageAlt: string;
  pillars: string[];
  accentHex: string;
}

export interface GuideTableRow {
  label: string;
  value: string;
  note: string;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  formula?: {
    label: string;
    expression: string;
    explanation: string;
  };
  code?: {
    language: string;
    snippet: string;
  };
  table?: {
    headers: [string, string, string];
    rows: GuideTableRow[];
  };
}

export interface Guide {
  id: string;
  domain: DomainId;
  code: string;
  title: string;
  subtitle: string;
  level: GuideLevel;
  readMinutes: number;
  summary: string;
  lead: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  mistakes: string[];
  bestPractices: string[];
  checklist: string[];
  relatedIds: string[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  domain: DomainId;
  definition: string;
  example?: string;
}

export interface QuizQuestion {
  id: string;
  domain: DomainId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface UserProgress {
  bookmarks: string[];
  readGuides: string[];
  checkedItems: Record<string, boolean>;
  bestQuizScore: {
    score: number;
    total: number;
    date: string;
  } | null;
}
