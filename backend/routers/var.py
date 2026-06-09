from fastapi import APIRouter
from models.schemas import VaRInput, VaROutput
from models.calculations import calc_var

router = APIRouter()

@router.post("/var", response_model=VaROutput)
def value_at_risk(inp: VaRInput):
    return calc_var(inp.portfolio_value, inp.annual_volatility,
                    inp.confidence_level, inp.horizon_days,
                    inp.expected_return, inp.risk_free)
