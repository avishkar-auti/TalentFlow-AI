import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.config import settings
from app.database.session import engine
from app.database.base import Base
from app.api.api_v1 import router as api_v1_router
from app.seed import seed_database

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    description="Production Ready 20-Agent Autonomous Recruitment & HR Platform"
)

# Set up CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Router
app.include_router(api_v1_router, prefix=settings.API_V1_STR)

# Uploads directory
os.makedirs("uploads/resumes", exist_ok=True)
os.makedirs("uploads/offers", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

@app.on_event("startup")
def on_startup():
    print("Initializing TalentFlow-AI Database & Seeding Data...")
    try:
        seed_database()
        print("Database Seeding Completed Successfully.")
    except Exception as e:
        print(f"Database seed notice: {e}")

@app.get("/")
def root():
    return {
        "system": "TalentFlow-AI Multi-Agent Recruitment Platform",
        "status": "online",
        "active_agents": 20,
        "docs_url": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
