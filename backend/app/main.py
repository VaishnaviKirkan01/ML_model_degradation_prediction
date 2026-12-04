
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.endpoints.degradation import router as degradation_router

app = FastAPI(
    title="NEURAL WATCH API",
    description="AI Model Performance Degradation Prediction API",
    version="1.0.0"
)

# Allow requests from the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "NEURAL WATCH API is running",
        "status": "online"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "NEURAL WATCH",
        "model_connection": "pending"
    }

app.include_router(
    degradation_router,
    prefix="/api/degradation",
    tags=["Degradation Prediction"]
)