import { useState, useMemo } from 'react';
import { Stock, generateMockCandleData, CandleData } from '@/data/mockStocks';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const timeframes = ['1D', '1W', '1M', '1Y', '5Y'];

interface ChartPanelProps {
  stock: Stock | undefined;
}

export const ChartPanel = ({ stock }: ChartPanelProps) => {
  const [activeTimeframe, setActiveTimeframe] = useState('1M');

  const chartData = useMemo(() => {
    const days = {
      '1D': 1,
      '1W': 7,
      '1M': 30,
      '1Y': 365,
      '5Y': 1825,
    }[activeTimeframe] || 30;
    
    return generateMockCandleData(days);
  }, [activeTimeframe]);

  const priceChange = useMemo(() => {
    if (chartData.length < 2) return { value: 0, percent: 0 };
    const first = chartData[0].close;
    const last = chartData[chartData.length - 1].close;
    return {
      value: last - first,
      percent: ((last - first) / first) * 100,
    };
  }, [chartData]);

  const isPositive = priceChange.value >= 0;

  if (!stock) {
    return (
      <div className="flex-1 flex items-center justify-center bg-card/30">
        <p className="text-muted-foreground">Select a stock to view chart</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-card/30">
      {/* Header */}
      <div className="p-4 lg:p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{stock.symbol}</h1>
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                stock.status === 'bullish' ? 'bg-bullish/20 text-bullish' :
                stock.status === 'bearish' ? 'bg-bearish/20 text-bearish' :
                'bg-neutral/20 text-neutral'
              }`}>
                {stock.status.toUpperCase()}
              </span>
            </div>
            <p className="text-muted-foreground text-sm mt-1">{stock.name}</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="font-mono text-2xl lg:text-3xl font-bold text-foreground">
              ₹{stock.price.toLocaleString('en-IN')}
            </p>
            <p className={`font-mono text-sm ${isPositive ? 'text-bullish' : 'text-bearish'}`}>
              {isPositive ? '+' : ''}{priceChange.value.toFixed(2)} ({priceChange.percent.toFixed(2)}%)
            </p>
          </div>
        </div>

        {/* Timeframe Tabs */}
        <div className="flex gap-1 mt-4 p-1 bg-secondary/50 rounded-lg w-fit">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setActiveTimeframe(tf)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                activeTimeframe === tf
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Area */}
      <div className="flex-1 p-4 lg:p-6 min-h-0">
        <div className="h-full flex flex-col gap-4">
          {/* Main Price Chart */}
          <div className="flex-1 min-h-[200px] chart-grid rounded-lg border border-border p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={isPositive ? 'hsl(142, 71%, 45%)' : 'hsl(0, 72%, 51%)'} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={isPositive ? 'hsl(142, 71%, 45%)' : 'hsl(0, 72%, 51%)'} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="date" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(215, 20%, 55%)', fontSize: 11 }}
                  tickFormatter={(value) => {
                    const date = new Date(value);
                    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
                  }}
                />
                <YAxis 
                  domain={['auto', 'auto']}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(215, 20%, 55%)', fontSize: 11 }}
                  tickFormatter={(value) => `₹${value.toLocaleString()}`}
                  width={80}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(222, 47%, 9%)',
                    border: '1px solid hsl(222, 30%, 18%)',
                    borderRadius: '8px',
                    color: 'hsl(210, 40%, 98%)',
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, 'Price']}
                  labelFormatter={(label) => new Date(label).toLocaleDateString('en-IN', { 
                    weekday: 'short',
                    day: 'numeric', 
                    month: 'short',
                    year: 'numeric'
                  })}
                />
                <Area
                  type="monotone"
                  dataKey="close"
                  stroke={isPositive ? 'hsl(142, 71%, 45%)' : 'hsl(0, 72%, 51%)'}
                  strokeWidth={2}
                  fill="url(#priceGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Volume Chart */}
          <div className="h-24 rounded-lg border border-border p-4">
            <p className="text-xs text-muted-foreground mb-2">Volume</p>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
                <Bar 
                  dataKey="volume" 
                  fill="hsl(174, 72%, 46%)"
                  opacity={0.6}
                  radius={[2, 2, 0, 0]}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(222, 47%, 9%)',
                    border: '1px solid hsl(222, 30%, 18%)',
                    borderRadius: '8px',
                    color: 'hsl(210, 40%, 98%)',
                  }}
                  formatter={(value: number) => [value.toLocaleString('en-IN'), 'Volume']}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
