from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

# Association table for many-to-many relationship between students and courses
enrollments = db.Table('enrollments',
    db.Column('student_id', db.Integer, db.ForeignKey('student.id'), primary_key=True),
    db.Column('course_id', db.Integer, db.ForeignKey('course.id'), primary_key=True),
    db.Column('enrollment_date', db.DateTime, default=datetime.utcnow)
)

class Student(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Many-to-many relationship with courses
    enrolled_courses = db.relationship('Course', secondary=enrollments, lazy='subquery',
                                     backref=db.backref('enrolled_students', lazy=True))
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'created_at': self.created_at.isoformat(),
            'enrolled_courses': [course.to_dict() for course in self.enrolled_courses]
        }

class Course(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    instructor_name = db.Column(db.String(100), nullable=False)
    max_capacity = db.Column(db.Integer, default=30)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.title,  # Frontend expects 'name'
            'title': self.title,  # Keep original for compatibility
            'description': self.description,
            'instructor_name': self.instructor_name,
            'credits': self.max_capacity,  # Frontend expects 'credits'
            'max_capacity': self.max_capacity,  # Keep original
            'created_at': self.created_at.isoformat(),
            'enrolled_count': len(self.enrolled_students)
        }
    
    def get_enrolled_students(self):
        return [student.to_dict() for student in self.enrolled_students]
