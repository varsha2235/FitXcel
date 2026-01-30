import requests
import time
import sys

time.sleep(2)
try:
    response = requests.get('http://localhost:5000/health', timeout=5)
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
