# FinForge — Financial Modeling Suite

A full-stack financial modeling toolkit with 10 live modules. Built with FastAPI + React/Vite.

## Modules
| Tag | Module | What it calculates |
|---|---|---|
| DERIV | Black-Scholes | Call/put prices, all 5 Greeks, d1/d2, moneyness |
| CORP | DCF / WACC | CAPM cost of equity, WACC, enterprise value, terminal value |
| FIXED | Bond Pricing | Price from YTM, Macaulay/modified duration, convexity, DV01 |
| PE | LBO Model | Entry/exit equity, IRR, MoM, value creation bridge |
| RISK | VaR & Risk | Parametric VaR, CVaR/ES, Sharpe, Sortino, Calmar |
| COMPS | Trading Comps | EV/Rev, EV/EBITDA, P/E medians, implied target valuation |
| M&A | M&A Accretion | Accretion/dilution, pro forma EPS, breakeven synergies |
| RATES | Yield Curve | Nelson-Siegel model, 3M–30Y rates, 2s10s spread, curve shape |
| QUANT | Monte Carlo | GBM simulation, percentile distribution, prob. of profit/double/halve |
| MODEL | 3-Statement | IS + CF + BS linkage, ROE/ROA/ROIC, FCF margin |

## Setup

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
Runs at http://localhost:8000  
API docs at http://localhost:8000/docs

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs at http://localhost:5173

## Deploy to GitHub Pages (frontend only)
```bash
cd frontend
npm install --save-dev gh-pages
# Add to package.json:
#   "homepage": "https://<username>.github.io/finforge",
#   scripts: "predeploy": "npm run build", "deploy": "gh-pages -d dist"
# Add to vite.config.js:
#   base: '/finforge/'
npm run deploy
```

## Tech Stack
- Backend: FastAPI, Pydantic v2, scipy, numpy
- Frontend: React 18, Vite, Recharts, Axios
- Design: IBM Plex Mono + IBM Plex Sans, dark navy terminal aesthetic
