import React from "react";
import { useCalc } from "../hooks/useCalc";
import { calcThreeStmt } from "../api";
import { ResultCard, MetricsGrid, Metric, DetailRow, Divider, SectionHdr, TwoCol, Field, Row2, usdM, pct, num } from "../components/UI";

export default function ThreeStatement() {
  const { inputs, setNum, set, result } = useCalc(calcThreeStmt, {
    revenue:500, revenue_growth:0.10, gross_margin:0.60, ebitda_margin:0.25,
    da:20, interest_expense:15, tax_rate:0.21, capex:30,
    change_in_wc:10, beginning_cash:50, total_assets:800, total_equity:400,
  });
  const is = result?.income_statement;
  const bs = result?.balance_sheet;
  const cf = result?.cash_flow;
  const rt = result?.ratios;
  return (
    <TwoCol
      left={<>
        <SectionHdr>Revenue & Margins</SectionHdr>
        <Row2>
          <Field label="Revenue ($M)" value={inputs.revenue} onChange={setNum("revenue")} />
          <Field label="Growth %" value={(inputs.revenue_growth*100).toFixed(1)}
            onChange={e=>set("revenue_growth",parseFloat(e.target.value)/100||0)} step="0.5" />
        </Row2>
        <Row2>
          <Field label="Gross Margin %" value={(inputs.gross_margin*100).toFixed(1)}
            onChange={e=>set("gross_margin",parseFloat(e.target.value)/100||0)} step="0.5" />
          <Field label="EBITDA Margin %" value={(inputs.ebitda_margin*100).toFixed(1)}
            onChange={e=>set("ebitda_margin",parseFloat(e.target.value)/100||0)} step="0.5" />
        </Row2>
        <SectionHdr>Below the Line</SectionHdr>
        <Row2>
          <Field label="D&A ($M)"             value={inputs.da}               onChange={setNum("da")} />
          <Field label="Interest Expense ($M)" value={inputs.interest_expense} onChange={setNum("interest_expense")} />
        </Row2>
        <Row2>
          <Field label="Tax Rate %" value={(inputs.tax_rate*100).toFixed(0)}
            onChange={e=>set("tax_rate",parseFloat(e.target.value)/100||0)} />
          <Field label="CapEx ($M)" value={inputs.capex} onChange={setNum("capex")} />
        </Row2>
        <Row2>
          <Field label="Change in WC ($M)"  value={inputs.change_in_wc}     onChange={setNum("change_in_wc")} />
          <Field label="Beginning Cash ($M)" value={inputs.beginning_cash}  onChange={setNum("beginning_cash")} />
        </Row2>
        <Row2>
          <Field label="Total Assets ($M)" value={inputs.total_assets} onChange={setNum("total_assets")} />
          <Field label="Total Equity ($M)" value={inputs.total_equity} onChange={setNum("total_equity")} />
        </Row2>
      </>}
      right={result && (
        <div>
          <ResultCard title="Income Statement">
            <DetailRow label="Revenue"       value={usdM(is.revenue)} />
            <DetailRow label="Gross Profit"  value={usdM(is.gross_profit)} />
            <DetailRow label="EBITDA"        value={usdM(is.ebitda)} />
            <DetailRow label="EBIT"          value={usdM(is.ebit)} />
            <DetailRow label="EBT"           value={usdM(is.ebt)} />
            <DetailRow label="Net Income"    value={usdM(is.net_income)} valueColor="var(--accent)" />
            <Divider />
            <DetailRow label="Gross Margin"  value={pct(is.gross_margin)} />
            <DetailRow label="EBITDA Margin" value={pct(is.ebitda_margin)} />
            <DetailRow label="Net Margin"    value={pct(is.net_margin)} />
          </ResultCard>
          <ResultCard title="Cash Flow Statement">
            <DetailRow label="CFO"           value={usdM(cf.cfo)} />
            <DetailRow label="CFI (CapEx)"   value={usdM(cf.cfi)} valueColor="var(--red)" />
            <DetailRow label="Free Cash Flow" value={usdM(cf.free_cash_flow)} valueColor="var(--green)" />
            <DetailRow label="Ending Cash"   value={usdM(bs.ending_cash)} />
          </ResultCard>
          <ResultCard title="Key Ratios">
            <DetailRow label="ROE"              value={pct(rt.roe)} />
            <DetailRow label="ROA"              value={pct(rt.roa)} />
            <DetailRow label="ROIC"             value={pct(rt.roic)} />
            <DetailRow label="Debt / Equity"    value={num(rt.debt_to_equity,2)+"x"} />
            <DetailRow label="Interest Coverage" value={num(rt.interest_coverage,2)+"x"} />
            <DetailRow label="FCF Margin"       value={pct(rt.fcf_margin)} />
          </ResultCard>
        </div>
      )}
    />
  );
}
