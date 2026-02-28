import requests
import json

url = "http://localhost:8001/api/chat"
headers = {"Content-Type": "application/json"}
data = {
    "message": "Xin chào, bạn có thể giúp gì cho tôi?",
    "history_id": "test_session_1"
}

try:
    print(f"Sending request to {url}...")
    response = requests.post(url, headers=headers, json=data)
    
    if response.status_code == 200:
        print("Success!")
        print(json.dumps(response.json(), indent=2, ensure_ascii=False))
    else:
        print(f"Error: {response.status_code}")
        print(response.text)
except Exception as e:
    print(f"Failed to connect: {e}")
