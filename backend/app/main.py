
from contextlib import asynccontextmanager
from app.routes.conversations import router as conversations_router
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from app.database import engine, Base
from app.models import (
    Project,
    Skill,
    Experience,
    ContactMessage,
    Conversation,
    ChatMessage
)

from app.routes.contact import router as contact_router
from app.routes.projects import router as projects_router
from app.routes.skills import router as skills_router
from app.routes.assistant import router as assistant_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="NEXUS API",
    description="AI/ML Engineer Portfolio Backend",
    version="1.0.0",
    lifespan=lifespan
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost",
    "http://127.0.0.1",
    "http://localhost:5173",
    "https://nexus-portfolio-mocha-xi.vercel.app",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# API Routes
app.include_router(projects_router)
app.include_router(skills_router)
app.include_router(contact_router)
app.include_router(assistant_router)
app.include_router(conversations_router)

@app.get("/")
def root():
    return {
        "message": "Welcome to NEXUS API",
        "status": "online"
    }


@app.get("/api/health")
def health():
    return {
        "status": "healthy"
    }


@app.get("/api/db-test")
def database_test():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))

    return {
        "status": "success",
        "database": "MySQL connected",
        "name": "nexus_db"
    }
