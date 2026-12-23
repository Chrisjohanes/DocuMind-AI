from functools import lru_cache

from app.services.document_chunker import split_text_into_chunks
from app.services.document_retriever import retrieve_relevant_chunks
from app.services.ai_service import generate_ai_response


@lru_cache(maxsize=8)
def get_document_chunks(document_text: str) -> tuple[str, ...]:
    """
    Split document text once and cache the result.
    """

    chunks = split_text_into_chunks(
        text=document_text,
        chunk_size=500,
        chunk_overlap=50
    )

    return tuple(chunks)


def answer_document_question(
    document_text: str,
    question: str
) -> str:
    """
    Generate an answer based on relevant document context.
    """

    if not document_text or not document_text.strip():
        raise ValueError("Document text is empty.")

    if not question or not question.strip():
        raise ValueError("Question cannot be empty.")

    chunks = get_document_chunks(document_text)

    relevant_chunks = retrieve_relevant_chunks(
        question=question,
        chunks=list(chunks),
        top_k=3
    )

    if not relevant_chunks:
        return "I could not find relevant information in the document."

    context = "\n\n".join(relevant_chunks)

    prompt = f"""
You are a document question-answering assistant.

Answer the user's question using ONLY the information
provided in the document context below.

If the answer is not available in the context,
clearly state that the information is not available
in the document.

DOCUMENT CONTEXT:
{context}

USER QUESTION:
{question}

ANSWER:
"""

    return generate_ai_response(prompt)
