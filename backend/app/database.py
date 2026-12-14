
import os
from pathlib import Path
from dotenv import load_dotenv

from sqlalchemy import create_engine
from sqlalchemy.engine import URL
from sqlalchemy.orm import sessionmaker, declarative_base

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent
CA_CERT = BASE_DIR / "tidb-ca.pem"

DATABASE_URL = URL.create(
    drivername="mysql+pymysql",
    username=os.getenv("TIDB_USER"),
    password=os.getenv("TIDB_PASSWORD"),
    host=os.getenv("TIDB_HOST"),
    port=int(os.getenv("TIDB_PORT", "4000")),
    database=os.getenv("TIDB_DATABASE", "nexus_db"),
)

if not all([
    os.getenv("TIDB_USER"),
    os.getenv("TIDB_PASSWORD"),
    os.getenv("TIDB_HOST"),
]):
    raise ValueError("TiDB Cloud credentials are missing in .env")

if not CA_CERT.exists():
    raise FileNotFoundError(f"TiDB CA certificate not found: {CA_CERT}")

engine = create_engine(
    DATABASE_URL,
    connect_args={
        "ssl": {
            "ca": str(CA_CERT)
        }
    },
    pool_pre_ping=True,
    echo=False
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
