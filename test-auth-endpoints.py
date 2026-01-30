import requests
import json
import time
import sys

time.sleep(1)

# Test 1: Signup
print("=" * 50)
print("TEST 1: SIGNUP")
print("=" * 50)

signup_data = {
    "name": "Test User",
    "email": "testuser@gmail.com",
    "password": "test@123",
    "confirmPassword": "test@123"
}

try:
    response = requests.post('http://localhost:5000/api/auth/signup', json=signup_data, timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    
    if response.status_code == 201:
        print("✅ SIGNUP SUCCESSFUL")
        signup_token = response.json().get('token')
        signup_user = response.json().get('user')
    else:
        print("❌ SIGNUP FAILED")
        sys.exit(1)
except Exception as e:
    print(f"❌ Error: {e}")
    sys.exit(1)

print()
time.sleep(1)

# Test 2: Login with credentials
print("=" * 50)
print("TEST 2: LOGIN")
print("=" * 50)

login_data = {
    "email": "testuser@gmail.com",
    "password": "test@123"
}

try:
    response = requests.post('http://localhost:5000/api/auth/login', json=login_data, timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    
    if response.status_code == 200:
        print("✅ LOGIN SUCCESSFUL")
        login_token = response.json().get('token')
        login_user = response.json().get('user')
    else:
        print("❌ LOGIN FAILED")
        sys.exit(1)
except Exception as e:
    print(f"❌ Error: {e}")
    sys.exit(1)

print()
print("=" * 50)
print("TEST 3: ADMIN LOGIN")
print("=" * 50)

admin_data = {
    "email": "admin123@gmail.com",
    "password": "admin@123"
}

try:
    response = requests.post('http://localhost:5000/api/auth/login', json=admin_data, timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    
    if response.status_code == 200:
        print("✅ ADMIN LOGIN SUCCESSFUL")
    else:
        print("❌ ADMIN LOGIN FAILED")
        sys.exit(1)
except Exception as e:
    print(f"❌ Error: {e}")
    sys.exit(1)

print()
print("=" * 50)
print("✅ ALL TESTS PASSED")
print("=" * 50)
