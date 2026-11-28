"""Authentication service for registration, login, token validation, and logout."""

from __future__ import annotations

import hashlib
import re
import secrets
from datetime import timedelta
from typing import Any

from flask import current_app
from werkzeug.security import check_password_hash, generate_password_hash

from app.extensions import db
from app.models import AuthToken, User
from app.utils.datetime_utils import ensure_utc, format_iso_datetime, utc_now
from app.utils.exceptions import AuthenticationError, ConflictError, ValidationAppError

EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def _hash_token(raw_token: str) -> str:
    return hashlib.sha256(raw_token.encode("utf-8")).hexdigest()


def _normalize_email(email: Any) -> str:
    if not isinstance(email, str) or not email.strip():
        raise ValidationAppError("email must be a non-empty string.")
    cleaned = email.strip().lower()
    if len(cleaned) > 255 or not EMAIL_PATTERN.match(cleaned):
        raise ValidationAppError("email must be a valid email address.")
    return cleaned


def _validate_password(password: Any) -> str:
    if not isinstance(password, str) or len(password) < 8:
        raise ValidationAppError("password must be at least 8 characters long.")
    if len(password) > 128:
        raise ValidationAppError("password must not exceed 128 characters.")
    return password


def _issue_token_for_user(user: User) -> tuple[str, AuthToken]:
    ttl_seconds = max(300, int(current_app.config.get("AUTH_TOKEN_TTL_SECONDS", 604800)))
    raw_token = secrets.token_urlsafe(48)
    expires_at = utc_now() + timedelta(seconds=ttl_seconds)

    token_row = AuthToken(
        user_id=user.id,
        token_hash=_hash_token(raw_token),
        expires_at=expires_at,
        revoked=False,
    )
    db.session.add(token_row)
    db.session.flush()
    return raw_token, token_row


def register_user(*, name: Any, email: Any, password: Any) -> dict[str, Any]:
    """Create a new user account and return profile + bearer token."""
    if not isinstance(name, str) or len(name.strip()) < 2 or len(name.strip()) > 100:
        raise ValidationAppError("name must be between 2 and 100 characters.")
    cleaned_name = name.strip()
    normalized_email = _normalize_email(email)
    valid_password = _validate_password(password)

    existing = db.session.query(User).filter_by(email=normalized_email).first()
    if existing is not None:
        raise ConflictError("An account with this email already exists.")

    user = User(
        name=cleaned_name,
        email=normalized_email,
        password_hash=generate_password_hash(valid_password),
        is_active=True,
    )
    db.session.add(user)
    db.session.flush()

    raw_token, token_row = _issue_token_for_user(user)
    db.session.commit()

    return {
        "user": user.to_dict(),
        "access_token": raw_token,
        "token_type": "Bearer",
        "expires_at": format_iso_datetime(token_row.expires_at),
    }


def login_user(*, email: Any, password: Any) -> dict[str, Any]:
    """Verify credentials and issue a new bearer token."""
    normalized_email = _normalize_email(email)
    if not isinstance(password, str) or not password:
        raise ValidationAppError("password is required.")

    user = db.session.query(User).filter_by(email=normalized_email).first()
    if user is None or not user.is_active or not check_password_hash(user.password_hash, password):
        raise AuthenticationError("Invalid email or password.")

    raw_token, token_row = _issue_token_for_user(user)
    db.session.commit()

    return {
        "user": user.to_dict(),
        "access_token": raw_token,
        "token_type": "Bearer",
        "expires_at": format_iso_datetime(token_row.expires_at),
    }


def authenticate_token(raw_token: str) -> tuple[User, AuthToken]:
    """Validate a raw bearer token against non-revoked, non-expired DB sessions."""
    if not isinstance(raw_token, str) or not raw_token.strip():
        raise AuthenticationError("Authentication token is required.")

    token_row = (
        db.session.query(AuthToken)
        .filter_by(token_hash=_hash_token(raw_token.strip()), revoked=False)
        .first()
    )
    if token_row is None or ensure_utc(token_row.expires_at) <= utc_now():
        raise AuthenticationError("Invalid or expired authentication token.")

    user = token_row.user
    if user is None or not user.is_active:
        raise AuthenticationError("User account is inactive or unavailable.")
    return user, token_row


def logout_user(raw_token: str) -> None:
    """Revoke the current bearer token immediately."""
    _, token_row = authenticate_token(raw_token)
    token_row.revoked = True
    token_row.revoked_at = utc_now()
    db.session.commit()
