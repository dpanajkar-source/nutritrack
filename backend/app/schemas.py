"""Pydantic schemas.

Single responsibility: define request/response validation models.
"""
from pydantic import BaseModel, EmailStr
from typing import Optional

class Register(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    password: str

class Login(BaseModel):
    email: EmailStr
    password: str

class MealRequest(BaseModel):
    user_email: EmailStr
    dish_name: str
    servings: int

class MealResponse(BaseModel):
    matched_dish: str
    servings: int
    calories_per_serving: float
    total_calories: float
    protein_per_serving: Optional[float]
    carbs_per_serving: Optional[float]
    fat_per_serving: Optional[float]
    source: str