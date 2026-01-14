from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS (keep this)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CarbonInput(BaseModel):
    travel_km: float
    electricity_kwh: float

@app.post("/carbon")
def calculate_carbon(data: CarbonInput):
    travel_emission = data.travel_km * 0.21
    electricity_emission = data.electricity_kwh * 0.82

    total = travel_emission + electricity_emission

    tips = []
    if data.travel_km > 10:
        tips.append("Use public transport or carpool when possible.")
    if data.electricity_kwh > 5:
        tips.append("Switch off unused appliances and use LED bulbs.")

    return {
        "carbon_kg": round(total, 2),
        "tips": tips
    }
