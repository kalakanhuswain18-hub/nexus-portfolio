
from app.database import SessionLocal
from app.models.skill import Skill

skills = [
    {"name": "Python", "category": "Programming"},
    {"name": "JavaScript", "category": "Programming"},
    {"name": "React", "category": "Frontend"},
    {"name": "Tailwind CSS", "category": "Frontend"},
    {"name": "FastAPI", "category": "Backend"},
    {"name": "Flask", "category": "Backend"},
    {"name": "SQL", "category": "Database"},
    {"name": "MySQL", "category": "Database"},
    {"name": "MongoDB", "category": "Database"},
    {"name": "Docker", "category": "DevOps"},
    {"name": "Git & GitHub", "category": "DevOps"},
    {"name": "NumPy", "category": "Data Science"},
    {"name": "Pandas", "category": "Data Science"},
    {"name": "Matplotlib", "category": "Data Science"},
    {"name": "Scikit-learn", "category": "Machine Learning"},
    {"name": "XGBoost", "category": "Machine Learning"},
    {"name": "OpenCV", "category": "Computer Vision"},
    {"name": "YOLOv8", "category": "Computer Vision"},
    {"name": "Natural Language Processing", "category": "NLP"},
    {"name": "Hugging Face", "category": "NLP"}
]


def seed_skills():
    db = SessionLocal()

    try:
        for item in skills:
            existing = db.query(Skill).filter_by(
                name=item["name"]
            ).first()

            if existing:
                print(f"Already exists: {item['name']}")
                continue

            db.add(Skill(**item))
            print(f"Added: {item['name']}")

        db.commit()
        print("\nSkills seeded successfully!")

    except Exception as error:
        db.rollback()
        print(f"Error: {error}")
        raise

    finally:
        db.close()


if __name__ == "__main__":
    seed_skills()
