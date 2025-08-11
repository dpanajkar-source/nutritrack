"""ORM models.

Single responsibility: declare SQLAlchemy table models for the application.
"""
from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from .db import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    password_hash = Column(String, nullable=False)
    history = relationship("MealHistory", back_populates="user", cascade="all, delete-orphan")

class MealHistory(Base):
    __tablename__ = "meal_history"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    dish_name = Column(String)
    matched_dish = Column(String)
    servings = Column(Integer)
    calories = Column(Float)
    protein = Column(Float)
    carbs = Column(Float)
    fat = Column(Float)
    user = relationship("User", back_populates="history")