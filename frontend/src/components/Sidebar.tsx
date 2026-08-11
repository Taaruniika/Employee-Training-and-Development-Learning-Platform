import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Target,
  FileCheck2,
  Award,
  Video,
  Rocket,
  DollarSign,
  FileText,
  Users,
} from 'lucide-react';

export type TabType =
  | 'dashboard'
  | 'courses'
  | 'skills'
  | 'assessments'
  | 'certifications'
  | 'ilt'
  | 'idp-tna'
  | 'financials'
  | 'docs-logs'
  | 'users';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: <LayoutDashboard className="icon" /> },
    { id: 'courses', label: 'Courses & Catalog', icon: <BookOpen className="icon" /> },
    { id: 'skills', label: 'Skill Matrix', icon: <Target className="icon" /> },
    { id: 'assessments', label: 'Quizzes & Testing', icon: <FileCheck2 className="icon" /> },
    { id: 'certifications', label: 'Certifications Hub', icon: <Award className="icon" /> },
    { id: 'ilt', label: 'ILT Workshops', icon: <Video className="icon" /> },
    { id: 'idp-tna', label: 'IDP & Skill Gaps', icon: <Rocket className="icon" /> },
    { id: 'financials', label: 'Budgets & Vendors', icon: <DollarSign className="icon" /> },
    { id: 'docs-logs', label: 'Resources & Audits', icon: <FileText className="icon" /> },
    { id: 'users', label: 'User Management', icon: <Users className="icon" /> },
  ];

  return (
    <aside className="sidebar">
      <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '1px', padding: '0 0.5rem 0.5rem' }}>
        Enterprise Portal
      </div>
      {menuItems.map((item) => (
        <button
          key={item.id}
          className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => setActiveTab(item.id)}
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      ))}
    </aside>
  );
};
