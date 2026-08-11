import React, { useEffect, useState } from 'react';
import { skillsApi, employeeSkillsApi, usersApi } from '../services/api';
import { Skill, EmployeeSkill, User } from '../types';
import { Modal } from '../components/Modal';
import { Target, Plus, UserCheck, Trash2, Award, Search } from 'lucide-react';

export const SkillsPage: React.FC = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [employeeSkills, setEmployeeSkills] = useState<EmployeeSkill[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);

  const [newSkillName, setNewSkillName] = useState('');
  const [assignForm, setAssignForm] = useState({ employeeId: 1, skillId: 1 });

  useEffect(() => {
    loadSkillsData();
  }, []);

  const loadSkillsData = async () => {
    try {
      const [sRes, esRes, uRes] = await Promise.all([
        skillsApi.getAll(),
        employeeSkillsApi.getAll(),
        usersApi.getAll(),
      ]);

      setSkills(sRes.data);
      setEmployeeSkills(esRes.data);
      setUsers(uRes.data);
      if (sRes.data.length > 0) setAssignForm((prev) => ({ ...prev, skillId: sRes.data[0].id }));
      if (uRes.data.length > 0) setAssignForm((prev) => ({ ...prev, employeeId: uRes.data[0].id }));
    } catch (err) {
      console.error('Error loading skills', err);
    }
  };

  const handleCreateSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName) return;
    try {
      const res = await skillsApi.create({ name: newSkillName });
      setSkills([...skills, res.data]);
      setNewSkillName('');
      setIsSkillModalOpen(false);
    } catch (err) {
      console.error('Create skill error', err);
    }
  };

  const handleAssignSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await employeeSkillsApi.create({
        employeeId: Number(assignForm.employeeId),
        skillId: Number(assignForm.skillId),
      });
      setEmployeeSkills([...employeeSkills, res.data]);
      setIsAssignModalOpen(false);
    } catch (err) {
      console.error('Assign skill error', err);
    }
  };

  const handleDeleteEmployeeSkill = async (id: number) => {
    try {
      await employeeSkillsApi.delete(id);
      setEmployeeSkills(employeeSkills.filter((es) => es.id !== id));
    } catch (err) {
      console.error('Delete employee skill error', err);
    }
  };

  const filteredSkills = skills.filter((s) => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Enterprise Skill Matrix</h1>
          <p className="page-subtitle">Manage skill taxonomy, map employee competencies and track capability gaps</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => setIsAssignModalOpen(true)} className="btn btn-secondary">
            <UserCheck size={18} /> Assign Skill to Employee
          </button>
          <button onClick={() => setIsSkillModalOpen(true)} className="btn btn-primary">
            <Plus size={18} /> Add New Skill
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem', width: '320px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-control"
            placeholder="Search skills taxonomy..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>
      </div>

      <div className="grid-cols-2">
        {/* Card 1: Skill Taxonomy Directory */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
            Skill Directory Taxonomy ({filteredSkills.length})
          </h3>

          {filteredSkills.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No skills found. Create your first skill taxonomy.</p>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              {filteredSkills.map((s) => {
                const count = employeeSkills.filter((es) => es.skillId === s.id).length;
                return (
                  <div
                    key={s.id}
                    className="badge badge-purple"
                    style={{ padding: '0.5rem 0.85rem', fontSize: '0.85rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
                  >
                    <Target size={14} />
                    <span>{s.name}</span>
                    <span
                      style={{
                        background: 'rgba(255,255,255,0.2)',
                        padding: '1px 6px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.75rem',
                      }}
                    >
                      {count} Employees
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Card 2: Assigned Employee Skills Mapping */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
            Assigned Employee Competencies ({employeeSkills.length})
          </h3>

          {employeeSkills.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No employee skills mapped yet.</p>
          ) : (
            <div className="table-container" style={{ maxHeight: '350px' }}>
              <table>
                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Skill Name</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {employeeSkills.map((es) => {
                    const skillObj = skills.find((s) => s.id === es.skillId);
                    const userObj = users.find((u) => u.id === es.employeeId);
                    return (
                      <tr key={es.id}>
                        <td>
                          <strong>{userObj ? userObj.fullName : `Employee #${es.employeeId}`}</strong>
                        </td>
                        <td>
                          <span className="badge badge-blue">{skillObj ? skillObj.name : `Skill #${es.skillId}`}</span>
                        </td>
                        <td>
                          <button onClick={() => handleDeleteEmployeeSkill(es.id)} className="btn btn-danger btn-sm">
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal 1: Create Skill */}
      <Modal isOpen={isSkillModalOpen} onClose={() => setIsSkillModalOpen(false)} title="Create New Skill">
        <form onSubmit={handleCreateSkill}>
          <div className="form-group">
            <label className="form-label">Skill Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Kubernetes, React, GraphQL, Agile Leadership"
              value={newSkillName}
              onChange={(e) => setNewSkillName(e.target.value)}
              required
            />
          </div>
          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsSkillModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Skill
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: Assign Skill to Employee */}
      <Modal isOpen={isAssignModalOpen} onClose={() => setIsAssignModalOpen(false)} title="Map Skill to Employee">
        <form onSubmit={handleAssignSkill}>
          <div className="form-group">
            <label className="form-label">Select Employee</label>
            <select
              className="form-control"
              value={assignForm.employeeId}
              onChange={(e) => setAssignForm({ ...assignForm, employeeId: Number(e.target.value) })}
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

          <div className="form-group">
            <label className="form-label">Select Skill</label>
            <select
              className="form-control"
              value={assignForm.skillId}
              onChange={(e) => setAssignForm({ ...assignForm, skillId: Number(e.target.value) })}
            >
              {skills.map((s) => (
                <option key={s.id} value={s.id} style={{ background: '#111827' }}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsAssignModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Assign Competency
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
