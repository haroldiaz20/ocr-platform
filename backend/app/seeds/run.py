import asyncio
from datetime import UTC, datetime, timedelta
from urllib.parse import quote

from app.core.security import hash_password
from app.database import async_session_factory
from app.models.document import Document
from app.repositories.document_repository import DocumentRepository
from app.repositories.user_repository import UserRepository

DEMO_PASSWORD = "demo1234"

SEED_USERS = [
    {
        "name": "harold",
        "email": "hleond20@gmail.com",
        "password": "12345678",
        "documents": "main",
    },
    {
        "name": "Demo User",
        "email": "demo@example.com",
        "password": DEMO_PASSWORD,
        "documents": "main",
    },
    {
        "name": "Other User",
        "email": "other@example.com",
        "password": DEMO_PASSWORD,
        "documents": "other",
    },
]

DOCUMENT_TEMPLATES = [
    {
        "filename": "invoice_march_2026.png",
        "seed": "invoice-march",
        "status": "completed",
        "extracted_text": (
            "INVOICE #INV-2026-0312\n"
            "Acme Corp\n"
            "Bill To: Jane Smith\n"
            "Date: March 12, 2026\n\n"
            "Web Development Services    $2,400.00\n"
            "Hosting (Annual)              $120.00\n"
            "-----------------------------------\n"
            "Total                       $2,520.00"
        ),
        "metadata": {"language": "en", "confidence": 0.97, "page_count": 1},
        "days_ago": 1,
    },
    {
        "filename": "receipt_coffee.jpg",
        "seed": "receipt-coffee",
        "status": "completed",
        "extracted_text": (
            "Blue Bottle Coffee\n"
            "123 Main St\n\n"
            "Latte                    $5.50\n"
            "Croissant                $4.25\n"
            "Subtotal                 $9.75\n"
            "Tax                      $0.88\n"
            "Total                   $10.63\n\n"
            "Thank you!"
        ),
        "metadata": {"language": "en", "confidence": 0.94, "page_count": 1},
        "days_ago": 2,
    },
    {
        "filename": "contract_draft.pdf",
        "seed": "contract-draft",
        "status": "processing",
        "extracted_text": None,
        "metadata": {"language": "en", "page_count": 12},
        "days_ago": 0,
    },
    {
        "filename": "business_card_scan.png",
        "seed": "business-card",
        "status": "completed",
        "extracted_text": (
            "Alex Rivera\n"
            "Senior Product Manager\n"
            "Northwind Technologies\n"
            "alex.rivera@northwind.io\n"
            "+1 (415) 555-0198"
        ),
        "metadata": {"language": "en", "confidence": 0.91, "page_count": 1},
        "days_ago": 3,
    },
    {
        "filename": "handwritten_notes.jpg",
        "seed": "handwritten-notes",
        "status": "pending",
        "extracted_text": None,
        "metadata": {"language": "en", "page_count": 1},
        "days_ago": 0,
    },
    {
        "filename": "shipping_label.png",
        "seed": "shipping-label",
        "status": "completed",
        "extracted_text": (
            "SHIP TO:\n"
            "Harold Diaz\n"
            "742 Evergreen Terrace\n"
            "Springfield, IL 62704\n\n"
            "TRACKING: 1Z999AA10123456784\n"
            "WEIGHT: 2.4 lbs"
        ),
        "metadata": {"language": "en", "confidence": 0.96, "page_count": 1},
        "days_ago": 5,
    },
    {
        "filename": "medical_form_blurry.jpg",
        "seed": "medical-form",
        "status": "failed",
        "extracted_text": None,
        "error_message": "OCR failed: image too blurry (confidence below threshold)",
        "metadata": {"language": "en", "confidence": 0.32, "page_count": 1},
        "days_ago": 4,
    },
    {
        "filename": "menu_photo.png",
        "seed": "menu-photo",
        "status": "completed",
        "extracted_text": (
            "Today's Specials\n\n"
            "Grilled Salmon .......... $18\n"
            "Mushroom Risotto ........ $14\n"
            "Caesar Salad ............ $10\n"
            "Tiramisu ................ $8"
        ),
        "metadata": {"language": "en", "confidence": 0.89, "page_count": 1},
        "days_ago": 6,
    },
    {
        "filename": "whiteboard_meeting.jpg",
        "seed": "whiteboard",
        "status": "completed",
        "extracted_text": (
            "Sprint Planning\n"
            "- Auth module ✓\n"
            "- Document upload\n"
            "- OCR pipeline\n"
            "- Dashboard v2"
        ),
        "metadata": {"language": "en", "confidence": 0.85, "page_count": 1},
        "days_ago": 7,
    },
    {
        "filename": "tax_form_w2.png",
        "seed": "tax-w2",
        "status": "pending",
        "extracted_text": None,
        "metadata": {"language": "en", "page_count": 2},
        "days_ago": 0,
    },
]

OTHER_USER_DOCUMENTS = [
    {
        "filename": "personal_letter.jpg",
        "seed": "personal-letter",
        "status": "completed",
        "extracted_text": "Dear Maria,\n\nHope you're doing well. Let's catch up next week.\n\nBest,\nCarlos",
        "metadata": {"language": "en", "confidence": 0.92, "page_count": 1},
        "days_ago": 2,
    },
    {
        "filename": "parking_ticket.png",
        "seed": "parking-ticket",
        "status": "completed",
        "extracted_text": "CITY PARKING VIOLATION\nPlate: ABC-1234\nFine: $45.00\nDue: April 1, 2026",
        "metadata": {"language": "en", "confidence": 0.95, "page_count": 1},
        "days_ago": 3,
    },
]

DOCUMENT_SETS = {
    "main": DOCUMENT_TEMPLATES,
    "other": OTHER_USER_DOCUMENTS,
}


def _document_image_url(template: dict) -> str:
    """Placeholder that looks like a scanned document page, not a photo."""
    label = template.get("image_label") or template["filename"].rsplit(".", 1)[0].replace("_", " ")
    text = quote(label)
    return f"https://placehold.co/320x420/f1f5f9/64748b/png?text={text}"


def _build_document(user_id, template: dict) -> Document:
    now = datetime.now(UTC)
    created_at = now - timedelta(days=template["days_ago"], hours=template.get("hours_ago", 0))
    return Document(
        user_id=user_id,
        filename=template["filename"],
        image_url=_document_image_url(template),
        status=template["status"],
        extracted_text=template.get("extracted_text"),
        error_message=template.get("error_message"),
        metadata_=template.get("metadata"),
        created_at=created_at,
        updated_at=created_at,
    )


async def _ensure_user(users_repo: UserRepository, name: str, email: str, password: str):
    user = await users_repo.get_by_email(email)
    password_hash = hash_password(password)
    if user is None:
        user = await users_repo.create(email, password_hash, name=name)
        print(f"Created user: {name} ({email})")
    else:
        await users_repo.update_credentials(user, password_hash, name=name)
        print(f"Ensured credentials for: {name} ({email})")
    return user


async def seed() -> None:
    async with async_session_factory() as db:
        users_repo = UserRepository(db)
        docs_repo = DocumentRepository(db)

        for seed_user in SEED_USERS:
            user = await _ensure_user(
                users_repo,
                seed_user["name"],
                seed_user["email"],
                seed_user["password"],
            )
            templates = DOCUMENT_SETS[seed_user["documents"]]

            if await docs_repo.count_by_user_id(user.id) == 0:
                documents = [_build_document(user.id, t) for t in templates]
                await docs_repo.create_many(documents)
                print(f"Seeded {len(documents)} documents for {user.email}")
            else:
                existing = await docs_repo.list_by_user_id(user.id)
                by_filename = {doc.filename: doc for doc in existing}
                updated = 0
                for template in templates:
                    doc = by_filename.get(template["filename"])
                    if doc is None:
                        continue
                    doc.image_url = _document_image_url(template)
                    updated += 1
                if updated:
                    await db.commit()
                    print(f"Updated {updated} document previews for {user.email}")
                else:
                    print(f"Documents already seeded for {user.email}, skipping")


def main() -> None:
    asyncio.run(seed())
    print("Seed complete.")
