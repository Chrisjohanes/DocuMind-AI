from pydantic import BaseModel

class DocumentQuestionRequest(BaseModel):
    question: str

class DocumentQuestionResponse(BaseModel):
    document_id: int
    question: str
    answer: str
