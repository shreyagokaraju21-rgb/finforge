from fastapi import APIRouter
from models.schemas import ThreeStmtInput, ThreeStmtOutput
from models.calculations import calc_three_stmt

router = APIRouter()

@router.post("/three-statement", response_model=ThreeStmtOutput)
def three_statement(inp: ThreeStmtInput):
    return calc_three_stmt(inp.revenue, inp.revenue_growth, inp.gross_margin,
                           inp.ebitda_margin, inp.da, inp.interest_expense,
                           inp.tax_rate, inp.capex, inp.change_in_wc,
                           inp.beginning_cash, inp.total_assets, inp.total_equity)
