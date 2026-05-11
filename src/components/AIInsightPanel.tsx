import { useQuery } from '@tanstack/react-query';
import { Brain, TrendingUp, Newspaper, Target, Activity, Loader2, AlertCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface AIInsightPanelProps {
  stockSymbol: string;
}

export interface AIInsight {
  symbol: string;
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
  confidenceScore: number;
  summary: string;
  newsDrivers: string[];
  technicalIndicators: {
    rsi: number;
    macd: number;
    macdLabel: string;
    smaLabel: string;
    volumeRatio: number;
  };
  priceTarget: {
    low: number;
    mid: number;
    high: number;
  };
  lastUpdated: string;
}

export const AIInsightPanel = ({ stockSymbol }: AIInsightPanelProps) => {
  const { data: insight, isLoading, isError } = useQuery<AIInsight>({
    queryKey: ['stockPrediction', stockSymbol],
    queryFn: async () => {
      const response = await fetch(`http://localhost:8000/api/predict/${stockSymbol}`);
      if (!response.ok) {
        throw new Error('Failed to fetch prediction');
      }
      return response.json();
    },
    // Don't refetch on window focus as the RL prediction can be slow and expensive
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const getSentimentStyle = (sentiment: AIInsight['sentiment']) => {
    switch (sentiment) {
      case 'Bullish':
        return 'text-bullish bg-bullish/10 border-bullish/30';
      case 'Bearish':
        return 'text-bearish bg-bearish/10 border-bearish/30';
      default:
        return 'text-neutral bg-neutral/10 border-neutral/30';
    }
  };

  if (isLoading) {
    return (
      <aside className="w-full lg:w-80 shrink-0 border-l border-border bg-card/50 overflow-y-auto flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Brain className="h-4 w-4 text-primary" />
            </div>
            <h2 className="font-semibold text-foreground">RL Prediction</h2>
          </div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-muted-foreground p-8 text-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm">Fetching live data & running Reinforcement Learning agent...</p>
        </div>
      </aside>
    );
  }

  if (isError || !insight) {
    return (
      <aside className="w-full lg:w-80 shrink-0 border-l border-border bg-card/50 overflow-y-auto flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Brain className="h-4 w-4 text-primary" />
            </div>
            <h2 className="font-semibold text-foreground">RL Prediction</h2>
          </div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-muted-foreground p-8 text-center min-h-[400px]">
          <AlertCircle className="h-8 w-8 text-destructive" />
          <p className="text-sm">Make sure the backend is running at http://localhost:8000</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-full lg:w-80 shrink-0 border-l border-border bg-card/50 overflow-y-auto">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Brain className="h-4 w-4 text-primary" />
          </div>
          <h2 className="font-semibold text-foreground">RL Prediction</h2>
        </div>
      </div>

      <div className="p-4 space-y-5">
        {/* Sentiment */}
        <div className="animate-fade-in">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Activity className="h-3.5 w-3.5" />
            <span>MODEL SIGNAL</span>
          </div>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border ${getSentimentStyle(insight.sentiment)}`}>
            <TrendingUp className="h-5 w-5" />
            <span className="text-xl font-bold">{insight.sentiment}</span>
          </div>
        </div>

        {/* Summary */}
        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Brain className="h-3.5 w-3.5" />
            <span>AGENT SUMMARY</span>
          </div>
          <p className="text-sm text-foreground/90 leading-relaxed">
            {insight.summary}
          </p>
        </div>

        {/* Key News Drivers / Features */}
        <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Target className="h-3.5 w-3.5" />
            <span>OBSERVATIONS</span>
          </div>
          <ul className="space-y-2">
            {insight.newsDrivers.map((news, index) => (
              <li 
                key={index}
                className="flex items-start gap-2 text-sm text-foreground/80"
              >
                <span className="text-primary mt-1">•</span>
                <span>{news}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Confidence Score */}
        <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            <div className="flex items-center gap-2">
              <Activity className="h-3.5 w-3.5" />
              <span>CONFIDENCE SCORE</span>
            </div>
            <span className="font-mono text-foreground">{insight.confidenceScore}%</span>
          </div>
          <Progress 
            value={insight.confidenceScore} 
            className="h-2 bg-secondary"
          />
        </div>

        {/* Technical Indicators */}
        <div className="animate-fade-in rounded-lg border border-border bg-secondary/30 p-4" style={{ animationDelay: '0.4s' }}>
          <p className="text-xs text-muted-foreground mb-3">ENVIRONMENT STATE</p>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">RSI (14)</span>
              <span className={`font-mono ${
                insight.technicalIndicators.rsi > 70 ? 'text-bearish' :
                insight.technicalIndicators.rsi < 30 ? 'text-bullish' : 'text-foreground'
              }`}>
                {insight.technicalIndicators.rsi}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">MACD</span>
              <span className={`font-mono text-xs ${
                insight.technicalIndicators.macdLabel?.includes('Bullish') ? 'text-bullish' :
                insight.technicalIndicators.macdLabel?.includes('Bearish') ? 'text-bearish' : 'text-foreground'
              }`}>
                {insight.technicalIndicators.macd}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Moving Avg</span>
              <span className={`font-mono text-xs ${
                insight.technicalIndicators.smaLabel?.includes('above') ? 'text-bullish' :
                insight.technicalIndicators.smaLabel?.includes('below') ? 'text-bearish' : 'text-foreground'
              }`}>
                {insight.technicalIndicators.smaLabel ?? 'N/A'}
              </span>
            </div>
          </div>
        </div>

        {/* Price Targets */}
        <div className="animate-fade-in rounded-lg border border-border bg-secondary/30 p-4" style={{ animationDelay: '0.5s' }}>
          <p className="text-xs text-muted-foreground mb-3">PROJECTED PRICE RANGE</p>
          <div className="flex justify-between items-center">
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Low</p>
              <p className="font-mono text-sm text-bearish">₹{insight.priceTarget.low.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Mid</p>
              <p className="font-mono text-lg font-bold text-primary">₹{insight.priceTarget.mid.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground">High</p>
              <p className="font-mono text-sm text-bullish">₹{insight.priceTarget.high.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Last Updated */}
        <p className="text-xs text-muted-foreground text-center">
          Last calculated: {new Date(insight.lastUpdated).toLocaleString('en-IN')}
        </p>
      </div>
    </aside>
  );
};
