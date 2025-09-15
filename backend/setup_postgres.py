#!/usr/bin/env python3
"""
PostgreSQL setup script for Course Enrollment system
"""
import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT
import sys

def create_database():
    """Create the course_enrollment database"""
    # Connection parameters to try
    connection_params = [
        {'host': 'localhost', 'user': 'postgres', 'password': ''},
        {'host': 'localhost', 'user': 'postgres', 'password': 'postgres'},
        {'host': 'localhost', 'user': 'postgres', 'password': 'password'},
        {'host': 'localhost', 'user': 'postgres', 'password': 'admin'},
    ]
    
    for params in connection_params:
        try:
            print(f"Trying to connect with user: {params['user']}, password: {'***' if params['password'] else '(empty)'}")
            
            # Connect to PostgreSQL server (not to a specific database)
            conn = psycopg2.connect(
                host=params['host'],
                user=params['user'],
                password=params['password'],
                database='postgres'  # Connect to default postgres database
            )
            conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
            
            cursor = conn.cursor()
            
            # Check if database exists
            cursor.execute("SELECT 1 FROM pg_catalog.pg_database WHERE datname = 'course_enrollment'")
            exists = cursor.fetchone()
            
            if exists:
                print("Database 'course_enrollment' already exists!")
            else:
                # Create the database
                cursor.execute("CREATE DATABASE course_enrollment")
                print("Database 'course_enrollment' created successfully!")
            
            cursor.close()
            conn.close()
            
            # Test connection to the new database
            test_conn = psycopg2.connect(
                host=params['host'],
                user=params['user'],
                password=params['password'],
                database='course_enrollment'
            )
            test_conn.close()
            
            print(f"✅ PostgreSQL setup successful!")
            print(f"Connection string: postgresql://{params['user']}:{params['password']}@{params['host']}:5432/course_enrollment")
            return params
            
        except psycopg2.Error as e:
            print(f"❌ Connection failed: {e}")
            continue
        except Exception as e:
            print(f"❌ Unexpected error: {e}")
            continue
    
    print("❌ Could not connect to PostgreSQL with any of the attempted credentials.")
    print("Please ensure PostgreSQL is running and check your credentials.")
    return None

if __name__ == "__main__":
    result = create_database()
    if result:
        print("\n🎉 PostgreSQL is ready for the Course Enrollment application!")
    else:
        print("\n💡 You may need to:")
        print("1. Start PostgreSQL service")
        print("2. Check your PostgreSQL credentials")
        print("3. Or use SQLite as fallback (already configured)")
        sys.exit(1)
