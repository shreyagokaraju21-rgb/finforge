from fastapi import APIRouter
from models.schemas import YieldCurveInput, YieldCurveOutput
from models.calculations import calc_yield_curve

router = APIRouter()

@router.post("/yield-curve", response_model=YieldCurveOutput)
def yield_curve(inp: YieldCurveInput):
    return calc_yield_curve(inp.beta0, inp.beta1, inp.beta2, inp.lambda_)
