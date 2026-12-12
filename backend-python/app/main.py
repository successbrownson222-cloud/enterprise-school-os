from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import stats_routes, predict_routes

app = FastAPI(title="School OS - AI + Stats")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(stats_routes.router)
app.include_router(predict_routes.router)

@app.get("/")
def root():
    return {"message": "School OS Python AI + Stats Running 🧠"}

@app.get("/health")
def health():
    return {"status": "ok", "service": "python-ai"}