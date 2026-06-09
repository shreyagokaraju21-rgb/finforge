import React, { useState, useEffect } from "react";
import { calcComps } from "../api";
import { ResultCard, MetricsGrid, Metric, DetailRow, Divider, SectionHdr, Field, Row2, usdM, num, x } from "../components/UI";

const DEFAULT_COS = [
  { name:"Apple",    revenue:394, ebitda:130, net_income:97,  market_cap:2800, net_debt:-50 },
  { name:"Microsoft",revenue:212, ebitda:105, net_income:72,  market_cap:2900, net_debt:-70 },
  { name:"Alphabet", revenue:307, ebitda:98,  net_income:60,  market_cap:1900, net_debt:-90 },
  { name:"Meta",     revenue:135, ebitda:58,  net_income:39,  market_cap:1100, net_debt:-40 },
];

export default function Comps() {
  const [companies, setCompanies] = useState(DEFAULT_COS);
  const [target, setTarget] = useState({ revenue:150, ebitda:60, net_income:40 });
  const [result, setResult] = useState(null);

  const update = (i, key, val) => {
    const c = [...companies];
    c[i] = { ...c[i], [key]: parseFloat(val) || 0 };
    setCompanies(c);
  };

  useEffect(() => {
    const t = setTimeout(async () => {
      try {
        const res = await calcComps({ companies, target_revenue:target.revenue, target_ebitda:target.ebitda, target_net_income:target.net_income });
        setResult(res.data);
      } catch {}
    }, 300);
    return () => clearTimeout(t);
  }, [companies, target]);

  return (
    <div>
      <SectionHdr>Comparable Companies ($B)</SectionHdr>
      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12, fontFamily:"var(--font-mono)" }}>
          <thead>
            <tr style={{ color:"var(--muted)", fontSize:10, letterSpacing:"0.06em" }}>
              {["Company","Revenue","EBITDA","Net Income","Market Cap","Net Debt"].map(h=>(
                <th key={h} style={{ padding:"6px 8px", textAlign:"left", borderBottom:"1px solid var(--border)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {companies.map((c,i)=>(
              <tr key={i}>
                <td style={{ padding:"4px 8px", color:"var(--sub)" }}>{c.name}</td>
                {["revenue","ebitda","net_income","market_cap","net_debt"].map(k=>(
                  <td key={k} style={{ padding:"2px 4px" }}>
                    <input type="number" value={c[k]}
                      onChange={e=>update(i,k,e.target.value)}
                      style={{ width:80, padding:"4px 6px", fontSize:12 }} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <SectionHdr>Target Company Financials ($B)</SectionHdr>
      <Row2>
        <Field label="Target Revenue" value={target.revenue} onChange={e=>setTarget(p=>({...p,revenue:parseFloat(e.target.value)||0}))} />
        <Field label="Target EBITDA"  value={target.ebitda}  onChange={e=>setTarget(p=>({...p,ebitda:parseFloat(e.target.value)||0}))} />
      </Row2>
      {result && (
        <ResultCard title="Trading Multiples">
          <MetricsGrid>
            <Metric label="EV/Revenue (median)" value={x(result.ev_revenue_median)} />
            <Metric label="EV/EBITDA (median)"  value={x(result.ev_ebitda_median)} color="var(--accent2)" />
            <Metric label="P/E (median)"         value={x(result.pe_median)} color="var(--amber)" />
          </MetricsGrid>
          <Divider />
          <SectionHdr>Implied Target Valuation</SectionHdr>
          <DetailRow label="Implied EV (Revenue)"  value={result.implied_ev_from_revenue ? usdM(result.implied_ev_from_revenue) : "—"} />
          <DetailRow label="Implied EV (EBITDA)"   value={result.implied_ev_from_ebitda  ? usdM(result.implied_ev_from_ebitda)  : "—"} />
          <Divider />
          <SectionHdr>Mean Multiples</SectionHdr>
          <DetailRow label="EV/Revenue (mean)"  value={x(result.ev_revenue_mean)} />
          <DetailRow label="EV/EBITDA (mean)"   value={x(result.ev_ebitda_mean)} />
          <DetailRow label="P/E (mean)"         value={x(result.pe_mean)} />
        </ResultCard>
      )}
    </div>
  );
}
