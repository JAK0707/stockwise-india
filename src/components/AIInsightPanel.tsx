import { Brain, TrendingUp, Newspaper, Target, Activity } from 'lucide-react';
import { AIInsight, getInsightForStock } from '@/data/mockInsights';
import { Progress } from '@/components/ui/progress';

interface AIInsightPanelProps {
  stockSymbol: string;
}

export const AIInsightPanel = ({ stockSymbol }: AIInsightPanelProps) => {
  const insight: AIInsight = getInsightForStock(stockSymbol);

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

  return (
    <aside className="w-full lg:w-80 shrink-0 border-l border-border bg-card/50 overflow-y-auto">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Brain className="h-4 w-4 text-primary" />
          </div>
          <h2 className="font-semibold text-foreground">AI Stock Insight</h2>
        </div>
      </div>

      <div className="p-4 space-y-5">
        {/* Sentiment */}
        <div className="animate-fade-in">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Activity className="h-3.5 w-3.5" />
            <span>SENTIMENT</span>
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
            <span>AI SUMMARY</span>
          </div>
          <p className="text-sm text-foreground/90 leading-relaxed">
            {insight.summary}
          </p>
        </div>

        {/* Key News Drivers */}
        <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Newspaper className="h-3.5 w-3.5" />
            <span>KEY NEWS DRIVERS</span>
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
              <Target className="h-3.5 w-3.5" />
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
          <p className="text-xs text-muted-foreground mb-3">TECHNICAL INDICATORS</p>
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
                insight.technicalIndicators.macd.includes('Bullish') ? 'text-bullish' :
                insight.technicalIndicators.macd.includes('Bearish') ? 'text-bearish' : 'text-foreground'
              }`}>
                {insight.technicalIndicators.macd}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Moving Avg</span>
              <span className={`font-mono text-xs ${
                insight.technicalIndicators.movingAverage.includes('Above') ? 'text-bullish' :
                insight.technicalIndicators.movingAverage.includes('Below') ? 'text-bearish' : 'text-foreground'
              }`}>
                {insight.technicalIndicators.movingAverage}
              </span>
            </div>
          </div>
        </div>

        {/* Price Targets */}
        <div className="animate-fade-in rounded-lg border border-border bg-secondary/30 p-4" style={{ animationDelay: '0.5s' }}>
          <p className="text-xs text-muted-foreground mb-3">ANALYST PRICE TARGETS</p>
          <div className="flex justify-between items-center">
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Low</p>
              <p className="font-mono text-sm text-bearish">₹{insight.priceTarget.low.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Target</p>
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
          Last updated: {new Date(insight.lastUpdated).toLocaleString('en-IN')}
        </p>
      </div>
    </aside>
  );
};
