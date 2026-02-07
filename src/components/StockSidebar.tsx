import { Stock } from '@/data/mockStocks';

interface StockSidebarProps {
  stocks: Stock[];
  selectedStock: string;
  onSelectStock: (symbol: string) => void;
}

export const StockSidebar = ({ stocks, selectedStock, onSelectStock }: StockSidebarProps) => {
  const getStatusColor = (status: Stock['status']) => {
    switch (status) {
      case 'bullish':
        return 'bg-bullish';
      case 'bearish':
        return 'bg-bearish';
      default:
        return 'bg-neutral';
    }
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return 'text-bullish';
    if (change < 0) return 'text-bearish';
    return 'text-neutral';
  };

  return (
    <aside className="w-full lg:w-72 shrink-0 border-r border-border bg-card/50">
      <div className="p-4 border-b border-border">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Popular Stocks
        </h2>
      </div>
      <div className="overflow-y-auto max-h-[calc(100vh-12rem)]">
        {stocks.map((stock) => (
          <button
            key={stock.symbol}
            onClick={() => onSelectStock(stock.symbol)}
            className={`w-full p-4 text-left border-b border-border transition-all hover:bg-secondary/50 ${
              selectedStock === stock.symbol ? 'bg-secondary border-l-2 border-l-primary' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`w-2 h-2 rounded-full shrink-0 ${getStatusColor(stock.status)}`} />
                <div className="min-w-0">
                  <p className="font-semibold text-foreground truncate">{stock.symbol}</p>
                  <p className="text-xs text-muted-foreground truncate">{stock.name}</p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="font-mono text-sm font-semibold text-foreground">
                  ₹{stock.price.toLocaleString('en-IN')}
                </p>
                <p className={`font-mono text-xs ${getChangeColor(stock.change)}`}>
                  {stock.change > 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
};
