import psycopg2

# Test PostgreSQL connection with different passwords
passwords = ["Sriharshini", "postgres", "admin", "password", "123456"]

for password in passwords:
    try:
        conn = psycopg2.connect(
            host="localhost",
            port="5432", 
            database="postgres",
            user="postgres",
            password=password
        )
        print(f"✅ SUCCESS! Password '{password}' works!")
        conn.close()
        break
    except Exception as e:
        print(f"❌ Password '{password}' failed: {str(e)}")
        
print("Testing complete!")
