from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import bsm, dcf, bond, lbo, var, comps, mna, yield_curve, monte_carlo, three_stmt

app = FastAPI(title="FinForge API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(bsm.router, prefix="/api/v1", tags=["Black-Scholes"])
app.include_router(dcf.router, prefix="/api/v1", tags=["DCF/WACC"])
app.include_router(bond.router, prefix="/api/v1", tags=["Bond"])
app.include_router(lbo.router, prefix="/api/v1", tags=["LBO"])
app.include_router(var.router, prefix="/api/v1", tags=["VaR"])
app.include_router(comps.router, prefix="/api/v1", tags=["Comps"])
app.include_router(mna.router, prefix="/api/v1", tags=["M&A"])
app.include_router(yield_curve.router, prefix="/api/v1", tags=["Yield Curve"])
app.include_router(monte_carlo.router, prefix="/api/v1", tags=["Monte Carlo"])
app.include_router(three_stmt.router, prefix="/api/v1", tags=["3-Statement"])

@app.get("/")
def root():
    return {"message": "FinForge API is running"}
