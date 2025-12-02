import random
from datetime import datetime, timedelta
from typing import List, Dict

class PricingService:
    def predict_price(self, origin: str, destination: str, mode: str, date: datetime) -> Dict[str, float]:
        """
        Predicts the freight price for a given lane and date.
        For MVP, this uses a mock model with some randomization based on distance (mocked) and seasonality.
        """
        # Mock base price based on "distance" (hash of names)
        base_distance = (hash(origin) + hash(destination)) % 10000
        base_price = base_distance * 0.5 if mode == "Air" else base_distance * 0.1
        
        # Seasonality factor (mock)
        month = date.month
        seasonality = 1.0 + (0.2 if month in [11, 12] else 0.0)
        
        # Volatility
        volatility = random.uniform(0.9, 1.1)
        
        predicted_price = abs(base_price * seasonality * volatility)
        
        return {
            "price": round(predicted_price, 2),
            "currency": "USD",
            "confidence_score": round(random.uniform(0.8, 0.99), 2)
        }

    def get_historical_trends(self, origin: str, destination: str) -> List[Dict]:
        """
        Returns historical price trends for the last 12 months.
        """
        trends = []
        today = datetime.now()
        for i in range(12):
            date = today - timedelta(days=30 * i)
            price_data = self.predict_price(origin, destination, "Sea", date)
            trends.append({
                "date": date.strftime("%Y-%m-%d"),
                "price": price_data["price"]
            })
        return list(reversed(trends))

pricing_service = PricingService()
