import React from "react";
import { useCalc } from "../hooks/useCalc";
import { calcMonteCarlo } from "../api";
import { ResultCard, MetricsGrid, Metric, DetailRow, Divider, TwoCol, Field, Row2, usd, pct, num } from "../components/UI";

export default function MonteCarlo() {
  const { inputs, setNum, set, result } = useCalc(calcMonteCarlo, {
    initial_price:100, annual_return:0.10, annual_volatility:0.20,
    horizon_years:5, simulations:1000,
  });
  return (
    <TwoCol
      left={<>
        <Row2>
          <Field label="Initial Price ($)" value={inputs.initial_price} onChange={setNum("initial_price")} />
          <Field label="Horizon (years)"  value={inputs.horizon_years}  onChange={setNum("horizon_years")} step="0.5" />
        </Row2>
        <Row2>
          <Field label="Annual Return %"    value={(inputs.annual_return*100).toFixed(1)}
            onChange={e=>set("annual_return",parseFloat(e.target.value)/100||0)} step="0.5" />
          <Field label="Annual Volatility %" value={(inputs.annual_volatility*100).toFixed(1)}
            onChange={e=>set("annual_volatility",parseFloat(e.target.value)/100||0)} step="0.5" />
        </Row2>
        <Field label="Simulations (100–10,000)" value={inputs.simulations}
          onChange={setNum("simulations")} step="100" min="100" max="10000" />
        {result && (
          <div style={{ marginTop:16, background:"var(--navy3)", borderRadius:8, padding:"12px 14px", border:"1px solid var(--border)" }}>
            <div style={{ fontSize:10, color:"var(--muted)", letterSpacing:"0.08em", marginBottom:10, textTransform:"uppercase", fontFamily:"var(--font-mono)" }}>
              Price Distribution at Horizon
            </div>
            {[
              {label:"95th pct (bull)",  val:result.percentile_95, color:"var(--green)"},
              {label:"75th pct",         val:result.percentile_75, color:"var(--accent)"},
              {label:"Median (50th)",    val:result.percentile_50, color:"var(--text)"},
              {label:"25th pct",         val:result.percentile_25, color:"var(--amber)"},
              {label:"5th pct (bear)",   val:result.percentile_5,  color:"var(--red)"},
            ].map(r=>(
              <div key={r.label} style={{ display:"flex", justifyContent:"space-between", padding:"4px 0", borderBottom:"1px solid var(--border)", fontSize:12 }}>
                <span style={{ color:"var(--sub)", fontFamily:"var(--font-mono)" }}>{r.label}</span>
                <span style={{ color:r.color, fontFamily:"var(--font-mono)", fontWeight:500 }}>{usd(r.val)}</span>
              </div>
            ))}
          </div>
        )}
      </>}
      right={result && (
        <ResultCard title="Monte Carlo Results">
          <MetricsGrid>
            <Metric label="Median Final Price" value={usd(result.percentile_50)} />
            <Metric label="Mean Final Price"   value={usd(result.mean_final)} color="var(--accent2)" />
          </MetricsGrid>
          <Divider />
          <DetailRow label="Prob. of Profit"   value={pct(result.prob_profit)} valueColor="var(--green)" />
          <DetailRow label="Prob. 2x Return"   value={pct(result.prob_double)} valueColor="var(--accent)" />
          <DetailRow label="Prob. of Halving"  value={pct(result.prob_halve)}  valueColor="var(--red)" />
          <Divider />
          <DetailRow label="VaR 95% (loss from entry)" value={usd(result.var_95)} valueColor="var(--red)" />
          <Divider />
          <div style={{ fontSize:10, color:"var(--muted)", lineHeight:1.6, fontFamily:"var(--font-mono)", marginTop:6 }}>
            GBM simulation · {inputs.simulations.toLocaleString()} paths · {Math.round(inputs.horizon_years*252)} steps · seed=42
          </div>
        </ResultCard>
      )}
    />
  );
}
