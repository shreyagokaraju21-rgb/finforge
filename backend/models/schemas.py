from pydantic import BaseModel, Field
from typing import List, Optional, Literal

class BSMInput(BaseModel):
    S: float = Field(gt=0, description="Stock price")
    K: float = Field(gt=0, description="Strike price")
    T: float = Field(gt=0, description="Time to expiry in years")
    r: float = Field(description="Risk-free rate as decimal")
    sigma: float = Field(gt=0, description="Volatility as decimal")

class BSMOutput(BaseModel):
    call_price: float
    put_price: float
    delta_call: float
    delta_put: float
    gamma: float
    theta_call: float
    vega: float
    rho_call: float
    d1: float
    d2: float
    moneyness: str

class DCFInput(BaseModel):
    equity: float = Field(gt=0)
    debt: float = Field(ge=0)
    beta: float = Field(gt=0)
    tax_rate: float = Field(ge=0, le=1)
    risk_free: float
    market_premium: float
    cost_of_debt: float
    terminal_growth: float
    fcf: List[float] = Field(min_length=1, max_length=10)

class DCFOutput(BaseModel):
    wacc: float
    cost_of_equity: float
    after_tax_cod: float
    equity_weight: float
    debt_weight: float
    pv_fcfs: float
    terminal_value: float
    pv_terminal_value: float
    enterprise_value: float
    tv_pct_of_ev: float

class BondInput(BaseModel):
    face_value: float = Field(gt=0)
    coupon_rate: float = Field(ge=0)
    ytm: float = Field(gt=0)
    years: float = Field(gt=0)
    frequency: Literal[1, 2, 4, 12] = 2

class BondOutput(BaseModel):
    price: float
    current_yield: float
    macaulay_duration: float
    modified_duration: float
    convexity: float
    dv01: float
    premium_discount: float
    annual_coupon: float
    total_coupons: float

class LBOInput(BaseModel):
    entry_ebitda: float = Field(gt=0)
    entry_multiple: float = Field(gt=0)
    leverage: float = Field(ge=0)
    interest_rate: float = Field(ge=0)
    ebitda_growth: float
    exit_multiple: float = Field(gt=0)
    holding_period: int = Field(ge=1, le=15)
    annual_debt_repaid: float = Field(ge=0)

class LBOOutput(BaseModel):
    entry_ev: float
    entry_debt: float
    entry_equity: float
    exit_ebitda: float
    exit_ev: float
    exit_debt: float
    exit_equity: float
    mom: float
    irr: float
    value_from_ebitda: float
    value_from_multiple: float
    value_from_paydown: float

class VaRInput(BaseModel):
    portfolio_value: float = Field(gt=0)
    annual_volatility: float = Field(gt=0)
    confidence_level: Literal[90, 95, 99] = 95
    horizon_days: int = Field(ge=1)
    expected_return: float
    risk_free: float

class VaROutput(BaseModel):
    var_horizon: float
    cvar_horizon: float
    var_daily: float
    var_annual: float
    max_loss_3sigma: float
    sharpe: float
    sortino: float
    calmar: float
    daily_vol: float
    annual_vol: float

class CompsCompany(BaseModel):
    name: str
    revenue: float
    ebitda: float
    net_income: float
    market_cap: float
    net_debt: float

class CompsInput(BaseModel):
    companies: List[CompsCompany]
    target_revenue: Optional[float] = None
    target_ebitda: Optional[float] = None
    target_net_income: Optional[float] = None

class CompsOutput(BaseModel):
    ev_revenue_median: float
    ev_ebitda_median: float
    pe_median: float
    ev_revenue_mean: float
    ev_ebitda_mean: float
    pe_mean: float
    implied_ev_from_revenue: Optional[float]
    implied_ev_from_ebitda: Optional[float]
    implied_equity_from_pe: Optional[float]
    company_multiples: List[dict]

class MNAInput(BaseModel):
    acquirer_shares: float
    acquirer_eps: float
    acquirer_pe: float
    target_net_income: float
    deal_value: float
    pct_stock: float = Field(ge=0, le=1)
    pct_cash: float = Field(ge=0, le=1)
    synergies: float = 0
    interest_rate: float
    tax_rate: float = Field(ge=0, le=1)

class MNAOutput(BaseModel):
    acquirer_share_price: float
    new_shares_issued: float
    combined_net_income: float
    pro_forma_shares: float
    pro_forma_eps: float
    eps_accretion_dilution: float
    eps_accretion_pct: float
    accretive: bool
    cash_interest_expense: float
    breakeven_synergies: float

class YieldCurveInput(BaseModel):
    beta0: float = 4.0
    beta1: float = -2.0
    beta2: float = 1.5
    lambda_: float = 2.0

class YieldCurveOutput(BaseModel):
    maturities: List[float]
    rates: List[float]
    spread_2s10s: float
    spread_2s30s: float
    curve_shape: str
    rate_3m: float
    rate_2y: float
    rate_5y: float
    rate_10y: float
    rate_30y: float

class MonteCarloInput(BaseModel):
    initial_price: float = Field(gt=0)
    annual_return: float
    annual_volatility: float = Field(gt=0)
    horizon_years: float = Field(gt=0)
    simulations: int = Field(ge=100, le=10000, default=1000)

class MonteCarloOutput(BaseModel):
    percentile_5: float
    percentile_25: float
    percentile_50: float
    percentile_75: float
    percentile_95: float
    mean_final: float
    prob_profit: float
    prob_double: float
    prob_halve: float
    var_95: float

class ThreeStmtInput(BaseModel):
    revenue: float = Field(gt=0)
    revenue_growth: float
    gross_margin: float = Field(ge=0, le=1)
    ebitda_margin: float = Field(ge=0, le=1)
    da: float = Field(ge=0)
    interest_expense: float = Field(ge=0)
    tax_rate: float = Field(ge=0, le=1)
    capex: float = Field(ge=0)
    change_in_wc: float
    beginning_cash: float = Field(ge=0)
    total_assets: float = Field(gt=0)
    total_equity: float = Field(gt=0)

class ThreeStmtOutput(BaseModel):
    income_statement: dict
    balance_sheet: dict
    cash_flow: dict
    ratios: dict
