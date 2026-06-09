import React from "react";
import { useCalc } from "../hooks/useCalc";
import { calcYieldCurve } from "../api";
import { ResultCard, MetricsGrid, Metric, DetailRow, Divider, TwoCol, Field, Row2, num } from "../components/UI";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function YieldCurve() {
  const { inputs, setNum, result } = useCalc(calcYieldCurve, {
    beta0:4.0, beta1:-2.0, beta2:1.5, lambda_:2.0,
  });

  const chartData = result ? result.maturities.map((m, i) => ({
    maturity: m, rate: parseFloat(result.rates[i].toFixed(3))
  })) : [];

  return (
    <TwoCol
      left={<>
        <Row2>
          <Field label="β₀ (Long-run level)" value={inputs.beta0} onChange={setNum("beta0")} step="0.1" />
          <Field label="β₁ (Short-term slope)" value={inputs.beta1} onChange={setNum("beta1")} step="0.1" />
        </Row2>
        <Row2>
          <Field label="β₂ (Curvature/hump)" value={inputs.beta2} onChange={setNum("beta2")} step="0.1" />
          <Field label="λ (Decay factor)" value={inputs.lambda_} onChange={setNum("lambda_")} step="0.1" />
        </Row2>
        {result && (
          <div style={{ marginTop:16, height:180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="maturity" stroke="var(--muted)" tick={{ fontSize:10, fill:"var(--muted)" }} label={{ value:"Maturity (yrs)", position:"insideBottom", fill:"var(--muted)", fontSize:10, dy:10 }} />
                <YAxis stroke="var(--muted)" tick={{ fontSize:10, fill:"var(--muted)" }} tickFormatter={v=>`${v.toFixed(1)}%`} />
                <Tooltip contentStyle={{ background:"var(--navy3)", border:"1px solid var(--border)", borderRadius:6, fontSize:11 }}
                  formatter={v=>[`${v.toFixed(3)}%`,"Rate"]} />
                <Line type="monotone" dataKey="rate" stroke="var(--accent)" strokeWidth={2} dot={{ fill:"var(--accent)", r:3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </>}
      right={result && (
        <ResultCard title="Yield Curve Analysis">
          <MetricsGrid>
            <Metric label="10Y-2Y Spread"  value={`${result.spread_2s10s.toFixed(2)}%`}
              color={result.spread_2s10s>0?"var(--green)":"var(--red)"} />
            <Metric label="Curve Shape"    value={result.curve_shape.split(" ")[0]}
              color={result.curve_shape.includes("Normal")?"var(--accent)":result.curve_shape.includes("Inverted")?"var(--red)":"var(--amber)"} />
          </MetricsGrid>
          <Divider />
          <DetailRow label="3M Rate"  value={`${result.rate_3m.toFixed(3)}%`} />
          <DetailRow label="2Y Rate"  value={`${result.rate_2y.toFixed(3)}%`} />
          <DetailRow label="5Y Rate"  value={`${result.rate_5y.toFixed(3)}%`} />
          <DetailRow label="10Y Rate" value={`${result.rate_10y.toFixed(3)}%`} />
          <DetailRow label="30Y Rate" value={`${result.rate_30y.toFixed(3)}%`} />
          <Divider />
          <DetailRow label="2s30s Spread" value={`${result.spread_2s30s.toFixed(2)}%`} />
          <DetailRow label="Curve Shape"  value={result.curve_shape} />
        </ResultCard>
      )}
    />
  );
}
