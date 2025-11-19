from sqlalchemy.orm import Session
from database import Case
from models import CaseCreate, CaseUpdate, StatsResponse
from typing import List, Optional
import json

def create_case(db: Session, case: CaseCreate) -> Case:
    """Create a new case in the database"""
    db_case = Case(
        case_number=case.case_number,
        title=case.title,
        case_type=case.case_type,
        jurisdiction=case.jurisdiction,
        court=case.court,
        filing_date=case.filing_date,
        description=case.description,
        plaintiff=case.plaintiff,
        defendant=case.defendant,
        judge=case.judge,
        lawyer=case.lawyer,
        facts=case.facts,
        legal_issues=case.legal_issues,
        precedents=case.precedents,
    )
    db.add(db_case)
    db.commit()
    db.refresh(db_case)
    return db_case

def get_case(db: Session, case_id: int) -> Optional[Case]:
    """Get a case by ID"""
    return db.query(Case).filter(Case.id == case_id).first()

def get_cases(db: Session, skip: int = 0, limit: int = 100) -> List[Case]:
    """Get all cases"""
    return db.query(Case).offset(skip).limit(limit).all()

def update_case(db: Session, case_id: int, case_update: CaseUpdate) -> Optional[Case]:
    """Update a case"""
    db_case = db.query(Case).filter(Case.id == case_id).first()
    if not db_case:
        return None

    update_data = case_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_case, field, value)

    db.commit()
    db.refresh(db_case)
    return db_case

def delete_case(db: Session, case_id: int) -> bool:
    """Delete a case"""
    db_case = db.query(Case).filter(Case.id == case_id).first()
    if not db_case:
        return False

    db.delete(db_case)
    db.commit()
    return True

def get_statistics(db: Session) -> StatsResponse:
    """Get case statistics"""
    cases = db.query(Case).all()
    total_cases = len(cases)

    if total_cases == 0:
        return StatsResponse(
            total_cases=0,
            by_outcome={
                "plaintiff_wins": 0,
                "defendant_wins": 0,
                "settlement": 0,
                "dismissed": 0,
            },
            by_type={},
            by_jurisdiction={},
            average_confidence=0.0,
            accuracy_rate=0.0,
        )

    # Count outcomes
    by_outcome = {
        "plaintiff_wins": 0,
        "defendant_wins": 0,
        "settlement": 0,
        "dismissed": 0,
    }

    by_type = {}
    by_jurisdiction = {}
    total_confidence = 0.0
    cases_with_prediction = 0

    for case in cases:
        # Count by type
        if case.case_type in by_type:
            by_type[case.case_type] += 1
        else:
            by_type[case.case_type] = 1

        # Count by jurisdiction
        if case.jurisdiction in by_jurisdiction:
            by_jurisdiction[case.jurisdiction] += 1
        else:
            by_jurisdiction[case.jurisdiction] = 1

        # Process predictions
        if case.prediction:
            prediction = case.prediction if isinstance(case.prediction, dict) else json.loads(case.prediction)
            outcome = prediction.get("outcome", "")
            if outcome in by_outcome:
                by_outcome[outcome] += 1

            confidence = prediction.get("confidence", 0.0)
            total_confidence += confidence
            cases_with_prediction += 1

    average_confidence = total_confidence / cases_with_prediction if cases_with_prediction > 0 else 0.0

    # Mock accuracy rate (in production, this would be calculated from actual outcomes)
    accuracy_rate = 0.85

    return StatsResponse(
        total_cases=total_cases,
        by_outcome=by_outcome,
        by_type=by_type,
        by_jurisdiction=by_jurisdiction,
        average_confidence=average_confidence,
        accuracy_rate=accuracy_rate,
    )
