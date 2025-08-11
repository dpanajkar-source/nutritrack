"""calorie_service.py

This service module follows SRP by focusing exclusively on:
1. Fetching calorie & macro data from the USDA API.
2. Performing fuzzy matching on dish names.
3. Managing in-memory caching.

It does not handle:
- Database operations (handled in crud.py)
- HTTP routing (handled in routers)
"""
import os, requests, time
from rapidfuzz import process

API_KEY = os.getenv("USDA_API_KEY")
if not API_KEY:
    raise RuntimeError("USDA_API_KEY must be set in .env")

CACHE = {}
CACHE_TTL = 60  # seconds

def get_nutrient(food, nutrient_name):
    for nutr in food.get("foodNutrients", []):
        if nutrient_name.lower() in nutr.get("nutrientName", "").lower():
            return nutr.get("value")
    return None

def fetch_and_match(dish_name, page_size=10):
    """Fetch from USDA and fuzzy-match. Returns a dict with nutrients."""
    key = dish_name.strip().lower()
    now = time.time()
    cached = CACHE.get(key)
    if cached and now - cached[0] < CACHE_TTL:
        return cached[1], True

    url = "https://api.nal.usda.gov/fdc/v1/foods/search"
    resp = requests.get(url, params={"query": dish_name, "pageSize": page_size, "api_key": API_KEY}, timeout=10)
    data = resp.json()
    foods = data.get("foods", [])
    if not foods:
        return None, False

    choices = [f.get("description", "") for f in foods]
    best_match = process.extractOne(dish_name, choices)[0]
    food = next(f for f in foods if f.get("description") == best_match)

    calories = get_nutrient(food, "Energy")
    protein = get_nutrient(food, "Protein")
    carbs = get_nutrient(food, "Carbohydrate")
    fat = get_nutrient(food, "Total lipid")

    result = {
        "matched_dish": best_match,
        "calories_per_serving": calories,
        "protein_per_serving": protein,
        "carbs_per_serving": carbs,
        "fat_per_serving": fat
    }
    CACHE[key] = (now, result)
    return result, False