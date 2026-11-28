"""Chat API blueprint."""

from __future__ import annotations

import logging

from flask import Blueprint, g

from app.services.chat_service import (
    clear_session_history,
    get_session_history,
    process_chat_message,
)
from app.utils.auth import login_required
from app.utils.exceptions import GeminiProviderError, ValidationAppError
from app.utils.response import success_response
from app.utils.validators import get_json_body

logger = logging.getLogger(__name__)
chat_bp = Blueprint("chat", __name__, url_prefix="/api/chat")

_OVERLOAD_REPLY = (
    "⚠️ The AI assistant is temporarily overloaded — all models are busy right now. "
    "Your weather and route data is still fully available. "
    "Please try your question again in a moment."
)


@chat_bp.post("")
@login_required
def chat_endpoint():
    body = get_json_body()
    session_id = body.get("session_id")
    message = body.get("message")
    context = body.get("context")
    user_id = g.current_user.user_id

    if not isinstance(session_id, str) or not session_id.strip():
        raise ValidationAppError("session_id must be a non-empty string.")
    if not isinstance(message, str) or not message.strip():
        raise ValidationAppError("message must be a non-empty string.")
    if context is not None and not isinstance(context, dict):
        raise ValidationAppError("context must be an object when provided.")

    try:
        data = process_chat_message(
            session_id=session_id,
            message=message,
            context=context,
            user_id=user_id,
        )
    except GeminiProviderError as exc:
        # All Gemini models exhausted (503/429 overload or misconfiguration).
        # Return HTTP 200 so the frontend displays this as a chat bubble, not an error banner.
        logger.warning("Gemini unavailable — returning degraded reply: %s", exc)
        data = {"reply": _OVERLOAD_REPLY, "intent": "GENERAL_QUESTION", "degraded": True}

    return success_response(data=data, message="Chat response generated successfully")


@chat_bp.get("/history/<session_id>")
@login_required
def chat_history_endpoint(session_id: str):
    data = get_session_history(session_id)
    return success_response(data=data)


@chat_bp.delete("/history/<session_id>")
@login_required
def clear_chat_history_endpoint(session_id: str):
    clear_session_history(session_id)
    return success_response(message="Conversation history cleared")
