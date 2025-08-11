"""Authentication routes.

Single responsibility: expose HTTP endpoints for auth only.
Database work delegated to crud.py.
"""
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from .. import schemas, crud
from ..deps import get_db

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register")
def register(payload: schemas.Register, db: Session = Depends(get_db)):
    if crud.get_user_by_email(db, payload.email):
        raise HTTPException(status_code=400, detail="Email exists")
    crud.create_user(db, payload.first_name, payload.last_name, payload.email, payload.password)
    return {"msg": "registered"}

@router.post("/login")
def login(payload: schemas.Login, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, payload.email)
    if not db_user:
        raise HTTPException(status_code=401, detail="invalid credentials")
    from passlib.hash import bcrypt
    if not bcrypt.verify(payload.password, db_user.password_hash):
        raise HTTPException(status_code=401, detail="invalid credentials")
    return {"token": "dummy-token", "user": db_user.email}