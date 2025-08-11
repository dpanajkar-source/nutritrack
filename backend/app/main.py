"""Application entrypoint.

This module composes the application by including routers.
"""
from fastapi import FastAPI
from .db import engine, Base
from .routers import auth, calories

app = FastAPI(title="NutriTrack API (modular)")

app.include_router(auth.router)
app.include_router(calories.router)

# Ensure tables created (for assignment/demo; use migrations in production)
Base.metadata.create_all(bind=engine)
