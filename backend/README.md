Backend (FastAPI) - Postgres only
--------------------------------
1. Create Postgres DB and user:
   psql -U postgres -c "CREATE DATABASE nutritrack;"
   (adjust user/password as needed)

2. Copy env:
   cp .env.example .env
   # Edit .env and set DATABASE_URL and USDA_API_KEY

3. Install deps:
   python -m pip install -r requirements.txt

4. Run:
   uvicorn main:app --reload