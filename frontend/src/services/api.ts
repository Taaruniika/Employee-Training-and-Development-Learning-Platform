import axios from 'axios';
import type {
  User,
  AuthRequest,
  AuthResponse,
  Course,
  CourseModule,
  CourseSkill,
  CourseProgress,
  Enrollment,
  Skill,
  EmployeeSkill,
  Assessment,
  AssessmentQuestion,
  AssessmentAttempt,
  Certification,
  ILTSession,
  SessionBooking,
  IndividualDevelopmentPlan,
  TrainingNeedsAnalysis,
  TrainingBudget,
  TrainingExpense,
  Vendor,
  TrainingDocument,
  Notification,
  AuditLog,
} from '../types';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: (data: AuthRequest) => api.post<AuthResponse>('/auth/login', data),
  register: (data: AuthRequest) => api.post<AuthResponse>('/auth/register', data),
};

export const usersApi = {
  getAll: () => api.get<User[]>('/users'),
  getById: (id: number) => api.get<User>(`/users/${id}`),
};

export const coursesApi = {
  getAll: () => api.get<Course[]>('/courses'),
  getById: (id: number) => api.get<Course>(`/courses/${id}`),
  create: (data: Partial<Course>) => api.post<Course>('/courses', data),
};

export const courseModulesApi = {
  getAll: () => api.get<CourseModule[]>('/course-modules'),
  getById: (id: number) => api.get<CourseModule>(`/course-modules/${id}`),
  create: (data: Partial<CourseModule>) => api.post<CourseModule>('/course-modules', data),
  update: (id: number, data: Partial<CourseModule>) => api.put<CourseModule>(`/course-modules/${id}`, data),
  delete: (id: number) => api.delete(`/course-modules/${id}`),
};

export const courseSkillsApi = {
  getAll: () => api.get<CourseSkill[]>('/course-skills'),
  getById: (id: number) => api.get<CourseSkill>(`/course-skills/${id}`),
  create: (data: Partial<CourseSkill>) => api.post<CourseSkill>('/course-skills', data),
  update: (id: number, data: Partial<CourseSkill>) => api.put<CourseSkill>(`/course-skills/${id}`, data),
  delete: (id: number) => api.delete(`/course-skills/${id}`),
};

export const courseProgressApi = {
  getAll: () => api.get<CourseProgress[]>('/course-progress'),
  getById: (id: number) => api.get<CourseProgress>(`/course-progress/${id}`),
  create: (data: Partial<CourseProgress>) => api.post<CourseProgress>('/course-progress', data),
  update: (id: number, data: Partial<CourseProgress>) => api.put<CourseProgress>(`/course-progress/${id}`, data),
  delete: (id: number) => api.delete(`/course-progress/${id}`),
};

export const enrollmentsApi = {
  getAll: () => api.get<Enrollment[]>('/enrollments'),
  getById: (id: number) => api.get<Enrollment>(`/enrollments/${id}`),
  create: (data: Partial<Enrollment>) => api.post<Enrollment>('/enrollments', data),
  update: (id: number, data: Partial<Enrollment>) => api.put<Enrollment>(`/enrollments/${id}`, data),
  delete: (id: number) => api.delete(`/enrollments/${id}`),
};

export const skillsApi = {
  getAll: () => api.get<Skill[]>('/skills'),
  getById: (id: number) => api.get<Skill>(`/skills/${id}`),
  create: (data: Partial<Skill>) => api.post<Skill>('/skills', data),
  update: (id: number, data: Partial<Skill>) => api.put<Skill>(`/skills/${id}`, data),
  delete: (id: number) => api.delete(`/skills/${id}`),
};

export const employeeSkillsApi = {
  getAll: () => api.get<EmployeeSkill[]>('/employee-skills'),
  getById: (id: number) => api.get<EmployeeSkill>(`/employee-skills/${id}`),
  create: (data: Partial<EmployeeSkill>) => api.post<EmployeeSkill>('/employee-skills', data),
  update: (id: number, data: Partial<EmployeeSkill>) => api.put<EmployeeSkill>(`/employee-skills/${id}`, data),
  delete: (id: number) => api.delete(`/employee-skills/${id}`),
};

export const assessmentsApi = {
  getAll: () => api.get<Assessment[]>('/assessments'),
  getById: (id: number) => api.get<Assessment>(`/assessments/${id}`),
  create: (data: Partial<Assessment>) => api.post<Assessment>('/assessments', data),
  update: (id: number, data: Partial<Assessment>) => api.put<Assessment>(`/assessments/${id}`, data),
  delete: (id: number) => api.delete(`/assessments/${id}`),
};

export const assessmentQuestionsApi = {
  getAll: () => api.get<AssessmentQuestion[]>('/assessment-questions'),
  getById: (id: number) => api.get<AssessmentQuestion>(`/assessment-questions/${id}`),
  create: (data: Partial<AssessmentQuestion>) => api.post<AssessmentQuestion>('/assessment-questions', data),
  update: (id: number, data: Partial<AssessmentQuestion>) => api.put<AssessmentQuestion>(`/assessment-questions/${id}`, data),
  delete: (id: number) => api.delete(`/assessment-questions/${id}`),
};

export const assessmentAttemptsApi = {
  getAll: () => api.get<AssessmentAttempt[]>('/assessment-attempts'),
  getById: (id: number) => api.get<AssessmentAttempt>(`/assessment-attempts/${id}`),
  create: (data: Partial<AssessmentAttempt>) => api.post<AssessmentAttempt>('/assessment-attempts', data),
  update: (id: number, data: Partial<AssessmentAttempt>) => api.put<AssessmentAttempt>(`/assessment-attempts/${id}`, data),
  delete: (id: number) => api.delete(`/assessment-attempts/${id}`),
};

export const certificationsApi = {
  getAll: () => api.get<Certification[]>('/certifications'),
  getById: (id: number) => api.get<Certification>(`/certifications/${id}`),
  create: (data: Partial<Certification>) => api.post<Certification>('/certifications', data),
  update: (id: number, data: Partial<Certification>) => api.put<Certification>(`/certifications/${id}`, data),
  delete: (id: number) => api.delete(`/certifications/${id}`),
};

export const iltSessionsApi = {
  getAll: () => api.get<ILTSession[]>('/ilt-sessions'),
  getById: (id: number) => api.get<ILTSession>(`/ilt-sessions/${id}`),
  create: (data: Partial<ILTSession>) => api.post<ILTSession>('/ilt-sessions', data),
  update: (id: number, data: Partial<ILTSession>) => api.put<ILTSession>(`/ilt-sessions/${id}`, data),
  delete: (id: number) => api.delete(`/ilt-sessions/${id}`),
};

export const sessionBookingsApi = {
  getAll: () => api.get<SessionBooking[]>('/session-bookings'),
  getById: (id: number) => api.get<SessionBooking>(`/session-bookings/${id}`),
  create: (data: Partial<SessionBooking>) => api.post<SessionBooking>('/session-bookings', data),
  update: (id: number, data: Partial<SessionBooking>) => api.put<SessionBooking>(`/session-bookings/${id}`, data),
  delete: (id: number) => api.delete(`/session-bookings/${id}`),
};

export const idpApi = {
  getAll: () => api.get<IndividualDevelopmentPlan[]>('/individual-development-plans'),
  getById: (id: number) => api.get<IndividualDevelopmentPlan>(`/individual-development-plans/${id}`),
  create: (data: Partial<IndividualDevelopmentPlan>) => api.post<IndividualDevelopmentPlan>('/individual-development-plans', data),
  update: (id: number, data: Partial<IndividualDevelopmentPlan>) => api.put<IndividualDevelopmentPlan>(`/individual-development-plans/${id}`, data),
  delete: (id: number) => api.delete(`/individual-development-plans/${id}`),
};

export const trainingNeedsApi = {
  getAll: () => api.get<TrainingNeedsAnalysis[]>('/training-needs'),
  create: (data: Partial<TrainingNeedsAnalysis>) => api.post<TrainingNeedsAnalysis>('/training-needs', data),
};

export const trainingBudgetsApi = {
  getAll: () => api.get<TrainingBudget[]>('/training-budgets'),
  getById: (id: number) => api.get<TrainingBudget>(`/training-budgets/${id}`),
  create: (data: Partial<TrainingBudget>) => api.post<TrainingBudget>('/training-budgets', data),
  update: (id: number, data: Partial<TrainingBudget>) => api.put<TrainingBudget>(`/training-budgets/${id}`, data),
  delete: (id: number) => api.delete(`/training-budgets/${id}`),
};

export const trainingExpensesApi = {
  getAll: () => api.get<TrainingExpense[]>('/training-expenses'),
  getById: (id: number) => api.get<TrainingExpense>(`/training-expenses/${id}`),
  create: (data: Partial<TrainingExpense>) => api.post<TrainingExpense>('/training-expenses', data),
  update: (id: number, data: Partial<TrainingExpense>) => api.put<TrainingExpense>(`/training-expenses/${id}`, data),
  delete: (id: number) => api.delete(`/training-expenses/${id}`),
};

export const vendorsApi = {
  getAll: () => api.get<Vendor[]>('/vendors'),
  getById: (id: number) => api.get<Vendor>(`/vendors/${id}`),
  create: (data: Partial<Vendor>) => api.post<Vendor>('/vendors', data),
  update: (id: number, data: Partial<Vendor>) => api.put<Vendor>(`/vendors/${id}`, data),
  delete: (id: number) => api.delete(`/vendors/${id}`),
};

export const trainingDocumentsApi = {
  getAll: () => api.get<TrainingDocument[]>('/training-documents'),
  getById: (id: number) => api.get<TrainingDocument>(`/training-documents/${id}`),
  create: (data: Partial<TrainingDocument>) => api.post<TrainingDocument>('/training-documents', data),
  update: (id: number, data: Partial<TrainingDocument>) => api.put<TrainingDocument>(`/training-documents/${id}`, data),
  delete: (id: number) => api.delete(`/training-documents/${id}`),
};

export const notificationsApi = {
  getAll: () => api.get<Notification[]>('/notifications'),
  getById: (id: number) => api.get<Notification>(`/notifications/${id}`),
  create: (data: Partial<Notification>) => api.post<Notification>('/notifications', data),
  update: (id: number, data: Partial<Notification>) => api.put<Notification>(`/notifications/${id}`, data),
  delete: (id: number) => api.delete(`/notifications/${id}`),
};

export const auditLogsApi = {
  getAll: () => api.get<AuditLog[]>('/audit-logs'),
  getById: (id: number) => api.get<AuditLog>(`/audit-logs/${id}`),
  create: (data: Partial<AuditLog>) => api.post<AuditLog>('/audit-logs', data),
  update: (id: number, data: Partial<AuditLog>) => api.put<AuditLog>(`/audit-logs/${id}`, data),
  delete: (id: number) => api.delete(`/audit-logs/${id}`),
};

export const healthApi = {
  check: () => api.get<{ status: string }>('/health'),
};

export default api;
