
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.project import Project

router = APIRouter(
    prefix="/api/projects",
    tags=["Projects"]
)


@router.get("/")
def get_projects(db: Session = Depends(get_db)):
    return db.query(Project).order_by(
        Project.id.desc()
    ).all()


@router.get("/{project_id}")
def get_project(project_id: int, db: Session = Depends(get_db)):
    return db.query(Project).filter(
        Project.id == project_id
    ).first()
