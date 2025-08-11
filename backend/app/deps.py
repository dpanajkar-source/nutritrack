"""Dependency helpers.

Single responsibility: expose DI helpers used by routers.
"""
from .db import SessionLocal

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()