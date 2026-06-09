import math
from typing import List
from scipy import stats
import numpy as np

# ── Normal distribution helpers ──────────────────────────────────────────────
def norm_cdf(x: float) -> float:
    return stats.norm.cdf(x)

def norm_pdf(x: float) -> float:
    return stats.norm.pdf(x)

# ── Black-Scholes ────────────────────────────────────────────────────────────
def calc_bsm(S, K, T, r, sigma):
    d1 = (math.log(S / K) + (r + 0.5 * sigma ** 2) * T) / (sigma * math.sqrt(T))
    d2 = d1 - sigma * math.sqrt(T)
    call = S * norm_cdf(d1) - K * math.exp(-r * T) * norm_cdf(d2)
    put  = K * math.exp(-r * T) * norm_cdf(-d2) - S * norm_cdf(-d1)
    delta_call = norm_cdf(d1)
    delta_put  = norm_cdf(d1) - 1
    gamma = norm_pdf(d1) / (S * sigma * math.sqrt(T))
    theta_call = -(S * norm_pdf(d1) * sigma / (2 * math.sqrt(T)) + r * K * math.exp(-r * T) * norm_cdf(d2)) / 365
    vega  = S * norm_pdf(d1) * math.sqrt(T) / 100
    rho_call = K * T * math.exp(-r * T) * norm_cdf(d2) / 100
    mon = S / K
    if mon > 1.02:   moneyness = "In the money (ITM)"
    elif mon < 0.98: moneyness = "Out of the money (OTM)"
    else:            moneyness = "At the money (ATM)"
    return dict(call_price=call, put_price=put, delta_call=delta_call, delta_put=delta_put,
                gamma=gamma, theta_call=theta_call, vega=vega, rho_call=rho_call,
                d1=d1, d2=d2, moneyness=moneyness)

# ── DCF / WACC ───────────────────────────────────────────────────────────────
def calc_dcf(equity, debt, beta, tax_rate, risk_free, market_premium, cost_of_debt, terminal_growth, fcf):
    V  = equity + debt
    we = equity / V
    wd = debt / V
    ke = risk_free + beta * market_premium
    kd = cost_of_debt * (1 - tax_rate)
    wacc = we * ke + wd * kd
    pv_fcfs = sum(f / (1 + wacc) ** (i + 1) for i, f in enumerate(fcf))
    tv      = fcf[-1] * (1 + terminal_growth) / (wacc - terminal_growth)
    pv_tv   = tv / (1 + wacc) ** len(fcf)
    ev      = pv_fcfs + pv_tv
    return dict(wacc=wacc, cost_of_equity=ke, after_tax_cod=kd,
                equity_weight=we, debt_weight=wd,
                pv_fcfs=pv_fcfs, terminal_value=tv, pv_terminal_value=pv_tv,
                enterprise_value=ev, tv_pct_of_ev=pv_tv / ev if ev else 0)

# ── Bond Pricing ─────────────────────────────────────────────────────────────
def calc_bond(face_value, coupon_rate, ytm, years, frequency):
    m = int(years * frequency)
    y = ytm / frequency
    c = face_value * coupon_rate / frequency
    price = sum(c / (1 + y) ** i for i in range(1, m + 1)) + face_value / (1 + y) ** m
    mac_num = sum((i / frequency) * (c / (1 + y) ** i) for i in range(1, m + 1)) + years * (face_value / (1 + y) ** m)
    mac = mac_num / price
    mod = mac / (1 + y)
    conv_num = sum(i * (i + 1) * c / (1 + y) ** (i + 2) for i in range(1, m + 1))
    conv_num += m * (m + 1) * face_value / (1 + y) ** (m + 2)
    convexity = (conv_num / (frequency ** 2)) / price
    dv01 = mod * price / 10000 * 1000
    cy   = (face_value * coupon_rate) / price
    return dict(price=price, current_yield=cy, macaulay_duration=mac,
                modified_duration=mod, convexity=convexity, dv01=dv01,
                premium_discount=price - face_value,
                annual_coupon=face_value * coupon_rate,
                total_coupons=face_value * coupon_rate * years)

# ── LBO ──────────────────────────────────────────────────────────────────────
def calc_lbo(entry_ebitda, entry_multiple, leverage, interest_rate,
             ebitda_growth, exit_multiple, holding_period, annual_debt_repaid):
    entry_ev    = entry_ebitda * entry_multiple
    entry_debt  = entry_ebitda * leverage
    entry_eq    = entry_ev - entry_debt
    exit_ebitda = entry_ebitda * (1 + ebitda_growth) ** holding_period
    exit_ev     = exit_ebitda * exit_multiple
    exit_debt   = max(0, entry_debt - annual_debt_repaid * holding_period)
    exit_eq     = exit_ev - exit_debt
    mom = exit_eq / entry_eq if entry_eq > 0 else 0
    irr = mom ** (1 / holding_period) - 1 if mom > 0 else -1
    val_ebitda  = (exit_ebitda - entry_ebitda) * entry_multiple
    val_multiple = entry_ebitda * (exit_multiple - entry_multiple)
    val_paydown  = entry_debt - exit_debt
    return dict(entry_ev=entry_ev, entry_debt=entry_debt, entry_equity=entry_eq,
                exit_ebitda=exit_ebitda, exit_ev=exit_ev, exit_debt=exit_debt,
                exit_equity=exit_eq, mom=mom, irr=irr,
                value_from_ebitda=val_ebitda, value_from_multiple=val_multiple,
                value_from_paydown=val_paydown)

# ── VaR ──────────────────────────────────────────────────────────────────────
Z_SCORES  = {90: 1.282, 95: 1.645, 99: 2.326}
ZES_SCORES = {90: 1.755, 95: 2.063, 99: 2.665}

def calc_var(portfolio_value, annual_volatility, confidence_level,
             horizon_days, expected_return, risk_free):
    z   = Z_SCORES[confidence_level]
    zes = ZES_SCORES[confidence_level]
    dvol = annual_volatility / math.sqrt(252)
    var_d = portfolio_value * z * dvol
    var_h = portfolio_value * z * dvol * math.sqrt(horizon_days)
    var_a = portfolio_value * z * annual_volatility
    cvar  = portfolio_value * zes * dvol * math.sqrt(horizon_days)
    sharpe  = (expected_return - risk_free) / annual_volatility if annual_volatility else 0
    sortino = (expected_return - risk_free) / (annual_volatility * 0.7071) if annual_volatility else 0
    calmar  = (expected_return - risk_free) / (annual_volatility * 1.5) if annual_volatility else 0
    return dict(var_horizon=var_h, cvar_horizon=cvar, var_daily=var_d,
                var_annual=var_a, max_loss_3sigma=portfolio_value * 3 * annual_volatility,
                sharpe=sharpe, sortino=sortino, calmar=calmar,
                daily_vol=dvol, annual_vol=annual_volatility)

# ── Comps / Trading Multiples ────────────────────────────────────────────────
def calc_comps(companies, target_revenue=None, target_ebitda=None, target_net_income=None):
    rows = []
    ev_revs, ev_ebitdas, pes = [], [], []
    for c in companies:
        ev = c["market_cap"] + c["net_debt"]
        ev_rev  = ev / c["revenue"]   if c["revenue"]    else None
        ev_ebit = ev / c["ebitda"]    if c["ebitda"]     else None
        pe      = c["market_cap"] / c["net_income"] if c["net_income"] else None
        rows.append({"name": c["name"], "ev": ev, "ev_revenue": ev_rev,
                     "ev_ebitda": ev_ebit, "pe": pe})
        if ev_rev:  ev_revs.append(ev_rev)
        if ev_ebit: ev_ebitdas.append(ev_ebit)
        if pe:      pes.append(pe)

    def safe_median(lst): return float(np.median(lst)) if lst else 0
    def safe_mean(lst):   return float(np.mean(lst))   if lst else 0

    med_rev  = safe_median(ev_revs)
    med_ebit = safe_median(ev_ebitdas)
    med_pe   = safe_median(pes)

    return dict(
        ev_revenue_median=med_rev, ev_ebitda_median=med_ebit, pe_median=med_pe,
        ev_revenue_mean=safe_mean(ev_revs), ev_ebitda_mean=safe_mean(ev_ebitdas), pe_mean=safe_mean(pes),
        implied_ev_from_revenue=target_revenue  * med_rev  if target_revenue  else None,
        implied_ev_from_ebitda= target_ebitda   * med_ebit if target_ebitda   else None,
        implied_equity_from_pe= target_net_income * med_pe  if target_net_income else None,
        company_multiples=rows
    )

# ── M&A Accretion/Dilution ───────────────────────────────────────────────────
def calc_mna(acquirer_shares, acquirer_eps, acquirer_pe,
             target_net_income, deal_value, pct_stock, pct_cash,
             synergies, interest_rate, tax_rate):
    acq_price       = acquirer_eps * acquirer_pe
    stock_portion   = deal_value * pct_stock
    cash_portion    = deal_value * pct_cash
    new_shares      = stock_portion / acq_price if acq_price else 0
    cash_interest   = cash_portion * interest_rate * (1 - tax_rate)
    combined_ni     = acquirer_eps * acquirer_shares + target_net_income + synergies - cash_interest
    pro_forma_shares= acquirer_shares + new_shares
    pf_eps          = combined_ni / pro_forma_shares if pro_forma_shares else 0
    acc_dil         = pf_eps - acquirer_eps
    acc_dil_pct     = acc_dil / acquirer_eps if acquirer_eps else 0
    be_syn          = (acquirer_eps * pro_forma_shares - acquirer_eps * acquirer_shares - target_net_income + cash_interest)
    return dict(acquirer_share_price=acq_price, new_shares_issued=new_shares,
                combined_net_income=combined_ni, pro_forma_shares=pro_forma_shares,
                pro_forma_eps=pf_eps, eps_accretion_dilution=acc_dil,
                eps_accretion_pct=acc_dil_pct, accretive=acc_dil >= 0,
                cash_interest_expense=cash_interest, breakeven_synergies=max(0, be_syn))

# ── Nelson-Siegel Yield Curve ────────────────────────────────────────────────
def nelson_siegel(t, b0, b1, b2, lam):
    if t == 0: return b0 + b1
    x = t / lam
    factor = (1 - math.exp(-x)) / x
    return b0 + b1 * factor + b2 * (factor - math.exp(-x))

def calc_yield_curve(beta0, beta1, beta2, lambda_):
    mats = [0.25, 0.5, 1, 2, 3, 5, 7, 10, 20, 30]
    rates = [nelson_siegel(t, beta0, beta1, beta2, lambda_) for t in mats]
    r2  = nelson_siegel(2, beta0, beta1, beta2, lambda_)
    r10 = nelson_siegel(10, beta0, beta1, beta2, lambda_)
    r30 = nelson_siegel(30, beta0, beta1, beta2, lambda_)
    spread_2s10s = r10 - r2
    spread_2s30s = r30 - r2
    if spread_2s10s > 0.5:   shape = "Normal (upward sloping)"
    elif spread_2s10s < -0.5: shape = "Inverted"
    else:                      shape = "Flat"
    return dict(maturities=mats, rates=rates,
                spread_2s10s=spread_2s10s, spread_2s30s=spread_2s30s,
                curve_shape=shape,
                rate_3m=nelson_siegel(0.25, beta0, beta1, beta2, lambda_),
                rate_2y=r2,
                rate_5y=nelson_siegel(5, beta0, beta1, beta2, lambda_),
                rate_10y=r10, rate_30y=r30)

# ── Monte Carlo GBM ──────────────────────────────────────────────────────────
def calc_monte_carlo(initial_price, annual_return, annual_volatility,
                     horizon_years, simulations):
    np.random.seed(42)
    steps = int(horizon_years * 252)
    dt    = horizon_years / steps
    drift = (annual_return - 0.5 * annual_volatility ** 2) * dt
    vol   = annual_volatility * math.sqrt(dt)
    shocks = np.random.normal(drift, vol, (simulations, steps))
    log_returns = np.cumsum(shocks, axis=1)
    prices = initial_price * np.exp(log_returns)
    finals = prices[:, -1]
    var_95  = initial_price - float(np.percentile(finals, 5))
    return dict(
        percentile_5=float(np.percentile(finals, 5)),
        percentile_25=float(np.percentile(finals, 25)),
        percentile_50=float(np.percentile(finals, 50)),
        percentile_75=float(np.percentile(finals, 75)),
        percentile_95=float(np.percentile(finals, 95)),
        mean_final=float(np.mean(finals)),
        prob_profit=float(np.mean(finals > initial_price)),
        prob_double=float(np.mean(finals > 2 * initial_price)),
        prob_halve=float(np.mean(finals < 0.5 * initial_price)),
        var_95=var_95
    )

# ── 3-Statement Model ────────────────────────────────────────────────────────
def calc_three_stmt(revenue, revenue_growth, gross_margin, ebitda_margin,
                    da, interest_expense, tax_rate, capex, change_in_wc,
                    beginning_cash, total_assets, total_equity):
    proj_rev  = revenue * (1 + revenue_growth)
    gross_profit = proj_rev * gross_margin
    ebitda   = proj_rev * ebitda_margin
    ebit     = ebitda - da
    ebt      = ebit - interest_expense
    tax      = max(0, ebt * tax_rate)
    net_inc  = ebt - tax
    cfo      = net_inc + da - change_in_wc
    cfi      = -capex
    cff      = 0.0
    net_cf   = cfo + cfi + cff
    end_cash = beginning_cash + net_cf
    fcf      = cfo - capex
    total_debt = total_assets - total_equity
    roe   = net_inc / total_equity  if total_equity else 0
    roa   = net_inc / total_assets  if total_assets else 0
    roic  = ebit * (1 - tax_rate) / (total_equity + total_debt) if (total_equity + total_debt) else 0
    de    = total_debt / total_equity if total_equity else 0
    return dict(
        income_statement=dict(revenue=proj_rev, gross_profit=gross_profit,
                              ebitda=ebitda, ebit=ebit, ebt=ebt,
                              taxes=tax, net_income=net_inc,
                              gross_margin=gross_margin, ebitda_margin=ebitda_margin,
                              net_margin=net_inc / proj_rev if proj_rev else 0),
        balance_sheet=dict(beginning_cash=beginning_cash, ending_cash=end_cash,
                           total_assets=total_assets, total_equity=total_equity,
                           total_debt=total_debt),
        cash_flow=dict(cfo=cfo, cfi=cfi, cff=cff, net_change=net_cf,
                       free_cash_flow=fcf, capex=capex),
        ratios=dict(roe=roe, roa=roa, roic=roic, debt_to_equity=de,
                    interest_coverage=ebit / interest_expense if interest_expense else 0,
                    fcf_margin=fcf / proj_rev if proj_rev else 0)
    )
