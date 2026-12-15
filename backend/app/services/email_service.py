
import os
import json
import logging
import urllib.request
import urllib.error

from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)


def send_contact_notification(visitor_name, visitor_email, subject, message):

    api_key = os.getenv("RESEND_API_KEY")
    receiver_email = os.getenv("CONTACT_RECEIVER_EMAIL")

    sender_email = os.getenv(
        "RESEND_FROM_EMAIL",
        "onboarding@resend.dev"
    )

    if not all([api_key, receiver_email]):
        logger.error("Resend configuration is incomplete.")
        return False

    payload = {
        "from": f"NEXUS Portfolio <{sender_email}>",
        "to": [receiver_email],
        "reply_to": visitor_email,
        "subject": f"NEXUS Portfolio: {subject}",
        "text": f"""
New contact message received!

Name: {visitor_name}
Email: {visitor_email}
Subject: {subject}

Message:
{message}
"""
    }

    try:
        data = json.dumps(payload).encode("utf-8")

        request = urllib.request.Request(
            "https://api.resend.com/emails",
            data=data,
            headers={
    "Authorization": f"Bearer {api_key}",
    "Content-Type": "application/json",
    "Accept": "application/json",
    "User-Agent": "NEXUS-Portfolio/1.0"
},
            method="POST"
        )

        with urllib.request.urlopen(request, timeout=20) as response:
            result = json.loads(response.read().decode("utf-8"))

        logger.info(
            "Resend email sent successfully. ID: %s",
            result.get("id")
        )
        return True

    except urllib.error.HTTPError as error:
        error_body = error.read().decode("utf-8", errors="replace")
        logger.error("Resend API error %s: %s", error.code, error_body)
        return False

    except Exception:
        logger.exception("Failed to send contact notification email.")
        return False
