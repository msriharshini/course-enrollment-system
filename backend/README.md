# Course Enrollment Backend

A Flask-based REST API for managing course enrollment system.

## Features

- Student management (create, view)
- Course management (create, view)
- Enrollment management (enroll/unenroll students)
- View students enrolled in specific courses
- SQLAlchemy ORM with PostgreSQL support
- CORS enabled for frontend integration

## API Endpoints

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Create a new student
- `GET /api/students/{id}` - Get specific student

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create a new course
- `GET /api/courses/{id}` - Get specific course
- `GET /api/courses/{id}/students` - Get students enrolled in a course

### Enrollment
- `POST /api/enroll` - Enroll a student in a course
- `POST /api/unenroll` - Unenroll a student from a course

### Health Check
- `GET /api/health` - API health status

## Setup

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Install and start PostgreSQL service

3. Configure environment variables in `.env`:
   ```
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/course_enrollment
   SECRET_KEY=your_secret_key_here
   ```

4. Create PostgreSQL database:
   ```bash
   python setup_postgres.py
   ```

5. Initialize database:
   ```bash
   python init_db.py
   ```

6. Run the application:
   ```bash
   python app.py
   ```

The API will be available at `http://localhost:5000`

## Database Schema

- **Students**: id, name, email, created_at
- **Courses**: id, title, description, instructor_name, max_capacity, created_at
- **Enrollments**: student_id, course_id, enrollment_date (many-to-many relationship)
