#!/usr/bin/env python3
import os, json, hashlib, base64, sys, requests, time, uuid, subprocess

A0_ENV = "/root/agent-zero/usr/.env"
API_URL = os.environ.get("AGENT_ZERO_URL", "http://localhost:5000/api_message")
TIMEOUT = int(os.environ.get("AGENT_ZERO_TIMEOUT", "600"))
ASYNC = os.environ.get("AGENT_ZERO_ASYNC", "0") == "1"
OUT_DIR = "/tmp/agent_zero_bridge"

# compute token
runtime_id = ""
login = ""
password = ""
if os.path.exists(A0_ENV):
    with open(A0_ENV) as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith('#') or '=' not in line:
                continue
            k,v = line.split('=',1)
            if k == "A0_PERSISTENT_RUNTIME_ID":
                runtime_id = v
            elif k == "AUTH_LOGIN":
                login = v
            elif k == "AUTH_PASSWORD":
                password = v

if not runtime_id:
    print("ERROR: A0_PERSISTENT_RUNTIME_ID not found in /root/agent-zero/usr/.env", file=sys.stderr)
    sys.exit(1)

raw = f"{runtime_id}:{login}:{password}".encode()
sha = hashlib.sha256(raw).digest()
api_key = base64.urlsafe_b64encode(sha).decode().replace('=', '')[:16]

message = " ".join(sys.argv[1:]).strip()
if not message:
    print("Usage: agent_zero_bridge.py <message>", file=sys.stderr)
    sys.exit(2)

payload = {"message": message}
headers = {"X-API-KEY": api_key}

if ASYNC:
    os.makedirs(OUT_DIR, exist_ok=True)
    job_id = str(uuid.uuid4())
    out_path = os.path.join(OUT_DIR, f"{job_id}.json")
    # fire-and-forget subprocess
    subprocess.Popen([
        sys.executable, "-c",
        "import requests, json;"
        f"resp=requests.post('{API_URL}', json={json.dumps(payload)}, headers={{'X-API-KEY':'{api_key}'}}, timeout={TIMEOUT});"
        f"open('{out_path}','w').write(resp.text)"
    ])
    print(json.dumps({"status":"queued","job_id":job_id,"result_path":out_path}))
    sys.exit(0)

resp = requests.post(API_URL, json=payload, headers=headers, timeout=TIMEOUT)
print(resp.status_code)
try:
    print(resp.text)
except Exception:
    pass
