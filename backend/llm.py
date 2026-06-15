import os
from groq import Groq
from dotenv import load_dotenv
from prompt import SYSTEM_PROMPT

load_dotenv()

client = Groq(api_key=os.environ["GROQ_API_KEY"])
MODEL = "llama-3.3-70b-versatile"

conversations: dict = {}


def get_response(user_id: str, message: str) -> dict:
    if user_id not in conversations:
        conversations[user_id] = [
            {"role": "system", "content": SYSTEM_PROMPT}
        ]

    conversations[user_id].append(
        {"role": "user", "content": message}
    )

    try:
        response = client.chat.completions.create(
            model=MODEL,
            messages=conversations[user_id],
            temperature=0.2,      # Low = more consistent code
            max_tokens=2048,
        )

        response_text = response.choices[0].message.content

        conversations[user_id].append(
            {"role": "assistant", "content": response_text}
        )

        code = extract_code(response_text)

        return {
            "success": True,
            "response": response_text,
            "code": code,
            "has_code": code is not None
        }

    except Exception as e:
        return {
            "success": False,
            "response": f"Error: {str(e)}",
            "code": None,
            "has_code": False
        }


def extract_code(text: str) -> str | None:
    """Extract only the Python code — nothing else."""
    if "```python" in text:
        start = text.find("```python") + 9
        end = text.find("```", start)
        if end != -1:
            code = text[start:end].strip()
            # Remove any markdown that leaked into the code block
            clean_lines = []
            for line in code.split("\n"):
                if line.startswith("**") or line.startswith("How to run"):
                    break
                clean_lines.append(line)
            return "\n".join(clean_lines).strip()
    if "```" in text:
        start = text.find("```") + 3
        end = text.find("```", start)
        if end != -1:
            return text[start:end].strip()
    return None


def clear_conversation(user_id: str):
    if user_id in conversations:
        del conversations[user_id]