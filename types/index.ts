export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'FREELANCER' | 'CLIENT' | 'ADMIN';
  bio?: string;
  avatar?: string;
  githubUsername?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  hourlyRate?: number;
  isVerified: boolean;
  userSkills?: UserSkill[];
}

export interface UserSkill {
  id: string;
  skillName: string;
  level: string;
  verified: boolean;
  verifiedAt?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  budget: number;
  budgetCurrency: string;
  status: 'DRAFT' | 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  requiredSkills: string[];
  timeline?: string;
  clientId: string;
  freelancerId?: string;
  client?: User;
  freelancer?: User;
  createdAt: string;
  updatedAt: string;
}

export interface Contract {
  id: string;
  projectId: string;
  clientId: string;
  freelancerId: string;
  title: string;
  description: string;
  totalAmount: number;
  currency: string;
  status: 'DRAFT' | 'ACTIVE' | 'COMPLETED' | 'DISPUTED' | 'CANCELLED';
  milestones: any;
  paymentTerms: string;
  startDate?: string;
  endDate?: string;
  completedAt?: string;
  project?: Project;
  client?: User;
  freelancer?: User;
}

export interface SkillVerification {
  id: string;
  userId: string;
  skillName: string;
  type: 'CODE_REVIEW' | 'TECHNICAL_TEST' | 'PORTFOLIO_REVIEW' | 'CERTIFICATION';
  status: 'PENDING' | 'IN_REVIEW' | 'APPROVED' | 'REJECTED';
  codeSample?: string;
  portfolioLink?: string;
  testResults?: any;
  aiAnalysis?: any;
  reviewerNotes?: string;
  submittedAt: string;
  reviewedAt?: string;
}

export interface Review {
  id: string;
  projectId?: string;
  authorId: string;
  recipientId: string;
  type: 'CODE_REVIEW' | 'PROJECT_REVIEW' | 'MENTORSHIP_REVIEW';
  rating: number;
  title?: string;
  content: string;
  codeFeedback?: string;
  isPublic: boolean;
  author?: User;
  recipient?: User;
  createdAt: string;
}

export interface MentorshipSession {
  id: string;
  mentorId: string;
  menteeId: string;
  title: string;
  description: string;
  topic: string;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  scheduledAt: string;
  duration: number;
  meetingLink?: string;
  notes?: string;
  feedback?: string;
  rating?: number;
  mentor?: User;
  mentee?: User;
}

