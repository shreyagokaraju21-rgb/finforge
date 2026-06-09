import React from "react";
import { useCalc } from "../hooks/useCalc";
import { calcDCF } from "../api";
import { ResultCard, MetricsGrid, Metric, DetailRow, Divider, SectionHdr, TwoCol, Field, Row2, Row3, pct, usdM, num } from "../components/UI";

export default function DCF() {
  const { inputs, setNum, set, result } = useCalc(calcDCF, {
    equity: 600, debt: 400, beta: 1.2, tax_rate: 0.21,
    risk_free: 0.045, market_premium: 0.055, cost_of_debt: 0.06,
    terminal_growth: 0.025, fcf: [80, 95, 112, 130, 150],
  });

  const setFCF = (i) => (e) => {
    const updated = [...inputs.fcf];
    updated[i] = parseFloat(e.target.value) || 0;
    set("fcf", updated);
  };

  return (
    <TwoCol
      left={
        <>
          <SectionHdr>Capital Structure</SectionHdr>
          <Row2>
            <Field label="Equity ($M)" value={inputs.equity} onChange={setNum("equity")} />
            <Field label="Debt ($M)"   value={inputs.debt}   onChange={setNum("debt")} />
          </Row2>
          <Row2>
            <Field label="Beta" value={inputs.beta} onChange={setNum("beta")} step="0.05" />
            <Field label="Tax Rate %" value={(inputs.tax_rate * 100).toFixed(0)}
              onChange={e => set("tax_rate", parseFloat(e.target.value) / 100 || 0)} />
          </Row2>
          <Row2>
            <Field label="Risk-free Rate %" value={(inputs.risk_free * 100).toFixed(1)}
              onChange={e => set("risk_free", parseFloat(e.target.value) / 100 || 0)} step="0.1" />
            <Field label="Market Premium %" value={(inputs.market_premium * 100).toFixed(1)}
              onChange={e => set("market_premium", parseFloat(e.target.value) / 100 || 0)} step="0.1" />
          </Row2>
          <Row2>
            <Field label="Cost of Debt %" value={(inputs.cost_of_debt * 100).toFixed(1)}
              onChange={e => set("cost_of_debt", parseFloat(e.target.value) / 100 || 0)} step="0.1" />
            <Field label="Terminal Growth %" value={(inputs.terminal_growth * 100).toFixed(1)}
              onChange={e => set("terminal_growth", parseFloat(e.target.value) / 100 || 0)} step="0.1" />
          </Row2>
          <SectionHdr>FCF Projections ($M)</SectionHdr>
          <Row3>
            {[0, 1, 2].map(i => (
              <Field key={i} label={`Year ${i + 1}`} value={inputs.fcf[i]} onChange={setFCF(i)} />
            ))}
          </Row3>
          <Row2>
            {[3, 4].map(i => (
              <Field key={i} label={`Year ${i + 1}`} value={inputs.fcf[i]} onChange={setFCF(i)} />
            ))}
          </Row2>
        </>
      }
      right={
        result && (
          <ResultCard title="DCF & WACC Output">
            <MetricsGrid>
              <Metric label="WACC"             value={pct(result.wacc)} />
              <Metric label="Enterprise Value" value={usdM(result.enterprise_value)} color="var(--accent2)" />
            </MetricsGrid>
            <Divider />
            <DetailRow label="Cost of Equity (CAPM)"   value={pct(result.cost_of_equity)} />
            <DetailRow label="After-tax Cost of Debt"  value={pct(result.after_tax_cod)} />
            <DetailRow label="Equity Weight"           value={pct(result.equity_weight)} />
            <DetailRow label="Debt Weight"             value={pct(result.debt_weight)} />
            <Divider />
            <DetailRow label="PV of FCFs (Y1–Y5)"      value={usdM(result.pv_fcfs)} />
            <DetailRow label="Terminal Value"          value={usdM(result.terminal_value)} />
            <DetailRow label="PV of Terminal Value"    value={usdM(result.pv_terminal_value)} />
            <Divider />
            <DetailRow label="TV as % of EV"           value={pct(result.tv_pct_of_ev)} />
          </ResultCard>
        )
      }
    />
  );
}
