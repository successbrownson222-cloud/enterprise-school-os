# Simple, explainable AI - same logic schools actually use
def predict_performance(score: int, attendance: int):
    # Risk score 0-100
    risk = 0
    if score < 50:
        risk += 50
    elif score < 65:
        risk += 25
    if attendance < 75:
        risk += 40
    elif attendance < 85:
        risk += 15

    if risk >= 70:
        return {"risk": "HIGH", "risk_score": risk, "action": "Urgent intervention - meet parents + extra lessons"}
    if risk >= 35:
        return {"risk": "MEDIUM", "risk_score": risk, "action": "Monitor + extra practice"}
    return {"risk": "LOW", "risk_score": risk, "action": "On track - keep going"}

def predict_batch(students: list):
    results = []
    for s in students:
        pred = predict_performance(s["score"], s.get("attendance", 90))
        results.append({**s, **pred})
    return results