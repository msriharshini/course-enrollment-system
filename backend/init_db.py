#!/usr/bin/env python3
"""
Script to initialize the database with sample data for testing
"""
from app import app, db
from models import Student, Course

def init_db():
    """Initialize database with sample data"""
    with app.app_context():
        # Create all tables
        db.create_all()
        
        # Check if data already exists
        if Student.query.first() or Course.query.first():
            print("Database already contains data. Skipping initialization.")
            return
        
        # Create sample students
        students = [
            Student(name="John Doe", email="john.doe@email.com"),
            Student(name="Jane Smith", email="jane.smith@email.com"),
            Student(name="Alice Johnson", email="alice.johnson@email.com"),
            Student(name="Bob Wilson", email="bob.wilson@email.com"),
        ]
        
        # Create sample courses
        courses = [
            Course(
                title="Introduction to Python",
                description="Learn the basics of Python programming language",
                instructor_name="Dr. Sarah Connor",
                max_capacity=25
            ),
            Course(
                title="Web Development with React",
                description="Build modern web applications using React framework",
                instructor_name="Prof. Mike Johnson",
                max_capacity=20
            ),
            Course(
                title="Database Design",
                description="Learn how to design efficient database schemas",
                instructor_name="Dr. Emily Davis",
                max_capacity=30
            ),
        ]
        
        # Add to database
        for student in students:
            db.session.add(student)
        
        for course in courses:
            db.session.add(course)
        
        try:
            db.session.commit()
            print("Database initialized successfully with sample data!")
            print(f"Created {len(students)} students and {len(courses)} courses.")
        except Exception as e:
            db.session.rollback()
            print(f"Error initializing database: {e}")

if __name__ == "__main__":
    init_db()
