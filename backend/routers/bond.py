from fastapi import APIRouter
from models.schemas import BondInput, BondOutput
from models.calculations import calc_bond

router = APIRouter()

@router.post("/bond", response_model=BondOutput)
def bond_pricing(inp: BondInput):
    return calc_bond(inp.face_value, inp.coupon_rate, inp.ytm,
                     inp.years, inp.frequency)
