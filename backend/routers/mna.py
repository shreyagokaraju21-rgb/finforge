from fastapi import APIRouter
from models.schemas import MNAInput, MNAOutput
from models.calculations import calc_mna

router = APIRouter()

@router.post("/mna", response_model=MNAOutput)
def mna(inp: MNAInput):
    return calc_mna(inp.acquirer_shares, inp.acquirer_eps, inp.acquirer_pe,
                    inp.target_net_income, inp.deal_value, inp.pct_stock,
                    inp.pct_cash, inp.synergies, inp.interest_rate, inp.tax_rate)
