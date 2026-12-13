
import os
import smtplib
import logging

from email.message import EmailMessage
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)


def send_contact_notification(visitor_name, visitor_email, subject, message):

    smtp_email = os.getenv("SMTP_EMAIL")
    smtp_password = os.getenv("SMTP_APP_PASSWORD")
    receiver_email = os.getenv("CONTACT_RECEIVER_EMAIL")

    if not all([smtp_email, smtp_password, receiver_email]):
        logger.error("SMTP configuration is incomplete.")
        return False

    email = EmailMessage()
    email["Subject"] = f"NEXUS Portfolio: {subject}"
    email["From"] = smtp_email
    email["To"] = receiver_email
    email["Reply-To"] = visitor_email

    email.set_content(f"""
New contact message received!

Name: {visitor_name}
Email: {visitor_email}
Subject: {subject}

Message:
{message}
""")

    try:
        with smtplib.SMTP(
            os.getenv("SMTP_HOST", "smtp.gmail.com"),
            int(os.getenv("SMTP_PORT", "587")),
            timeout=20
        ) as server:

            server.ehlo()
            server.starttls()
            server.ehlo()

            server.login(smtp_email, smtp_password)
            server.send_message(email)

        logger.info("Contact notification email sent successfully.")
        return True

    except Exception:
        logger.exception("Failed to send contact notification email.")
        return False
