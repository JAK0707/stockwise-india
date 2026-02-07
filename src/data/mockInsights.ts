// Mock AI insights data
export interface AIInsight {
  symbol: string;
  sentiment: 'Bullish' | 'Neutral' | 'Bearish';
  summary: string;
  newsDrivers: string[];
  confidenceScore: number;
  lastUpdated: string;
  technicalIndicators: {
    rsi: number;
    macd: string;
    movingAverage: string;
  };
  priceTarget: {
    low: number;
    mid: number;
    high: number;
  };
}

export const mockInsights: Record<string, AIInsight> = {
  RELIANCE: {
    symbol: 'RELIANCE',
    sentiment: 'Bullish',
    summary: 'Reliance Industries shows strong momentum driven by robust performance in Jio Platforms and retail segments. The company\'s green energy initiatives and refinery margins continue to attract institutional investors. Technical indicators suggest continued upward trend with strong support levels.',
    newsDrivers: [
      'Jio Platforms announces 5G expansion to 200 new cities',
      'Reliance Retail reports 25% YoY revenue growth in Q3',
      'Morgan Stanley upgrades target price to ₹3,200',
    ],
    confidenceScore: 78,
    lastUpdated: new Date().toISOString(),
    technicalIndicators: {
      rsi: 62,
      macd: 'Bullish Crossover',
      movingAverage: 'Above 50-DMA',
    },
    priceTarget: {
      low: 2650,
      mid: 3000,
      high: 3200,
    },
  },
  TCS: {
    symbol: 'TCS',
    sentiment: 'Neutral',
    summary: 'TCS faces headwinds from global IT spending slowdown but maintains steady order book. The company\'s diversification into cloud and AI services provides stability. Current valuations appear fair with limited upside in near term.',
    newsDrivers: [
      'TCS wins $500M deal with European bank',
      'Q3 attrition rate drops to 12.5%',
      'Cautious guidance for FY25 amid macro uncertainty',
    ],
    confidenceScore: 65,
    lastUpdated: new Date().toISOString(),
    technicalIndicators: {
      rsi: 48,
      macd: 'Neutral',
      movingAverage: 'At 50-DMA',
    },
    priceTarget: {
      low: 3800,
      mid: 4200,
      high: 4500,
    },
  },
  INFY: {
    symbol: 'INFY',
    sentiment: 'Bullish',
    summary: 'Infosys demonstrates strong execution with improved deal wins in digital transformation. The company\'s focus on cost optimization and margin improvement resonates well with investors. AI-driven productivity gains expected to boost profitability.',
    newsDrivers: [
      'Infosys bags $1.5B multi-year contract with US telecom',
      'Company raises annual revenue guidance by 1%',
      'Strategic partnership announced with NVIDIA for AI solutions',
    ],
    confidenceScore: 72,
    lastUpdated: new Date().toISOString(),
    technicalIndicators: {
      rsi: 58,
      macd: 'Bullish',
      movingAverage: 'Above 20-DMA',
    },
    priceTarget: {
      low: 1700,
      mid: 1950,
      high: 2100,
    },
  },
  HDFCBANK: {
    symbol: 'HDFCBANK',
    sentiment: 'Neutral',
    summary: 'HDFC Bank continues integration of merged entity with focus on deposit mobilization. Asset quality remains pristine but NIM compression concerns persist. Long-term fundamentals intact but near-term growth may be muted.',
    newsDrivers: [
      'RBI approval for new branch expansion in rural areas',
      'Net interest margin stable at 3.4% in Q3',
      'Digital transactions up 40% YoY',
    ],
    confidenceScore: 60,
    lastUpdated: new Date().toISOString(),
    technicalIndicators: {
      rsi: 45,
      macd: 'Neutral',
      movingAverage: 'Below 50-DMA',
    },
    priceTarget: {
      low: 1500,
      mid: 1700,
      high: 1850,
    },
  },
  ICICIBANK: {
    symbol: 'ICICIBANK',
    sentiment: 'Bullish',
    summary: 'ICICI Bank outperforms peers with strong loan growth and improving asset quality. The bank\'s digital initiatives and retail focus drive consistent performance. Analysts remain positive on continued market share gains.',
    newsDrivers: [
      'Retail loan book grows 18% YoY',
      'Gross NPA ratio improves to 2.3%',
      'iMobile Pay crosses 10M monthly active users',
    ],
    confidenceScore: 75,
    lastUpdated: new Date().toISOString(),
    technicalIndicators: {
      rsi: 64,
      macd: 'Bullish Crossover',
      movingAverage: 'Above 200-DMA',
    },
    priceTarget: {
      low: 1000,
      mid: 1150,
      high: 1280,
    },
  },
  TATAMOTORS: {
    symbol: 'TATAMOTORS',
    sentiment: 'Bearish',
    summary: 'Tata Motors faces pressure from JLR weakness in key markets and rising competition in EV segment. Domestic CV demand shows signs of slowdown. Stock may see consolidation before next move.',
    newsDrivers: [
      'JLR Q3 deliveries miss estimates by 8%',
      'EV market share drops to 65% amid competition',
      'Steel prices rise, impacting margins',
    ],
    confidenceScore: 55,
    lastUpdated: new Date().toISOString(),
    technicalIndicators: {
      rsi: 38,
      macd: 'Bearish',
      movingAverage: 'Below 50-DMA',
    },
    priceTarget: {
      low: 680,
      mid: 780,
      high: 850,
    },
  },
};

export const getInsightForStock = (symbol: string): AIInsight => {
  return mockInsights[symbol] || mockInsights.RELIANCE;
};
