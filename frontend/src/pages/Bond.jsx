import React from "react";
import { useCalc } from "../hooks/useCalc";
import { calcBond } from "../api";
import { ResultCard, MetricsGrid, Metric, DetailRow, Divider, TwoCol, Field, Row2, SelectField, usd, pct, num } from "../components/UI";

export default function Bond() {
  const { inputs, setNum, set, result } = useCalc(calcBond, {
    face_value: 1000, coupon_rate: 0.05, ytm: 0.04, years: 10, frequency: 2,
  });
  return (
    <TwoCol
      left={<>
        <Row2>
          <Field label="Face Value ($)" value={inputs.face_value} onChange={setNum("face_value")} />
          <Field label="Coupon Rate %" value={(inputs.coupon_rate*100).toFixed(1)}
            onChange={e=>set("coupon_rate",parseFloat(e.target.value)/100||0)} step="0.1" />
        </Row2>
        <Row2>
          <Field label="YTM %" value={(inputs.ytm*100).toFixed(1)}
            onChange={e=>set("ytm",parseFloat(e.target.value)/100||0)} step="0.1" />
          <Field label="Years to Maturity" value={inputs.years} onChange={setNum("years")} step="1" />
        </Row2>
        <SelectField label="Payment Frequency" value={inputs.frequency}
          onChange={e=>set("frequency",parseInt(e.target.value))}
          options={[{value:2,label:"Semi-annual"},{value:1,label:"Annual"},{value:4,label:"Quarterly"},{value:12,label:"Monthly"}]} />
      </>}
      right={result && (
        <ResultCard title="Bond Analytics">
          <MetricsGrid>
            <Metric label="Bond Price"     value={usd(result.price)} />
            <Metric label="Current Yield" value={pct(result.current_yield)} color="var(--accent2)" />
          </MetricsGrid>
          <Divider />
          <DetailRow label="Macaulay Duration" value={`${num(result.macaulay_duration,4)} yrs`} />
          <DetailRow label="Modified Duration" value={num(result.modified_duration,4)} />
          <DetailRow label="Convexity"         value={num(result.convexity,4)} />
          <DetailRow label="DV01 (per $1M)"    value={usd(result.dv01)} />
          <Divider />
          <DetailRow label="Premium / Discount" value={usd(result.premium_discount)}
            valueColor={result.premium_discount>=0?"var(--green)":"var(--red)"} />
          <DetailRow label="Annual Coupon $"    value={usd(result.annual_coupon)} />
          <DetailRow label="Total Coupons to Maturity" value={usd(result.total_coupons)} />
        </ResultCard>
      )}
    />
  );
}
