"""Tests for user registration, login, logout, token validation, and chat user linking."""

from __future__ import annotations

from app.schemas.chat_schema import ExtractedIntent, MapControlsIntent


def test_register_login_me_and_logout_flow(client):
    reg = client.post(
        "/api/auth/register",
        json={
            "name": "Hardhik",
            "email": "Hardhik@Example.com",
            "password": "securePassword123",
        },
    )
    assert reg.status_code == 201
    reg_data = reg.get_json()["data"]
    assert reg_data["user"]["email"] == "hardhik@example.com"
    assert reg_data["token_type"] == "Bearer"
    assert "password" not in reg_data["user"]
    assert "password_hash" not in reg_data["user"]
    token1 = reg_data["access_token"]

    # Duplicate email rejected
    dup = client.post(
        "/api/auth/register",
        json={
            "name": "Hardhik Duplicate",
            "email": "hardhik@example.com",
            "password": "securePassword123",
        },
    )
    assert dup.status_code == 409
    assert dup.get_json()["error"]["code"] == "CONFLICT"

    # Protected /me works with valid token
    me = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token1}"})
    assert me.status_code == 200
    assert me.get_json()["data"]["user"]["user_id"] == reg_data["user"]["user_id"]

    # Wrong password fails with 401
    bad_login = client.post(
        "/api/auth/login",
        json={"email": "hardhik@example.com", "password": "wrongPassword"},
    )
    assert bad_login.status_code == 401
    assert bad_login.get_json()["error"]["code"] == "AUTHENTICATION_REQUIRED"

    # Valid login issues fresh token
    login = client.post(
        "/api/auth/login",
        json={"email": "hardhik@example.com", "password": "securePassword123"},
    )
    assert login.status_code == 200
    token2 = login.get_json()["data"]["access_token"]
    assert token2 != token1

    # Logout revokes token2 immediately
    logout = client.post("/api/auth/logout", headers={"Authorization": f"Bearer {token2}"})
    assert logout.status_code == 200
    assert logout.get_json()["success"] is True

    revoked_me = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token2}"})
    assert revoked_me.status_code == 401


def test_auth_validation_and_chat_user_id_linking(client, mocker):
    weak = client.post(
        "/api/auth/register",
        json={"name": "A", "email": "bad-email", "password": "short"},
    )
    assert weak.status_code == 422

    unauth_me = client.get("/api/auth/me")
    assert unauth_me.status_code == 401

    reg = client.post(
        "/api/auth/register",
        json={
            "name": "Weather Tester",
            "email": "tester@example.com",
            "password": "strongPassword99",
        },
    )
    token = reg.get_json()["data"]["access_token"]
    user_id = reg.get_json()["data"]["user"]["user_id"]

    mocker.patch(
        "app.services.gemini_service.extract_intent",
        return_value=ExtractedIntent(
            intent="MAP_CONTROL",
            map_controls=MapControlsIntent(open_map=True),
        ),
    )

    chat_res = client.post(
        "/api/chat",
        headers={"Authorization": f"Bearer {token}"},
        json={"session_id": "auth_chat_01", "message": "Open map"},
    )
    assert chat_res.status_code == 200
    assert chat_res.get_json()["data"]["file_metadata"]["user_id"] == user_id
