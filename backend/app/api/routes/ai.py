from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.ai_service import generate_ai_response

router = APIRouter(
    prefix="/api/ai",
    tags=["AI"]
)


class AITestRequest(BaseModel):
    prompt: str


@router.post("/test")
def test_ai(request: AITestRequest):
    try:
        answer = generate_ai_response(request.prompt)

        return {
            "status": "success",
            "model": "qwen3:1.7b",
            "prompt": request.prompt,
            "answer": answer
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"AI service error: {str(error)}"
        )