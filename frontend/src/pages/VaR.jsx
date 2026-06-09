import React from "react";
import { useCalc } from "../hooks/useCalc";
import { calcVaR } from "../api";
import { ResultCard, MetricsGrid, Metric, DetailRow, Divider, TwoCol, Field, Row2, SelectField, usdM, pct, num } from "../components/UI";

export default function VaR() {
  const { inputs, setNum, set, result } = useCalc(calcVaR, {
    portfolio_value:10, annual_volatility:0.18, confidence_level:95,
    horizon_days:10, expected_return:0.10, risk_free:0.045,
  });
  return (
    <TwoCol
      left={<>
        <Row2>
          <Field label="Portfolio Value ($M)" value={inputs.portfolio_value} onChange={setNum("portfolio_value")} />
          <Field label="Annual Volatility %" value={(inputs.annual_volatility*100).toFixed(1)}
            onChange={e=>set("annual_volatility",parseFloat(e.target.value)/100||0)} step="0.5" />
        </Row2>
        <Row2>
          <SelectField label="Confidence Level" value={inputs.confidence_level}
            onChange={e=>set("confidence_level",parseInt(e.target.value))}
            options={[{value:99,label:"99%"},{value:95,label:"95%"},{value:90,label:"90%"}]} />
          <Field label="Horizon (days)" value={inputs.horizon_days} onChange={setNum("horizon_days")} step="1" />
        </Row2>
        <Row2>
          <Field label="Expected Return %/yr" value={(inputs.expected_return*100).toFixed(1)}
            onChange={e=>set("expected_return",parseFloat(e.target.value)/100||0)} step="0.5" />
          <Field label="Risk-free Rate %" value={(inputs.risk_free*100).toFixed(1)}
            onChange={e=>set("risk_free",parseFloat(e.target.value)/100||0)} step="0.1" />
        </Row2>
      </>}
      right={result && (
        <ResultCard title="Risk Metrics">
          <MetricsGrid>
            <Metric label={`VaR ${inputs.confidence_level}% ($M)`}   value={usdM(result.var_horizon)}  color="var(--red)" />
            <Metric label={`CVaR / ES ($M)`} value={usdM(result.cvar_horizon)} color="var(--amber)" />
          </MetricsGrid>
          <Divider />
          <DetailRow label="Daily VaR ($M)"    value={usdM(result.var_daily)} />
          <DetailRow label="Annual VaR ($M)"   value={usdM(result.var_annual)} />
          <DetailRow label="Max Loss 3σ 1yr"   value={usdM(result.max_loss_3sigma)} />
          <Divider />
          <DetailRow label="Sharpe Ratio"      value={num(result.sharpe,3)} />
          <DetailRow label="Sortino Ratio"     value={num(result.sortino,3)} />
          <DetailRow label="Calmar Ratio (est.)" value={num(result.calmar,3)} />
          <Divider />
          <DetailRow label="Daily Volatility"  value={pct(result.daily_vol,3)} />
          <DetailRow label="Annual Volatility" value={pct(result.annual_vol)} />
        </ResultCard>
      )}
    />
  );
}
