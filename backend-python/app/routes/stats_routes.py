from fastapi import APIRouter
from app.services.stats_service import calculate_dashboard, fees_by_month, students_by_level

router = APIRouter(prefix="/api/stats", tags=["Stats"])

# Sample fees - Java will send real fees here later
SAMPLE_FEES = [
    {"student_name": "Chiamaka Okonkwo", "amount": 250000, "status": "Paid"},
    {"student_name": "Musa Abdullahi", "amount": 120000, "status": "Outstanding"},
    {"student_name": "Fatima Bello", "amount": 300000, "status": "Paid"},
]

@router.get("/dashboard")
def dashboard():
    return calculate_dashboard(SAMPLE_FEES)

@router.get("/fees-by-month")
def fees_month():
    return fees_by_month()

@router.get("/students-by-level")
def by_level():
    return students_by_level()