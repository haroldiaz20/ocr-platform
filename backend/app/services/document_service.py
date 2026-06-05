import uuid
from pathlib import Path

from fastapi import HTTPException, UploadFile, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.models.document import Document
from app.repositories.document_repository import DocumentRepository
from app.repositories.file_storage_repository import (
    ALLOWED_CONTENT_TYPES,
    FileStorageRepository,
    safe_filename,
)
from app.schemas.document import DocumentListResponse, DocumentResponse


class DocumentService:
    def __init__(self, db: AsyncSession) -> None:
        self.documents = DocumentRepository(db)
        self.storage = FileStorageRepository(settings.upload_dir)

    async def list_for_user(self, user_id: uuid.UUID) -> DocumentListResponse:
        rows = await self.documents.list_by_user_id(user_id)
        documents = [DocumentResponse.model_validate(row) for row in rows]
        return DocumentListResponse(documents=documents, total=len(documents))

    async def upload(
        self,
        user_id: uuid.UUID,
        file: UploadFile,
        base_url: str,
    ) -> DocumentResponse:
        if not file.filename:
            raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Filename is required")

        content_type = file.content_type or ""
        if content_type not in ALLOWED_CONTENT_TYPES:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail="Unsupported file type. Allowed: JPEG, PNG, WebP, GIF",
            )

        content = await file.read()
        max_bytes = settings.max_upload_size_mb * 1024 * 1024
        if len(content) > max_bytes:
            raise HTTPException(
                status_code=status.HTTP_413_CONTENT_TOO_LARGE,
                detail=f"File exceeds {settings.max_upload_size_mb} MB limit",
            )

        if len(content) == 0:
            raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Empty file")

        document_id = uuid.uuid4()
        filename = safe_filename(file.filename)
        storage_path = self.storage.save(user_id, document_id, filename, content)
        public_base = settings.api_public_url.rstrip("/") or base_url.rstrip("/")
        image_url = f"{public_base}/api/documents/{document_id}/file"

        document = Document(
            id=document_id,
            user_id=user_id,
            filename=filename,
            image_url=image_url,
            storage_path=storage_path,
            status="pending",
            metadata_={"content_type": content_type},
        )
        created = await self.documents.add(document)
        return DocumentResponse.model_validate(created)

    async def get_file_for_user(self, document_id: uuid.UUID, user_id: uuid.UUID) -> tuple[Path, str]:
        document = await self.documents.get_by_id_for_user(document_id, user_id)
        if document is None:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Document not found")

        if not document.storage_path:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="File not available")

        if not self.storage.exists(document.storage_path):
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="File not found on disk")

        content_type = "application/octet-stream"
        if document.metadata_ and document.metadata_.get("content_type"):
            content_type = document.metadata_["content_type"]

        return self.storage.resolve(document.storage_path), content_type
