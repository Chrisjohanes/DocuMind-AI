from app.services.document_chunker import split_text_into_chunks
from app.services.document_retriever import retrieve_relevant_chunks


sample_text = """
DocuMind AI is an AI-powered document analysis application.
It allows users to upload PDF and TXT documents.
Users can extract text and generate summaries using local AI models.
The application uses FastAPI, Next.js, SQLite, and Ollama.
"""

chunks = split_text_into_chunks(
    sample_text,
    chunk_size=100,
    chunk_overlap=20
)

question = "What technologies does DocuMind AI use?"

relevant_chunks = retrieve_relevant_chunks(
    question=question,
    chunks=chunks,
    top_k=2
)

print(f"Question: {question}")
print("\nRelevant Chunks:")

for index, chunk in enumerate(relevant_chunks, start=1):
    print(f"\nChunk {index}:")
    print(chunk)

print(f"\nTotal relevant chunks: {len(relevant_chunks)}")
