import React, { useEffect, useState } from 'react';
import {
  coursesApi,
  courseModulesApi,
  courseSkillsApi,
  enrollmentsApi,
  courseProgressApi,
  skillsApi,
} from '../services/api';
import { Course, CourseModule, Enrollment, Skill } from '../types';
import { useAuth } from '../context/AuthContext';
import { Modal } from '../components/Modal';
import { BookOpen, Plus, Play, CheckCircle, Trash2, Tag, Search, Sparkles } from 'lucide-react';

export const CoursesPage: React.FC = () => {
  const { userId } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [progresses, setProgresses] = useState<any[]>([]);
  const [allSkills, setAllSkills] = useState<Skill[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // Form states
  const [newCourse, setNewCourse] = useState({ title: '', description: '', category: 'Software Development' });
  const [newModule, setNewModule] = useState({ title: '', content: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [cRes, eRes, pRes, sRes] = await Promise.all([
        coursesApi.getAll(),
        enrollmentsApi.getAll(),
        courseProgressApi.getAll(),
        skillsApi.getAll(),
      ]);

      setCourses(cRes.data);
      setEnrollments(eRes.data);
      setProgresses(pRes.data);
      setAllSkills(sRes.data);
    } catch (err) {
      console.error('Failed to load courses', err);
    }
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourse.title) return;
    try {
      const res = await coursesApi.create(newCourse);
      setCourses([...courses, res.data]);
      setIsCreateModalOpen(false);
      setNewCourse({ title: '', description: '', category: 'Software Development' });
    } catch (err) {
      console.error('Create course failed', err);
    }
  };

  const handleAddModule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse || !newModule.title) return;
    try {
      const res = await courseModulesApi.create(newModule);
      const updatedCourse = {
        ...selectedCourse,
        modules: [...(selectedCourse.modules || []), res.data],
      };
      setSelectedCourse(updatedCourse);
      setCourses(courses.map((c) => (c.id === selectedCourse.id ? updatedCourse : c)));
      setNewModule({ title: '', content: '' });
    } catch (err) {
      console.error('Add module failed', err);
    }
  };

  const handleDeleteModule = async (moduleId: number) => {
    try {
      await courseModulesApi.delete(moduleId);
      if (selectedCourse) {
        const updatedCourse = {
          ...selectedCourse,
          modules: (selectedCourse.modules || []).filter((m) => m.id !== moduleId),
        };
        setSelectedCourse(updatedCourse);
        setCourses(courses.map((c) => (c.id === selectedCourse.id ? updatedCourse : c)));
      }
    } catch (err) {
      console.error('Delete module error', err);
    }
  };

  const handleEnroll = async (courseId: number) => {
    if (!userId) return;
    try {
      const res = await enrollmentsApi.create({
        userId: userId,
        courseId: courseId,
        status: 'ENROLLED',
      });

      // Also create initial progress
      await courseProgressApi.create({
        enrollmentId: res.data.id,
        completionPercentage: 10,
      });

      setEnrollments([...enrollments, res.data]);
      loadData();
    } catch (err) {
      console.error('Enrollment error', err);
    }
  };

  const handleUpdateProgress = async (enrollmentId: number, percentage: number) => {
    try {
      const existing = progresses.find((p) => p.enrollmentId === enrollmentId);
      if (existing) {
        await courseProgressApi.update(existing.id, {
          enrollmentId,
          completionPercentage: percentage,
        });
      } else {
        await courseProgressApi.create({
          enrollmentId,
          completionPercentage: percentage,
        });
      }
      loadData();
    } catch (err) {
      console.error('Update progress error', err);
    }
  };

  const isEnrolled = (courseId: number) => {
    return enrollments.some((e) => e.courseId === courseId && e.userId === userId);
  };

  const getEnrollmentForCourse = (courseId: number) => {
    return enrollments.find((e) => e.courseId === courseId && e.userId === userId);
  };

  const getProgressForCourse = (courseId: number) => {
    const e = getEnrollmentForCourse(courseId);
    if (!e) return 0;
    const p = progresses.find((prog) => prog.enrollmentId === e.id);
    return p ? p.completionPercentage : 0;
  };

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'ALL' || c.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const categories = ['ALL', 'Software Development', 'Data Science & AI', 'Leadership & Mgmt', 'Cybersecurity', 'Cloud Architecture'];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Course Catalog & Curriculum</h1>
          <p className="page-subtitle">Explore enterprise training programs, view modules, enroll and track progress</p>
        </div>
        <button onClick={() => setIsCreateModalOpen(true)} className="btn btn-primary">
          <Plus size={18} /> Create New Course
        </button>
      </div>

      {/* Filter Bar */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '260px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-control"
            placeholder="Search by course title or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Cards Grid */}
      {filteredCourses.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <BookOpen size={48} style={{ margin: '0 auto 1rem', color: 'var(--text-muted)', opacity: 0.5 }} />
          <h3>No Courses Found</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Click "Create New Course" above to add the first training program to the platform.
          </p>
        </div>
      ) : (
        <div className="grid-cols-3">
          {filteredCourses.map((c) => {
            const enrolled = isEnrolled(c.id);
            const userEnrollment = getEnrollmentForCourse(c.id);
            const progress = getProgressForCourse(c.id);

            return (
              <div key={c.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span className="badge badge-blue">{c.category || 'General'}</span>
                    {enrolled && <span className="badge badge-emerald"><CheckCircle size={12} /> Enrolled</span>}
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                    {c.title}
                  </h3>

                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.25rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {c.description || 'Comprehensive interactive learning module designed for enterprise skill upgrading.'}
                  </p>

                  {/* Modules count */}
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Sparkles size={14} style={{ color: 'var(--amber)' }} />
                    <span>{c.modules ? c.modules.length : 0} Curriculum Modules</span>
                  </div>

                  {enrolled && (
                    <div style={{ marginBottom: '1.25rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                        <span>Completion Progress</span>
                        <span style={{ fontWeight: 700, color: 'var(--emerald)' }}>{progress}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                      </div>

                      {/* Quick progress slider */}
                      <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Set %:</span>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          step="10"
                          value={progress}
                          onChange={(e) => userEnrollment && handleUpdateProgress(userEnrollment.id, Number(e.target.value))}
                          style={{ flex: 1, accentColor: 'var(--primary)' }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                  <button
                    onClick={() => {
                      setSelectedCourse(c);
                      setIsDetailModalOpen(true);
                    }}
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                  >
                    View Modules ({c.modules?.length || 0})
                  </button>

                  {!enrolled ? (
                    <button onClick={() => handleEnroll(c.id)} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                      <Play size={14} /> Enroll Now
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setSelectedCourse(c);
                        setIsDetailModalOpen(true);
                      }}
                      className="btn btn-secondary btn-sm"
                      style={{ background: 'var(--emerald-light)', color: 'var(--emerald)', borderColor: 'rgba(16, 185, 129, 0.3)' }}
                    >
                      Continue
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal 1: Create Course */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create New Training Course">
        <form onSubmit={handleCreateCourse}>
          <div className="form-group">
            <label className="form-label">Course Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Advanced Spring Boot 3 & Microservices Architecture"
              value={newCourse.title}
              onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              className="form-control"
              value={newCourse.category}
              onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })}
            >
              {categories.filter((cat) => cat !== 'ALL').map((cat) => (
                <option key={cat} value={cat} style={{ background: '#111827' }}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              placeholder="Detailed description of objectives, prerequisites, and target audience..."
              value={newCourse.description}
              onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
            />
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsCreateModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Publish Course
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: View Course Details & Add Modules */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={selectedCourse ? `Course: ${selectedCourse.title}` : 'Course Details'}
      >
        {selectedCourse && (
          <div>
            <div style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
              <span className="badge badge-blue" style={{ marginBottom: '0.5rem' }}>{selectedCourse.category}</span>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{selectedCourse.description}</p>
            </div>

            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
              Curriculum Modules ({selectedCourse.modules?.length || 0})
            </h4>

            {(!selectedCourse.modules || selectedCourse.modules.length === 0) ? (
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: '1.5rem' }}>
                No modules added to this course yet.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {selectedCourse.modules.map((m, idx) => (
                  <div
                    key={m.id || idx}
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
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>
                        Module {idx + 1}: {m.title}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{m.content}</div>
                    </div>
                    {m.id && (
                      <button onClick={() => handleDeleteModule(m.id!)} className="btn btn-danger btn-sm" title="Delete module">
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Add New Module Form */}
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border-color)' }}>
              <h5 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-main)' }}>
                Add New Curriculum Module
              </h5>
              <form onSubmit={handleAddModule}>
                <div className="form-group" style={{ marginBottom: '0.75rem' }}>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Module Title (e.g. Intro to Security Tokens)"
                    value={newModule.title}
                    onChange={(e) => setNewModule({ ...newModule, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group" style={{ marginBottom: '0.75rem' }}>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Module Content / Lesson Link Summary"
                    value={newModule.content}
                    onChange={(e) => setNewModule({ ...newModule, content: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-sm">
                  <Plus size={14} /> Add Module to Course
                </button>
              </form>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
