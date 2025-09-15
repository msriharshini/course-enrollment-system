// API Service for Course Enrollment Application
const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  // Students API
  static async getStudents() {
    const response = await fetch(`${API_BASE_URL}/students`);
    if (!response.ok) throw new Error('Failed to fetch students');
    return await response.json();
  }

  static async createStudent(studentData) {
    const response = await fetch(`${API_BASE_URL}/students`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(studentData),
    });
    if (!response.ok) throw new Error('Failed to create student');
    return await response.json();
  }

  static async getStudent(id) {
    const response = await fetch(`${API_BASE_URL}/students/${id}`);
    if (!response.ok) throw new Error('Failed to fetch student');
    return await response.json();
  }

  // Courses API
  static async getCourses() {
    const response = await fetch(`${API_BASE_URL}/courses`);
    if (!response.ok) throw new Error('Failed to fetch courses');
    return await response.json();
  }

  static async createCourse(courseData) {
    const response = await fetch(`${API_BASE_URL}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(courseData),
    });
    if (!response.ok) throw new Error('Failed to create course');
    return await response.json();
  }

  static async getCourse(id) {
    const response = await fetch(`${API_BASE_URL}/courses/${id}`);
    if (!response.ok) throw new Error('Failed to fetch course');
    return await response.json();
  }

  static async getCourseStudents(courseId) {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}/students`);
    if (!response.ok) throw new Error('Failed to fetch course students');
    return await response.json();
  }

  // Enrollment API
  static async enrollStudent(studentId, courseId) {
    const response = await fetch(`${API_BASE_URL}/enroll`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        student_id: studentId,
        course_id: courseId,
      }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to enroll student');
    }
    return await response.json();
  }

  static async unenrollStudent(studentId, courseId) {
    const response = await fetch(`${API_BASE_URL}/unenroll`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        student_id: studentId,
        course_id: courseId,
      }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to unenroll student');
    }
    return await response.json();
  }

  // Health check
  static async healthCheck() {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      return response.ok;
    } catch {
      return false;
    }
  }
}

export default ApiService;
