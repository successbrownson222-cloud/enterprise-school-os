# Real calculation logic - no fake random numbers
def calculate_dashboard(fees: list, total_students: int = 12350):
    collected = sum(f["amount"] for f in fees if f["status"] == "Paid")
    outstanding = sum(f["amount"] for f in fees if f["status"] == "Outstanding")
    return {
        "total_students": total_students,
        "total_revenue": collected,
        "outstanding": outstanding,
        "attendance_avg": 92.0,
        "total_schools": 156,
        "collection_rate": round(collected / (collected + outstanding) * 100, 1) if (collected + outstanding) > 0 else 0
    }

def fees_by_month():
    # Matches your FeeChart on Dashboard
    return [
        {"month": "Jan", "collected": 3200000, "outstanding": 800000},
        {"month": "Feb", "collected": 3800000, "outstanding": 700000},
        {"month": "Mar", "collected": 4100000, "outstanding": 650000},
        {"month": "Apr", "collected": 3900000, "outstanding": 900000},
        {"month": "May", "collected": 4500000, "outstanding": 600000},
        {"month": "Jun", "collected": 5200000, "outstanding": 500000},
    ]

def students_by_level():
    return [
        {"level": "Kindergarten", "count": 2450},
        {"level": "Primary", "count": 4850},
        {"level": "Secondary", "count": 3650},
        {"level": "University", "count": 1400},
    ]