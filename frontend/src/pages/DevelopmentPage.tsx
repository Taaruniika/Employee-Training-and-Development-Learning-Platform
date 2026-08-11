import React, { useEffect, useState } from 'react';
import { idpApi, trainingNeedsApi, usersApi } from '../services/api';
import { IndividualDevelopmentPlan, TrainingNeedsAnalysis, User } from '../types';
import { useAuth } from '../context/AuthContext';
import { Modal } from '../components/Modal';
import { Rocket, Plus, Target, AlertTriangle, CheckCircle, Sparkles } from 'lucide-react';

export const DevelopmentPage: React.FC = () => {
  const { userId } = useAuth();
  const [idpList, setIdpList] = useState<IndividualDevelopmentPlan[]>([]);
  const [tnaList, setTnaList] = useState<TrainingNeedsAnalysis[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  const [isIdpModalOpen, setIsIdpModalOpen] = useState(false);
  const [isTnaModalOpen, setIsTnaModalOpen] = useState(false);

  const [newIdp, setNewIdp] = useState({ objective: '', status: 'IN_PROGRESS' });
  const [newTna, setNewTna] = useState({ summary: '', priority: 'HIGH' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [idpRes, tnaRes, uRes] = await Promise.all([idpApi.getAll(), trainingNeedsApi.getAll(), usersApi.getAll()]);
      setIdpList(idpRes.data);
      setTnaList(tnaRes.data);
      setUsers(uRes.data);
    } catch (err) {
      console.error('Error loading IDP/TNA data', err);
    }
  };

  const handleCreateIdp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIdp.objective || !userId) return;
    try {
      const res = await idpApi.create({
        employeeId: userId,
        objective: newIdp.objective,
        status: newIdp.status,
      });
      setIdpList([...idpList, res.data]);
      setIsIdpModalOpen(false);
      setNewIdp({ objective: '', status: 'IN_PROGRESS' });
    } catch (err) {
      console.error('Create IDP error', err);
    }
  };

  const handleCreateTna = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTna.summary || !userId) return;
    try {
      const res = await trainingNeedsApi.create({
        employeeId: userId,
        summary: newTna.summary,
        priority: newTna.priority,
      });
      setTnaList([...tnaList, res.data]);
      setIsTnaModalOpen(false);
      setNewTna({ summary: '', priority: 'HIGH' });
    } catch (err) {
      console.error('Create TNA error', err);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Career Development & Skill Gaps</h1>
          <p className="page-subtitle">Individual Development Plans (IDP) and Training Needs Analysis (TNA)</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => setIsTnaModalOpen(true)} className="btn btn-secondary">
            <AlertTriangle size={18} style={{ color: 'var(--amber)' }} /> Submit Skill Gap (TNA)
          </button>
          <button onClick={() => setIsIdpModalOpen(true)} className="btn btn-primary">
            <Plus size={18} /> New IDP Goal
          </button>
        </div>
      </div>

      <div className="grid-cols-2">
        {/* Section 1: Individual Development Plans */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Individual Development Plans ({idpList.length})
            </h3>
            <span className="badge badge-blue">Career Growth</span>
          </div>

          {idpList.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No development goals created yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '380px', overflowY: 'auto' }}>
              {idpList.map((idp) => {
                const userObj = users.find((u) => u.id === idp.employeeId);
                return (
                  <div
                    key={idp.id}
                    style={{
                      padding: '0.85rem 1rem',
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>
                        {userObj ? userObj.fullName : `Employee #${idp.employeeId}`}
                      </span>
                      <span className="badge badge-emerald">{idp.status || 'IN_PROGRESS'}</span>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{idp.objective}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Section 2: Training Needs Analysis (TNA) */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Training Needs Analysis Requests ({tnaList.length})
            </h3>
            <span className="badge badge-amber">Gap Matrix</span>
          </div>

          {tnaList.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No skill gap requests submitted yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '380px', overflowY: 'auto' }}>
              {tnaList.map((tna) => {
                const userObj = users.find((u) => u.id === tna.employeeId);
                const isHigh = tna.priority === 'HIGH';
                return (
                  <div
                    key={tna.id}
                    style={{
                      padding: '0.85rem 1rem',
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--purple)' }}>
                        {userObj ? userObj.fullName : `Employee #${tna.employeeId}`}
                      </span>
                      <span className={`badge ${isHigh ? 'badge-rose' : 'badge-amber'}`}>
                        Priority: {tna.priority}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{tna.summary}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Modal 1: Create IDP Goal */}
      <Modal isOpen={isIdpModalOpen} onClose={() => setIsIdpModalOpen(false)} title="Create Individual Development Objective">
        <form onSubmit={handleCreateIdp}>
          <div className="form-group">
            <label className="form-label">Career Objective / Goal</label>
            <textarea
              className="form-control"
              placeholder="e.g. Master Cloud-Native Microservices Architecture and gain AWS Certified Solutions Architect certification by Q4"
              value={newIdp.objective}
              onChange={(e) => setNewIdp({ ...newIdp, objective: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              className="form-control"
              value={newIdp.status}
              onChange={(e) => setNewIdp({ ...newIdp, status: e.target.value })}
            >
              <option value="DRAFT" style={{ background: '#111827' }}>
                Draft
              </option>
              <option value="IN_PROGRESS" style={{ background: '#111827' }}>
                In Progress
              </option>
              <option value="ACHIEVED" style={{ background: '#111827' }}>
                Achieved
              </option>
            </select>
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsIdpModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Objective
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: Submit TNA Request */}
      <Modal isOpen={isTnaModalOpen} onClose={() => setIsTnaModalOpen(false)} title="Submit Training Needs Analysis (TNA)">
        <form onSubmit={handleCreateTna}>
          <div className="form-group">
            <label className="form-label">Skill Gap Summary & Justification</label>
            <textarea
              className="form-control"
              placeholder="e.g. Our team needs hands-on training on Docker, Kubernetes & Service Mesh for upcoming production deployment."
              value={newTna.summary}
              onChange={(e) => setNewTna({ ...newTna, summary: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Business Priority</label>
            <select
              className="form-control"
              value={newTna.priority}
              onChange={(e) => setNewTna({ ...newTna, priority: e.target.value })}
            >
              <option value="HIGH" style={{ background: '#111827' }}>
                High (Immediate Project Need)
              </option>
              <option value="MEDIUM" style={{ background: '#111827' }}>
                Medium (Next Quarter)
              </option>
              <option value="LOW" style={{ background: '#111827' }}>
                Low (General Upskilling)
              </option>
            </select>
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsTnaModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Submit Skill Gap
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
