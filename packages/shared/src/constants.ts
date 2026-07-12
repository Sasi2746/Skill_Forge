export const TOPIC_CATEGORIES = {
  DSA: 'Data Structures & Algorithms',
  APTITUDE_QUANT: 'Quantitative Aptitude',
  APTITUDE_LOGICAL: 'Logical Reasoning',
  APTITUDE_VERBAL: 'Verbal Ability',
  DBMS: 'Database Management Systems',
  OS: 'Operating Systems',
  CN: 'Computer Networks',
  OOP: 'Object-Oriented Programming',
  SQL: 'SQL',
  SYSTEM_DESIGN: 'System Design',
} as const;

export const DIFFICULTIES = ['EASY', 'MEDIUM', 'HARD'] as const;

export const DIFFICULTY_COLORS = {
  EASY: '#10b981',
  MEDIUM: '#f59e0b',
  HARD: '#f43f5e',
} as const;

export const LANGUAGES = [
  { id: 'javascript', name: 'JavaScript', monacoId: 'javascript' },
  { id: 'python', name: 'Python', monacoId: 'python' },
  { id: 'java', name: 'Java', monacoId: 'java' },
  { id: 'cpp', name: 'C++', monacoId: 'cpp' },
  { id: 'c', name: 'C', monacoId: 'c' },
  { id: 'typescript', name: 'TypeScript', monacoId: 'typescript' },
] as const;

export const CATEGORY_ICONS: Record<string, string> = {
  DSA: '🧮',
  APTITUDE_QUANT: '📐',
  APTITUDE_LOGICAL: '🧠',
  APTITUDE_VERBAL: '📝',
  DBMS: '🗄️',
  OS: '🖥️',
  CN: '🌐',
  OOP: '🧱',
  SQL: '💾',
  SYSTEM_DESIGN: '🏗️',
};

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/api/auth/register',
    LOGIN: '/api/auth/login',
    ME: '/api/auth/me',
    LOGOUT: '/api/auth/logout',
  },
  USERS: {
    PROFILE: '/api/users/profile',
  },
  DSA: {
    TOPICS: '/api/dsa/topics',
    QUESTIONS: '/api/dsa/questions',
    QUESTION: (slug: string) => `/api/dsa/questions/${slug}`,
    SUBMIT: '/api/dsa/submit',
  },
  ROADMAP: {
    LIST: '/api/roadmap',
    GENERATE: '/api/roadmap/generate',
    DETAIL: (id: string) => `/api/roadmap/${id}`,
  },
  ANALYTICS: {
    OVERVIEW: '/api/analytics/overview',
    DAILY: '/api/analytics/daily',
    SKILLS: '/api/analytics/skills',
  },
  MENTOR: {
    CHAT: '/api/mentor/chat',
    SESSIONS: '/api/mentor/sessions',
  },
  RESUME: {
    UPLOAD: '/api/resume/upload',
    ANALYZE: '/api/resume/analyze',
    LIST: '/api/resume',
  },
  COMPANIES: {
    LIST: '/api/companies',
    DETAIL: (slug: string) => `/api/companies/${slug}`,
  },
} as const;
