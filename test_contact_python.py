import requests
import json
import time

time.sleep(2)

url = "http://localhost:5000/api/contact"
data = {
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Test Contact",
    "message": "This is a test message from Python"
}

try:
    print(f"Sending POST request to {url}")
    print(f"Data: {json.dumps(data)}")
    response = requests.post(url, json=data, timeout=5)
    print(f"\n✅ Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except requests.exceptions.ConnectionError as e:
    print(f"\n❌ Connection Error: {e}")
except Exception as e:
    print(f"\n❌ Error: {e}")
