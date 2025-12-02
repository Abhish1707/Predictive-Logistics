from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base import Base

class Lane(Base):
    id = Column(Integer, primary_key=True, index=True)
    origin = Column(String, index=True)
    destination = Column(String, index=True)
    mode = Column(String)  # Air, Sea, Road
    distance_km = Column(Float, nullable=True)
    
    quotes = relationship("Quote", back_populates="lane")

class Quote(Base):
    id = Column(Integer, primary_key=True, index=True)
    lane_id = Column(Integer, ForeignKey("lane.id"))
    price = Column(Float)
    currency = Column(String, default="USD")
    valid_until = Column(DateTime)
    created_at = Column(DateTime, server_default=func.now())
    
    lane = relationship("Lane", back_populates="quotes")
