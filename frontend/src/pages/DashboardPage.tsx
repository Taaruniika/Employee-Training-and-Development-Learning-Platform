import React, { useEffect, useState } from 'react';
import {
  coursesApi,
  enrollmentsApi,
  skillsApi,
  trainingBudgetsApi,
  assessmentsApi,
  certificationsApi,
  iltSessionsApi,
  notificationsApi,
} from '../services/api';
import { BookOpen, Users, Target, DollarSign, FileCheck2, Award, Video, Bell } from 'lucide-react';
import { TabType } from '../components/Sidebar';

interface DashboardPageProps {
  onNavigate: (tab: TabType) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const [stats, setStats] = useState({
    courses: 0,
    enrollments: 0,
    skills: 0,
    budget: 0,
    assessments: 0,
    certifications: 0,
    iltSessions: 0,
  });

  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [c, e, s, b, a, cert, ilt, notif] = await Promise.allSettled([
        coursesApi.getAll(),
        enrollmentsApi.getAll(),
        skillsApi.getAll(),
        trainingBudgetsApi.getAll(),
        assessmentsApi.getAll(),
        certificationsApi.getAll(),
        iltSessionsApi.getAll(),
        notificationsApi.getAll(),
      ]);

      const totalBudget =
        b.status === 'fulfilled' ? b.value.data.reduce((acc, curr) => acc + (curr.amount || 0), 0) : 150000;

      setStats({
        courses: c.status === 'fulfilled' ? c.value.data.length : 0,
        enrollments: e.status === 'fulfilled' ? e.value.data.length : 0,
        skills: s.status === 'fulfilled' ? s.value.data.length : 0,
        budget: totalBudget,
        assessments: a.status === 'fulfilled' ? a.value.data.length : 0,
        certifications: cert.status === 'fulfilled' ? cert.value.data.length : 0,
        iltSessions: ilt.status === 'fulfilled' ? ilt.value.data.length : 0,
      });

      if (notif.status === 'fulfilled') {
        setNotifications(notif.value.data);
      }
    } catch (err) {
      console.error('Error loading dashboard data', err);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Enterprise Dashboard</h1>
          <p className="page-subtitle">Unified view of learning, skills development, budget & assessment metrics</p>
        </div>
        <button onClick={fetchDashboardData} className="btn btn-secondary btn-sm">
          Refresh Analytics
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid-cols-4" style={{ marginBottom: '2rem' }}>
        <div className="card stat-card">
          <div>
            <div className="stat-lbl">Active Courses</div>
            <div className="stat-val">{stats.courses}</div>
          </div>
          <div className="stat-icon" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
            <BookOpen size={24} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-lbl">Total Enrollments</div>
            <div className="stat-val">{stats.enrollments}</div>
          </div>
          <div className="stat-icon" style={{ background: 'var(--emerald-light)', color: 'var(--emerald)' }}>
            <Users size={24} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-lbl">Skills Tracked</div>
            <div className="stat-val">{stats.skills}</div>
          </div>
          <div className="stat-icon" style={{ background: 'var(--purple-light)', color: 'var(--purple)' }}>
            <Target size={24} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-lbl">Training Budget</div>
            <div className="stat-val">${stats.budget.toLocaleString()}</div>
          </div>
          <div className="stat-icon" style={{ background: 'var(--amber-light)', color: 'var(--amber)' }}>
            <DollarSign size={24} />
          </div>
        </div>
      </div>

      <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
        <div className="card stat-card">
          <div>
            <div className="stat-lbl">Assessments & Quizzes</div>
            <div className="stat-val">{stats.assessments}</div>
          </div>
          <div className="stat-icon" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
            <FileCheck2 size={24} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-lbl">Certifications Issued</div>
            <div className="stat-val">{stats.certifications}</div>
          </div>
          <div className="stat-icon" style={{ background: 'var(--emerald-light)', color: 'var(--emerald)' }}>
            <Award size={24} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-lbl">Upcoming ILT Workshops</div>
            <div className="stat-val">{stats.iltSessions}</div>
          </div>
          <div className="stat-icon" style={{ background: 'var(--purple-light)', color: 'var(--purple)' }}>
            <Video size={24} />
          </div>
        </div>
      </div>

      {/* Quick Actions & Recent Notifications */}
      <div className="grid-cols-2">
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
            Quick Actions
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button className="btn btn-secondary" onClick={() => onNavigate('courses')} style={{ justifyContent: 'flex-start' }}>
              <BookOpen size={18} /> Browse & Manage Courses Catalog
            </button>
            <button className="btn btn-secondary" onClick={() => onNavigate('assessments')} style={{ justifyContent: 'flex-start' }}>
              <FileCheck2 size={18} /> Create or Attempt Assessments
            </button>
            <button className="btn btn-secondary" onClick={() => onNavigate('ilt')} style={{ justifyContent: 'flex-start' }}>
              <Video size={18} /> Book Live Instructor Workshop
            </button>
            <button className="btn btn-secondary" onClick={() => onNavigate('idp-tna')} style={{ justifyContent: 'flex-start' }}>
              <Target size={18} /> Submit Training Needs Analysis (TNA)
            </button>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Live Alerts & Notifications</h3>
            <span className="badge badge-blue">{notifications.length} Alerts</span>
          </div>

          {notifications.length === 0 ? (
            <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              <Bell size={32} style={{ margin: '0 auto 0.5rem', opacity: 0.5 }} />
              <p>No active notifications. Everything is up to date!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '220px', overflowY: 'auto' }}>
              {notifications.map((n) => (
                <div
                  key={n.id}
                  style={{
                    padding: '0.75rem 1rem',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{n.message}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Recipient User ID: {n.recipientId}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
