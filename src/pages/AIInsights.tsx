import { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Brain, TrendingUp, TrendingDown, BarChart3, Zap, RefreshCw, ChevronDown, ChevronUp, Activity } from 'lucide-react';

const API = 'http://localhost:8000/api/predict';
const STOCKS = ['RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'ICICIBANK', 'TATAMOTORS', 'WIPRO', 'BAJFINANCE'];

type Prediction = {
  symbol: string;
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
  confidenceScore: number;
  summary: string;
  technicalIndicators: {
    rsi: number; rsiLabel: string;
    macd: number; macdSignal: number; macdLabel: string;
    smaLabel: string; volumeRatio: number;
  };
  rlAgent: {
    observationVector: Record<string, number>;
    qValues: { hold: number; buy: number; sell: number };
    selectedAction: number;
    finalEpisodeReward: number;
    finalPortfolioValue: number;
    trainingCurve: { episode: number; reward: number; portfolioValue: number }[];
  };
  stockInfo: { price: number; priceChange: number; sector: string; marketCap: string; peRatio: number; roe: number };
  priceTarget: { low: number; mid: number; high: number };
};

const sentimentColors = {
  Bullish: { text: '#26a65b', bg: 'rgba(38,166,91,0.12)', border: 'rgba(38,166,91,0.3)', badge: '#26a65b' },
  Bearish: { text: '#ef5350', bg: 'rgba(239,83,80,0.12)', border: 'rgba(239,83,80,0.3)', badge: '#ef5350' },
  Neutral: { text: '#7b8fa6', bg: 'rgba(123,143,166,0.12)', border: 'rgba(123,143,166,0.3)', badge: '#7b8fa6' },
};

// Mini SVG sparkline for training curve
function TrainingSparkline({ curve }: { curve: { reward: number }[] }) {
  const w = 200, h = 52;
  const vals = curve.map(c => c.reward);
  const min = Math.min(...vals), max = Math.max(...vals);
  const range = max - min || 1;
  const pts = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 6) - 3;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg width={w} height={h} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#26d0ce" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#26d0ce" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={pts} fill="none" stroke="#26d0ce" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

// Q-value bar
function QBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.max(0, (value / max) * 100);
  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 3, color: '#8a9ab5' }}>
        <span>{label}</span><span style={{ color }}>{value.toFixed(3)}</span>
      </div>
      <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)' }}>
        <div style={{ height: '100%', width: `${pct}%`, borderRadius: 3, background: color, transition: 'width 0.6s ease' }} />
      </div>
    </div>
  );
}

// Observation vector pill
function ObsVector({ obs }: { obs: Record<string, number> }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {Object.entries(obs).map(([k, v]) => (
        <div key={k} style={{ fontSize: 10, padding: '3px 8px', borderRadius: 12, background: 'rgba(38,208,206,0.08)', border: '1px solid rgba(38,208,206,0.2)', color: '#7dd3d1', fontFamily: 'JetBrains Mono, monospace' }}>
          {k}: <strong style={{ color: '#26d0ce' }}>{v.toFixed(3)}</strong>
        </div>
      ))}
    </div>
  );
}

function StockCard({ pred }: { pred: Prediction }) {
  const [expanded, setExpanded] = useState(false);
  const sc = sentimentColors[pred.sentiment];
  const qMax = Math.max(pred.rlAgent.qValues.hold, pred.rlAgent.qValues.buy, pred.rlAgent.qValues.sell);
  const pct = pred.confidenceScore;
  const priceUp = pred.stockInfo.priceChange >= 0;

  return (
    <div style={{ background: 'linear-gradient(160deg, #0d1421 0%, #0a1018 100%)', border: `1px solid ${sc.border}`, borderRadius: 16, overflow: 'hidden', transition: 'box-shadow 0.3s' }}
      onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 0 30px -8px ${sc.text}55`)}
      onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}>

      {/* Card Header */}
      <div style={{ padding: '18px 20px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 18, fontWeight: 700, color: '#e8edf5' }}>{pred.symbol}</span>
              <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, background: sc.bg, border: `1px solid ${sc.border}`, color: sc.text, fontWeight: 600 }}>
                {pred.sentiment === 'Bullish' ? '▲' : pred.sentiment === 'Bearish' ? '▼' : '●'} {pred.sentiment}
              </span>
            </div>
            <div style={{ fontSize: 11, color: '#5a6a80', marginTop: 3 }}>{pred.stockInfo.sector}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#e8edf5', fontFamily: 'JetBrains Mono, monospace' }}>₹{pred.stockInfo.price.toLocaleString('en-IN')}</div>
            <div style={{ fontSize: 12, color: priceUp ? '#26a65b' : '#ef5350', fontWeight: 600 }}>
              {priceUp ? '+' : ''}{pred.stockInfo.priceChange}%
            </div>
          </div>
        </div>

        {/* Confidence bar */}
        <div style={{ marginTop: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#5a6a80', marginBottom: 5 }}>
            <span>Agent Confidence</span><span style={{ color: sc.text, fontWeight: 600 }}>{pct}%</span>
          </div>
          <div style={{ height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.06)' }}>
            <div style={{ height: '100%', width: `${pct}%`, borderRadius: 3, background: `linear-gradient(90deg, ${sc.text}, ${sc.text}aa)`, transition: 'width 1s ease' }} />
          </div>
        </div>
      </div>

      {/* Training Sparkline */}
      <div style={{ padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <div style={{ fontSize: 10, color: '#4a5a70', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>PPO Training Curve</div>
        <TrainingSparkline curve={pred.rlAgent.trainingCurve} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, color: '#4a5a70' }}>
          <span>Episode 1</span>
          <span style={{ color: '#26d0ce' }}>Final Reward: {pred.rlAgent.finalEpisodeReward > 0 ? '+' : ''}{pred.rlAgent.finalEpisodeReward}</span>
          <span>Episode {pred.rlAgent.trainingEpisodes ?? 30}</span>
        </div>
      </div>

      {/* Q-Values */}
      <div style={{ padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <div style={{ fontSize: 10, color: '#4a5a70', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Policy Q-Values</div>
        <QBar label="Hold (0)" value={pred.rlAgent.qValues.hold} max={qMax} color="#7b8fa6" />
        <QBar label="Buy (1)" value={pred.rlAgent.qValues.buy} max={qMax} color="#26a65b" />
        <QBar label="Sell (2)" value={pred.rlAgent.qValues.sell} max={qMax} color="#ef5350" />
      </div>

      {/* Summary */}
      <div style={{ padding: '12px 20px' }}>
        <p style={{ fontSize: 12, color: '#8a9ab5', lineHeight: 1.6, margin: 0 }}>{pred.summary}</p>
      </div>

      {/* Expand toggle */}
      <button onClick={() => setExpanded(!expanded)}
        style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.03)', border: 'none', borderTop: '1px solid rgba(255,255,255,0.05)', color: '#4a5a70', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 11 }}>
        {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        {expanded ? 'Hide' : 'Show'} Observation Vector & Technicals
      </button>

      {expanded && (
        <div style={{ padding: '14px 20px', borderTop: '1px solid rgba(255,255,255,0.04)', background: 'rgba(0,0,0,0.2)' }}>
          <div style={{ fontSize: 10, color: '#4a5a70', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Observation Vector (9-dim)</div>
          <ObsVector obs={pred.rlAgent.observationVector} />
          <div style={{ marginTop: 12, fontSize: 11, color: '#5a6a80', lineHeight: 1.8 }}>
            <div>📊 {pred.technicalIndicators.rsiLabel}</div>
            <div>📈 {pred.technicalIndicators.macdLabel}</div>
            <div>📉 {pred.technicalIndicators.smaLabel}</div>
          </div>
          {/* Price targets */}
          <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            {[['Low', pred.priceTarget.low, '#ef5350'], ['Target', pred.priceTarget.mid, sc.text], ['High', pred.priceTarget.high, '#26a65b']].map(([label, val, color]) => (
              <div key={String(label)} style={{ textAlign: 'center', padding: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: 8 }}>
                <div style={{ fontSize: 10, color: '#4a5a70' }}>{label}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: color as string, fontFamily: 'JetBrains Mono, monospace' }}>₹{Number(val).toLocaleString('en-IN')}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AIInsights() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState<'All' | 'Bullish' | 'Bearish' | 'Neutral'>('All');

  const fetchAll = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API}/all`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setPredictions(data.predictions.filter((p: Prediction & { error?: string }) => !p.error));
    } catch (e: unknown) {
      setError('Backend offline — run: uvicorn main:app --reload in /backend');
      // Fallback to fetching individual stocks
      const results: Prediction[] = [];
      for (const sym of STOCKS.slice(0, 3)) {
        try {
          const r = await fetch(`${API}/${sym}`);
          if (r.ok) results.push(await r.json());
        } catch {}
      }
      if (results.length > 0) { setPredictions(results); setError(''); }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const filtered = activeFilter === 'All' ? predictions : predictions.filter(p => p.sentiment === activeFilter);
  const counts = { Bullish: predictions.filter(p => p.sentiment === 'Bullish').length, Bearish: predictions.filter(p => p.sentiment === 'Bearish').length, Neutral: predictions.filter(p => p.sentiment === 'Neutral').length };

  return (
    <div style={{ minHeight: '100vh', background: '#060d18', fontFamily: 'Inter, sans-serif' }}>
      <Navbar />

      <main style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px 80px' }}>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '6px 16px', borderRadius: 20, background: 'rgba(38,208,206,0.08)', border: '1px solid rgba(38,208,206,0.2)', marginBottom: 20 }}>
            <Activity size={14} style={{ color: '#26d0ce' }} />
            <span style={{ fontSize: 12, color: '#26d0ce', fontWeight: 600 }}>PPO Reinforcement Learning Engine</span>
          </div>
          <h1 style={{ fontSize: 'clamp(28px,5vw,52px)', fontWeight: 800, color: '#e8edf5', margin: '0 0 16px', lineHeight: 1.1 }}>
            RL-Powered Stock<br />
            <span style={{ background: 'linear-gradient(135deg, #26d0ce, #1a8fff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Intelligence Engine</span>
          </h1>
          <p style={{ color: '#5a6a80', fontSize: 16, maxWidth: 600, margin: '0 auto 28px', lineHeight: 1.7 }}>
            A PPO agent observes 9-dimensional market state vectors, learns from simulated trading episodes, and outputs discrete buy/hold/sell actions with calibrated Q-values.
          </p>

          {/* Stats row */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap' }}>
            {[['Algorithm', 'PPO'], ['Observation Space', '9-dim Box'], ['Action Space', '3 discrete'], ['Training Episodes', '30']].map(([k, v]) => (
              <div key={k} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#26d0ce', fontFamily: 'JetBrains Mono, monospace' }}>{v}</div>
                <div style={{ fontSize: 11, color: '#4a5a70' }}>{k}</div>
              </div>
            ))}
          </div>
        </div>

        {/* How PPO works — explainer */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 40 }}>
          {[
            { icon: '🔍', title: 'Observe', desc: 'Agent reads 9 normalized market features: RSI, MACD, SMA position, volume ratio, Bollinger width, momentum.' },
            { icon: '🧠', title: 'Policy Network', desc: 'MLP policy maps the observation vector to Q-values for each action: Hold, Buy, Sell via PPO clipping.' },
            { icon: '⚡', title: 'Act', desc: 'The action with max Q-value is selected. Confidence is derived from the softmax probability of the chosen action.' },
            { icon: '📈', title: 'Reward', desc: 'Reward = change in portfolio net worth per step. Agent trains to maximize cumulative discounted return (γ=0.99).' },
          ].map(s => (
            <div key={s.title} style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12 }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontWeight: 600, color: '#c8d8e8', marginBottom: 6, fontSize: 14 }}>{s.title}</div>
              <div style={{ color: '#4a5a70', fontSize: 12, lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {(['All', 'Bullish', 'Bearish', 'Neutral'] as const).map(f => {
              const active = activeFilter === f;
              const color = f === 'Bullish' ? '#26a65b' : f === 'Bearish' ? '#ef5350' : f === 'Neutral' ? '#7b8fa6' : '#26d0ce';
              const cnt = f === 'All' ? predictions.length : counts[f];
              return (
                <button key={f} onClick={() => setActiveFilter(f)}
                  style={{ padding: '7px 16px', borderRadius: 20, border: `1px solid ${active ? color : 'rgba(255,255,255,0.08)'}`, background: active ? `${color}20` : 'transparent', color: active ? color : '#5a6a80', cursor: 'pointer', fontSize: 12, fontWeight: 600, transition: 'all 0.2s' }}>
                  {f === 'Bullish' ? <TrendingUp size={11} style={{ display: 'inline', marginRight: 4 }} /> : f === 'Bearish' ? <TrendingDown size={11} style={{ display: 'inline', marginRight: 4 }} /> : f === 'Neutral' ? <BarChart3 size={11} style={{ display: 'inline', marginRight: 4 }} /> : <Brain size={11} style={{ display: 'inline', marginRight: 4 }} />}
                  {f} {cnt > 0 && <span style={{ marginLeft: 4, opacity: 0.7 }}>({cnt})</span>}
                </button>
              );
            })}
          </div>
          <button onClick={fetchAll} disabled={loading}
            style={{ padding: '8px 18px', borderRadius: 20, border: '1px solid rgba(38,208,206,0.3)', background: 'rgba(38,208,206,0.08)', color: '#26d0ce', cursor: loading ? 'not-allowed' : 'pointer', fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, opacity: loading ? 0.6 : 1 }}>
            <RefreshCw size={13} style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
            {loading ? 'Analyzing...' : 'Re-run Agent'}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div style={{ padding: '14px 20px', marginBottom: 24, borderRadius: 10, background: 'rgba(239,83,80,0.08)', border: '1px solid rgba(239,83,80,0.2)', color: '#ef5350', fontSize: 13 }}>
            ⚠️ {error}
          </div>
        )}

        {/* Loading skeleton */}
        {loading && predictions.length === 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
            {[1,2,3,4].map(i => (
              <div key={i} style={{ height: 320, borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', animation: 'pulse 1.5s ease-in-out infinite' }} />
            ))}
          </div>
        )}

        {/* Cards Grid */}
        {!loading && filtered.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
            {filtered.map(pred => <StockCard key={pred.symbol} pred={pred} />)}
          </div>
        )}

        {!loading && filtered.length === 0 && predictions.length > 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#3a4a5a' }}>
            No {activeFilter} signals detected by the agent.
          </div>
        )}

        {/* Disclaimer */}
        <div style={{ marginTop: 48, padding: '16px 20px', borderRadius: 10, background: 'rgba(251,191,36,0.05)', border: '1px solid rgba(251,191,36,0.15)', fontSize: 12, color: '#8a7a50', lineHeight: 1.7 }}>
          ⚠️ <strong style={{ color: '#b8a060' }}>Educational Purpose Only.</strong> This system demonstrates Reinforcement Learning applied to financial data. Outputs are NOT financial advice. The PPO policy is a simulation for demonstration — do not use for real trading decisions.
        </div>
      </main>

      <Footer />

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity:0.4; } 50% { opacity:0.7; } }
      `}</style>
    </div>
  );
}
