from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional
from app.services.pricing import pricing_service

router = APIRouter()

class PriceRequest(BaseModel):
    origin: str
    destination: str
    mode: str = "Sea"
    date: Optional[datetime] = None

class PriceResponse(BaseModel):
    origin: str
    destination: str
    mode: str
    price: float
    currency: str
    confidence_score: float
    prediction_date: datetime

@router.post("/predict", response_model=PriceResponse)
def predict_price(request: PriceRequest):
    target_date = request.date or datetime.now()
    result = pricing_service.predict_price(request.origin, request.destination, request.mode, target_date)
    
    return {
        "origin": request.origin,
        "destination": request.destination,
        "mode": request.mode,
        "price": result["price"],
        "currency": result["currency"],
        "confidence_score": result["confidence_score"],
        "prediction_date": target_date
    }

@router.get("/trends")
def get_trends(origin: str, destination: str):
    return pricing_service.get_historical_trends(origin, destination)
