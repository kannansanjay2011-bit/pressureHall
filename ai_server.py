"""PressureRoom AI — simulated-listener backend.

A tiny Flask server that powers the rehearsal chat. The browser never sees the
OpenAI key: the Next.js app (or any client) POSTs the scenario setup plus the
conversation so far to /api/reply, and this server asks gpt-5.4-nano for the
listener's next in-character reply.

Run:
    python ai_server.py          # serves on http://localhost:8000

Env (loaded from .env in this folder):
    OPENAI_API_KEY=sk-...
    OPENAI_MODEL=gpt-5.4-nano
"""

import os

from flask import Flask, jsonify, request

try:
    from dotenv import load_dotenv

    load_dotenv()
except Exception:  # python-dotenv is optional; env can be set another way
    pass

from openai_helper import MODEL, generate_listener_reply

app = Flask(__name__)


def build_prompts(payload: dict) -> tuple[str, str]:
    """Turn the scenario + transcript into a system + user prompt."""
    setup = payload.get("setup") or {}
    persona = payload.get("persona") or {}
    messages = payload.get("messages") or []

    target = setup.get("targetPerson", "the other person")
    goal = setup.get("goal", "(not specified)")
    context = setup.get("context", "")
    tone = setup.get("tone", "neutral")
    difficulty = setup.get("difficulty", "medium")

    name = persona.get("name") or target
    role = persona.get("role") or ""
    personality = persona.get("personality") or ""
    style = persona.get("communicationStyle") or ""

    system_prompt = (
        "You are role-playing as the listener in a rehearsal for a difficult "
        "real-life conversation. The user is practising what they will say to "
        "you. Stay fully in character as this person and reply ONLY as them — "
        "never break character, never coach the user, never describe yourself "
        "in the third person.\n\n"
        f"WHO YOU ARE: {name}"
        + (f", {role}" if role else "")
        + ".\n"
        + (f"PERSONALITY: {personality}\n" if personality else "")
        + (f"HOW YOU TALK: {style}\n" if style else "")
        + f"\nTHE USER ('{target}' is talking to you) WANTS: {goal}\n"
        + (f"BACKGROUND THE USER GAVE: {context}\n" if context else "")
        + f"USER'S INTENDED TONE: {tone}\n"
        + f"DIFFICULTY LEVEL (how hard you push back): {difficulty}\n\n"
        "Behave realistically for that difficulty: react to what the user "
        "actually says, raise believable objections, ask a pointed follow-up "
        "when it fits, and stay human. Keep your reply short — 1 to 3 "
        "sentences, conversational, no stage directions or quotation marks."
    )

    transcript_lines = []
    for m in messages:
        speaker = "USER" if m.get("role") == "user" else name.upper()
        transcript_lines.append(f"{speaker}: {m.get('content', '')}")
    transcript = "\n".join(transcript_lines) if transcript_lines else "(no messages yet)"

    user_prompt = (
        "Here is the conversation so far:\n\n"
        f"{transcript}\n\n"
        f"Give {name}'s next reply, in character."
    )
    return system_prompt, user_prompt


@app.get("/api/health")
def health():
    return jsonify(
        {
            "ok": True,
            "model": MODEL,
            "hasKey": bool(os.environ.get("OPENAI_API_KEY")),
        }
    )


@app.post("/api/reply")
def reply():
    payload = request.get_json(silent=True) or {}
    try:
        system_prompt, user_prompt = build_prompts(payload)
        message = generate_listener_reply(system_prompt, user_prompt)
        if not message:
            return jsonify({"error": "Empty reply from model."}), 502
        return jsonify({"message": message, "model": MODEL})
    except RuntimeError as exc:
        # Missing key, etc.
        return jsonify({"error": str(exc)}), 500
    except Exception as exc:  # noqa: BLE001 - surface a clean message to the UI
        app.logger.exception("reply failed")
        return jsonify({"error": f"Listener backend error: {exc}"}), 502


if __name__ == "__main__":
    port = int(os.environ.get("AI_SERVER_PORT", "8000"))
    app.run(host="127.0.0.1", port=port, debug=False)
