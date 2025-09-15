# 🎓 Course Enrollment System

A beautiful, full-stack course enrollment system with modern UI and robust backend.

## ✨ Features

- **Beautiful Purple Gradient UI** - Modern, responsive design
- **Student Management** - Add, view, and manage students
- **Course Management** - Create and manage courses
- **Enrollment System** - Enroll students in courses
- **Real-time Dashboard** - Live statistics and overview
- **PostgreSQL Database** - Production-ready data storage
- **RESTful API** - Clean backend architecture

## 🛠️ Technologies

### Frontend
- HTML5, CSS3, JavaScript
- Modern responsive design
- Purple gradient theme
- Interactive animations

### Backend
- Python Flask
- PostgreSQL database
- RESTful API design
- CORS enabled

### Database
- PostgreSQL 17
- Relational data model
- Many-to-many relationships

## 🚀 Installation

### Prerequisites
- Python 3.8+
- PostgreSQL 17
- Git

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/course-enrollment-system.git
cd course-enrollment-system
```

2. **Install Python dependencies**
```bash
cd backend
pip install -r requirements.txt
```

3. **Setup PostgreSQL**
- Install PostgreSQL 17
- Create database: `course_enrollment`
- Update connection string in `.env`

4. **Environment Variables**
Create `.env` file in backend folder:
```
DATABASE_URL=postgresql://username:password@localhost:5432/course_enrollment
SECRET_KEY=your_secret_key
```

5. **Run the application**
```bash
cd backend
python app.py
```

6. **Access the application**
Open: http://127.0.0.1:5000

## 📊 Database Schema

### Students Table
- id (Primary Key)
- name (String)
- email (String, Unique)
- created_at (DateTime)

### Courses Table
- id (Primary Key)
- title (String)
- description (Text)
- instructor_name (String)
- max_capacity (Integer)
- created_at (DateTime)

### Enrollments Table
- student_id (Foreign Key)
- course_id (Foreign Key)
- enrollment_date (DateTime)

## 🎨 UI Features

- **Responsive Design** - Works on all devices
- **Purple Gradient Theme** - Professional appearance
- **Interactive Elements** - Smooth animations
- **Real-time Updates** - Live data refresh
- **Modern Cards** - Beautiful data presentation
- **Loading States** - Professional UX

## 🔧 API Endpoints

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Create new student
- `GET /api/students/{id}` - Get student by ID

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create new course
- `GET /api/courses/{id}` - Get course by ID

### Enrollments
- `GET /api/enrollments` - Get all enrollments
- `POST /api/enroll` - Enroll student in course

## 🎯 Project Structure

```
course-enrollment-system/
├── backend/
│   ├── app.py              # Flask application
│   ├── models.py           # Database models
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Environment variables
├── frontend/
│   └── index.html         # Beautiful UI
└── README.md              # This file
```

## 🌟 Screenshots

![Dashboard](screenshots/dashboard.png)
![Students](screenshots/students.png)
![Courses](screenshots/courses.png)
![Enrollment](screenshots/enrollment.png)

## 🚀 Deployment

### Frontend (Netlify/Vercel)
- Deploy the `frontend` folder
- Configure build settings

### Backend (Railway/Render/Heroku)
- Deploy the `backend` folder
- Add PostgreSQL database
- Set environment variables

## 👨‍💻 Development

### Local Development
1. Start PostgreSQL service
2. Run Flask backend: `python app.py`
3. Access UI: http://127.0.0.1:5000

### Database Management
- Use pgAdmin for database administration
- Access at: http://localhost:pgadmin_port

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🎉 Acknowledgments

- Built with modern web technologies
- Inspired by professional learning platforms
- Designed for scalability and maintainability

---

⭐ **Star this repository if you found it helpful!**
