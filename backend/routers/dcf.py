from fastapi import APIRouter
from models.schemas import DCFInput, DCFOutput
from models.calculations import calc_dcf

router = APIRouter()

@router.post("/dcf", response_model=DCFOutput)
def dcf_wacc(inp: DCFInput):
    return calc_dcf(inp.equity, inp.debt, inp.beta, inp.tax_rate,
                    inp.risk_free, inp.market_premium, inp.cost_of_debt,
                    inp.terminal_growth, inp.fcf)
