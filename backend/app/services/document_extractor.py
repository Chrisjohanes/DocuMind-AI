from pathlib import Path
import fitz


def extract_text_from_pdf(file_path: str) -> str:
    extracted_text = []

    with fitz.open(file_path) as pdf_document:
        for page in pdf_document:
            page_text = page.get_text()
            extracted_text.append(page_text)

    return "\n".join(extracted_text).strip()


def extract_text_from_txt(file_path: str) -> str:
    with open(file_path, "r", encoding="utf-8-sig") as file:
        return file.read().strip()


def extract_document_text(file_path: str, file_type: str) -> str:
    if not Path(file_path).exists():
        raise FileNotFoundError("Document file not found.")

    if file_type.lower() == "pdf":
        return extract_text_from_pdf(file_path)

    if file_type.lower() == "txt":
        return extract_text_from_txt(file_path)

    raise ValueError("Unsupported document format.")
