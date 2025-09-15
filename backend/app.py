from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from models import db, Student, Course, enrollments
from datetime import datetime
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Configuration - PostgreSQL Connection
print("🗃️  Database Configuration:")
print("📋 Schema: PostgreSQL-compatible models")
print("💾 Storage: PostgreSQL (Production Ready)")

# PostgreSQL connection with proper defaults
database_url = os.getenv('DATABASE_URL', 'postgresql://postgres:postgres@localhost:5432/course_enrollment')
app.config['SQLALCHEMY_DATABASE_URI'] = database_url
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

print(f"🐘 Connecting to PostgreSQL...")
print(f"📍 URL: {database_url.replace('postgres:postgres', 'postgres:***')}")
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev_secret_key')

# Initialize database
db.init_app(app)

# Create tables when app starts
def create_database():
    """Create the PostgreSQL database if it doesn't exist"""
    try:
        import psycopg2
        from psycopg2 import sql
        
        print("🔌 Attempting to connect to PostgreSQL server...")
        
        # Connect to PostgreSQL server (default database)
        conn = psycopg2.connect(
            host='127.0.0.1',
            user='postgres',
            password='Sriharshini',
            port=5432,
            database='postgres'  # Connect to default postgres database first
        )
        conn.autocommit = True
        cursor = conn.cursor()
        
        # Check if our database exists
        cursor.execute("SELECT 1 FROM pg_catalog.pg_database WHERE datname = 'course_enrollment'")
        exists = cursor.fetchone()
        
        if not exists:
            cursor.execute(sql.SQL("CREATE DATABASE {}").format(sql.Identifier('course_enrollment')))
            print("🎉 Created database 'course_enrollment'")
        else:
            print("✅ Database 'course_enrollment' already exists")
            
        cursor.close()
        conn.close()
        return True
        
    except psycopg2.OperationalError as e:
        if "Connection refused" in str(e):
            print("❌ PostgreSQL server is not running!")
            print("🔧 Please start PostgreSQL service:")
            print("   - Windows: Start 'postgresql' service in Services")
            print("   - Or run: net start postgresql-16")
        else:
            print(f"❌ PostgreSQL connection error: {e}")
        return False
    except Exception as e:
        print(f"❌ Failed to create PostgreSQL database: {e}")
        return False

def create_tables():
    db.create_all()

# Student Routes
@app.route('/api/students', methods=['GET'])
def get_students():
    students = Student.query.all()
    return jsonify([student.to_dict() for student in students])

@app.route('/api/students', methods=['POST'])
def create_student():
    data = request.get_json()
    print(f"DEBUG: Received data: {data}")
    
    if not data or not data.get('name') or not data.get('email'):
        return jsonify({'error': 'Name and email are required'}), 400
    
    # Check if email already exists
    existing_student = Student.query.filter_by(email=data['email']).first()
    if existing_student:
        return jsonify({'error': 'Email already exists'}), 400
    
    student = Student(
        name=data['name'],
        email=data['email']
    )
    
    try:
        db.session.add(student)
        db.session.commit()
        return jsonify(student.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to create student'}), 500

@app.route('/api/students/<int:student_id>', methods=['GET'])
def get_student(student_id):
    student = Student.query.get_or_404(student_id)
    return jsonify(student.to_dict())

# Course Routes
@app.route('/api/courses', methods=['GET'])
def get_courses():
    courses = Course.query.all()
    return jsonify([course.to_dict() for course in courses])

@app.route('/api/courses', methods=['POST'])
def create_course():
    data = request.get_json()
    print(f"DEBUG: Course data received: {data}")
    
    if not data or not data.get('name') or not data.get('description'):
        return jsonify({'error': 'Course name and description are required'}), 400
    
    course = Course(
        title=data['name'],  # UI sends 'name', backend uses 'title'
        description=data.get('description', ''),
        instructor_name=data.get('instructor', 'TBD'),  # Default instructor
        max_capacity=data.get('credits', 30)  # Using credits as capacity for now
    )
    
    try:
        db.session.add(course)
        db.session.commit()
        return jsonify(course.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to create course'}), 500

@app.route('/api/courses/<int:course_id>', methods=['GET'])
def get_course(course_id):
    course = Course.query.get_or_404(course_id)
    return jsonify(course.to_dict())

@app.route('/api/courses/<int:course_id>/students', methods=['GET'])
def get_course_students(course_id):
    course = Course.query.get_or_404(course_id)
    return jsonify(course.get_enrolled_students())

# Enrollment Routes
@app.route('/api/enrollments', methods=['GET'])
def get_enrollments():
    """Get all enrollments"""
    try:
        enrollments_list = []
        # Get all enrollment relationships
        enrollment_query = db.session.query(enrollments).all()
        for enrollment in enrollment_query:
            enrollments_list.append({
                'student_id': enrollment.student_id,
                'course_id': enrollment.course_id
            })
        return jsonify(enrollments_list)
    except Exception as e:
        print(f"Error fetching enrollments: {e}")
        return jsonify([])

@app.route('/api/enroll', methods=['POST'])
def enroll_student():
    data = request.get_json()
    
    if not data or not data.get('student_id') or not data.get('course_id'):
        return jsonify({'error': 'Student ID and Course ID are required'}), 400
    
    student = Student.query.get_or_404(data['student_id'])
    course = Course.query.get_or_404(data['course_id'])
    
    # Check if student is already enrolled
    if course in student.enrolled_courses:
        return jsonify({'error': 'Student is already enrolled in this course'}), 400
    
    # Check course capacity
    if len(course.enrolled_students) >= course.max_capacity:
        return jsonify({'error': 'Course is full'}), 400
    
    try:
        student.enrolled_courses.append(course)
        db.session.commit()
        return jsonify({'message': 'Student enrolled successfully'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to enroll student'}), 500

@app.route('/api/unenroll', methods=['POST'])
def unenroll_student():
    data = request.get_json()
    
    if not data or not data.get('student_id') or not data.get('course_id'):
        return jsonify({'error': 'Student ID and Course ID are required'}), 400
    
    student = Student.query.get_or_404(data['student_id'])
    course = Course.query.get_or_404(data['course_id'])
    
    if course not in student.enrolled_courses:
        return jsonify({'error': 'Student is not enrolled in this course'}), 400
    
    try:
        student.enrolled_courses.remove(course)
        db.session.commit()
        return jsonify({'message': 'Student unenrolled successfully'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to unenroll student'}), 500

# Health check endpoint
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'message': 'Course Enrollment API is running'})

# Error handlers
# Serve the frontend HTML
@app.route('/')
def serve_frontend():
    frontend_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'frontend')
    response = send_from_directory(frontend_path, 'index.html')
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

@app.route('/test')
def serve_test():
    frontend_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'frontend')
    return send_from_directory(frontend_path, 'test.html')

@app.route('/frontend/<path:filename>')
def serve_static(filename):
    frontend_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'frontend')
    return send_from_directory(frontend_path, filename)

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Resource not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    db.session.rollback()
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    print("🚀 Starting Course Enrollment System...")
    
    # Create PostgreSQL database
    if create_database():
        print("✅ Database setup complete")
    else:
        print("❌ Database setup failed - please start PostgreSQL service")
        print("\n🔧 To start PostgreSQL:")
        print("1. Open Services (services.msc)")
        print("2. Find 'postgresql' service and start it")
        print("3. Or run this command as Administrator:")
        print("   net start postgresql-16")
        exit(1)
    
    # Initialize Flask app with database
    with app.app_context():
        try:
            db.create_all()
            print("🐘 PostgreSQL connected successfully!")
            print("📊 Tables created in PostgreSQL")
            create_tables()
        except Exception as e:
            print(f"❌ Failed to initialize database: {e}")
            print("🔧 Check PostgreSQL service and credentials")
            exit(1)
    
    print("\n🎉 SUCCESS! System ready for interview!")
    print("🌐 Frontend: http://127.0.0.1:5000")
    print("📡 API: http://127.0.0.1:5000/api/")
    print("🐘 Database: PostgreSQL")
    app.run(debug=True, host='0.0.0.0', port=5000)
