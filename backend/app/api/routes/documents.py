from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.database.models import Document
from app.schemas.document import DocumentResponse, DocumentDetailResponse
from app.services.document_service import save_document, UPLOAD_DIR
from app.services.document_extractor import extract_document_text
from app.services.ai_service import generate_ai_response

from pathlib import Path

from app.schemas.chat import (
    DocumentQuestionRequest,
    DocumentQuestionResponse
)
from app.services.document_qa_service import answer_document_question

router = APIRouter(
    prefix="/api/documents",
    tags=["Documents"]
)


@router.post("/upload", response_model=DocumentResponse)
async def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    try:
        document = await save_document(file, db)
        return document

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Failed to upload document."
        )


@router.post("/{document_id}/extract")
def extract_document(
    document_id: int,
    db: Session = Depends(get_db)
):
    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    try:
        extracted_text = extract_document_text(
            document.file_path,
            document.file_type
        )

        if not extracted_text:
            raise HTTPException(
                status_code=422,
                detail="No readable text found in document."
            )

        document.extracted_text = extracted_text
        document.status = "processed"

        db.commit()
        db.refresh(document)

        return {
            "id": document.id,
            "filename": document.filename,
            "status": document.status,
            "character_count": len(extracted_text),
            "message": "Document text extracted successfully."
        }

    except HTTPException:
        raise

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Failed to extract document text."
        )


@router.get("/{document_id}", response_model=DocumentDetailResponse)
def get_document_detail(
    document_id: int,
    db: Session = Depends(get_db)
):
    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    return document


@router.post("/{document_id}/summarize")
def summarize_document(
    document_id: int,
    db: Session = Depends(get_db)
):
    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    if not document.extracted_text:
        raise HTTPException(
            status_code=400,
            detail="Document text has not been extracted."
        )

    prompt = f"""
You are an AI document summarization assistant.

Summarize the document below using only the information provided.
Do not invent facts or add information that is not present.

Create a clear and concise summary with these sections:
1. Main Topic
2. Key Points
3. Important Information
4. Conclusion

Document:
{document.extracted_text}
"""

    try:
        summary = generate_ai_response(prompt)

        if not summary:
            raise ValueError("AI returned an empty summary.")

        document.summary = summary
        db.commit()
        db.refresh(document)

        return {
            "status": "success",
            "document_id": document.id,
            "filename": document.filename,
            "summary": document.summary,
            "message": "Document summarized successfully."
        }

    except Exception as error:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=f"Summarization failed: {str(error)}"
        )


@router.get("/", response_model=list[DocumentResponse])
def get_all_documents(
    db: Session = Depends(get_db)
):
    documents = db.query(Document).order_by(
        Document.created_at.desc()
    ).all()

    return documents


@router.delete("/{document_id}")
def delete_document(
    document_id: int,
    db: Session = Depends(get_db)
):
    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    file_path = Path(document.file_path)

    # Ensure the file is inside the uploads directory
    if file_path.resolve().parent != UPLOAD_DIR.resolve():
        raise HTTPException(
            status_code=400,
            detail="Invalid document file path."
        )

    filename = document.filename

    try:
        # Delete database record
        db.delete(document)
        db.commit()

        # Delete physical file
        file_path.unlink(missing_ok=True)

        return {
            "status": "success",
            "document_id": document_id,
            "filename": filename,
            "message": "Document deleted successfully."
        }

    except Exception as error:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=f"Failed to delete document: {str(error)}"
        )


@router.post(
    "/{document_id}/ask",
    response_model=DocumentQuestionResponse
)
def ask_document_question(
    document_id: int,
    request: DocumentQuestionRequest,
    db: Session = Depends(get_db)
):
    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    if not document.extracted_text:
        raise HTTPException(
            status_code=400,
            detail="Document text has not been extracted."
        )

    try:
        answer = answer_document_question(
            document_text=document.extracted_text,
            question=request.question
        )

        return DocumentQuestionResponse(
            document_id=document.id,
            question=request.question,
            answer=answer
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to answer question: {str(error)}"
        )

