from datetime import datetime, timedelta, timezone
from typing import Optional
import base64
import hashlib
import hmac
import logging
import secrets
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

from jose import JWTError, jwt

from app.config import settings

_PBKDF2_ITERATIONS = 600_000
_PBKDF2_ALGO = "sha256"
logger = logging.getLogger(__name__)


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac(
        _PBKDF2_ALGO,
        password.encode("utf-8"),
        salt,
        _PBKDF2_ITERATIONS,
    )
    return "pbkdf2_sha256${}${}${}".format(
        _PBKDF2_ITERATIONS,
        base64.b64encode(salt).decode("ascii"),
        base64.b64encode(digest).decode("ascii"),
    )


def verify_password(plain: str, hashed: str) -> bool:
    try:
        scheme, iterations, salt_b64, digest_b64 = hashed.split("$", 3)
    except ValueError:
        return False

    if scheme != "pbkdf2_sha256":
        return False

    try:
        salt = base64.b64decode(salt_b64)
        expected_digest = base64.b64decode(digest_b64)
        iter_count = int(iterations)
    except Exception:
        return False

    actual_digest = hashlib.pbkdf2_hmac(
        _PBKDF2_ALGO,
        plain.encode("utf-8"),
        salt,
        iter_count,
    )
    return hmac.compare_digest(actual_digest, expected_digest)


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (
        expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)


def decode_access_token(token: str) -> Optional[dict]:
    try:
        return jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
    except JWTError:
        return None


def generate_reset_token() -> str:
    return secrets.token_urlsafe(32)


def get_reset_token_expiry() -> datetime:
    return datetime.now(timezone.utc) + timedelta(minutes=settings.RESET_TOKEN_EXPIRE_MINUTES)


def send_reset_email(to_email: str, full_name: str, reset_token: str):
    reset_url = f"{settings.FRONTEND_URL}/reset-password?token={reset_token}"

    html_body = f"""
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset=\"UTF-8\">
      <style>
        body {{ font-family: Georgia, serif; background: #fdf6ee; margin: 0; padding: 0; }}
        .container {{ max-width: 560px; margin: 40px auto; background: white;
                      border-radius: 16px; overflow: hidden;
                      box-shadow: 0 4px 24px rgba(0,0,0,0.08); }}
        .header {{ background: linear-gradient(135deg, #1a0f0a, #2d1810);
                   padding: 2rem; text-align: center; }}
        .header h1 {{ color: #fff; margin: 0; font-size: 1.5rem; }}
        .header span {{ color: #e8824a; }}
        .body {{ padding: 2rem; }}
        .body p {{ color: #4a3020; line-height: 1.7; }}
        .btn {{ display: inline-block; background: linear-gradient(135deg, #c8502a, #e8824a);
                color: white !important; text-decoration: none; padding: 0.9rem 2rem;
                border-radius: 50px; font-weight: 700; margin: 1.5rem 0;
                font-size: 1rem; }}
        .note {{ font-size: 0.8rem; color: #9a7a5a; margin-top: 1rem; }}
        .footer {{ background: #fdf6ee; padding: 1rem 2rem; text-align: center;
                   font-size: 0.8rem; color: #b08060; }}
      </style>
    </head>
    <body>
      <div class=\"container\">
        <div class=\"header\">
          <h1>Smart Recipe <span>Finder</span></h1>
        </div>
        <div class=\"body\">
          <p>Hello <strong>{full_name}</strong>,</p>
          <p>We received a request to reset your password. Click the button below to create a new password. This link expires in <strong>30 minutes</strong>.</p>
          <div style=\"text-align:center;\">
            <a href=\"{reset_url}\" class=\"btn\">Reset My Password</a>
          </div>
          <p class=\"note\">If you didn't request a password reset, you can safely ignore this email. Your password won't change.</p>
          <p class=\"note\">Or copy this link: <br><a href=\"{reset_url}\" style=\"color:#c8502a;\">{reset_url}</a></p>
        </div>
        <div class=\"footer\">
          Smart Recipe Finder
        </div>
      </div>
    </body>
    </html>
    """

    msg = MIMEMultipart("alternative")
    msg["Subject"] = "Reset Your Password - Smart Recipe Finder"
    msg["From"] = f"{settings.EMAIL_FROM_NAME} <{settings.EMAIL_FROM}>"
    msg["To"] = to_email
    msg.attach(MIMEText(html_body, "html"))

    with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=10) as server:
        server.ehlo()
        server.starttls()
        server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
        server.sendmail(settings.EMAIL_FROM, to_email, msg.as_string())


def send_reset_email_safe(to_email: str, full_name: str, reset_token: str) -> None:
    try:
        send_reset_email(to_email, full_name, reset_token)
    except Exception:
        logger.exception("Failed to send reset email for %s", to_email)
