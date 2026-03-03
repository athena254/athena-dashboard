#!/usr/bin/env python3
"""
Google OAuth Quick Setup
Run this script to get your Google Calendar/Gmail access token.
"""

import json
import webbrowser
import http.server
import socketserver
from urllib.parse import urlparse, parse_qs
import threading
import requests
import os

# Paths
CREDS_FILE = os.path.expanduser("~/.config/google-oauth/client_secret.json")
TOKEN_FILE = os.path.expanduser("~/.config/google-oauth/access_token.json")

# Load credentials
with open(CREDS_FILE) as f:
    creds = json.load(f)["installed"]

CLIENT_ID = creds["client_id"]
CLIENT_SECRET = creds["client_secret"]
AUTH_URI = creds["auth_uri"]
TOKEN_URI = creds["token_uri"]

# Scopes
SCOPES = [
    "https://www.googleapis.com/auth/calendar.readonly",
    "https://www.googleapis.com/auth/gmail.readonly"
]

PORT = 8081
auth_code = None

class CallbackHandler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        global auth_code
        query = urlparse(self.path).query
        params = parse_qs(query)
        
        if "code" in params:
            auth_code = params["code"][0]
            self.send_response(200)
            self.send_header("Content-type", "text/html")
            self.end_headers()
            self.wfile.write(b"<html><body><h1>Success! You can close this window.</h1></body></html>")
        else:
            self.send_response(400)
            self.end_headers()
            self.wfile.write(b"<html><body><h1>Error: No code received</h1></body></html>")
    
    def log_message(self, format, *args):
        pass  # Suppress logging

def start_server():
    with socketserver.TCPServer(("", PORT), CallbackHandler) as httpd:
        httpd.handle_request()

print("=== Google OAuth Setup ===\n")
print("Opening browser for authorization...")

# Build auth URL
auth_url = (
    f"{AUTH_URI}?"
    f"client_id={CLIENT_ID}&"
    f"redirect_uri=http://localhost:{PORT}&"
    f"response_type=code&"
    f"scope={'%20'.join(SCOPES)}&"
    f"access_type=offline&"
    f"prompt=consent"
)

# Open browser
webbrowser.open(auth_url)

# Start callback server
server_thread = threading.Thread(target=start_server)
server_thread.daemon = True
server_thread.start()
server_thread.join(timeout=120)  # Wait up to 2 minutes

if auth_code:
    print("\n✓ Authorization code received!")
    print("Exchanging for tokens...")
    
    # Exchange code for tokens
    token_response = requests.post(TOKEN_URI, data={
        "code": auth_code,
        "client_id": CLIENT_ID,
        "client_secret": CLIENT_SECRET,
        "redirect_uri": f"http://localhost:{PORT}",
        "grant_type": "authorization_code"
    })
    
    tokens = token_response.json()
    
    if "access_token" in tokens:
        # Save tokens
        with open(TOKEN_FILE, "w") as f:
            json.dump(tokens, f, indent=2)
        
        print(f"\n✓ Success! Tokens saved to: {TOKEN_FILE}")
        print(f"\nAccess token expires in: {tokens.get('expires_in', 'unknown')} seconds")
        
        if "refresh_token" in tokens:
            print("✓ Refresh token saved (won't expire!)")
        
        # Test calendar access
        print("\nTesting Calendar API access...")
        test_response = requests.get(
            "https://www.googleapis.com/calendar/v3/users/me/calendarList",
            headers={"Authorization": f"Bearer {tokens['access_token']}"}
        )
        
        if test_response.status_code == 200:
            calendars = test_response.json()
            print(f"✓ Calendar API working! Found {len(calendars.get('items', []))} calendar(s)")
        else:
            print(f"⚠ Calendar API test failed: {test_response.status_code}")
    else:
        print(f"\n✗ Error: {tokens}")
else:
    print("\n✗ Timeout: No authorization code received")
