import React from "react";
import { useCalc } from "../hooks/useCalc";
import { calcBSM } from "../api";
import { ResultCard, MetricsGrid, Metric, DetailRow, Divider, SectionHdr, TwoCol, Field, SliderField, Row2, pct, usd, num } from "../components/UI";

export default function BSM() {
  const { inputs, setNum, set, result } = useCalc(calcBSM, {
    S: 100, K: 105, T: 0.5, r: 0.05, sigma: 0.25,
  });

  return (
    <TwoCol
      left={
        <>
          <Row2>
            <Field label="Stock Price (S $)" value={inputs.S} onChange={setNum("S")} />
            <Field label="Strike Price (K $)" value={inputs.K} onChange={setNum("K")} />
          </Row2>
          <Row2>
            <Field label="Time to Expiry (yrs)" value={inputs.T} onChange={setNum("T")} step="0.05" />
            <Field label="Risk-free Rate %" value={(inputs.r * 100).toFixed(1)}
              onChange={e => set("r", parseFloat(e.target.value) / 100 || 0)} step="0.1" />
          </Row2>
          <SliderField label="Volatility" id="sigma" value={Math.round(inputs.sigma * 100)}
            onChange={e => set("sigma", parseInt(e.target.value) / 100)}
            min={1} max={100} step={1} suffix="%" />
        </>
      }
      right={
        result && (
          <ResultCard title="Option Pricing">
            <MetricsGrid>
              <Metric label="Call Price" value={usd(result.call_price)} />
              <Metric label="Put Price"  value={usd(result.put_price)} color="var(--accent2)" />
            </MetricsGrid>
            <Divider />
            <SectionHdr>Greeks</SectionHdr>
            <DetailRow label="Δ Delta (Call)" value={num(result.delta_call, 4)} />
            <DetailRow label="Δ Delta (Put)"  value={num(result.delta_put, 4)} valueColor="var(--accent2)" />
            <DetailRow label="Γ Gamma"         value={num(result.gamma, 5)} />
            <DetailRow label="Θ Theta (Call/day)" value={usd(result.theta_call, 4)} valueColor="var(--red)" />
            <DetailRow label="ν Vega (per 1% σ)" value={usd(result.vega, 4)} />
            <DetailRow label="ρ Rho (Call, per 1%r)" value={usd(result.rho_call, 4)} />
            <Divider />
            <DetailRow label="d1 / d2"   value={`${num(result.d1, 4)} / ${num(result.d2, 4)}`} />
            <DetailRow label="Moneyness" value={result.moneyness} />
          </ResultCard>
        )
      }
    />
  );
}
