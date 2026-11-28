"""Flask request authentication helpers and decorators."""

from __future__ import annotations

from functools import wraps
from typing import Callable

from flask import g, request

from app.models import User
from app.services.auth_service import authenticate_token
from app.utils.exceptions import AuthenticationError


def extract_bearer_token() -> str | None:
    """Extract bearer token from Authorization header if present."""
    header = request.headers.get("Authorization", "").strip()
    if not header:
        return None
    parts = header.split(None, 1)
    if len(parts) != 2 or parts[0].lower() != "bearer" or not parts[1].strip():
        raise AuthenticationError("Authorization header must use Bearer token format.")
    return parts[1].strip()


def login_required(view: Callable):
    """Require a valid, non-revoked bearer token on the endpoint."""

    @wraps(view)
    def wrapped(*args, **kwargs):
        token = extract_bearer_token()
        if not token:
            raise AuthenticationError("Authentication required.")
        user, token_row = authenticate_token(token)
        g.current_user = user
        g.current_auth_token = token_row
        g.raw_auth_token = token
        return view(*args, **kwargs)

    return wrapped


def get_current_user_optional() -> User | None:
    """Return authenticated user if Bearer token is sent, otherwise None."""
    token = extract_bearer_token()
    if not token:
        return None
    user, token_row = authenticate_token(token)
    g.current_user = user
    g.current_auth_token = token_row
    g.raw_auth_token = token
    return user
