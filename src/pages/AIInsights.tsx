import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Brain, TrendingUp, TrendingDown, Newspaper, Zap, Shield, BarChart3, Lightbulb } from 'lucide-react';

const AIInsights = () => {
  const mockInsights = [
    {
      stock: 'RELIANCE',
      sentiment: 'bullish',
      confidence: 85,
      summary: 'Strong Q3 earnings beat expectations, retail segment growth continues momentum',
      keyFactors: ['Revenue growth 15% YoY', 'Retail expansion in Tier-2 cities', 'Digital initiatives showing results'],
      timestamp: '2 hours ago'
    },
    {
      stock: 'TCS',
      sentiment: 'bearish',
      confidence: 72,
      summary: 'Concerns over slowing IT spending in key markets, margin pressure expected',
      keyFactors: ['US client budget cuts', 'Increasing competition', 'Q4 guidance lowered'],
      timestamp: '4 hours ago'
    },
    {
      stock: 'INFY',
      sentiment: 'neutral',
      confidence: 68,
      summary: 'Mixed signals from management, large deal wins offset by near-term challenges',
      keyFactors: ['$2.3B deal wins', 'Attrition rates improving', 'Currency headwinds'],
      timestamp: '6 hours ago'
    }
  ];

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'bullish':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'bearish':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'neutral':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'bullish':
        return <TrendingUp className="h-4 w-4" />;
      case 'bearish':
        return <TrendingDown className="h-4 w-4" />;
      case 'neutral':
        return <BarChart3 className="h-4 w-4" />;
      default:
        return <BarChart3 className="h-4 w-4" />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <Brain className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold tracking-tight">AI Stock Insights</h1>
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Harness the power of artificial intelligence to analyze Indian stock markets through news sentiment, 
              financial data, and market trends
            </p>
          </div>

          {/* How AI Works */}
          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                How AI Analyzes Stock News
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto">
                    <Newspaper className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold">News Aggregation</h3>
                  <p className="text-sm text-muted-foreground">
                    Real-time collection from 500+ financial news sources, filings, and announcements
                  </p>
                </div>
                
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto">
                    <Brain className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold">NLP Processing</h3>
                  <p className="text-sm text-muted-foreground">
                    Advanced natural language processing extracts key insights and sentiment
                  </p>
                </div>
                
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold">Pattern Recognition</h3>
                  <p className="text-sm text-muted-foreground">
                    Machine learning models identify patterns and correlations in market data
                  </p>
                </div>
                
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold">Risk Assessment</h3>
                  <p className="text-sm text-muted-foreground">
                    Quantifies potential risks and opportunities with confidence scores
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What AI Stock Insight Means */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>What "AI Stock Insight" Means</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-green-700">Bullish Signal</h4>
                    <p className="text-sm text-muted-foreground">
                      AI identifies positive news sentiment, strong financial metrics, and favorable market conditions. 
                      Suggests potential upward price movement.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-red-700">Bearish Signal</h4>
                    <p className="text-sm text-muted-foreground">
                      AI detects negative news, concerning financial trends, or adverse market conditions. 
                      Indicates potential downward pressure.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-700">Neutral Signal</h4>
                    <p className="text-sm text-muted-foreground">
                      Mixed signals or insufficient data for clear direction. Market may be waiting for catalysts.
                    </p>
                  </div>
                </div>
                
                <Separator />
                
                <div>
                  <h4 className="font-semibold mb-2">Confidence Scores</h4>
                  <p className="text-sm text-muted-foreground">
                    Each insight includes a confidence percentage (0-100%) indicating AI's certainty in the analysis. 
                    Higher scores suggest more reliable insights based on data quality and pattern strength.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Factors AI Considers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    'Earnings reports and financial statements',
                    'Management commentary and guidance',
                    'Industry trends and competitive landscape',
                    'Regulatory changes and policy impacts',
                    'Macroeconomic indicators',
                    'Historical price patterns and volatility',
                    'Insider trading activities',
                    'Analyst ratings and price targets'
                  ].map((factor, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                      <span className="text-sm">{factor}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sample AI Insights */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Recent AI Insights Examples</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {mockInsights.map((insight, index) => (
                <Card key={index} className="relative">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{insight.stock}</CardTitle>
                      <Badge variant="outline" className={getSentimentColor(insight.sentiment)}>
                        <div className="flex items-center gap-1">
                          {getSentimentIcon(insight.sentiment)}
                          {insight.sentiment.charAt(0).toUpperCase() + insight.sentiment.slice(1)}
                        </div>
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">{insight.timestamp}</div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm">{insight.summary}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Confidence</span>
                        <span className="font-medium">{insight.confidence}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${insight.confidence}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-muted-foreground">Key Factors:</p>
                      {insight.keyFactors.map((factor, factorIndex) => (
                        <div key={factorIndex} className="flex items-start gap-2">
                          <div className="w-1 h-1 rounded-full bg-muted-foreground mt-2 flex-shrink-0"></div>
                          <span className="text-xs text-muted-foreground">{factor}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Important Note */}
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-amber-600 mt-0.5" />
                <div className="space-y-2">
                  <h3 className="font-semibold text-amber-800">Important Disclaimer</h3>
                  <p className="text-sm text-amber-700">
                    AI insights are generated using automated analysis of publicly available information and historical data. 
                    They are meant for research and educational purposes only and should not be considered as financial advice. 
                    Always conduct your own research and consult with qualified financial advisors before making investment decisions.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AIInsights;
