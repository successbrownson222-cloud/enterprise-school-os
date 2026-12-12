from fastapi import APIRouter
from app.services.prediction_service import predict_performance, predict_batch
from pydantic import BaseModel
from typing import List

router = APIRouter(prefix="/api/predict", tags=["AI Prediction"])

class OneStudent(BaseModel):
    student_name: str
    subject: str
    score: int
    attendance: int = 90

@router.post("/performance")
def predict_one(data: OneStudent):
    pred = predict_performance(data.score, data.attendance)
    return {"student": data.student_name, "subject": data.subject, **pred}

@router.post("/batch")
def predict_many(students: List[OneStudent]):
    return predict_batch([s.dict() for s in students])

@router.get("/at-risk")
def at_risk():
    # Example: who needs help right now
    sample = [
        {"student_name": "Chiamaka Okonkwo", "subject": "Maths", "score": 92, "attendance": 98},
        {"student_name": "Musa Abdullahi", "subject": "English", "score": 45, "attendance": 70},
        {"student_name": "Fatima Bello", "subject": "Science", "score": 62, "attendance": 82},
    ]
    return predict_batch(sample)