export type GradeLevel = 'Junior' | 'Middle' | 'Senior' | 'Lead';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'developer' | 'employer' | 'admin' | 'guest';
  unrealExperienceYears?: number;
  grade?: GradeLevel;
  technologies?: string[];
  bio?: string;
  skills?: {
    cpp: number; // 0..100
    blueprints: number;
    multiplayer: number;
    optimization: number;
    rendering: number;
    gameplaySystems: number;
  };
}

export interface SkillDetails {
  name: string;
  score: number;
  description: string;
}

export interface GradeCriterion {
  id: string;
  title: string;
  level: GradeLevel;
  category: 'Language' | 'Core' | 'Architecture' | 'Tools' | 'Teamwork';
  description: string;
  details: string[];
}

export interface TestCount {
  correct: number;
  total: number;
}

export interface TestResult {
  id: string;
  date: string;
  answers: { [questionId: string]: string };
  score: number; // percentage
  suggestedGrade: GradeLevel;
  recommendedFocus: string[];
  skillsBreakdown: {
    cpp: number;
    blueprints: number;
    multiplayer: number;
    optimization: number;
    rendering: number;
  };
}

export interface Question {
  id: string;
  text: string;
  category: 'cpp' | 'blueprints' | 'multiplayer' | 'optimization' | 'rendering';
  level: GradeLevel;
  options: {
    key: string;
    text: string;
    description?: string;
  }[];
  correctAnswer: string;
  points: number;
  explanation: string;
}

export type ForumCategory = 
  | 'Programming_Gameplay' 
  | 'Programming_AI' 
  | 'Programming_Multiplayer' 
  | 'Programming_Tools' 
  | 'Programming_UI'
  | 'Content_Environment'
  | 'Content_Characters'
  | 'Content_Animation'
  | 'Content_VFX'
  | 'Content_Audio'
  | 'Design_Game'
  | 'Design_Level'
  | 'Design_Systems'
  | 'Design_Narrative'
  | 'Design_UX'
  | 'Technical_Optimization'
  | 'Technical_QA'
  | 'Technical_DevOps'
  | 'Technical_Pipeline'
  | 'Technical_Leadership';

export interface ForumComment {
  id: string;
  postId: string;
  authorName: string;
  authorEmail: string;
  authorRole: 'developer' | 'employer' | 'admin' | 'guest';
  content: string;
  createdAt: string;
  likes: number;
  parentId?: string; // For nesting comments
  isUseful?: boolean; // Community marked as helpful standard
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  authorName: string;
  authorEmail: string;
  authorRole: 'developer' | 'employer' | 'admin' | 'guest';
  category: ForumCategory;
  createdAt: string;
  commentsCount: number;
  likes: number;
  likedBy: string[]; // List of emails
  views: number;
  type: 'article' | 'discussion';
  tags: string[];
}

export interface CriteriaProposal {
  id: string;
  title: string;
  problemDescription: string;
  suggestedChange: string;
  materials?: string; // URLs or descriptions
  authorName: string;
  authorEmail: string;
  targetGrade: GradeLevel;
  status: 'Pending' | 'Discussion' | 'Accepted' | 'Rejected';
  moderatorNotes?: string;
  upvotes: number;
  downvotes: number;
  votedBy: { [email: string]: 'up' | 'down' };
  createdAt: string;
  commentsCount: number;
}

export interface ProposalComment {
  id: string;
  proposalId: string;
  authorName: string;
  authorEmail: string;
  content: string;
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  description: string;
  website: string;
  rating: number; // calculated average
  employeesCount: string;
}

export interface CompanyReview {
  id: string;
  companyId: string;
  createdAt: string;
  authorName: string; // can be "Анонимный разработчик"
  authorGrade?: GradeLevel;
  rating: number; // 1 to 5
  pros: string;
  cons: string;
  salaryTransparency: 'high' | 'medium' | 'low';
  recommendation: boolean; // would recommend to friends
  isApproved: boolean; // moderator flag
}

export interface Vacancy {
  id: string;
  companyId: string;
  companyName: string;
  title: string;
  grade: GradeLevel;
  salaryMax?: number;
  salaryMin?: number;
  salaryCurrency: string;
  remote: 'remote' | 'office' | 'hybrid';
  country: string;
  city: string;
  description: string;
  stack: string[];
  createdAt: string;
  applicantsCount: number;
  appliedEmails: string[];
}

export interface AppNotification {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  isRead: boolean;
  type: 'test' | 'comment' | 'proposal' | 'vacancy' | 'system';
}

export interface PlatformStats {
  developersCount: number;
  employersCount: number;
  testsPassed: number;
  activeProposals: number;
  companiesCount: number;
  vacanciesCount: number;
}
