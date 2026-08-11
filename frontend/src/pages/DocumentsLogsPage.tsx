import React, { useEffect, useState } from 'react';
import { trainingDocumentsApi, notificationsApi, auditLogsApi, usersApi } from '../services/api';
import { TrainingDocument, Notification, AuditLog, User } from '../types';
import { Modal } from '../components/Modal';
import { FileText, Plus, Bell, Shield, ExternalLink, Trash2, Clock } from 'lucide-react';

export const DocumentsLogsPage: React.FC = () => {
  const [documents, setDocuments] = useState<TrainingDocument[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  // Modals
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [isNotifModalOpen, setIsNotifModalOpen] = useState(false);

  // Forms
  const [newDoc, setNewDoc] = useState({ title: '', url: '' });
  const [newNotif, setNewNotif] = useState({ recipientId: 1, message: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [dRes, nRes, aRes, uRes] = await Promise.all([
        trainingDocumentsApi.getAll(),
        notificationsApi.getAll(),
        auditLogsApi.getAll(),
        usersApi.getAll(),
      ]);

      setDocuments(dRes.data);
      setNotifications(nRes.data);
      setAuditLogs(aRes.data);
      setUsers(uRes.data);
      if (uRes.data.length > 0) setNewNotif((prev) => ({ ...prev, recipientId: uRes.data[0].id }));
    } catch (err) {
      console.error('Error loading documents & logs', err);
    }
  };

  const handleCreateDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDoc.title) return;
    try {
      const res = await trainingDocumentsApi.create(newDoc);
      setDocuments([...documents, res.data]);
      setIsDocModalOpen(false);
      setNewDoc({ title: '', url: '' });
    } catch (err) {
      console.error('Create document error', err);
    }
  };

  const handleCreateNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotif.message) return;
    try {
      const res = await notificationsApi.create({
        recipientId: Number(newNotif.recipientId),
        message: newNotif.message,
      });
      setNotifications([...notifications, res.data]);
      setIsNotifModalOpen(false);
      setNewNotif({ recipientId: users[0]?.id || 1, message: '' });

      // Record audit log
      await auditLogsApi.create({ action: `Sent notification to User #${newNotif.recipientId}` });
    } catch (err) {
      console.error('Create notification error', err);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Resources, Alerts & Security Audits</h1>
          <p className="page-subtitle">Training documentation repository, system alert management and security audit logs</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => setIsNotifModalOpen(true)} className="btn btn-secondary">
            <Bell size={18} /> Send System Alert
          </button>
          <button onClick={() => setIsDocModalOpen(true)} className="btn btn-primary">
            <Plus size={18} /> Upload Document
          </button>
        </div>
      </div>

      <div className="grid-cols-2" style={{ marginBottom: '2rem' }}>
        {/* Section 1: Documents Library */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Training Documents ({documents.length})
            </h3>
            <span className="badge badge-blue">Knowledge Hub</span>
          </div>

          {documents.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No documents uploaded yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '350px', overflowY: 'auto' }}>
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  style={{
                    padding: '0.85rem 1rem',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <FileText size={20} style={{ color: 'var(--primary)' }} />
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>{doc.title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{doc.url || 'Internal Resource Document'}</div>
                    </div>
                  </div>
                  <a
                    href={doc.url || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                    style={{ padding: '0.35rem 0.65rem' }}
                  >
                    <ExternalLink size={14} /> Open
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section 2: Notifications */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
              System Alerts ({notifications.length})
            </h3>
            <span className="badge badge-amber">Broadcaster</span>
          </div>

          {notifications.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No active notifications.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '350px', overflowY: 'auto' }}>
              {notifications.map((n) => {
                const userObj = users.find((u) => u.id === n.recipientId);
                return (
                  <div
                    key={n.id}
                    style={{
                      padding: '0.85rem 1rem',
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div style={{ fontSize: '0.775rem', color: 'var(--amber)', fontWeight: 700, marginBottom: '0.2rem' }}>
                      To: {userObj ? userObj.fullName : `User #${n.recipientId}`}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-main)' }}>{n.message}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Section 3: Audit Logs Table */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
            System Security Audit Log ({auditLogs.length})
          </h3>
          <span className="badge badge-emerald">SOC2 / HIPAA Compliance</span>
        </div>

        {auditLogs.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No audit activity recorded.</p>
        ) : (
          <div className="table-container" style={{ maxHeight: '300px' }}>
            <table>
              <thead>
                <tr>
                  <th>Audit ID</th>
                  <th>Action Detail</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log) => (
                  <tr key={log.id}>
                    <td>#{log.id}</td>
                    <td>
                      <strong>{log.action}</strong>
                    </td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {log.timestamp ? new Date(log.timestamp).toLocaleString() : 'Just now'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal 1: Upload Document */}
      <Modal isOpen={isDocModalOpen} onClose={() => setIsDocModalOpen(false)} title="Upload Training Document">
        <form onSubmit={handleCreateDoc}>
          <div className="form-group">
            <label className="form-label">Document Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Enterprise Microservices Best Practices 2026.pdf"
              value={newDoc.title}
              onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Document Resource URL</label>
            <input
              type="text"
              className="form-control"
              placeholder="https://docs.enterprise.com/resources/handbook.pdf"
              value={newDoc.url}
              onChange={(e) => setNewDoc({ ...newDoc, url: e.target.value })}
            />
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsDocModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Upload Document
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: Send System Alert */}
      <Modal isOpen={isNotifModalOpen} onClose={() => setIsNotifModalOpen(false)} title="Send System Notification">
        <form onSubmit={handleCreateNotification}>
          <div className="form-group">
            <label className="form-label">Recipient User</label>
            <select
              className="form-control"
              value={newNotif.recipientId}
              onChange={(e) => setNewNotif({ ...newNotif, recipientId: Number(e.target.value) })}
            >
              {users.length === 0 ? (
                <option value={1}>User #1 (Demo)</option>
              ) : (
                users.map((u) => (
                  <option key={u.id} value={u.id} style={{ background: '#111827' }}>
                    {u.fullName} ({u.role})
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Notification Message</label>
            <textarea
              className="form-control"
              placeholder="Enter message notification..."
              value={newNotif.message}
              onChange={(e) => setNewNotif({ ...newNotif, message: e.target.value })}
              required
            />
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsNotifModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Dispatch Notification
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
