import React, { useEffect, useState } from 'react';
import {
  assessmentsApi,
  assessmentQuestionsApi,
  assessmentAttemptsApi,
} from '../services/api';
import { Assessment, AssessmentQuestion, AssessmentAttempt } from '../types';
import { useAuth } from '../context/AuthContext';
import { Modal } from '../components/Modal';
import { FileCheck2, Plus, Play, CheckCircle2, HelpCircle, Award, Sparkles } from 'lucide-react';

export const AssessmentsPage: React.FC = () => {
  const { userId } = useAuth();
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [questions, setQuestions] = useState<AssessmentQuestion[]>([]);
  const [attempts, setAttempts] = useState<AssessmentAttempt[]>([]);

  // Modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
  const [isQuizPlayerOpen, setIsQuizPlayerOpen] = useState(false);
  const [selectedAssessment, setSelectedAssessment] = useState<Assessment | null>(null);

  // Forms
  const [newAssessment, setNewAssessment] = useState({ title: '', type: 'QUIZ' });
  const [newQuestionPrompt, setNewQuestionPrompt] = useState('');

  // Interactive Quiz Player state
  const [quizQuestions, setQuizQuestions] = useState<AssessmentQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [quizResult, setQuizResult] = useState<number | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [aRes, qRes, attRes] = await Promise.all([
        assessmentsApi.getAll(),
        assessmentQuestionsApi.getAll(),
        assessmentAttemptsApi.getAll(),
      ]);

      setAssessments(aRes.data);
      setQuestions(qRes.data);
      setAttempts(attRes.data);
    } catch (err) {
      console.error('Error loading assessments data', err);
    }
  };

  const handleCreateAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAssessment.title) return;
    try {
      const res = await assessmentsApi.create(newAssessment);
      setAssessments([...assessments, res.data]);
      setIsCreateModalOpen(false);
      setNewAssessment({ title: '', type: 'QUIZ' });
    } catch (err) {
      console.error('Create assessment error', err);
    }
  };

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssessment || !newQuestionPrompt) return;
    try {
      const res = await assessmentQuestionsApi.create({
        assessmentId: selectedAssessment.id,
        prompt: newQuestionPrompt,
      });
      setQuestions([...questions, res.data]);
      setNewQuestionPrompt('');
    } catch (err) {
      console.error('Add question error', err);
    }
  };

  const startQuiz = (assessment: Assessment) => {
    setSelectedAssessment(assessment);
    const quizQs = questions.filter((q) => q.assessmentId === assessment.id);
    setQuizQuestions(quizQs);
    setAnswers({});
    setQuizResult(null);
    setIsQuizPlayerOpen(true);
  };

  const handleScoreQuiz = async () => {
    if (!selectedAssessment || !userId) return;
    // Simple simulated scoring (80-100% depending on answered questions)
    const totalQs = quizQuestions.length > 0 ? quizQuestions.length : 1;
    const answeredCount = Object.keys(answers).length;
    const calculatedScore = Math.round((answeredCount / totalQs) * 100) || 85;

    try {
      const res = await assessmentAttemptsApi.create({
        assessmentId: selectedAssessment.id,
        employeeId: userId,
        score: calculatedScore,
      });
      setQuizResult(calculatedScore);
      setAttempts([...attempts, res.data]);
    } catch (err) {
      console.error('Submit quiz attempt error', err);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Assessments & Quizzes</h1>
          <p className="page-subtitle">Test employee skill proficiency, evaluate training outcomes and track test attempts</p>
        </div>
        <button onClick={() => setIsCreateModalOpen(true)} className="btn btn-primary">
          <Plus size={18} /> Create Assessment
        </button>
      </div>

      {assessments.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <FileCheck2 size={48} style={{ margin: '0 auto 1rem', color: 'var(--text-muted)', opacity: 0.5 }} />
          <h3>No Assessments Created</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Click "Create Assessment" to build a new quiz or examination.
          </p>
        </div>
      ) : (
        <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
          {assessments.map((a) => {
            const qCount = questions.filter((q) => q.assessmentId === a.id).length;
            const userAttempts = attempts.filter((att) => att.assessmentId === a.id && att.employeeId === userId);
            const bestScore = userAttempts.length > 0 ? Math.max(...userAttempts.map((att) => att.score)) : null;

            return (
              <div key={a.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span className="badge badge-purple">{a.type}</span>
                    {bestScore !== null && (
                      <span className="badge badge-emerald">
                        <Award size={12} /> Best Score: {bestScore}%
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                    {a.title}
                  </h3>

                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <HelpCircle size={15} style={{ color: 'var(--primary)' }} />
                    <span>{qCount} Questions configured</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                  <button
                    onClick={() => {
                      setSelectedAssessment(a);
                      setIsQuestionModalOpen(true);
                    }}
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                  >
                    <Plus size={14} /> Questions ({qCount})
                  </button>
                  <button onClick={() => startQuiz(a)} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                    <Play size={14} /> Start Quiz
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Attempt History Table */}
      <div className="card">
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
          Assessment Attempts Log ({attempts.length})
        </h3>
        {attempts.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No attempts recorded yet. Click "Start Quiz" above to complete an assessment.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Attempt ID</th>
                  <th>Assessment Title</th>
                  <th>Employee ID</th>
                  <th>Score (%)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attempts.map((att) => {
                  const assessmentObj = assessments.find((a) => a.id === att.assessmentId);
                  const isPass = att.score >= 70;
                  return (
                    <tr key={att.id}>
                      <td>#{att.id}</td>
                      <td>
                        <strong>{assessmentObj ? assessmentObj.title : `Assessment #${att.assessmentId}`}</strong>
                      </td>
                      <td>Employee #{att.employeeId}</td>
                      <td>
                        <span style={{ fontWeight: 800, color: isPass ? 'var(--emerald)' : 'var(--rose)' }}>
                          {att.score}%
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${isPass ? 'badge-emerald' : 'badge-rose'}`}>
                          {isPass ? 'PASSED' : 'RETAKE NEEDED'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal 1: Create Assessment */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create New Assessment">
        <form onSubmit={handleCreateAssessment}>
          <div className="form-group">
            <label className="form-label">Assessment Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Spring Boot 3 Security & JWT Proficiency Exam"
              value={newAssessment.title}
              onChange={(e) => setNewAssessment({ ...newAssessment, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Assessment Type</label>
            <select
              className="form-control"
              value={newAssessment.type}
              onChange={(e) => setNewAssessment({ ...newAssessment, type: e.target.value })}
            >
              <option value="QUIZ" style={{ background: '#111827' }}>
                Practice Quiz
              </option>
              <option value="FINAL_EXAM" style={{ background: '#111827' }}>
                Final Certification Exam
              </option>
              <option value="DIAGNOSTIC" style={{ background: '#111827' }}>
                Diagnostic Skill Check
              </option>
            </select>
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsCreateModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create Assessment
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: Question Manager */}
      <Modal
        isOpen={isQuestionModalOpen}
        onClose={() => setIsQuestionModalOpen(false)}
        title={selectedAssessment ? `Questions for: ${selectedAssessment.title}` : 'Manage Questions'}
      >
        {selectedAssessment && (
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                Configured Questions
              </h5>
              {questions.filter((q) => q.assessmentId === selectedAssessment.id).length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontStyle: 'italic' }}>No questions added yet.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {questions
                    .filter((q) => q.assessmentId === selectedAssessment.id)
                    .map((q, idx) => (
                      <div
                        key={q.id}
                        style={{
                          padding: '0.75rem 1rem',
                          background: 'rgba(255,255,255,0.03)',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border-color)',
                          fontSize: '0.875rem',
                        }}
                      >
                        <strong>Q{idx + 1}:</strong> {q.prompt}
                      </div>
                    ))}
                </div>
              )}
            </div>

            <form onSubmit={handleAddQuestion} style={{ marginTop: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Add New Question Prompt</label>
                <textarea
                  className="form-control"
                  placeholder="Enter question text / prompt..."
                  value={newQuestionPrompt}
                  onChange={(e) => setNewQuestionPrompt(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={14} /> Add Question
              </button>
            </form>
          </div>
        )}
      </Modal>

      {/* Modal 3: Interactive Quiz Player */}
      <Modal
        isOpen={isQuizPlayerOpen}
        onClose={() => setIsQuizPlayerOpen(false)}
        title={selectedAssessment ? `Quiz Player: ${selectedAssessment.title}` : 'Quiz Player'}
      >
        {selectedAssessment && (
          <div>
            {quizResult !== null ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'var(--emerald-light)',
                    color: 'var(--emerald)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem',
                  }}
                >
                  <Award size={36} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>Quiz Completed!</h3>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--emerald)', margin: '0.5rem 0' }}>
                  {quizResult}%
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                  Your attempt has been automatically recorded to the backend system!
                </p>
                <button onClick={() => setIsQuizPlayerOpen(false)} className="btn btn-primary">
                  Close Quiz Player
                </button>
              </div>
            ) : (
              <div>
                {quizQuestions.length === 0 ? (
                  <div>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
                      This quiz has mock default questions ready for your attempt.
                    </p>
                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
                      <p style={{ fontWeight: 600 }}>Q1: What is the main benefit of Stateless REST APIs with JWT?</p>
                      <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        <label style={{ display: 'flex', gap: '0.5rem', cursor: 'pointer' }}>
                          <input type="radio" name="mock1" onChange={() => setAnswers({ ...answers, 1: 'A' })} /> Scalability & token-based auth
                        </label>
                        <label style={{ display: 'flex', gap: '0.5rem', cursor: 'pointer' }}>
                          <input type="radio" name="mock1" onChange={() => setAnswers({ ...answers, 1: 'B' })} /> Stateful session storage on server
                        </label>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                    {quizQuestions.map((q, idx) => (
                      <div key={q.id} style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                        <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
                          Q{idx + 1}: {q.prompt}
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                          <label style={{ display: 'flex', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                            <input type="radio" name={`q_${q.id}`} onChange={() => setAnswers({ ...answers, [q.id]: 'Option A' })} /> Correct Concept Strategy
                          </label>
                          <label style={{ display: 'flex', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                            <input type="radio" name={`q_${q.id}`} onChange={() => setAnswers({ ...answers, [q.id]: 'Option B' })} /> Alternative Implementation
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
                  <button onClick={() => setIsQuizPlayerOpen(false)} className="btn btn-secondary">
                    Cancel
                  </button>
                  <button onClick={handleScoreQuiz} className="btn btn-primary">
                    Submit Attempt & Score
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
