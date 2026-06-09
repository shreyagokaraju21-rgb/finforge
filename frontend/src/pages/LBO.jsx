import React from "react";
import { useCalc } from "../hooks/useCalc";
import { calcLBO } from "../api";
import { ResultCard, MetricsGrid, Metric, DetailRow, Divider, SectionHdr, TwoCol, Field, Row2, usdM, pct, num, x } from "../components/UI";

export default function LBO() {
  const { inputs, setNum, set, result } = useCalc(calcLBO, {
    entry_ebitda:100, entry_multiple:10, leverage:5, interest_rate:0.07,
    ebitda_growth:0.08, exit_multiple:10, holding_period:5, annual_debt_repaid:15,
  });
  return (
    <TwoCol
      left={<>
        <SectionHdr>Deal Structure</SectionHdr>
        <Row2>
          <Field label="Entry EBITDA ($M)" value={inputs.entry_ebitda} onChange={setNum("entry_ebitda")} />
          <Field label="Entry EV/EBITDA (x)" value={inputs.entry_multiple} onChange={setNum("entry_multiple")} step="0.5" />
        </Row2>
        <Row2>
          <Field label="Debt/EBITDA (x)" value={inputs.leverage} onChange={setNum("leverage")} step="0.5" />
          <Field label="Interest Rate %" value={(inputs.interest_rate*100).toFixed(2)}
            onChange={e=>set("interest_rate",parseFloat(e.target.value)/100||0)} step="0.25" />
        </Row2>
        <SectionHdr>Operating Assumptions</SectionHdr>
        <Row2>
          <Field label="EBITDA Growth %/yr" value={(inputs.ebitda_growth*100).toFixed(1)}
            onChange={e=>set("ebitda_growth",parseFloat(e.target.value)/100||0)} step="0.5" />
          <Field label="Exit EV/EBITDA (x)" value={inputs.exit_multiple} onChange={setNum("exit_multiple")} step="0.5" />
        </Row2>
        <Row2>
          <Field label="Holding Period (yrs)" value={inputs.holding_period} onChange={setNum("holding_period")} step="1" min="1" max="15" />
          <Field label="Debt Repaid/yr ($M)" value={inputs.annual_debt_repaid} onChange={setNum("annual_debt_repaid")} />
        </Row2>
      </>}
      right={result && (
        <ResultCard title="LBO Returns">
          <MetricsGrid>
            <Metric label="MoM (equity)" value={x(result.mom)}
              color={result.mom>=2?"var(--accent)":"var(--amber)"} />
            <Metric label="IRR" value={pct(result.irr)}
              color={result.irr*100>=20?"var(--accent)":"var(--amber)"} />
          </MetricsGrid>
          <Divider />
          <SectionHdr>Entry</SectionHdr>
          <DetailRow label="Entry EV"     value={usdM(result.entry_ev)} />
          <DetailRow label="Entry Debt"   value={usdM(result.entry_debt)} />
          <DetailRow label="Entry Equity" value={usdM(result.entry_equity)} />
          <SectionHdr>Exit</SectionHdr>
          <DetailRow label="Exit EBITDA"  value={usdM(result.exit_ebitda)} />
          <DetailRow label="Exit EV"      value={usdM(result.exit_ev)} />
          <DetailRow label="Exit Debt"    value={usdM(result.exit_debt)} />
          <DetailRow label="Exit Equity"  value={usdM(result.exit_equity)} />
          <SectionHdr>Value Creation</SectionHdr>
          <DetailRow label="EBITDA growth" value={usdM(result.value_from_ebitda)} />
          <DetailRow label="Multiple expansion" value={usdM(result.value_from_multiple)} />
          <DetailRow label="Debt paydown"  value={usdM(result.value_from_paydown)} />
        </ResultCard>
      )}
    />
  );
}
