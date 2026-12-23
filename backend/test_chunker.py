from app.services.document_chunker import split_text_into_chunks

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

for index, chunk in enumerate(chunks, start=1):
    print(f"\nChunk {index}:")
    print(chunk)

print(f"\nTotal chunks: {len(chunks)}")
