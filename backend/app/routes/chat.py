"""Chat API blueprint."""

from __future__ import annotations

from flask import Blueprint

from app.services.chat_service import (
    clear_session_history,
    get_session_history,
    process_chat_message,
)
from app.utils.auth import get_current_user_optional
from app.utils.exceptions import ValidationAppError
from app.utils.response import success_response
from app.utils.validators import get_json_body

chat_bp = Blueprint("chat", __name__, url_prefix="/api/chat")


@chat_bp.post("")
def chat_endpoint():
    body = get_json_body()
    session_id = body.get("session_id")
    message = body.get("message")
    context = body.get("context")
    user_id = body.get("user_id")
    current_user = get_current_user_optional()
    if current_user is not None:
        user_id = current_user.user_id

    if not isinstance(session_id, str) or not session_id.strip():
        raise ValidationAppError("session_id must be a non-empty string.")
    if not isinstance(message, str) or not message.strip():
        raise ValidationAppError("message must be a non-empty string.")
    if context is not None and not isinstance(context, dict):
        raise ValidationAppError("context must be an object when provided.")
    if user_id is not None and not isinstance(user_id, str):
        raise ValidationAppError("user_id must be a string when provided.")

    data = process_chat_message(
        session_id=session_id,
        message=message,
        context=context,
        user_id=user_id,
    )
    return success_response(data=data, message="Chat response generated successfully")


@chat_bp.get("/history/<session_id>")
def chat_history_endpoint(session_id: str):
    data = get_session_history(session_id)
    return success_response(data=data)


@chat_bp.delete("/history/<session_id>")
def clear_chat_history_endpoint(session_id: str):
    clear_session_history(session_id)
    return success_response(message="Conversation history cleared")
