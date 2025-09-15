# React Frontend Plan

## Components Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── StudentForm.js      # Create new students
│   │   ├── CourseForm.js       # Create new courses
│   │   ├── CourseList.js       # List all courses
│   │   ├── StudentList.js      # List all students
│   │   ├── EnrollmentForm.js   # Enroll students in courses
│   │   └── CourseDetails.js    # View course with enrolled students
│   ├── services/
│   │   └── api.js              # API calls to Flask backend
│   ├── App.js                  # Main app component
│   └── App.css                 # Basic styling
```

## Features to Implement
1. **Create Course** - Instructors can create courses
2. **Create Student** - Add students to system
3. **View Courses** - List all available courses
4. **Enroll Students** - Students can enroll in courses
5. **View Enrollments** - See students enrolled in each course

## API Integration
- Base URL: http://localhost:5000/api
- Endpoints: /students, /courses, /enroll, /courses/{id}/students

## UI Design
- Clean, professional interface
- Simple forms with validation
- Responsive design
- Clear navigation between sections
