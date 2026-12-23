from functools import lru_cache

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


@lru_cache(maxsize=8)
def build_document_index(chunks: tuple[str, ...]):
    """
    Build and cache TF-IDF index for document chunks.
    """

    vectorizer = TfidfVectorizer()

    try:
        chunk_matrix = vectorizer.fit_transform(chunks)
    except ValueError:
        return None, None

    return vectorizer, chunk_matrix


def retrieve_relevant_chunks(
    question: str,
    chunks: list[str],
    top_k: int = 3
) -> list[str]:

    if not question or not question.strip():
        return []

    if not chunks or top_k <= 0:
        return []

    vectorizer, chunk_matrix = build_document_index(tuple(chunks))

    if vectorizer is None:
        return []

    question_vector = vectorizer.transform([question])

    similarities = cosine_similarity(
        question_vector,
        chunk_matrix
    ).flatten()

    print("Question:", question)

    ranked_indices = similarities.argsort()[::-1]

    relevant_chunks = []

    for index in ranked_indices[:top_k]:
        if similarities[index] > 0:
            relevant_chunks.append(chunks[index])

    return relevant_chunks