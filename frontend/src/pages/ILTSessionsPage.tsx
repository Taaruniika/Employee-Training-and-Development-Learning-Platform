import React, { useEffect, useState } from 'react';
import { iltSessionsApi, sessionBookingsApi, usersApi } from '../services/api';
import { ILTSession, SessionBooking, User } from '../types';
import { useAuth } from '../context/AuthContext';
import { Modal } from '../components/Modal';
import { Video, Plus, UserCheck, Calendar, Clock, CheckCircle2 } from 'lucide-react';

export const ILTSessionsPage: React.FC = () => {
  const { userId } = useAuth();
  const [sessions, setSessions] = useState<ILTSession[]>([]);
  const [bookings, setBookings] = useState<SessionBooking[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newSession, setNewSession] = useState({ title: '', facilitator: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [sRes, bRes, uRes] = await Promise.all([
        iltSessionsApi.getAll(),
        sessionBookingsApi.getAll(),
        usersApi.getAll(),
      ]);

      setSessions(sRes.data);
      setBookings(bRes.data);
      setUsers(uRes.data);
    } catch (err) {
      console.error('Error loading ILT data', err);
    }
  };

  const handleCreateSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSession.title) return;
    try {
      const res = await iltSessionsApi.create(newSession);
      setSessions([...sessions, res.data]);
      setIsCreateModalOpen(false);
      setNewSession({ title: '', facilitator: '' });
    } catch (err) {
      console.error('Create ILT session error', err);
    }
  };

  const handleBookSession = async (sessionId: number) => {
    if (!userId) return;
    try {
      const res = await sessionBookingsApi.create({
        sessionId,
        employeeId: userId,
        bookingStatus: 'CONFIRMED',
      });
      setBookings([...bookings, res.data]);
    } catch (err) {
      console.error('Book session error', err);
    }
  };

  const isBooked = (sessionId: number) => {
    return bookings.some((b) => b.sessionId === sessionId && b.employeeId === userId);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Instructor-Led Training (ILT)</h1>
          <p className="page-subtitle">Schedule live virtual & classroom workshops with subject matter experts</p>
        </div>
        <button onClick={() => setIsCreateModalOpen(true)} className="btn btn-primary">
          <Plus size={18} /> Schedule Workshop
        </button>
      </div>

      {sessions.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <Video size={48} style={{ margin: '0 auto 1rem', color: 'var(--text-muted)', opacity: 0.5 }} />
          <h3>No Live Workshops Scheduled</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Click "Schedule Workshop" to set up an instructor-led session.
          </p>
        </div>
      ) : (
        <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
          {sessions.map((s) => {
            const booked = isBooked(s.id);
            const totalBookings = bookings.filter((b) => b.sessionId === s.id).length;

            return (
              <div key={s.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span className="badge badge-purple">LIVE WORKSHOP</span>
                    {booked && (
                      <span className="badge badge-emerald">
                        <CheckCircle2 size={12} /> Booked
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                    {s.title}
                  </h3>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    Facilitator: <strong>{s.facilitator || 'Senior Enterprise Architect'}</strong>
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '1.25rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Calendar size={14} /> Aug 15, 2026
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <UserCheck size={14} /> {totalBookings} Registered
                    </span>
                  </div>
                </div>

                {!booked ? (
                  <button onClick={() => handleBookSession(s.id)} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                    <Video size={14} /> Reserve Seat Now
                  </button>
                ) : (
                  <button className="btn btn-secondary btn-sm" disabled style={{ width: '100%', opacity: 0.8 }}>
                    Seat Reserved
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Booking Directory Table */}
      <div className="card">
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
          Session Registration Roster ({bookings.length})
        </h3>
        {bookings.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No registrations recorded yet.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Session Title</th>
                  <th>Employee</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => {
                  const sessionObj = sessions.find((s) => s.id === b.sessionId);
                  const userObj = users.find((u) => u.id === b.employeeId);
                  return (
                    <tr key={b.id}>
                      <td>#{b.id}</td>
                      <td>
                        <strong>{sessionObj ? sessionObj.title : `Session #${b.sessionId}`}</strong>
                      </td>
                      <td>{userObj ? userObj.fullName : `Employee #${b.employeeId}`}</td>
                      <td>
                        <span className="badge badge-emerald">{b.bookingStatus || 'CONFIRMED'}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal: Schedule Session */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Schedule Live ILT Workshop">
        <form onSubmit={handleCreateSession}>
          <div className="form-group">
            <label className="form-label">Workshop Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Advanced System Design & Microservice Resilience"
              value={newSession.title}
              onChange={(e) => setNewSession({ ...newSession, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Facilitator / Instructor</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Dr. Sarah Jenkins (Principal Architect)"
              value={newSession.facilitator}
              onChange={(e) => setNewSession({ ...newSession, facilitator: e.target.value })}
              required
            />
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsCreateModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Schedule Workshop
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
