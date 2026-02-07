// Mock stock data for Indian stocks
export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap: string;
  status: 'bullish' | 'bearish' | 'neutral';
}

export const popularStocks: Stock[] = [
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries',
    price: 2847.55,
    change: 45.30,
    changePercent: 1.62,
    volume: '8.2M',
    marketCap: '₹19.3L Cr',
    status: 'bullish',
  },
  {
    symbol: 'TCS',
    name: 'Tata Consultancy Services',
    price: 4125.80,
    change: -28.15,
    changePercent: -0.68,
    volume: '2.1M',
    marketCap: '₹14.9L Cr',
    status: 'bearish',
  },
  {
    symbol: 'INFY',
    name: 'Infosys',
    price: 1876.45,
    change: 12.90,
    changePercent: 0.69,
    volume: '5.4M',
    marketCap: '₹7.8L Cr',
    status: 'bullish',
  },
  {
    symbol: 'HDFCBANK',
    name: 'HDFC Bank',
    price: 1654.20,
    change: 0.00,
    changePercent: 0.00,
    volume: '6.8M',
    marketCap: '₹12.5L Cr',
    status: 'neutral',
  },
  {
    symbol: 'ICICIBANK',
    name: 'ICICI Bank',
    price: 1089.75,
    change: 18.45,
    changePercent: 1.72,
    volume: '9.1M',
    marketCap: '₹7.6L Cr',
    status: 'bullish',
  },
  {
    symbol: 'TATAMOTORS',
    name: 'Tata Motors',
    price: 785.30,
    change: -12.60,
    changePercent: -1.58,
    volume: '12.3M',
    marketCap: '₹2.9L Cr',
    status: 'bearish',
  },
];

// Mock candlestick data for chart
export interface CandleData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export const generateMockCandleData = (days: number = 30): CandleData[] => {
  const data: CandleData[] = [];
  let basePrice = 2800;
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    const volatility = Math.random() * 60 - 30;
    const open = basePrice + volatility;
    const close = open + (Math.random() * 80 - 40);
    const high = Math.max(open, close) + Math.random() * 30;
    const low = Math.min(open, close) - Math.random() * 30;
    const volume = Math.floor(Math.random() * 10000000) + 2000000;

    data.push({
      date: date.toISOString().split('T')[0],
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume,
    });

    basePrice = close;
  }

  return data;
};

// Mock price history for line chart
export interface PricePoint {
  time: string;
  price: number;
}

export const generatePriceHistory = (hours: number = 24): PricePoint[] => {
  const data: PricePoint[] = [];
  let price = 2847.55;
  const now = new Date();

  for (let i = hours; i >= 0; i--) {
    const time = new Date(now);
    time.setHours(time.getHours() - i);
    
    price += (Math.random() * 20 - 10);
    
    data.push({
      time: time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      price: Math.round(price * 100) / 100,
    });
  }

  return data;
};
