
from app.database import SessionLocal
from app.models.project import Project


projects = [
    {
        "title": "MechNova V1.0",
        "slug": "mechnova-v1",
        "description": (
            "Industrial Predictive Maintenance AI Platform. "
            "Uses machine learning and XGBoost to predict "
            "Remaining Useful Life (RUL) of industrial engines."
        ),
        "technologies": [
            "Python", "Scikit-learn", "XGBoost",
            "FastAPI", "React", "MySQL"
        ],
        "featured": True
    },
    {
        "title": "CineWorld AI 1.0",
        "slug": "cineworld-ai",
        "description": (
            "AI-powered movie recommendation platform "
            "built using movie datasets and machine learning."
        ),
        "technologies": [
            "Python", "Machine Learning", "MySQL",
            "Docker", "MLflow"
        ],
        "featured": True
    },
    {
        "title": "NetworkSecurity",
        "slug": "networksecurity",
        "description": (
            "Machine learning-based phishing detection project "
            "for identifying potentially malicious websites "
            "using website-related features."
        ),
        "technologies": [
            "Python", "Pandas", "Scikit-learn",
            "MongoDB Atlas", "Machine Learning"
        ],
        "featured": True
    },
    {
        "title": "Transaction Fraud Detection",
        "slug": "transaction-fraud-detection",
        "description": (
            "Machine learning project for detecting fraudulent "
            "financial transactions using imbalanced dataset "
            "handling, SMOTE and model evaluation."
        ),
        "technologies": [
            "Python", "Pandas", "NumPy",
            "Scikit-learn", "SMOTE",
            "Machine Learning"
        ],
        "featured": True
    },
    {
        "title": "CrowdShield",
        "slug": "crowdshield",
        "description": (
            "AI-powered crowd monitoring system featuring "
            "YOLOv8-based object detection, tracking and "
            "heatmap visualization."
        ),
        "technologies": [
            "Python", "YOLOv8", "OpenCV",
            "FastAPI", "Computer Vision"
        ],
        "featured": True
    }
]


def seed_projects():
    db = SessionLocal()

    try:
        for project_data in projects:

            existing = db.query(Project).filter_by(
                slug=project_data["slug"]
            ).first()

            if existing:
                print(f"Already exists: {project_data['title']}")
                continue

            db.add(Project(**project_data))
            print(f"Added: {project_data['title']}")

        db.commit()
        print("\nNEXUS projects seeded successfully!")

    except Exception as error:
        db.rollback()
        print(f"Seeding failed: {error}")
        raise

    finally:
        db.close()


if __name__ == "__main__":
    seed_projects()
