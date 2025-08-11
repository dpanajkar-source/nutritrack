"""Calories routes.

Single responsibility: define HTTP endpoints related to calorie lookups.
Business logic delegated to services.calorie_service and DB ops to crud.py.
"""
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from .. import schemas, crud
from ..deps import get_db
from ..services.calorie_service import fetch_and_match

router = APIRouter(tags=["calories"])

@router.post("/get-calories", response_model=schemas.MealResponse)
def get_calories(payload: schemas.MealRequest, db: Session = Depends(get_db)):
    if payload.servings <= 0:
        raise HTTPException(status_code=400, detail="Invalid servings")
    user = crud.get_user_by_email(db, payload.user_email)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    result, from_cache = fetch_and_match(payload.dish_name)
    if not result:
        raise HTTPException(status_code=404, detail="Dish not found")
    if result.get("calories_per_serving") is None:
        raise HTTPException(status_code=404, detail="Calories not found")

    crud.save_history(db, user.id, payload.dish_name, result.get("matched_dish"),
                      payload.servings, result.get("calories_per_serving")*payload.servings,
                      result.get("protein_per_serving"), result.get("carbs_per_serving"), result.get("fat_per_serving"))

    return {
        **result,
        "servings": payload.servings,
        "total_calories": result.get("calories_per_serving")*payload.servings,
        "source": "USDA FoodData Central (cached)" if from_cache else "USDA FoodData Central"
    }