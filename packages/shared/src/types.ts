// ============================================
// User Types
// ============================================
export interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  role: 'STUDENT' | 'ADMIN' | 'MODERATOR';
  profile?: {
    college: string | null;
    branch: string | null;
    yearOfStudy: number | null;
    graduationYear: number | null;
    cgpa: number | null;
    targetCompanies: string[];
    skills: string[];
    preferredLanguage: string | null;
    linkedinUrl: string | null;
    githubUrl: string | null;
    dailyGoalMinutes: number | null;
  };
}

// ============================================
// Learning Types
// ============================================
export interface TopicWithProgress {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category: string;
  difficulty: string;
  icon: string | null;
  totalQuestions: number;
  solved: number;
  proficiency: number;
}

export interface QuestionSummary {
  id: string;
  title: string;
  slug: string;
  difficulty: string;
  type: string;
  companyTags: string[];
  acceptance: number;
  status: 'UNSOLVED' | 'ATTEMPTED' | 'SOLVED';
}

export interface QuestionDetail {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: string;
  type: string;
  constraints: string | null;
  examples: Array<{ input: string; output: string; explanation: string }>;
  hints: string[];
  companyTags: string[];
  options?: string[];
  topicName: string;
}

// ============================================
// Roadmap Types
// ============================================
export interface RoadmapSummary {
  id: string;
  title: string;
  targetCompany: string | null;
  targetRole: string | null;
  progress: number;
  status: string;
  totalSteps: number;
  completedSteps: number;
}

export interface RoadmapDetail extends RoadmapSummary {
  description: string | null;
  duration: number | null;
  steps: RoadmapStep[];
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  day: number;
  duration: number | null;
  isCompleted: boolean;
  completedAt: string | null;
}

// ============================================
// Analytics Types
// ============================================
export interface DashboardOverview {
  totalQuestionsSolved: number;
  totalQuestionsAttempted: number;
  currentStreak: number;
  longestStreak: number;
  totalMinutesStudied: number;
  placementReadiness: PlacementReadinessScore;
  topicProgress: TopicWithProgress[];
  recentActivity: DailyActivitySummary[];
  weakAreas: WeakArea[];
  dailyGoalProgress: number;
}

export interface PlacementReadinessScore {
  overall: number;
  dsa: number;
  aptitude: number;
  subjects: number;
  resume: number;
  interview: number;
  projects: number;
}

export interface DailyActivitySummary {
  date: string;
  questionsAttempted: number;
  questionsSolved: number;
  minutesStudied: number;
  streak: number;
}

export interface WeakArea {
  topic: string;
  category: string;
  proficiency: number;
  suggestion: string;
}

// ============================================
// Chat Types
// ============================================
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt: string;
}

export interface ChatSession {
  id: string;
  title: string | null;
  context: string | null;
  messages: ChatMessage[];
  createdAt: string;
}

// ============================================
// API Response Types
// ============================================
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ============================================
// Company Types
// ============================================
export interface CompanySummary {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  industry: string | null;
  difficulty: string;
  averagePackage: string | null;
}

export interface CompanyDetail extends CompanySummary {
  description: string | null;
  website: string | null;
  headquarters: string | null;
  employeeCount: string | null;
  hiringProcess: Array<{ round: number; type: string; description: string }>;
  commonTopics: string[];
  tips: string[];
}
