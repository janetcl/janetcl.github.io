"""The cloud endpoint's rules, with OpenAI faked. pip install fastapi httpx modal, then: python test/cloud_test.py"""
import json, pathlib, sys
from fastapi.testclient import TestClient

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "cloud"))
from live_modal import make_web

spec, sent = json.loads((ROOT / "live-session.json").read_text()), []


async def post(url, headers, body):
    sent.append((url, headers, body))
    return 200, '{"value": "ek_1"}'


web = TestClient(make_web(spec, "sk-secret", "4821", post, per_hour=6))
ok = {"origin": "https://janetlee.me", "x-coach-pin": "4821"}
assert web.get("/api/config", headers=ok).json()["live"] is True
assert web.get("/api/config", headers=ok).headers["access-control-allow-origin"] == "https://janetlee.me"
assert "access-control-allow-origin" not in web.get("/api/config", headers={"origin": "https://evil.com"}).headers
assert web.options("/api/session", headers={"origin": "https://janetlee.me", "access-control-request-method": "POST", "access-control-request-headers": "content-type,x-coach-pin"}).status_code == 200
assert web.post("/api/session", headers={**ok, "origin": "https://evil.com"}).status_code == 403
assert web.post("/api/session", headers={**ok, "x-coach-pin": "1"}).status_code == 401
assert web.post("/api/session", headers={**ok, "x-coach-pin": "é".encode()}).status_code == 401
assert web.post("/api/session", headers=ok, content="[1]").status_code == 400
r = web.post("/api/session", headers=ok, json={"model": "most-expensive", "voice": "cedar"})
assert r.json() == {"key": "ek_1", "model": spec["models"][0]} and "sk-secret" not in r.text
s = sent[-1][2]["session"]
assert s["model"] == spec["models"][0] and s["audio"]["output"]["voice"] == "cedar" and isinstance(s["instructions"], str)
assert [web.post("/api/session", headers=ok, json={}).status_code for _ in range(3)] == [200, 200, 429]
print("cloud endpoint ok")
