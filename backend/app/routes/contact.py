
import logging

from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.contact import ContactMessage
from app.schemas.contact import ContactCreate
from app.services.email_service import send_contact_notification

logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/api/contact",
    tags=["Contact"]
)


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_contact(
    data: ContactCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    try:
        new_message = ContactMessage(
            name=data.name,
            email=str(data.email),
            subject=data.subject,
            message=data.message
        )

        db.add(new_message)
        db.commit()
        db.refresh(new_message)

    except Exception:
        db.rollback()
        logger.exception("Failed to save contact message")
        raise HTTPException(
            status_code=500,
            detail="Unable to save your message."
        )

    background_tasks.add_task(
        send_contact_notification,
        data.name,
        str(data.email),
        data.subject,
        data.message
    )

    return {
        "status": "success",
        "message": "Your message has been received!",
        "id": new_message.id,
        "notification": "Email notification queued"
    }
