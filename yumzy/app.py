"""Yumzy backend: serves the app and an optional AI chat endpoint."""
import os
import requests
from dotenv import load_dotenv
from flask import Flask, jsonify, render_template, request

load_dotenv()
app = Flask(__name__)

SYSTEM_PROMPT = (
    "You are Yumzy's food assistant inside a food delivery app in India. "
    "Recommend dishes ONLY from the menu provided. Be brief (max 4 lines). "
    "Mention dish, price in rupees and restaurant. Respect veg/budget requests."
)


@app.get("/")
def index():
    return render_template("index.html")


@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()[:500]
    menu = str(data.get("menu", ""))[:4000]
    key = os.getenv("LLM_API_KEY")
    base = os.getenv("LLM_BASE_URL")
    model = os.getenv("LLM_MODEL")
    # No key configured -> tell the browser to use its built-in local assistant.
    if not (message and key and base and model):
        return jsonify(fallback=True)
    try:
        r = requests.post(
            base.rstrip("/") + "/chat/completions",
            headers={"Authorization": f"Bearer {key}"},
            json={
                "model": model,
                "messages": [
                    {"role": "system", "content": SYSTEM_PROMPT + "\nMENU:\n" + menu},
                    {"role": "user", "content": message},
                ],
                "max_tokens": 250,
            },
            timeout=20,
        )
        r.raise_for_status()
        return jsonify(reply=r.json()["choices"][0]["message"]["content"].strip())
    except Exception as exc:  # network/provider problem -> local fallback
        app.logger.warning("LLM call failed: %s", exc)
        return jsonify(fallback=True)


if __name__ == "__main__":
    app.run(debug=True, port=5000)
