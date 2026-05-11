import gymnasium as gym
from gymnasium import spaces
import numpy as np
import pandas as pd

class StockTradingEnv(gym.Env):
    """A stock trading environment for OpenAI gym"""
    metadata = {'render.modes': ['human']}

    def __init__(self, df: pd.DataFrame, initial_balance=10000):
        super(StockTradingEnv, self).__init__()
        
        self.df = df
        self.initial_balance = initial_balance
        
        # Actions of the format Buy x%, Sell x%, Hold, etc.
        # To simplify, we use discrete actions: 0=Hold, 1=Buy, 2=Sell
        self.action_space = spaces.Discrete(3)
        
        # Prices contains the OHLC values for the last five prices
        # Shape: (window_size, features)
        self.window_size = 5
        
        # Observations: (Open, High, Low, Close, Volume)
        # We assume the dataframe has these columns
        self.features = 5
        
        self.observation_space = spaces.Box(
            low=0, high=1, shape=(self.window_size, self.features), dtype=np.float32
        )

    def reset(self, seed=None, options=None):
        super().reset(seed=seed)
        self.balance = self.initial_balance
        self.net_worth = self.initial_balance
        self.max_net_worth = self.initial_balance
        self.shares_held = 0
        self.current_step = self.window_size
        
        return self._next_observation(), {}

    def _next_observation(self):
        # Get the data window
        obs = self.df.iloc[self.current_step - self.window_size:self.current_step][
            ['Open', 'High', 'Low', 'Close', 'Volume']
        ].values
        
        # Normalize (simplistic max normalization for the window)
        obs_max = np.max(obs, axis=0)
        obs_max[obs_max == 0] = 1 # avoid division by zero
        obs = obs / obs_max
        
        return obs.astype(np.float32)

    def step(self, action):
        self.current_step += 1
        
        if self.current_step >= len(self.df):
            return self._next_observation(), 0, True, False, {}

        current_price = self.df.iloc[self.current_step]["Close"]
        
        prev_net_worth = self.net_worth

        # Execute action
        if action == 1: # Buy
            shares_bought = self.balance // current_price
            self.balance -= shares_bought * current_price
            self.shares_held += shares_bought
        elif action == 2: # Sell
            self.balance += self.shares_held * current_price
            self.shares_held = 0
            
        self.net_worth = self.balance + self.shares_held * current_price
        
        # Reward is the change in net worth
        reward = self.net_worth - prev_net_worth
        
        done = self.net_worth <= 0 or self.current_step >= len(self.df) - 1
        
        return self._next_observation(), float(reward), bool(done), False, {}
