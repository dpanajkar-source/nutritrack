"""CRUD helpers.

Single responsibility: database operations are centralized here.
Routers and services do not directly manipulate ORM except via these helpers.
"""
from .models import User, MealHistory
from passlib.hash import bcrypt
from sqlalchemy.orm import Session

def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()

def create_user(db: Session, first_name, last_name, email, password):
    u = User(first_name=first_name, last_name=last_name, email=email,
             password_hash=bcrypt.hash(password))
    db.add(u); db.commit(); db.refresh(u)
    return u

def save_history(db: Session, user_id, dish_name, matched, servings, calories, protein, carbs, fat):
    h = MealHistory(user_id=user_id, dish_name=dish_name, matched_dish=matched,
                    servings=servings, calories=calories, protein=protein, carbs=carbs, fat=fat)
    db.add(h); db.commit(); db.refresh(h)
    return h

def get_history_for_user(db: Session, user_id):
    return db.query(MealHistory).filter(MealHistory.user_id == user_id).all()