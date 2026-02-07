import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { StockSidebar } from '@/components/StockSidebar';
import { ChartPanel } from '@/components/ChartPanel';
import { AIInsightPanel } from '@/components/AIInsightPanel';
import { Footer } from '@/components/Footer';
import { popularStocks } from '@/data/mockStocks';

const Index = () => {
  const [selectedStock, setSelectedStock] = useState('RELIANCE');

  const currentStock = popularStocks.find(s => s.symbol === selectedStock);

  const handleSearch = (query: string) => {
    const found = popularStocks.find(
      s => s.symbol.toLowerCase().includes(query.toLowerCase()) ||
           s.name.toLowerCase().includes(query.toLowerCase())
    );
    if (found) {
      setSelectedStock(found.symbol);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar onSearch={handleSearch} />
      
      <div className="flex flex-1 flex-col lg:flex-row overflow-hidden">
        {/* Left Sidebar - Stock List */}
        <StockSidebar 
          stocks={popularStocks} 
          selectedStock={selectedStock}
          onSelectStock={setSelectedStock}
        />

        {/* Center - Chart Panel */}
        <ChartPanel stock={currentStock} />

        {/* Right Panel - AI Insights */}
        <AIInsightPanel stockSymbol={selectedStock} />
      </div>

      <Footer />
    </div>
  );
};

export default Index;
