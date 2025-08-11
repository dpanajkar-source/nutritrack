Backend (modular FastAPI - Postgres only)
----------------------------------------
Modules:
- app.db: DB engine/session/base
- app.models: ORM classes
- app.schemas: Pydantic schemas
- app.crud: DB helpers
- app.services.calorie_service: business logic (USDA API + fuzzy match + cache)
- app.routers: HTTP endpoints only

Quick start:
1. Create Postgres DB:
   psql -U postgres -c "CREATE DATABASE nutritrack;"

2. Copy env:
   cp .env.example .env
   # Edit .env and set DATABASE_URL and USDA_API_KEY

3. Install deps:
   python -m pip install -r requirements.txt

4. Run:
   uvicorn app.main:app --reload