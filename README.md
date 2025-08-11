NutriTrack (Full-stack) - Postgres backend + React frontend
=====================================================================


Quick start (no Docker for easy installation and viewing):

1) Backend
   cd backend
   python -m pip install -r requirements.txt
   # Create Postgres DB:
   # psql -U postgres -c "CREATE DATABASE nutritrack;"
   cp .env.example .env
   # Edit .env and set DATABASE_URL and USDA_API_KEY
   uvicorn app.main:app --reload

2) Frontend
   cd ../frontend
   npm install
   npm run dev -- --port 5174

Seed demo data:
   psql -U postgres -d nutritrack -f seed.sql

Backend: http://localhost:8000
Frontend: http://localhost:5174