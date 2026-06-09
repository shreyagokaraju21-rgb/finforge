from fastapi import APIRouter
from models.schemas import BSMInput, BSMOutput
from models.calculations import calc_bsm

router = APIRouter()

@router.post("/bsm", response_model=BSMOutput)
def black_scholes(inp: BSMInput):
    return calc_bsm(inp.S, inp.K, inp.T, inp.r, inp.sigma)
