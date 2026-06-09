from fastapi import APIRouter
from models.schemas import LBOInput, LBOOutput
from models.calculations import calc_lbo

router = APIRouter()

@router.post("/lbo", response_model=LBOOutput)
def lbo(inp: LBOInput):
    return calc_lbo(inp.entry_ebitda, inp.entry_multiple, inp.leverage,
                    inp.interest_rate, inp.ebitda_growth, inp.exit_multiple,
                    inp.holding_period, inp.annual_debt_repaid)
