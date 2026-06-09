from fastapi import APIRouter
from models.schemas import CompsInput, CompsOutput
from models.calculations import calc_comps

router = APIRouter()

@router.post("/comps", response_model=CompsOutput)
def comps(inp: CompsInput):
    companies = [c.model_dump() for c in inp.companies]
    return calc_comps(companies, inp.target_revenue, inp.target_ebitda, inp.target_net_income)
