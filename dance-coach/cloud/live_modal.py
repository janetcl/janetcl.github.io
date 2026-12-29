"""The one server the live coach needs, for janetlee.me/dance-coach.

Trades the OpenAI key for a key that lasts a minute, so the page can talk to
OpenAI directly and the real key never leaves here. Same rules as server.mjs;
both read live-session.json.

Needs a Modal secret named ``eight-count`` holding OPENAI_API_KEY and COACH_PIN.
The deploy workflow makes it from the GitHub secrets of the same names.
"""
import copy, hmac, json, os, pathlib, time

import modal

SPEC = "live-session.json"
HERE = pathlib.Path(__file__).resolve().parent
ORIGINS = ["https://janetlee.me", "https://www.janetlee.me"]
PER_HOUR = 10  # every attempt counts, so the PIN cannot be guessed quickly

app = modal.App("eight-count")
image = (modal.Image.debian_slim(python_version="3.11").pip_install("fastapi", "httpx")
         .add_local_file(HERE.parent / SPEC, f"/root/{SPEC}"))


def session_config(spec, model, voice):
    session = copy.deepcopy(spec["session"])
    session["model"] = model
    session["instructions"] = "\n".join(session["instructions"])
    session["audio"]["output"]["voice"] = voice
    return {"expires_after": {"anchor": "created_at", "seconds": 60}, "session": session}


def make_web(spec, key, pin, post, per_hour=PER_HOUR):
    """post(url, headers, json) -> (status, text). Passed in so the rules can be tested offline."""
    from fastapi import FastAPI, Request
    from fastapi.middleware.cors import CORSMiddleware
    from fastapi.responses import JSONResponse

    web = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
    web.add_middleware(CORSMiddleware, allow_origins=ORIGINS, allow_methods=["GET", "POST"],
                       allow_headers=["content-type", "x-coach-pin"], max_age=3600)
    asked = []

    def say(code, body):
        return JSONResponse(body, status_code=code, headers={"Cache-Control": "no-store"})

    @web.get("/api/config")
    async def config():
        return say(200, {"live": True, "pin": True, "models": spec["models"]})

    @web.post("/api/session")
    async def session(request: Request):
        if request.headers.get("origin") not in ORIGINS:
            return say(403, {"error": "Wrong origin."})
        now = time.time()
        asked[:] = [t for t in asked if now - t < 3600]
        if len(asked) >= per_hour:
            return say(429, {"error": "Too many live sessions this hour."})
        asked.append(now)
        if not hmac.compare_digest(request.headers.get("x-coach-pin", "").encode(), pin.encode()):
            return say(401, {"error": "That PIN is not right."})
        raw = await request.body()
        try:
            want = json.loads(raw or b"{}") if len(raw) <= 2000 else None
        except ValueError:
            want = None
        if not isinstance(want, dict):
            return say(400, {"error": "Bad request."})
        model = want.get("model") if want.get("model") in spec["models"] else spec["models"][0]
        voice = want.get("voice") if want.get("voice") in spec["voices"] else spec["voices"][0]
        code, text = await post("https://api.openai.com/v1/realtime/client_secrets",
                                {"authorization": f"Bearer {key}"}, session_config(spec, model, voice))
        if code >= 300:
            print("OpenAI", code, text[:500], flush=True)
            return say(502, {"error": f"OpenAI refused the session ({code})."})
        return say(200, {"key": json.loads(text)["value"], "model": model})

    return web


# One container, so the hourly limit is one limit.
@app.function(image=image, secrets=[modal.Secret.from_name("eight-count")], max_containers=1, scaledown_window=60)
@modal.concurrent(max_inputs=20)
@modal.asgi_app()
def live():
    import httpx

    client = httpx.AsyncClient(timeout=20)

    async def post(url, headers, body):
        r = await client.post(url, headers=headers, json=body)
        return r.status_code, r.text

    spec = json.loads(pathlib.Path(f"/root/{SPEC}").read_text())
    return make_web(spec, os.environ["OPENAI_API_KEY"], os.environ["COACH_PIN"], post)
