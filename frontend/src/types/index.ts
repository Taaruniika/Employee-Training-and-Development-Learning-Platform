export type Role = 'ADMIN' | 'MANAGER' | 'EMPLOYEE' | 'INSTRUCTOR';

export interface User {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  role: Role;
}

export interface AuthRequest {
  email: string;
  password?: string;
  fullName?: string;
  phone?: string;
  role?: Role;
}

export interface AuthResponse {
  token: string;
  role: Role;
  email: string;
  userId: number;
}

export interface CourseModule {
  id?: number;
  title: string;
  content: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  createdAt?: string;
  modules?: CourseModule[];
}

export interface CourseSkill {
  id?: number;
  courseId: number;
  skillId: number;
}

export interface CourseProgress {
  id?: number;
  enrollmentId: number;
  completionPercentage: number;
}

export interface Enrollment {
  id: number;
  userId: number;
  courseId: number;
  status: string; // e.g. "ENROLLED", "IN_PROGRESS", "COMPLETED"
}

export interface Skill {
  id: number;
  name: string;
}

export interface EmployeeSkill {
  id: number;
  employeeId: number;
  skillId: number;
}

export interface Assessment {
  id: number;
  title: string;
  type: string; // e.g. "QUIZ", "FINAL_EXAM"
}

export interface AssessmentQuestion {
  id: number;
  assessmentId: number;
  prompt: string;
}

export interface AssessmentAttempt {
  id: number;
  assessmentId: number;
  employeeId: number;
  score: number;
}

export interface Certification {
  id: number;
  title: string;
  employeeId: number;
}

export interface ILTSession {
  id: number;
  title: string;
  facilitator: string;
}

export interface SessionBooking {
  id: number;
  sessionId: number;
  employeeId: number;
  bookingStatus: string; // e.g. "CONFIRMED", "PENDING", "CANCELLED"
}

export interface IndividualDevelopmentPlan {
  id: number;
  employeeId: number;
  objective: string;
  status: string; // e.g. "DRAFT", "IN_PROGRESS", "ACHIEVED"
}

export interface TrainingNeedsAnalysis {
  id: number;
  employeeId: number;
  summary: string;
  priority: string; // e.g. "HIGH", "MEDIUM", "LOW"
}

export interface TrainingBudget {
  id: number;
  amount: number;
  period: string; // e.g. "2026-Q1", "2026-FY"
}

export interface TrainingExpense {
  id: number;
  vendorId: number;
  amount: number;
}

export interface Vendor {
  id: number;
  companyName: string;
}

export interface TrainingDocument {
  id: number;
  title: string;
  url: string;
}

export interface Notification {
  id: number;
  recipientId: number;
  message: string;
}

export interface AuditLog {
  id: number;
  action: string;
  timestamp?: string;
}
