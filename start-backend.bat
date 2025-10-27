@echo off
cd /d C:\Users\utyag\geospatial-ai-platform\backend
python -m uvicorn main:app --reload --port 8000
