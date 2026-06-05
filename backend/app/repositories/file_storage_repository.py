import re
import uuid
from pathlib import Path, PurePath

ALLOWED_CONTENT_TYPES = {
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
}


def safe_filename(filename: str) -> str:
    name = PurePath(filename).name
    cleaned = re.sub(r"[^\w.\-]", "_", name).strip("._")
    return cleaned[:255] if cleaned else "upload"


class FileStorageRepository:
    def __init__(self, upload_dir: str) -> None:
        self.root = Path(upload_dir)
        self.root.mkdir(parents=True, exist_ok=True)

    def save(self, user_id: uuid.UUID, document_id: uuid.UUID, filename: str, content: bytes) -> str:
        relative = Path(str(user_id)) / str(document_id) / safe_filename(filename)
        target = self.root / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(content)
        return relative.as_posix()

    def resolve(self, storage_path: str) -> Path:
        full = (self.root / storage_path).resolve()
        if not str(full).startswith(str(self.root.resolve())):
            raise ValueError("Invalid storage path")
        return full

    def exists(self, storage_path: str) -> bool:
        try:
            return self.resolve(storage_path).is_file()
        except ValueError:
            return False
