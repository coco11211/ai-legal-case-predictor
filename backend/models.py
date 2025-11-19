from pydantic import BaseModel, Field
from typing import Optional, List, Dict
from datetime import datetime

class CaseBase(BaseModel):
    case_number: str
    title: str
    case_type: str
    jurisdiction: str
    court: str
    filing_date: str
    description: str
    plaintiff: str
    defendant: str
    judge: Optional[str] = None
    lawyer: Optional[str] = None
    facts: str
    legal_issues: List[str]
    precedents: List[str] = []

class CaseCreate(CaseBase):
    pass

class CaseUpdate(BaseModel):
    case_number: Optional[str] = None
    title: Optional[str] = None
    case_type: Optional[str] = None
    jurisdiction: Optional[str] = None
    court: Optional[str] = None
    filing_date: Optional[str] = None
    description: Optional[str] = None
    plaintiff: Optional[str] = None
    defendant: Optional[str] = None
    judge: Optional[str] = None
    lawyer: Optional[str] = None
    facts: Optional[str] = None
    legal_issues: Optional[List[str]] = None
    precedents: Optional[List[str]] = None

class PredictionFactor(BaseModel):
    name: str
    impact: float
    description: str

class SimilarCase(BaseModel):
    case_number: str
    similarity: float
    outcome: str

class PredictionResult(BaseModel):
    outcome: str
    confidence: float
    probability: Dict[str, float]
    factors: List[PredictionFactor]
    estimated_duration: int
    risk_level: str
    recommendations: List[str]
    similar_cases: List[SimilarCase]

class CaseResponse(CaseBase):
    id: int
    prediction: Optional[PredictionResult] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class PredictionResponse(PredictionResult):
    pass

class StatsResponse(BaseModel):
    total_cases: int
    by_outcome: Dict[str, int]
    by_type: Dict[str, int]
    by_jurisdiction: Dict[str, int]
    average_confidence: float
    accuracy_rate: float
