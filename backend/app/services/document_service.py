from pathlib import Path
from uuid import uuid4

from fastapi import UploadFile
from sqlalchemy.orm import Session

from app.database.models import Document

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "uploads"


async def save_document(file: UploadFile, db: Session):
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

    original_filename = Path(file.filename).name
    file_extension = Path(original_filename).suffix.lower()

    if file_extension not in [".pdf", ".txt"]:
        raise ValueError("Only PDF and TXT files are allowed.")

    unique_filename = f"{uuid4().hex}{file_extension}"
    file_path = UPLOAD_DIR / unique_filename

    content = await file.read()

    if not content:
        raise ValueError("Uploaded file is empty.")

    with open(file_path, "wb") as uploaded_file:
        uploaded_file.write(content)

    document = Document(
        filename=original_filename,
        file_path=str(file_path),
        file_type=file_extension.replace(".", ""),
        file_size=len(content),
        status="uploaded"
    )

    try:
        db.add(document)
        db.commit()
        db.refresh(document)
    except Exception:
        db.rollback()
        file_path.unlink(missing_ok=True)
        raise

    return document
