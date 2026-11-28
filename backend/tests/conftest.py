"""Shared pytest fixtures for WeatherGPT backend tests."""

from __future__ import annotations

import pytest
from sqlalchemy import event

from app import create_app
from app.extensions import db
from app.routes.health import clear_health_cache


def _enable_sqlite_fks(dbapi_connection, _connection_record):
    cursor = dbapi_connection.cursor()
    cursor.execute("PRAGMA foreign_keys=ON")
    cursor.close()


@pytest.fixture()
def app(tmp_path):
    """Create a fresh Flask app configured with an in-memory test database."""
    clear_health_cache()
    flask_app = create_app(
        config_name="testing",
        config_overrides={
            "SQLALCHEMY_DATABASE_URI": "sqlite:///:memory:",
            "GEMINI_API_KEY": "test-gemini-key",
            "GEMINI_MODEL": "gemini-3.5-flash",
            "TOMTOM_API_KEY": "",
            "CHAT_STORAGE_DIR": str(tmp_path / "chat_logs"),
        },
    )
    with flask_app.app_context():
        event.listen(db.engine, "connect", _enable_sqlite_fks)
        db.create_all()
        yield flask_app
        db.session.remove()
        db.drop_all()


@pytest.fixture()
def client(app):
    """Return a Flask test client."""
    return app.test_client()
