import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Sidebar, TabType } from './components/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { CoursesPage } from './pages/CoursesPage';
import { SkillsPage } from './pages/SkillsPage';
import { AssessmentsPage } from './pages/AssessmentsPage';
import { CertificationsPage } from './pages/CertificationsPage';
import { ILTSessionsPage } from './pages/ILTSessionsPage';
import { DevelopmentPage } from './pages/DevelopmentPage';
import { FinancialsPage } from './pages/FinancialsPage';
import { DocumentsLogsPage } from './pages/DocumentsLogsPage';
import { UsersPage } from './pages/UsersPage';
import { Modal } from './components/Modal';
import { notificationsApi } from './services/api';
import { Notification } from './types';
import './styles/index.css';

const MainApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isNotifDrawerOpen, setIsNotifDrawerOpen] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await notificationsApi.getAll();
      setNotifications(res.data);
    } catch (err) {
      console.error('Error fetching notifications', err);
    }
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage onNavigate={setActiveTab} />;
      case 'courses':
        return <CoursesPage />;
      case 'skills':
        return <SkillsPage />;
      case 'assessments':
        return <AssessmentsPage />;
      case 'certifications':
        return <CertificationsPage />;
      case 'ilt':
        return <ILTSessionsPage />;
      case 'idp-tna':
        return <DevelopmentPage />;
      case 'financials':
        return <FinancialsPage />;
      case 'docs-logs':
        return <DocumentsLogsPage />;
      case 'users':
        return <UsersPage />;
      default:
        return <DashboardPage onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="app-container">
      <Navbar
        onOpenNotifications={() => {
          fetchNotifications();
          setIsNotifDrawerOpen(true);
        }}
        notificationCount={notifications.length}
      />

      <div className="main-body">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="content-area">{renderActivePage()}</main>
      </div>

      {/* Notifications Drawer Modal */}
      <Modal isOpen={isNotifDrawerOpen} onClose={() => setIsNotifDrawerOpen(false)} title="System Notifications & Alerts">
        {notifications.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
            No notifications active. All clear!
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '350px', overflowY: 'auto' }}>
            {notifications.map((n) => (
              <div
                key={n.id}
                style={{
                  padding: '0.85rem 1rem',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>{n.message}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Target User ID: {n.recipientId}
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
