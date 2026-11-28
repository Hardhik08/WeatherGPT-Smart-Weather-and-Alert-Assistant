"""Authentication API blueprint (register, login, logout, current user)."""

from __future__ import annotations

from flask import Blueprint, g

from app.services import auth_service
from app.utils.auth import login_required
from app.utils.response import success_response
from app.utils.validators import get_json_body

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.post("/register")
def register_endpoint():
    body = get_json_body()
    data = auth_service.register_user(
        name=body.get("name"),
        email=body.get("email"),
        password=body.get("password"),
    )
    return success_response(data=data, message="User registered successfully", status_code=201)


@auth_bp.post("/login")
def login_endpoint():
    body = get_json_body()
    data = auth_service.login_user(
        email=body.get("email"),
        password=body.get("password"),
    )
    return success_response(data=data, message="Login successful")


@auth_bp.post("/logout")
@login_required
def logout_endpoint():
    auth_service.logout_user(g.raw_auth_token)
    return success_response(message="Logged out successfully")


@auth_bp.get("/me")
@login_required
def current_user_endpoint():
    return success_response(data={"user": g.current_user.to_dict()})
