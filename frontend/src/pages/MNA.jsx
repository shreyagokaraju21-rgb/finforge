import React from "react";
import { useCalc } from "../hooks/useCalc";
import { calcMNA } from "../api";
import { ResultCard, MetricsGrid, Metric, DetailRow, Divider, SectionHdr, TwoCol, Field, Row2, usd, pct, num } from "../components/UI";

export default function MNA() {
  const { inputs, setNum, set, result } = useCalc(calcMNA, {
    acquirer_shares:500, acquirer_eps:4.00, acquirer_pe:20,
    target_net_income:200, deal_value:5000, pct_stock:0.5, pct_cash:0.5,
    synergies:50, interest_rate:0.055, tax_rate:0.21,
  });
  return (
    <TwoCol
      left={<>
        <SectionHdr>Acquirer</SectionHdr>
        <Row2>
          <Field label="Shares Outstanding (M)" value={inputs.acquirer_shares} onChange={setNum("acquirer_shares")} />
          <Field label="EPS ($)" value={inputs.acquirer_eps} onChange={setNum("acquirer_eps")} step="0.01" />
        </Row2>
        <Row2>
          <Field label="P/E Ratio (x)" value={inputs.acquirer_pe} onChange={setNum("acquirer_pe")} />
          <Field label="Tax Rate %" value={(inputs.tax_rate*100).toFixed(0)}
            onChange={e=>set("tax_rate",parseFloat(e.target.value)/100||0)} />
        </Row2>
        <SectionHdr>Target & Deal</SectionHdr>
        <Row2>
          <Field label="Target Net Income ($M)" value={inputs.target_net_income} onChange={setNum("target_net_income")} />
          <Field label="Deal Value ($M)"        value={inputs.deal_value}        onChange={setNum("deal_value")} />
        </Row2>
        <Row2>
          <Field label="Stock Consideration %" value={(inputs.pct_stock*100).toFixed(0)}
            onChange={e=>set("pct_stock",parseFloat(e.target.value)/100||0)} />
          <Field label="Cash Consideration %" value={(inputs.pct_cash*100).toFixed(0)}
            onChange={e=>set("pct_cash",parseFloat(e.target.value)/100||0)} />
        </Row2>
        <Row2>
          <Field label="Synergies ($M)"    value={inputs.synergies}     onChange={setNum("synergies")} />
          <Field label="Interest Rate % (debt)" value={(inputs.interest_rate*100).toFixed(1)}
            onChange={e=>set("interest_rate",parseFloat(e.target.value)/100||0)} step="0.1" />
        </Row2>
      </>}
      right={result && (
        <ResultCard title="Accretion / Dilution">
          <MetricsGrid>
            <Metric label="Pro Forma EPS" value={usd(result.pro_forma_eps)}
              color={result.accretive?"var(--green)":"var(--red)"} />
            <Metric label="EPS Change %" value={pct(result.eps_accretion_pct)}
              color={result.accretive?"var(--green)":"var(--red)"} />
          </MetricsGrid>
          <div style={{ textAlign:"center", padding:"8px", background: result.accretive?"rgba(76,217,123,0.1)":"rgba(255,94,94,0.1)",
            borderRadius:6, fontSize:13, fontWeight:600, color:result.accretive?"var(--green)":"var(--red)", marginBottom:8 }}>
            {result.accretive ? "✓ ACCRETIVE" : "✗ DILUTIVE"}
          </div>
          <Divider />
          <DetailRow label="Acquirer Share Price"    value={usd(result.acquirer_share_price)} />
          <DetailRow label="New Shares Issued (M)"   value={num(result.new_shares_issued,2)} />
          <DetailRow label="Pro Forma Shares (M)"    value={num(result.pro_forma_shares,2)} />
          <DetailRow label="Combined Net Income ($M)" value={usd(result.combined_net_income)} />
          <Divider />
          <DetailRow label="Cash Interest Expense ($M)" value={usd(result.cash_interest_expense)} />
          <DetailRow label="Breakeven Synergies ($M)"   value={usd(result.breakeven_synergies)}
            valueColor="var(--amber)" />
        </ResultCard>
      )}
    />
  );
}
