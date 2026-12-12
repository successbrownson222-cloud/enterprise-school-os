from pydantic import BaseModel
from typing import List, Optional

class StudentScore(BaseModel):
    student_name: str
    subject: str
    score: int
    attendance: int = 90  # %

class FeeRecord(BaseModel):
    student_name: str
    amount: float
    status: str  # Paid / Outstanding

class DashboardStats(BaseModel):
    total_students: int
    total_revenue: float
    outstanding: float
    attendance_avg: float
    total_schools: int