import React, { useEffect, useState } from 'react';
import { usersApi, authApi } from '../services/api';
import { User, Role } from '../types';
import { Modal } from '../components/Modal';
import { Users, Plus, Shield, Mail, Phone, UserCheck } from 'lucide-react';

export const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newUser, setNewUser] = useState<{
    fullName: string;
    email: string;
    phone: string;
    role: Role;
    password?: string;
  }>({
    fullName: '',
    email: '',
    phone: '',
    role: 'EMPLOYEE',
    password: 'password123',
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await usersApi.getAll();
      setUsers(res.data);
    } catch (err) {
      console.error('Error loading users', err);
    }
  };

  const handleRegisterUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.email || !newUser.fullName) return;
    try {
      await authApi.register({
        email: newUser.email,
        fullName: newUser.fullName,
        phone: newUser.phone,
        role: newUser.role,
        password: newUser.password || 'password123',
      });
      setIsModalOpen(false);
      setNewUser({ fullName: '', email: '', phone: '', role: 'EMPLOYEE', password: 'password123' });
      loadUsers();
    } catch (err) {
      console.error('Register user error', err);
    }
  };

  const getRoleBadge = (role: Role) => {
    switch (role) {
      case 'ADMIN':
        return 'badge-rose';
      case 'MANAGER':
        return 'badge-amber';
      case 'INSTRUCTOR':
        return 'badge-purple';
      default:
        return 'badge-blue';
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Enterprise User Directory</h1>
          <p className="page-subtitle">Manage platform users, assign RBAC permissions, and review user profiles</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <Plus size={18} /> Provision New User
        </button>
      </div>

      {users.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <Users size={48} style={{ margin: '0 auto 1rem', color: 'var(--text-muted)', opacity: 0.5 }} />
          <h3>No Users Loaded</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Click "Provision New User" to register the first employee or admin.
          </p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>User ID</th>
                <th>Full Name</th>
                <th>Email Address</th>
                <th>Phone Number</th>
                <th>Role (RBAC)</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>#{u.id}</td>
                  <td>
                    <strong>{u.fullName}</strong>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
                      <Mail size={14} /> {u.email}
                    </div>
                  </td>
                  <td>{u.phone || 'N/A'}</td>
                  <td>
                    <span className={`badge ${getRoleBadge(u.role)}`}>{u.role}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal: Provision User */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Provision New Enterprise User">
        <form onSubmit={handleRegisterUser}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Sarah Connor"
              value={newUser.fullName}
              onChange={(e) => setNewUser({ ...newUser, fullName: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Work Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="e.g. sarah.connor@enterprise.com"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. +1 555-0199"
              value={newUser.phone}
              onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Role Assignment</label>
            <select
              className="form-control"
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value as Role })}
            >
              <option value="EMPLOYEE" style={{ background: '#111827' }}>
                EMPLOYEE
              </option>
              <option value="MANAGER" style={{ background: '#111827' }}>
                MANAGER
              </option>
              <option value="INSTRUCTOR" style={{ background: '#111827' }}>
                INSTRUCTOR
              </option>
              <option value="ADMIN" style={{ background: '#111827' }}>
                ADMIN
              </option>
            </select>
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Register User
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
