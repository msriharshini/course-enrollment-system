import React, { useState, useEffect } from 'react';
import './App.css';
import ApiService from './ApiService';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [message, setMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form states
  const [studentForm, setStudentForm] = useState({ name: '', email: '' });
  const [courseForm, setCourseForm] = useState({ name: '', description: '', credits: '' });
  const [enrollmentForm, setEnrollmentForm] = useState({ student_id: '', course_id: '' });

  useEffect(() => {
    checkConnection();
    if (currentView === 'dashboard') {
      loadAllData();
    }
  }, [currentView]);

  const checkConnection = async () => {
    try {
      setLoading(true);
      await fetch('http://127.0.0.1:5000/students');
      setIsConnected(true);
    } catch (error) {
      setIsConnected(false);
    } finally {
      setLoading(false);
    }
  };

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [studentsData, coursesData, enrollmentsData] = await Promise.all([
        ApiService.getStudents(),
        ApiService.getCourses(),
        ApiService.getEnrollments()
      ]);
      setStudents(studentsData);
      setCourses(coursesData);
      setEnrollments(enrollmentsData);
    } catch (error) {
      setMessage('Error loading data');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (msg, type = 'success') => {
    setMessage({ text: msg, type });
    setTimeout(() => setMessage(''), 4000);
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!studentForm.name || !studentForm.email) {
      showMessage('Please fill in all fields', 'error');
      return;
    }

    setLoading(true);
    try {
      await ApiService.addStudent(studentForm);
      setStudentForm({ name: '', email: '' });
      showMessage('Student added successfully!');
      if (currentView === 'dashboard') loadAllData();
    } catch (error) {
      showMessage('Error adding student', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    if (!courseForm.name || !courseForm.description || !courseForm.credits) {
      showMessage('Please fill in all fields', 'error');
      return;
    }

    setLoading(true);
    try {
      await ApiService.addCourse(courseForm);
      setCourseForm({ name: '', description: '', credits: '' });
      showMessage('Course added successfully!');
      if (currentView === 'dashboard') loadAllData();
    } catch (error) {
      showMessage('Error adding course', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEnrollStudent = async (e) => {
    e.preventDefault();
    if (!enrollmentForm.student_id || !enrollmentForm.course_id) {
      showMessage('Please select both student and course', 'error');
      return;
    }

    setLoading(true);
    try {
      await ApiService.enrollStudent(enrollmentForm);
      setEnrollmentForm({ student_id: '', course_id: '' });
      showMessage('Student enrolled successfully!');
      if (currentView === 'dashboard') loadAllData();
    } catch (error) {
      showMessage('Error enrolling student', 'error');
    } finally {
      setLoading(false);
    }
  };

  const renderSidebar = () => (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">🎓</div>
          <div>
            <div className="logo-text">EduFlow</div>
            <div className="sidebar-subtitle">Course Management</div>
          </div>
        </div>
      </div>
      
      <div className="nav-menu">
        <div 
          className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentView('dashboard')}
        >
          <span className="nav-icon">📊</span>
          <span className="nav-text">Dashboard</span>
          <span className="nav-badge">{students.length}</span>
        </div>
        
        <div 
          className={`nav-item ${currentView === 'students' ? 'active' : ''}`}
          onClick={() => setCurrentView('students')}
        >
          <span className="nav-icon">👥</span>
          <span className="nav-text">Students</span>
        </div>
        
        <div 
          className={`nav-item ${currentView === 'courses' ? 'active' : ''}`}
          onClick={() => setCurrentView('courses')}
        >
          <span className="nav-icon">📚</span>
          <span className="nav-text">Courses</span>
        </div>
        
        <div 
          className={`nav-item ${currentView === 'enrollment' ? 'active' : ''}`}
          onClick={() => setCurrentView('enrollment')}
        >
          <span className="nav-icon">🎯</span>
          <span className="nav-text">Enrollment</span>
        </div>
      </div>
    </div>
  );

  const renderHeader = () => (
    <div className="header">
      <div className="header-content">
        <div className="header-left">
          <h1>
            {currentView === 'dashboard' && 'Dashboard Overview'}
            {currentView === 'students' && 'Student Management'}
            {currentView === 'courses' && 'Course Management'}
            {currentView === 'enrollment' && 'Student Enrollment'}
          </h1>
          <p>
            {currentView === 'dashboard' && 'Complete overview of your course enrollment system'}
            {currentView === 'students' && 'Manage student registrations and profiles'}
            {currentView === 'courses' && 'Create and manage course offerings'}
            {currentView === 'enrollment' && 'Enroll students in courses'}
          </p>
        </div>
        <div className="header-nav">
          <div className={`status-indicator ${isConnected ? 'status-connected' : 'status-disconnected'}`}>
            <div className="status-dot"></div>
            {isConnected ? 'Connected' : 'Disconnected'}
          </div>
          <button className="header-btn" onClick={loadAllData}>
            🔄 Refresh
          </button>
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="content-container fade-in">
      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{students.length}</div>
          <div className="stat-label">Total Students</div>
          <div className="stat-icon">👥</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{courses.length}</div>
          <div className="stat-label">Active Courses</div>
          <div className="stat-icon">📚</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{enrollments.length}</div>
          <div className="stat-label">Enrollments</div>
          <div className="stat-icon">🎯</div>
        </div>
      </div>

      {/* Recent Students */}
      {students.length > 0 && (
        <div className="section slide-up">
          <h2>
            <div className="section-icon">👥</div>
            Recent Students
          </h2>
          <div className="modern-list">
            <div className="list-header">Latest Registrations</div>
            {students.slice(-5).reverse().map((student, index) => (
              <div key={student.id} className="list-item">
                <div className="list-item-content">
                  <div className="list-avatar">
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="list-details">
                    <div className="list-name">{student.name}</div>
                    <div className="list-email">{student.email}</div>
                  </div>
                </div>
                <div className="list-badge">Active</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderStudentForm = () => (
    <div className="content-container fade-in">
      <div className="section">
        <h2>
          <div className="section-icon">👥</div>
          Add New Student
        </h2>
        <form onSubmit={handleAddStudent} className="form-container">
          <div className="form-grid">
            <div className="form-group">
              <label>Student Name</label>
              <input
                type="text"
                value={studentForm.name}
                onChange={(e) => setStudentForm({...studentForm, name: e.target.value})}
                placeholder="Enter full name"
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={studentForm.email}
                onChange={(e) => setStudentForm({...studentForm, email: e.target.value})}
                placeholder="Enter email address"
              />
            </div>
            <div className="form-group full-width">
              <button type="submit" className="button" disabled={loading}>
                {loading ? 'Adding Student...' : '✨ Add Student'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Students List */}
      {students.length > 0 && (
        <div className="section slide-up">
          <h2>
            <div className="section-icon">📋</div>
            All Students ({students.length})
          </h2>
          <div className="modern-list">
            <div className="list-header">Student Directory</div>
            {students.map((student) => (
              <div key={student.id} className="list-item">
                <div className="list-item-content">
                  <div className="list-avatar">
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="list-details">
                    <div className="list-name">{student.name}</div>
                    <div className="list-email">{student.email}</div>
                  </div>
                </div>
                <div className="list-badge">ID: {student.id}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderCourseForm = () => (
    <div className="content-container fade-in">
      <div className="section">
        <h2>
          <div className="section-icon">📚</div>
          Create New Course
        </h2>
        <form onSubmit={handleAddCourse} className="form-container">
          <div className="form-grid">
            <div className="form-group">
              <label>Course Name</label>
              <input
                type="text"
                value={courseForm.name}
                onChange={(e) => setCourseForm({...courseForm, name: e.target.value})}
                placeholder="Enter course name"
              />
            </div>
            <div className="form-group">
              <label>Credits</label>
              <input
                type="number"
                value={courseForm.credits}
                onChange={(e) => setCourseForm({...courseForm, credits: e.target.value})}
                placeholder="Credit hours"
                min="1"
                max="6"
              />
            </div>
            <div className="form-group full-width">
              <label>Course Description</label>
              <textarea
                value={courseForm.description}
                onChange={(e) => setCourseForm({...courseForm, description: e.target.value})}
                placeholder="Enter detailed course description"
                rows="4"
              />
            </div>
            <div className="form-group full-width">
              <button type="submit" className="button secondary" disabled={loading}>
                {loading ? 'Creating Course...' : '🚀 Create Course'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Courses List */}
      {courses.length > 0 && (
        <div className="section slide-up">
          <h2>
            <div className="section-icon">📖</div>
            Course Catalog ({courses.length})
          </h2>
          <div className="stats-grid">
            {courses.map((course) => (
              <div key={course.id} className="stat-card">
                <div className="stat-icon">📚</div>
                <div style={{marginTop: '16px'}}>
                  <div className="list-name" style={{fontSize: '18px', marginBottom: '8px'}}>
                    {course.name}
                  </div>
                  <div className="list-email" style={{marginBottom: '12px'}}>
                    {course.description}
                  </div>
                  <div className="list-badge">
                    {course.credits} Credits
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderEnrollmentForm = () => (
    <div className="content-container fade-in">
      <div className="section enrollment-section">
        <h2>
          <div className="section-icon">🎯</div>
          Enroll Student in Course
        </h2>
        <form onSubmit={handleEnrollStudent} className="form-container">
          <div className="enrollment-form">
            <div className="form-group">
              <label>Select Student</label>
              <div className="select-wrapper">
                <select
                  value={enrollmentForm.student_id}
                  onChange={(e) => setEnrollmentForm({...enrollmentForm, student_id: e.target.value})}
                >
                  <option value="">Choose student...</option>
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.name} ({student.email})
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="form-group">
              <label>Select Course</label>
              <div className="select-wrapper">
                <select
                  value={enrollmentForm.course_id}
                  onChange={(e) => setEnrollmentForm({...enrollmentForm, course_id: e.target.value})}
                >
                  <option value="">Choose course...</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.name} ({course.credits} credits)
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="form-group">
              <button type="submit" className="button" disabled={loading}>
                {loading ? 'Enrolling...' : '✅ Enroll'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Enrollments List */}
      {enrollments.length > 0 && (
        <div className="section slide-up">
          <h2>
            <div className="section-icon">📊</div>
            Current Enrollments ({enrollments.length})
          </h2>
          <div className="modern-list">
            <div className="list-header">Active Enrollments</div>
            {enrollments.map((enrollment) => {
              const student = students.find(s => s.id === enrollment.student_id);
              const course = courses.find(c => c.id === enrollment.course_id);
              return (
                <div key={enrollment.id} className="list-item">
                  <div className="list-item-content">
                    <div className="list-avatar">
                      {student?.name?.charAt(0).toUpperCase() || '?'}
                    </div>
                    <div className="list-details">
                      <div className="list-name">{student?.name || 'Unknown Student'}</div>
                      <div className="list-email">{course?.name || 'Unknown Course'}</div>
                    </div>
                  </div>
                  <div className="list-badge">Enrolled</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="app">
      {renderSidebar()}
      <div className="main-content">
        {renderHeader()}
        
        {/* Message Display */}
        {message && (
          <div className={`message ${message.type || 'success'}`}>
            <span>{message.type === 'error' ? '❌' : '✅'}</span>
            {message.text || message}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="loading">
            Loading data...
          </div>
        )}

        {/* Content Rendering */}
        {currentView === 'dashboard' && renderDashboard()}
        {currentView === 'students' && renderStudentForm()}
        {currentView === 'courses' && renderCourseForm()}
        {currentView === 'enrollment' && renderEnrollmentForm()}
      </div>
    </div>
  );
}

export default App;
