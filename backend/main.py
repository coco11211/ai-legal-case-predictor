from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import logging
from typing import List

from database import engine, Base, get_db
from models import CaseCreate, CaseUpdate, CaseResponse, PredictionResponse, StatsResponse
from crud import (
    create_case,
    get_case,
    get_cases,
    update_case,
    delete_case,
    get_statistics,
)
from predictor import LegalCasePredictor

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Global predictor instance
predictor = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan handler"""
    global predictor

    # Startup
    logger.info("Starting AI Legal Case Predictor API...")

    # Create database tables
    Base.metadata.create_all(bind=engine)
    logger.info("Database tables created")

    # Initialize ML predictor
    predictor = LegalCasePredictor()
    logger.info("ML predictor initialized")

    yield

    # Shutdown
    logger.info("Shutting down API...")

app = FastAPI(
    title="AI Legal Case Predictor API",
    description="Backend API for AI-powered legal case outcome prediction",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "AI Legal Case Predictor API",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}

@app.post("/api/cases", response_model=CaseResponse)
async def create_case_endpoint(case: CaseCreate):
    """Create a new legal case"""
    try:
        db = next(get_db())
        new_case = create_case(db, case)
        logger.info(f"Created case: {new_case.case_number}")
        return new_case
    except Exception as e:
        logger.error(f"Error creating case: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/cases", response_model=List[CaseResponse])
async def get_cases_endpoint():
    """Get all legal cases"""
    try:
        db = next(get_db())
        cases = get_cases(db)
        return cases
    except Exception as e:
        logger.error(f"Error fetching cases: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/cases/{case_id}", response_model=CaseResponse)
async def get_case_endpoint(case_id: int):
    """Get a specific legal case"""
    try:
        db = next(get_db())
        case = get_case(db, case_id)
        if not case:
            raise HTTPException(status_code=404, detail="Case not found")
        return case
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching case {case_id}: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.put("/api/cases/{case_id}", response_model=CaseResponse)
async def update_case_endpoint(case_id: int, case_update: CaseUpdate):
    """Update a legal case"""
    try:
        db = next(get_db())
        updated_case = update_case(db, case_id, case_update)
        if not updated_case:
            raise HTTPException(status_code=404, detail="Case not found")
        logger.info(f"Updated case: {case_id}")
        return updated_case
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating case {case_id}: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.delete("/api/cases/{case_id}")
async def delete_case_endpoint(case_id: int):
    """Delete a legal case"""
    try:
        db = next(get_db())
        success = delete_case(db, case_id)
        if not success:
            raise HTTPException(status_code=404, detail="Case not found")
        logger.info(f"Deleted case: {case_id}")
        return {"message": "Case deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting case {case_id}: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/predict", response_model=PredictionResponse)
async def predict_case_outcome(case: CaseCreate):
    """Predict the outcome of a legal case"""
    try:
        if predictor is None:
            raise HTTPException(status_code=503, detail="Predictor not initialized")

        prediction = predictor.predict(case.model_dump())
        logger.info(f"Predicted case: {case.case_number}")
        return prediction
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error predicting case: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/stats", response_model=StatsResponse)
async def get_stats_endpoint():
    """Get case statistics"""
    try:
        db = next(get_db())
        stats = get_statistics(db)
        return stats
    except Exception as e:
        logger.error(f"Error fetching statistics: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
