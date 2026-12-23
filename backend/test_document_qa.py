from app.services.document_qa_service import answer_document_question


sample_document = """
DocuMind AI is an AI-powered document analysis application.
It allows users to upload PDF and TXT documents.
Users can extract text and generate summaries using local AI models.
The application uses FastAPI, Next.js, SQLite, and Ollama.
The AI model used in this project is Qwen3 1.7B.
"""

question = "What technologies are used in DocuMind AI?"

answer = answer_document_question(
    document_text=sample_document,
    question=question
)

print(f"Question: {question}")
print("\nAI Answer:")
print(answer)
