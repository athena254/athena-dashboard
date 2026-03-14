import os
import json

TAVILY_API_KEY = os.getenv("TAVILY_API_KEY", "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")

def search(query):
    import requests
    url = "https://api.tavily.com/search"
    headers = {"Content-Type": "application/json"}
    data = {"api_key": TAVILY_API_KEY, "query": query, "max_results": 10}
    resp = requests.post(url, json=data, headers=headers)
    return resp.json()

if __name__ == "__main__":
    import sys
    print(json.dumps(search(sys.argv[1] if len(sys.argv) > 1 else "world news"), indent=2))
