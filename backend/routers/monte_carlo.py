from fastapi import APIRouter
from models.schemas import MonteCarloInput, MonteCarloOutput
from models.calculations import calc_monte_carlo

router = APIRouter()

@router.post("/monte-carlo", response_model=MonteCarloOutput)
def monte_carlo(inp: MonteCarloInput):
    return calc_monte_carlo(inp.initial_price, inp.annual_return,
                            inp.annual_volatility, inp.horizon_years,
                            inp.simulations)
