
from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from sqlalchemy import create_engine, Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import declarative_base, sessionmaker, Session, relationship
from passlib.hash import bcrypt
from rapidfuzz import process
import requests, os, time
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
API_KEY = os.getenv("USDA_API_KEY")

if not DATABASE_URL:
    raise RuntimeError("DATABASE_URL must be set in .env")
if not API_KEY:
    raise RuntimeError("USDA_API_KEY must be set in .env")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

app = FastAPI(title="NutriTrack API")

# Simple in-memory cache (ttl seconds)
CACHE = {}
CACHE_TTL = 60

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

# Create tables (simple approach; for production use migrations)
Base.metadata.create_all(bind=engine)

# Schemas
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

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Helpers
def get_nutrient(food, nutrient_name):
    for nutr in food.get("foodNutrients", []):
        if nutrient_name.lower() in nutr.get("nutrientName", "").lower():
            return nutr.get("value")
    return None

@app.post("/auth/register")
def register(u: Register, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == u.email).first():
        raise HTTPException(status_code=400, detail="Email exists")
    user = User(
        first_name=u.first_name, last_name=u.last_name,
        email=u.email, password_hash=bcrypt.hash(u.password)
    )
    db.add(user)
    db.commit()
    return {"msg": "registered"}

@app.post("/auth/login")
def login(u: Login, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == u.email).first()
    if not db_user or not bcrypt.verify(u.password, db_user.password_hash):
        raise HTTPException(status_code=401, detail="invalid credentials")
    # NOTE: Simple token for assignment; replace with JWT in production
    return {"token": "dummy-token", "user": db_user.email}

@app.post("/get-calories")
def get_calories(meal: MealRequest, db: Session = Depends(get_db)):
    if meal.servings <= 0:
        raise HTTPException(status_code=400, detail="Invalid servings")
    user = db.query(User).filter(User.email == meal.user_email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    key = meal.dish_name.strip().lower()
    now = time.time()
    cached = CACHE.get(key)
    if cached and now - cached[0] < CACHE_TTL:
        result = cached[1]
        from_cache = True
    else:
        url = "https://api.nal.usda.gov/fdc/v1/foods/search"
        resp = requests.get(url, params={"query": meal.dish_name, "pageSize": 10, "api_key": API_KEY}, timeout=10)
        data = resp.json()
        foods = data.get("foods", [])
        if not foods:
            raise HTTPException(status_code=404, detail="Dish not found")
        choices = [f.get("description", "") for f in foods]
        best_match = process.extractOne(meal.dish_name, choices)[0]
        food = next(f for f in foods if f.get("description") == best_match)
        calories = get_nutrient(food, "Energy")
        protein = get_nutrient(food, "Protein")
        carbs = get_nutrient(food, "Carbohydrate")
        fat = get_nutrient(food, "Total lipid")
        if calories is None:
            raise HTTPException(status_code=404, detail="Calories not found")
        result = {
            "matched_dish": best_match,
            "calories_per_serving": calories,
            "protein_per_serving": protein,
            "carbs_per_serving": carbs,
            "fat_per_serving": fat
        }
        CACHE[key] = (now, result)
        from_cache = False

    # Save history
    entry = MealHistory(
        user_id=user.id,
        dish_name=meal.dish_name,
        matched_dish=result.get("matched_dish"),
        servings=meal.servings,
        calories=result.get("calories_per_serving") * meal.servings,
        protein=result.get("protein_per_serving"),
        carbs=result.get("carbs_per_serving"),
        fat=result.get("fat_per_serving")
    )
    db.add(entry)
    db.commit()

    resp = {
        **result,
        "servings": meal.servings,
        "total_calories": result.get("calories_per_serving") * meal.servings,
        "source": "USDA FoodData Central (cached)" if from_cache else "USDA FoodData Central"
    }
    return resp

@app.get("/history/{user_email}")
def history(user_email: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == user_email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return [
        {
            "dish": h.dish_name,
            "matched": h.matched_dish,
            "servings": h.servings,
            "calories": h.calories,
            "protein": h.protein,
            "carbs": h.carbs,
            "fat": h.fat
        }
        for h in user.history
    ]
