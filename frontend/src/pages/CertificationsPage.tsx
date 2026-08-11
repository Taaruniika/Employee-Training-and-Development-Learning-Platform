import React, { useEffect, useState } from 'react';
import { certificationsApi, usersApi } from '../services/api';
import { Certification, User } from '../types';
import { useAuth } from '../context/AuthContext';
import { Modal } from '../components/Modal';
import { Award, Plus, Download, ShieldCheck, Sparkles, CheckCircle } from 'lucide-react';

export const CertificationsPage: React.FC = () => {
  const { userId } = useAuth();
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const [newCert, setNewCert] = useState({ title: '', employeeId: userId || 1 });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [cRes, uRes] = await Promise.all([certificationsApi.getAll(), usersApi.getAll()]);
      setCertifications(cRes.data);
      setUsers(uRes.data);
      if (uRes.data.length > 0) setNewCert((prev) => ({ ...prev, employeeId: uRes.data[0].id }));
    } catch (err) {
      console.error('Error loading certifications', err);
    }
  };

  const handleIssueCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCert.title) return;
    try {
      const res = await certificationsApi.create({
        title: newCert.title,
        employeeId: Number(newCert.employeeId),
      });
      setCertifications([...certifications, res.data]);
      setIsModalOpen(false);
      setNewCert({ title: '', employeeId: userId || 1 });
    } catch (err) {
      console.error('Issue certificate error', err);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Certifications Hub</h1>
          <p className="page-subtitle">Verified professional credentials, digital certificates & compliance badges</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <Plus size={18} /> Issue Certificate
        </button>
      </div>

      {certifications.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <Award size={48} style={{ margin: '0 auto 1rem', color: 'var(--text-muted)', opacity: 0.5 }} />
          <h3>No Certifications Issued Yet</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Click "Issue Certificate" to award professional accreditation to an employee.
          </p>
        </div>
      ) : (
        <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
          {certifications.map((c) => {
            const userObj = users.find((u) => u.id === c.employeeId);
            return (
              <div key={c.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--amber-light)',
                        color: 'var(--amber)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Award size={22} />
                    </div>
                    <span className="badge badge-emerald">
                      <ShieldCheck size={12} /> Verified
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
                    {c.title}
                  </h3>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                    Awarded to: <strong>{userObj ? userObj.fullName : `Employee #${c.employeeId}`}</strong>
                  </p>
                </div>

                <button
                  onClick={() => {
                    setSelectedCert(c);
                    setIsPreviewModalOpen(true);
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%' }}
                >
                  <Sparkles size={14} /> Preview Digital Credential
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal 1: Issue Certificate */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Issue New Professional Certificate">
        <form onSubmit={handleIssueCert}>
          <div className="form-group">
            <label className="form-label">Certificate Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Certified Cloud Solutions Architect (Professional)"
              value={newCert.title}
              onChange={(e) => setNewCert({ ...newCert, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Recipient Employee</label>
            <select
              className="form-control"
              value={newCert.employeeId}
              onChange={(e) => setNewCert({ ...newCert, employeeId: Number(e.target.value) })}
            >
              {users.length === 0 ? (
                <option value={1}>Employee #1 (Demo)</option>
              ) : (
                users.map((u) => (
                  <option key={u.id} value={u.id} style={{ background: '#111827' }}>
                    {u.fullName} ({u.email})
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Issue Credential
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: Visual Digital Certificate Preview */}
      <Modal
        isOpen={isPreviewModalOpen}
        onClose={() => setIsPreviewModalOpen(false)}
        title={selectedCert ? `Credential: ${selectedCert.title}` : 'Digital Certificate'}
      >
        {selectedCert && (
          <div>
            <div className="cert-card">
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'rgba(255,215,0,0.6)' }}>
                <ShieldCheck size={32} />
              </div>

              <div style={{ fontSize: '0.8rem', letterSpacing: '2px', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '0.5rem', fontWeight: 800 }}>
                Certificate of Excellence
              </div>

              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>
                {selectedCert.title}
              </h2>

              <p style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '0.25rem' }}>This is to certify that</p>

              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#60a5fa', marginBottom: '1.25rem' }}>
                {users.find((u) => u.id === selectedCert.employeeId)?.fullName || `Employee #${selectedCert.employeeId}`}
              </div>

              <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginBottom: '1.5rem' }}>
                Has successfully satisfied all enterprise training competencies and assessment standards.
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#6b7280', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                <span>Credential ID: SKILL-{selectedCert.id}-2026</span>
                <span>Issuer: SkillForge Enterprise</span>
              </div>
            </div>

            <div className="modal-footer" style={{ marginTop: '1.5rem', padding: 0, border: 'none' }}>
              <button onClick={() => window.print()} className="btn btn-primary" style={{ width: '100%' }}>
                <Download size={16} /> Export / Print Official Credential
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
