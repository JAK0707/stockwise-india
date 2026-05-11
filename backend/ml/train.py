import os
import pandas as pd
import yfinance as yf
from stable_baselines3 import PPO
from stable_baselines3.common.vec_env import DummyVecEnv
from stable_baselines3.common.callbacks import EvalCallback, CheckpointCallback
from env import StockTradingEnv


def fetch_data(symbol: str, start: str, end: str) -> pd.DataFrame:
    print(f"Fetching data for {symbol}...")
    df = yf.download(symbol, start=start, end=end, auto_adjust=True, progress=False)

    if isinstance(df.columns, pd.MultiIndex):
        df.columns = df.columns.get_level_values(0)

    df = df.dropna()

    if df.empty:
        raise ValueError(f"No data for '{symbol}'. Check ticker/date range.")

    print(f"Fetched {len(df)} rows | {df.index[0].date()} → {df.index[-1].date()}")
    return df


def make_env(df):
    def _init():
        return StockTradingEnv(df)
    return _init


def train_model(
    symbol          = "RELIANCE.NS",
    start           = "2020-01-01",
    end             = "2024-01-01",
    total_timesteps = 100_000,
    save_dir        = None,
):
    # Default save dir is the backend root (one level above this file's ml/ folder)
    if save_dir is None:
        save_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    df    = fetch_data(symbol, start, end)
    split = int(len(df) * 0.8)
    train_df, eval_df = df.iloc[:split].copy(), df.iloc[split:].copy()
    print(f"Train: {len(train_df)} rows | Eval: {len(eval_df)} rows")

    train_env = DummyVecEnv([make_env(train_df)])
    eval_env  = DummyVecEnv([make_env(eval_df)])

    os.makedirs(f"{save_dir}/checkpoints", exist_ok=True)
    os.makedirs(f"{save_dir}/best_model",  exist_ok=True)
    os.makedirs(f"{save_dir}/logs",        exist_ok=True)

    checkpoint_cb = CheckpointCallback(
        save_freq=10_000,
        save_path=f"{save_dir}/checkpoints",
        name_prefix="ppo_stock",
    )
    eval_cb = EvalCallback(
        eval_env,
        best_model_save_path=f"{save_dir}/best_model",
        log_path=f"{save_dir}/logs",
        eval_freq=5_000,
        deterministic=True,
        render=False,
    )

    model = PPO(
        "MlpPolicy", train_env,
        learning_rate   = 3e-4,
        n_steps         = 2048,
        batch_size      = 64,
        n_epochs        = 10,
        gamma           = 0.99,
        gae_lambda      = 0.95,
        clip_range      = 0.2,
        ent_coef        = 0.01,
        verbose         = 1,
    )

    print(f"\nTraining for {total_timesteps:,} timesteps...")
    model.learn(
        total_timesteps=total_timesteps,
        callback=[checkpoint_cb, eval_cb],
    )

    path = os.path.join(save_dir, "ppo_stock_final")
    model.save(path)
    print(f"\nSaved → {path}.zip")
    return model


if __name__ == "__main__":
    train_model()
