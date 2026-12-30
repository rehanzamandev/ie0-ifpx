export type SectionId =
  | 'home'
  | 'ethical-hacking'
  | 'dictionary'
  | 'networking'
  | 'wan'
  | 'osi'
  | 'tools'
  | 'research'
  | 'roadmap'
  | 'lab'
  | 'safety'
  | 'faq'
  | 'privacy'
  | 'about'
  | 'contact';

export type ThemeMode = 'dark' | 'light';

export interface BookmarkItem {
  id: string;
  title: string;
  category: string;
  section: SectionId;
}

export interface DictionaryEntry {
  id: string;
  letter: string;
  term: string;
  shortDef: string;
  whatIsIt: string;
  whyUsed: string;
  howItWorks: string;
  realWorldExample: string;
  advantages: string[];
  disadvantages: string[];
  securityPrecautions: string[];
  relatedTopics: string[];
  diagramKind?: 'wan' | 'lan' | 'osi' | 'dns' | 'dhcp' | 'client-server' | 'router-switch' | 'internet' | 'tcpip' | 'man';
}

export interface NetworkingTopic {
  id: string;
  number: number;
  title: string;
  category: 'Fundamentals' | 'Network Types' | 'Addressing' | 'Hardware' | 'Protocols & Models';
  summary: string;
  details: string;
  example: string;
  keyTakeaway: string;
}

export interface OsiLayer {
  layer: number;
  name: string;
  pdu: string;
  tcpIpMapping: string;
  purpose: string;
  functions: string[];
  examples: string[];
  protocols: string[];
  securityConcerns: string[];
  accentClass: string;
}

export interface ToolItem {
  id: string;
  name: string;
  category:
    | 'Network Analysis'
    | 'Web Security'
    | 'Operating System & Learning'
    | 'Security Monitoring'
    | 'Password Security Education'
    | 'Digital Forensics'
    | 'Security Research';
  tagline: string;
  whatIsIt: string;
  mainPurpose: string;
  features: string[];
  beginnerExplanation: string;
  os: string[];
  officialUrl: string;
  legalWarning: string;
  isInteractiveChecker?: boolean;
}

export interface ResearchConcept {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
}

export interface ResearchArticle {
  id: string;
  title: string;
  date: string;
  category: string;
  isEducationalExample: boolean;
  introduction: string;
  technicalExplanation: string;
  securityImpact: string;
  prevention: string[];
  references: string[];
  furtherReading: string[];
}

export interface RoadmapLesson {
  id: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  summary: string;
  duration: string;
  targetSection: SectionId;
  topics: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface QuizQuestion {
  id: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  domain: string;
}

export interface SearchDocument {
  id: string;
  title: string;
  snippet: string;
  body: string;
  category: string;
  section: SectionId;
  keywords: string[];
}
