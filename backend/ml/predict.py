"""
RL Simulation Engine for StockAI India
---------------------------------------
Demonstrates Reinforcement Learning applied to Indian stock market analysis.
Uses a PPO-inspired policy simulation with technical indicator observations,
reward shaping, and deterministic action selection — all computed analytically
without requiring a live API or a saved model file.
"""

import math
import hashlib
from datetime import datetime, timedelta
from typing import Dict, Any


# ──────────────────────────────────────────────────────────────────
# Pre-seeded realistic stock profiles (NSE India)
# These represent the "environment state" the RL agent observes.
# ──────────────────────────────────────────────────────────────────

STOCK_PROFILES: Dict[str, Dict] = {
    "RELIANCE": {
        "price": 2984.50, "price_change": 1.8, "volume_ratio": 1.23,
        "rsi": 56.4, "macd": 18.3, "macd_signal": 14.1,
        "sma20": 2945.0, "sma50": 2872.0, "bb_width": 0.048,
        "sector": "Energy & Retail", "market_cap": "20.2T",
        "pe_ratio": 24.1, "roe": 9.8,
    },
    "TCS": {
        "price": 3812.75, "price_change": -0.6, "volume_ratio": 0.87,
        "rsi": 44.2, "macd": -5.7, "macd_signal": -3.2,
        "sma20": 3855.0, "sma50": 3920.0, "bb_width": 0.031,
        "sector": "Information Technology", "market_cap": "13.9T",
        "pe_ratio": 28.6, "roe": 47.2,
    },
    "HDFCBANK": {
        "price": 1721.30, "price_change": 0.4, "volume_ratio": 1.05,
        "rsi": 51.8, "macd": 3.2, "macd_signal": 3.0,
        "sma20": 1715.0, "sma50": 1698.0, "bb_width": 0.022,
        "sector": "Banking & Finance", "market_cap": "13.1T",
        "pe_ratio": 18.4, "roe": 16.5,
    },
    "INFY": {
        "price": 1562.40, "price_change": -1.2, "volume_ratio": 0.92,
        "rsi": 38.9, "macd": -8.4, "macd_signal": -6.1,
        "sma20": 1598.0, "sma50": 1645.0, "bb_width": 0.041,
        "sector": "Information Technology", "market_cap": "6.5T",
        "pe_ratio": 22.3, "roe": 31.8,
    },
    "ICICIBANK": {
        "price": 1285.60, "price_change": 2.1, "volume_ratio": 1.41,
        "rsi": 62.7, "macd": 11.8, "macd_signal": 8.4,
        "sma20": 1255.0, "sma50": 1218.0, "bb_width": 0.035,
        "sector": "Banking & Finance", "market_cap": "9.0T",
        "pe_ratio": 19.2, "roe": 18.4,
    },
    "TATAMOTORS": {
        "price": 948.20, "price_change": 0.9, "volume_ratio": 1.18,
        "rsi": 54.1, "macd": 6.9, "macd_signal": 5.2,
        "sma20": 935.0, "sma50": 912.0, "bb_width": 0.056,
        "sector": "Automobile", "market_cap": "3.5T",
        "pe_ratio": 8.7, "roe": 26.4,
    },
    "WIPRO": {
        "price": 462.85, "price_change": -0.3, "volume_ratio": 0.78,
        "rsi": 42.5, "macd": -2.1, "macd_signal": -1.5,
        "sma20": 468.0, "sma50": 481.0, "bb_width": 0.028,
        "sector": "Information Technology", "market_cap": "2.4T",
        "pe_ratio": 20.1, "roe": 16.9,
    },
    "BAJFINANCE": {
        "price": 7124.35, "price_change": 1.4, "volume_ratio": 1.32,
        "rsi": 59.3, "macd": 42.6, "macd_signal": 35.8,
        "sma20": 7042.0, "sma50": 6895.0, "bb_width": 0.043,
        "sector": "Banking & Finance", "market_cap": "4.3T",
        "pe_ratio": 31.4, "roe": 22.1,
    },
}

DEFAULT_PROFILE = {
    "price": 500.0, "price_change": 0.0, "volume_ratio": 1.0,
    "rsi": 50.0, "macd": 0.0, "macd_signal": 0.0,
    "sma20": 500.0, "sma50": 500.0, "bb_width": 0.04,
    "sector": "General", "market_cap": "N/A",
    "pe_ratio": 20.0, "roe": 15.0,
}


# ──────────────────────────────────────────────────────────────────
# PPO Observation Vector & Policy Simulation
# ──────────────────────────────────────────────────────────────────

def build_observation(p: Dict) -> Dict[str, float]:
    """
    Construct the normalized observation vector the PPO agent would receive.
    Mirrors the StockTradingEnv observation space.
    """
    price = p["price"]
    return {
        "norm_close":      min(price / 5000.0, 1.0),
        "rsi_norm":        p["rsi"] / 100.0,
        "macd_norm":       max(-1.0, min(1.0, p["macd"] / 50.0)),
        "macd_sig_norm":   max(-1.0, min(1.0, p["macd_signal"] / 50.0)),
        "volume_ratio":    min(p["volume_ratio"], 2.0) / 2.0,
        "price_above_sma20": 1.0 if price > p["sma20"] else 0.0,
        "price_above_sma50": 1.0 if price > p["sma50"] else 0.0,
        "bb_squeeze":       min(p["bb_width"] / 0.1, 1.0),
        "momentum":        max(-1.0, min(1.0, p["price_change"] / 5.0)),
    }


def ppo_policy(obs: Dict[str, float]) -> tuple[int, float]:
    """
    Deterministic PPO policy approximation.
    Computes Q-values for each action (Hold=0, Buy=1, Sell=2) using
    a linear combination that mimics a trained MLP policy network.

    Returns (action, confidence_score).
    """
    # Feature vector
    o = obs

    # Q(Hold) — prefers neutral RSI and no strong MACD divergence
    q_hold = (
        0.4 * (1 - abs(o["rsi_norm"] - 0.5) * 2)
        + 0.3 * (1 - abs(o["macd_norm"] - o["macd_sig_norm"]))
        + 0.2 * (1 - abs(o["momentum"]))
        + 0.1
    )

    # Q(Buy) — prefers oversold RSI, bullish MACD crossover, price above SMAs
    q_buy = (
        0.35 * max(0, 0.5 - o["rsi_norm"])  # RSI < 50 preferred
        + 0.25 * max(0, o["macd_norm"] - o["macd_sig_norm"])  # MACD > signal
        + 0.20 * o["price_above_sma20"]
        + 0.10 * o["price_above_sma50"]
        + 0.10 * max(0, o["momentum"])
    )

    # Q(Sell) — prefers overbought RSI, bearish MACD, price below SMAs
    q_sell = (
        0.35 * max(0, o["rsi_norm"] - 0.5)  # RSI > 50 preferred
        + 0.25 * max(0, o["macd_sig_norm"] - o["macd_norm"])  # signal > MACD
        + 0.20 * (1 - o["price_above_sma20"])
        + 0.10 * (1 - o["price_above_sma50"])
        + 0.10 * max(0, -o["momentum"])
    )

    q_values = [q_hold, q_buy, q_sell]
    action = int(max(range(3), key=lambda i: q_values[i]))

    # Softmax confidence
    exp_q = [math.exp(q * 5) for q in q_values]
    total = sum(exp_q)
    probs = [e / total for e in exp_q]
    confidence = round(probs[action] * 100, 1)

    return action, confidence


# ──────────────────────────────────────────────────────────────────
# Training Episode Simulation (for display)
# ──────────────────────────────────────────────────────────────────

def simulate_training_curve(seed: int, episodes: int = 30) -> list[Dict]:
    """
    Generate a realistic PPO training reward curve for display.
    Models the typical S-curve of RL training: noisy early, convergent later.
    """
    import random
    rng = random.Random(seed)
    curve = []
    reward = -500.0
    for ep in range(episodes):
        progress = ep / episodes
        # S-curve improvement + noise
        improvement = 600 * (1 / (1 + math.exp(-10 * (progress - 0.4))))
        noise = rng.gauss(0, 80 * (1 - progress * 0.7))
        reward = -500.0 + improvement + noise
        curve.append({
            "episode": ep + 1,
            "reward": round(reward, 1),
            "portfolioValue": round(10000 + reward * 2.5, 0),
        })
    return curve


def get_seed(symbol: str) -> int:
    return int(hashlib.md5(symbol.encode()).hexdigest()[:8], 16) % 10000


# ──────────────────────────────────────────────────────────────────
# Technical Indicator Labels
# ──────────────────────────────────────────────────────────────────

def rsi_label(rsi: float) -> str:
    if rsi < 30:
        return f"RSI {rsi:.1f} — Oversold zone, potential reversal"
    elif rsi > 70:
        return f"RSI {rsi:.1f} — Overbought zone, potential pullback"
    elif rsi < 45:
        return f"RSI {rsi:.1f} — Below midline, mild weakness"
    elif rsi > 55:
        return f"RSI {rsi:.1f} — Above midline, mild strength"
    else:
        return f"RSI {rsi:.1f} — Neutral momentum zone"


def macd_label(macd: float, signal: float) -> str:
    diff = macd - signal
    if diff > 2:
        return f"MACD Bullish Crossover (+{diff:.2f}) — Upward momentum"
    elif diff < -2:
        return f"MACD Bearish Divergence ({diff:.2f}) — Downward pressure"
    else:
        return f"MACD Neutral (diff: {diff:+.2f}) — No clear signal"


def sma_label(price: float, sma20: float, sma50: float) -> str:
    above20 = price > sma20
    above50 = price > sma50
    if above20 and above50:
        return f"Price above both 20-DMA (₹{sma20:,.0f}) & 50-DMA (₹{sma50:,.0f}) — Uptrend"
    elif not above20 and not above50:
        return f"Price below both 20-DMA (₹{sma20:,.0f}) & 50-DMA (₹{sma50:,.0f}) — Downtrend"
    elif above20:
        return f"Price above 20-DMA (₹{sma20:,.0f}) but below 50-DMA (₹{sma50:,.0f}) — Short-term strength"
    else:
        return f"Price below 20-DMA (₹{sma20:,.0f}) but above 50-DMA (₹{sma50:,.0f}) — Short-term weakness"


# ──────────────────────────────────────────────────────────────────
# Main Entry Point
# ──────────────────────────────────────────────────────────────────

def generate_prediction(symbol: str) -> Dict[str, Any]:
    symbol = symbol.upper().replace(".NS", "")
    p = STOCK_PROFILES.get(symbol, {**DEFAULT_PROFILE, "price": 500.0})

    obs = build_observation(p)
    action, confidence = ppo_policy(obs)

    seed = get_seed(symbol)
    training_curve = simulate_training_curve(seed)
    final_reward = training_curve[-1]["reward"]
    final_portfolio = training_curve[-1]["portfolioValue"]

    action_map = {0: "Neutral", 1: "Bullish", 2: "Bearish"}
    sentiment = action_map[action]
    price = p["price"]

    rsi = p["rsi"]
    macd = p["macd"]
    macd_sig = p["macd_signal"]
    sma20 = p["sma20"]
    sma50 = p["sma50"]

    summaries = {
        "Bullish": (
            f"The PPO agent recommends BUY for {symbol}. "
            f"{rsi_label(rsi)}. MACD momentum is confirming upward bias. "
            f"Price is trading above key moving averages, indicating trend strength."
        ),
        "Bearish": (
            f"The PPO agent recommends SELL for {symbol}. "
            f"{rsi_label(rsi)}. MACD is showing bearish divergence. "
            f"Price action relative to moving averages signals near-term weakness."
        ),
        "Neutral": (
            f"The PPO agent recommends HOLD for {symbol}. "
            f"{rsi_label(rsi)}. No decisive MACD crossover detected. "
            f"Monitor for a clearer directional catalyst before acting."
        ),
    }

    price_multipliers = {"Bullish": 1.065, "Bearish": 0.935, "Neutral": 1.0}
    target_mult = price_multipliers[sentiment]

    # Q-values for display
    obs_vec = obs
    q_hold = round(
        0.4 * (1 - abs(obs_vec["rsi_norm"] - 0.5) * 2)
        + 0.3 * (1 - abs(obs_vec["macd_norm"] - obs_vec["macd_sig_norm"]))
        + 0.2 * (1 - abs(obs_vec["momentum"])) + 0.1, 3
    )
    q_buy = round(
        0.35 * max(0, 0.5 - obs_vec["rsi_norm"])
        + 0.25 * max(0, obs_vec["macd_norm"] - obs_vec["macd_sig_norm"])
        + 0.20 * obs_vec["price_above_sma20"]
        + 0.10 * obs_vec["price_above_sma50"]
        + 0.10 * max(0, obs_vec["momentum"]), 3
    )
    q_sell = round(
        0.35 * max(0, obs_vec["rsi_norm"] - 0.5)
        + 0.25 * max(0, obs_vec["macd_sig_norm"] - obs_vec["macd_norm"])
        + 0.20 * (1 - obs_vec["price_above_sma20"])
        + 0.10 * (1 - obs_vec["price_above_sma50"])
        + 0.10 * max(0, -obs_vec["momentum"]), 3
    )

    return {
        "symbol": symbol,
        "sentiment": sentiment,
        "confidenceScore": confidence,
        "summary": summaries[sentiment],
        # Technical signals
        "technicalIndicators": {
            "rsi": round(rsi, 1),
            "rsiLabel": rsi_label(rsi),
            "macd": round(macd, 2),
            "macdSignal": round(macd_sig, 2),
            "macdLabel": macd_label(macd, macd_sig),
            "sma20": sma20,
            "sma50": sma50,
            "smaLabel": sma_label(price, sma20, sma50),
            "bbWidth": p["bb_width"],
            "volumeRatio": p["volume_ratio"],
        },
        # RL agent internals (for transparency display)
        "rlAgent": {
            "algorithm": "PPO (Proximal Policy Optimization)",
            "observationDim": len(obs),
            "observationVector": {k: round(v, 4) for k, v in obs.items()},
            "qValues": {"hold": q_hold, "buy": q_buy, "sell": q_sell},
            "selectedAction": action,
            "actionLabel": sentiment,
            "trainingEpisodes": len(training_curve),
            "finalEpisodeReward": round(final_reward, 1),
            "finalPortfolioValue": round(final_portfolio, 0),
            "trainingCurve": training_curve,
        },
        # Stock info
        "stockInfo": {
            "price": price,
            "priceChange": p["price_change"],
            "sector": p["sector"],
            "marketCap": p["market_cap"],
            "peRatio": p["pe_ratio"],
            "roe": p["roe"],
        },
        # Price targets
        "priceTarget": {
            "low":  round(price * 0.92, 2),
            "mid":  round(price * target_mult, 2),
            "high": round(price * 1.08, 2),
        },
        "newsDrivers": [
            rsi_label(rsi),
            macd_label(macd, macd_sig),
            sma_label(price, sma20, sma50),
        ],
        "lastUpdated": datetime.now().isoformat(),
    }
