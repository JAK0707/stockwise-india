from fastapi import APIRouter, HTTPException
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from ml.predict import generate_prediction, STOCK_PROFILES

router = APIRouter()

SUPPORTED_SYMBOLS = list(STOCK_PROFILES.keys())


@router.get("/")
async def list_stocks():
    """List all supported stock symbols"""
    return {"symbols": SUPPORTED_SYMBOLS}


@router.get("/all")
async def get_all_predictions():
    """Get RL predictions for all supported stocks"""
    results = []
    for symbol in SUPPORTED_SYMBOLS:
        try:
            results.append(generate_prediction(symbol))
        except Exception as e:
            results.append({"symbol": symbol, "error": str(e)})
    return {"predictions": results, "count": len(results)}


@router.get("/{symbol}")
async def get_prediction(symbol: str):
    """Get RL-based stock prediction for a symbol"""
    try:
        return generate_prediction(symbol)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
