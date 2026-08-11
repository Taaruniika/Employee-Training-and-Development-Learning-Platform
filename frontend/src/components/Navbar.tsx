import React from 'react';
import { useAuth } from '../context/AuthContext';
import { HealthIndicator } from './HealthIndicator';
import { Role } from '../types';
import { GraduationCap, Shield, User as UserIcon, LogOut, Bell } from 'lucide-react';

interface NavbarProps {
  onOpenNotifications: () => void;
  notificationCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenNotifications, notificationCount }) => {
  const { currentUser, role, switchRole, logout } = useAuth();

  const roles: Role[] = ['ADMIN', 'MANAGER', 'EMPLOYEE', 'INSTRUCTOR'];

  return (
    <header className="navbar">
      <div className="brand-logo">
        <div className="brand-icon">
          <GraduationCap size={22} />
        </div>
        <span>SkillForge<span style={{ color: 'var(--primary)', marginLeft: '2px' }}>LMS</span></span>
      </div>

      <div className="nav-actions">
        <HealthIndicator />

        {/* Role Quick Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-md)' }}>
          <Shield size={15} style={{ color: 'var(--amber)' }} />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Role:</span>
          <select
            value={role}
            onChange={(e) => switchRole(e.target.value as Role)}
            style={{
              background: 'transparent',
              color: 'var(--text-main)',
              border: 'none',
              fontWeight: 700,
              fontSize: '0.825rem',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            {roles.map((r) => (
              <option key={r} value={r} style={{ background: '#111827', color: '#fff' }}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Notifications */}
        <button
          onClick={onOpenNotifications}
          className="btn btn-secondary btn-sm"
          style={{ position: 'relative', padding: '0.5rem' }}
          title="Notifications"
        >
          <Bell size={18} />
          {notificationCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                background: 'var(--rose)',
                color: '#fff',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                fontSize: '0.7rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {notificationCount}
            </span>
          )}
        </button>

        {/* User Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.9rem',
            }}
          >
            <UserIcon size={18} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 700 }}>{currentUser?.fullName || 'Demo User'}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{currentUser?.email || 'user@company.com'}</span>
          </div>
        </div>

        <button onClick={logout} className="btn btn-secondary btn-sm" title="Logout">
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
};
