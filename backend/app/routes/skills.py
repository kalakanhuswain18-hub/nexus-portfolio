
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.skill import Skill

router = APIRouter(
    prefix="/api/skills",
    tags=["Skills"]
)


@router.get("/")
def get_skills(db: Session = Depends(get_db)):
    return db.query(Skill).all()
