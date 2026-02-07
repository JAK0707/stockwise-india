import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  TrendingUp, 
  Brain, 
  Shield, 
  BookOpen, 
  Code, 
  Database, 
  Globe, 
  Users,
  Target,
  Zap,
  Award
} from 'lucide-react';

const About = () => {
  const technologies = [
    { name: 'React', icon: Code, description: 'Modern frontend framework' },
    { name: 'TypeScript', icon: Code, description: 'Type-safe development' },
    { name: 'Tailwind CSS', icon: Code, description: 'Utility-first styling' },
    { name: 'Recharts', icon: Code, description: 'Interactive charts' },
    { name: 'Lucide Icons', icon: Code, description: 'Beautiful icon system' },
    { name: 'Radix UI', icon: Code, description: 'Accessible components' }
  ];

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning models analyze news sentiment, financial data, and market patterns to provide actionable insights.'
    },
    {
      icon: TrendingUp,
      title: 'Real-Time Data',
      description: 'Live stock prices, charts, and market indicators updated continuously throughout trading hours.'
    },
    {
      icon: Shield,
      title: 'Educational Focus',
      description: 'Designed for research and learning purposes, helping users understand market dynamics and AI applications.'
    },
    {
      icon: BookOpen,
      title: 'Comprehensive Coverage',
      description: 'Extensive coverage of NSE-listed Indian stocks with detailed financial information and news analysis.'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight">About StockAI India</h1>
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              An AI-powered Indian stock research platform designed to democratize financial insights 
              through cutting-edge technology and accessible data visualization
            </p>
          </div>

          {/* Mission */}
          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                StockAI India aims to bridge the gap between complex financial data and everyday investors 
                by leveraging artificial intelligence to provide clear, actionable insights. We believe that 
                sophisticated market analysis should be accessible to everyone, not just institutional investors.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-primary">500+</div>
                  <p className="text-sm text-muted-foreground">Stocks Analyzed</p>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <p className="text-sm text-muted-foreground">AI Processing</p>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-primary">Real-Time</div>
                  <p className="text-sm text-muted-foreground">Market Data</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Features */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-center">Platform Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                        <feature.icon className="h-5 w-5 text-primary" />
                      </div>
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-center">Technologies We Use</h2>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Built with Modern Stack
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {technologies.map((tech, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg border bg-card">
                      <tech.icon className="h-5 w-5 text-primary mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="font-semibold">{tech.name}</h4>
                        <p className="text-xs text-muted-foreground">{tech.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Separator className="my-6" />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Database className="h-4 w-4" />
                      Data & Analytics
                    </h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Real-time NSE data feeds</li>
                      <li>• Historical price analysis</li>
                      <li>• News sentiment processing</li>
                      <li>• Technical indicator calculations</li>
                    </ul>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Zap className="h-4 w-4" />
                      AI & Machine Learning
                    </h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Natural language processing</li>
                      <li>• Pattern recognition algorithms</li>
                      <li>• Sentiment analysis models</li>
                      <li>• Predictive analytics</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Platform Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardHeader>
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mx-auto mb-2">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg">User-Centric</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Designed with investors and researchers in mind, focusing on usability and clarity
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardHeader>
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mx-auto mb-2">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-lg">Quality Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  AI-driven analysis provides high-quality, actionable market insights
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardHeader>
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 mx-auto mb-2">
                  <Globe className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg">Accessible Finance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Making sophisticated financial analysis accessible to everyone
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Important Disclaimer */}
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-800">
                <Shield className="h-5 w-5" />
                Important Disclaimer
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-red-700">
                <p>
                  <strong>Not Financial Advice:</strong> StockAI India is an educational and research platform. 
                  All information, insights, and analysis provided are for educational purposes only and should 
                  not be considered as financial advice, investment recommendations, or solicitation to buy or sell securities.
                </p>
                
                <p>
                  <strong>Risk Warning:</strong> Stock market investments are subject to market risks. 
                  Past performance is not indicative of future results. Always conduct your own research and 
                  consult with qualified financial advisors before making any investment decisions.
                </p>
                
                <p>
                  <strong>Data Accuracy:</strong> While we strive to provide accurate and timely information, 
                  we cannot guarantee the completeness, accuracy, or reliability of the data. Market conditions 
                  change rapidly, and information may become outdated.
                </p>
                
                <p>
                  <strong>AI Limitations:</strong> AI-generated insights are based on historical data and patterns. 
                  They may not account for unprecedented events or market conditions. Use AI insights as one tool 
                  among many in your investment research process.
                </p>
              </div>
              
              <Separator className="bg-red-200" />
              
              <div className="text-sm text-red-600">
                <strong>By using StockAI India, you acknowledge and agree that you are using this platform 
                at your own risk and will not hold the platform liable for any investment decisions or losses.</strong>
              </div>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card>
            <CardHeader>
              <CardTitle>Get in Touch</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                StockAI India is continuously evolving. We welcome feedback, suggestions, and contributions 
                to make the platform better for the entire investment community.
              </p>
              <div className="flex gap-4 mt-4">
                <Badge variant="outline">Educational Platform</Badge>
                <Badge variant="outline">AI-Powered</Badge>
                <Badge variant="outline">Indian Markets</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
