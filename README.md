# StockAI India

StockAI India is a stock research dashboard focused on Indian equities. The repository contains:

- A React + TypeScript frontend that already renders a complete multi-page demo experience
- A FastAPI backend scaffold intended for real stock data, news ingestion, and AI insight generation
- Shared product direction around Indian market tracking, sentiment analysis, and AI-assisted research

The frontend is the functioning part of the project today. It uses local mock datasets to simulate stock prices, chart history, sentiment, and AI insight cards. The backend is structured well, but it is still mostly a TODO implementation scaffold and is not connected to the frontend yet.

## What the project currently does

### Frontend experience

The React app provides four routes:

1. `/` - Dashboard
2. `/markets` - Market table and quick stats
3. `/ai-insights` - Explanation of how AI-driven stock analysis works
4. `/about` - Product vision, technology summary, and disclaimers

### Dashboard flow

The home page is the main interactive screen and is composed of three panes:

- Left sidebar: a selectable list of popular Indian stocks such as `RELIANCE`, `TCS`, `INFY`, `HDFCBANK`, `ICICIBANK`, and `TATAMOTORS`
- Center chart panel: a TradingView-inspired chart section with selectable time ranges `1D`, `1W`, `1M`, `1Y`, and `5Y`
- Right insight panel: an AI-style stock summary with sentiment, confidence, news drivers, technical indicators, and price targets

How it works internally:

- The selected stock symbol is stored in page state inside [`src/pages/Index.tsx`](E:\github\stockwise-india\src\pages\Index.tsx)
- Search in the navbar matches against mock stock symbols and names, then switches the selected stock
- The chart panel generates synthetic OHLCV history through `generateMockCandleData(...)` in [`src/data/mockStocks.ts`](E:\github\stockwise-india\src\data\mockStocks.ts)
- The insight panel looks up stock-specific mock AI insight data through `getInsightForStock(...)` in [`src/data/mockInsights.ts`](E:\github\stockwise-india\src\data\mockInsights.ts)

### Markets page

The Markets page provides:

- Search/filter over the same stock list
- A table of stocks with symbol, name, price, daily move, and bullish/bearish/neutral sentiment
- Summary counters for bullish, bearish, and neutral stocks
- Three high-level overview cards for market cap, volume, and overall AI sentiment

This page is powered entirely by the `popularStocks` mock dataset.

### AI Insights page

The AI Insights page is an educational/product-marketing page. It explains the intended AI pipeline rather than invoking a real model. It includes:

- A four-step “How AI Analyzes Stock News” section
- Explanations for bullish, bearish, and neutral signals
- A description of confidence scores
- A list of factors the AI system is expected to consider
- Example insight cards with mock summaries and confidence values
- A disclaimer clarifying that the system is for research and education, not financial advice

### About page

The About page describes:

- The mission of the platform
- Key product features
- The frontend technology stack
- Claimed future capabilities around data, analytics, and AI
- Product values and risk disclaimers

## Frontend architecture

### Stack

- Vite
- React 18
- TypeScript
- React Router
- TanStack Query
- Tailwind CSS
- shadcn/ui and Radix UI
- Recharts
- Lucide icons
- Vitest + Testing Library

### Important frontend files

- App entry: [`src/main.tsx`](E:\github\stockwise-india\src\main.tsx)
- Route setup: [`src/App.tsx`](E:\github\stockwise-india\src\App.tsx)
- Dashboard page: [`src/pages/Index.tsx`](E:\github\stockwise-india\src\pages\Index.tsx)
- Markets page: [`src/pages/Markets.tsx`](E:\github\stockwise-india\src\pages\Markets.tsx)
- AI insights page: [`src/pages/AIInsights.tsx`](E:\github\stockwise-india\src\pages\AIInsights.tsx)
- About page: [`src/pages/About.tsx`](E:\github\stockwise-india\src\pages\About.tsx)
- Navbar: [`src/components/Navbar.tsx`](E:\github\stockwise-india\src\components\Navbar.tsx)
- Stock list sidebar: [`src/components/StockSidebar.tsx`](E:\github\stockwise-india\src\components\StockSidebar.tsx)
- Chart area: [`src/components/ChartPanel.tsx`](E:\github\stockwise-india\src\components\ChartPanel.tsx)
- Insight area: [`src/components/AIInsightPanel.tsx`](E:\github\stockwise-india\src\components\AIInsightPanel.tsx)
- Mock stock data: [`src/data/mockStocks.ts`](E:\github\stockwise-india\src\data\mockStocks.ts)
- Mock insight data: [`src/data/mockInsights.ts`](E:\github\stockwise-india\src\data\mockInsights.ts)
- Theme and global styles: [`src/index.css`](E:\github\stockwise-india\src\index.css)

### UI behavior details

- The app uses a dark theme by default with stock-specific semantic colors for bullish, bearish, and neutral states
- The chart UI is visual only; it does not fetch real NSE/BSE data
- Recharts renders an area price chart and a volume bar chart
- The dashboard layout collapses from a three-column desktop layout to a stacked mobile layout
- The navbar supports both desktop navigation and a mobile menu
- `@` path alias resolves to `src` via [`vite.config.ts`](E:\github\stockwise-india\vite.config.ts)

## Backend architecture

The backend lives under [`backend`](E:\github\stockwise-india\backend) and is intended to become the real data/API layer for the product.

### Current backend status

The backend is not fully implemented yet. It provides:

- A FastAPI app shell in [`backend/main.py`](E:\github\stockwise-india\backend\main.py)
- Health-check endpoints:
  - `GET /`
  - `GET /api/health`
- API router modules for stocks, news, and AI insights
- Service classes for stock retrieval, news aggregation, and AI insight generation
- Plain Python model classes describing future ORM/domain objects
- Database connection scaffolding for SQLAlchemy in [`backend/database.py`](E:\github\stockwise-india\backend\database.py)

### Important limitation

At the moment:

- The routers in `backend/api/*.py` are not mounted in `backend/main.py`
- Most endpoints return placeholder `TODO` responses
- Service methods mostly contain `pass`
- Database configuration is hardcoded to a placeholder PostgreSQL URL
- No frontend code calls the backend yet

### Planned backend modules

#### `backend/api/stocks.py`

Intended endpoints:

- `GET /api/stocks`
- `GET /api/stocks/{symbol}`
- `GET /api/stocks/{symbol}/prices`
- `GET /api/stocks/{symbol}/live`
- `GET /api/stocks/search`

Current behavior:

- Returns placeholder JSON describing the requested filters or symbol

#### `backend/api/news.py`

Intended endpoints:

- `GET /api/news`
- `GET /api/news/trending`
- `GET /api/news/sources`
- `GET /api/news/{symbol}`

Current behavior:

- Returns empty arrays or stub source lists

#### `backend/api/insights.py`

Intended endpoints:

- `POST /api/insights/{symbol}`
- `GET /api/insights/{symbol}/latest`
- `GET /api/insights/{symbol}/history`
- `POST /api/insights/compare`

Current behavior:

- Returns placeholder payloads and validates only a few request constraints such as symbol count for comparisons

#### `backend/services`

- [`stock_service.py`](E:\github\stockwise-india\backend\services\stock_service.py): planned for historical/live price retrieval, stock search, market status, and syncing external market data
- [`news_service.py`](E:\github\stockwise-india\backend\services\news_service.py): planned for multi-source financial news ingestion, extraction, deduplication, and sync jobs
- [`ai_service.py`](E:\github\stockwise-india\backend\services\ai_service.py): planned for RAG-based insight generation, sentiment analysis, technical interpretation, price targets, caching, and stock comparison

#### `backend/models`

The model files define Python classes for the eventual data model:

- `Stock`, `StockPrice`, `Index`
- `NewsArticle`, `NewsSource`
- `Insight`, `InsightHistory`

Most SQLAlchemy declarations are still commented out, so these are currently conceptual/domain models rather than fully active ORM tables.

## Repository structure

```text
stockwise-india/
|-- backend/
|   |-- api/
|   |-- models/
|   |-- services/
|   |-- database.py
|   |-- main.py
|   `-- requirements.txt
|-- public/
|-- src/
|   |-- components/
|   |-- data/
|   |-- hooks/
|   |-- pages/
|   |-- test/
|   |-- App.tsx
|   |-- index.css
|   `-- main.tsx
|-- package.json
|-- tailwind.config.ts
|-- vite.config.ts
`-- vitest.config.ts
```

## Running the project

### Frontend

Requirements:

- Node.js 18+ recommended
- npm

Install and run:

```bash
npm install
npm run dev
```

The Vite dev server is configured in [`vite.config.ts`](E:\github\stockwise-india\vite.config.ts) to run on port `8080`.

### Backend

Requirements:

- Python 3.9+
- pip
- PostgreSQL if you plan to complete the DB layer

Create a virtual environment and install dependencies:

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

By default, the backend is expected to start on port `8000`.

## Testing and verification

Frontend scripts from [`package.json`](E:\github\stockwise-india\package.json):

- `npm run dev`
- `npm run build`
- `npm run build:dev`
- `npm run lint`
- `npm run preview`
- `npm test`
- `npm run test:watch`

Current test state in the repository:

- There is only one placeholder test in [`src/test/example.test.ts`](E:\github\stockwise-india\src\test\example.test.ts)
- No meaningful frontend feature tests are present yet
- No backend tests are present

My verification notes from this workspace:

- I was able to inspect the project structure and source successfully
- `npm run build` and `npm test` both failed in this environment because `esbuild` could not spawn a child process (`spawn EPERM`), which appears to be a sandbox/runtime restriction rather than an application-level code error

## What is real vs mock right now

### Already functioning

- Multi-page React app
- Responsive navigation
- Stock selection and stock search across the mock dataset
- Generated chart visuals
- Stock sentiment badges and confidence displays
- Educational content pages
- Shared design system and component library setup

### Mocked or incomplete

- Live market data
- Real NSE/BSE or Yahoo Finance integration
- Real news ingestion
- Real AI/LLM insight generation
- Database persistence
- Backend-to-frontend integration
- Authentication
- Caching, rate limiting, and production hardening

## Known issues and implementation gaps

- Some INR currency symbols appear garbled in source strings as `â‚¹`, which usually points to an encoding issue in the files
- The dashboard chart is regenerated from random mock data when the timeframe changes, so it does not represent persistent or real market history
- The backend health endpoint currently reports every downstream service as `not_connected`
- `backend/database.py` contains a placeholder database URL and should not be used as-is in production
- The product copy sometimes describes advanced capabilities that are not yet implemented in code

## Recommended next steps

1. Mount the FastAPI routers in `backend/main.py`
2. Replace mock stock and insight datasets with real API-backed calls
3. Add environment-based configuration for database and API keys
4. Implement at least one vertical slice end-to-end:
   stock search -> historical price fetch -> news fetch -> generated insight
5. Add real frontend tests and backend API tests
6. Fix source file encoding issues for the rupee symbol and bullet characters

## Summary

StockAI India is currently best understood as a polished frontend prototype plus a thoughtfully structured backend blueprint. The UI already demonstrates the intended product experience for Indian stock analysis, while the backend outlines the future path toward real market data, news aggregation, and AI-generated insights.
