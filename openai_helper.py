"""Tiny helper around the OpenAI Responses API for PressureRoom AI.

The API key lives only in the environment (loaded from .env by ai_server.py),
never in committed code or the browser.
"""

import os

from openai import OpenAI

MODEL = os.environ.get("OPENAI_MODEL", "gpt-5.4-nano")


def _client() -> OpenAI:
    key = os.environ.get("OPENAI_API_KEY")
    if not key:
        raise RuntimeError("OPENAI_API_KEY is not set")
    return OpenAI(api_key=key, timeout=30)


def generate_listener_reply(system_prompt: str, user_prompt: str) -> str:
    """Ask gpt-5.4-nano for the simulated listener's next in-character reply."""
    client = _client()
    response = client.responses.create(
        model=MODEL,
        input=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ],
        reasoning={"effort": "low"},   # without this output_text can come back empty
        text={"verbosity": "low"},     # keeps replies tight and conversational
        max_output_tokens=600,
    )
    return (response.output_text or "").strip()
