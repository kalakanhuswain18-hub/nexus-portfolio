
from sqlalchemy import Column, Integer, String, Text, JSON, Boolean, DateTime, func
from app.database import Base


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(150), nullable=False)
    slug = Column(String(180), unique=True, nullable=False)
    description = Column(Text, nullable=False)
    technologies = Column(JSON, nullable=True)
    github_url = Column(String(500), nullable=True)
    live_url = Column(String(500), nullable=True)
    image_url = Column(String(500), nullable=True)
    featured = Column(Boolean, default=False)
    created_at = Column(DateTime, server_default=func.now())
