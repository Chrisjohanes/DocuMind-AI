
import requests

from app.core.config import OLLAMA_BASE_URL, OLLAMA_MODEL


def generate_ai_response(prompt: str) -> str:
    url = f"{OLLAMA_BASE_URL}/api/generate"

    payload = {
        "model": OLLAMA_MODEL,
        "prompt": prompt,
        "stream": False,
        "keep_alive": "5m",
        "options": {
            "temperature": 0.2
        }
    }

    response = requests.post(
        url,
        json=payload,
        timeout=180
    )

    response.raise_for_status()

    result = response.json()

    ai_response = result.get("response", "").strip()

    if not ai_response:
        raise ValueError(
            f"Ollama returned an empty response. Details: {result}"
        )

    return ai_response
