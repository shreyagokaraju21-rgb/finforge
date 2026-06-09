import React, { useState } from "react";
import BSM from "./pages/BSM";
import DCF from "./pages/DCF";
import Bond from "./pages/Bond";
import LBO from "./pages/LBO";
import VaR from "./pages/VaR";
import Comps from "./pages/Comps";
import MNA from "./pages/MNA";
import YieldCurve from "./pages/YieldCurve";
import MonteCarlo from "./pages/MonteCarlo";
import ThreeStatement from "./pages/ThreeStatement";

const MODULES = [
  { id:"bsm",   label:"Black-Scholes",  tag:"DERIV",  component:BSM },
  { id:"dcf",   label:"DCF / WACC",     tag:"CORP",   component:DCF },
  { id:"bond",  label:"Bond Pricing",   tag:"FIXED",  component:Bond },
  { id:"lbo",   label:"LBO Model",      tag:"PE",     component:LBO },
  { id:"var",   label:"VaR & Risk",      tag:"RISK",   component:VaR },
  { id:"comps", label:"Trading Comps",  tag:"COMPS",  component:Comps },
  { id:"mna",   label:"M&A Accretion",  tag:"M&A",    component:MNA },
  { id:"yield", label:"Yield Curve",    tag:"RATES",  component:YieldCurve },
  { id:"mc",    label:"Monte Carlo",    tag:"QUANT",  component:MonteCarlo },
  { id:"3stmt", label:"3-Statement",    tag:"MODEL",  component:ThreeStatement },
];

const TAG_COLORS = {
  DERIV:"#7c5cbf",CORP:"#2d7dd2",FIXED:"#3a9188",PE:"#b8600a",RISK:"#b33030",
  COMPS:"#2d7dd2","M&A":"#7c5cbf",RATES:"#3a9188",QUANT:"#b8600a",MODEL:"#2d7dd2",
};

export default function App() {
  const [active, setActive] = useState("bsm");
  const ActivePage = MODULES.find(m => m.id === active)?.component;
  return (
    <div style={{ display:"flex", height:"100vh", overflow:"hidden" }}>
      <div style={{ width:210, flexShrink:0, background:"var(--navy2)", borderRight:"1px solid var(--border)", display:"flex", flexDirection:"column", overflowY:"auto" }}>
        <div style={{ padding:"20px 18px 16px", borderBottom:"1px solid var(--border)" }}>
          <div style={{ fontSize:20, fontWeight:700, fontFamily:"var(--font-mono)", letterSpacing:"0.06em", color:"var(--accent)" }}>
            FIN<span style={{ color:"var(--text)" }}>FORGE</span>
          </div>
          <div style={{ fontSize:10, color:"var(--muted)", marginTop:3, letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"var(--font-mono)" }}>
            Financial Modeling Suite
          </div>
        </div>
        <nav style={{ padding:"10px 8px", flex:1 }}>
          {MODULES.map(m=>(
            <button key={m.id} onClick={()=>setActive(m.id)}
              style={{ display:"flex", alignItems:"center", gap:8, width:"100%", padding:"9px 10px", borderRadius:7, border:"none", background:active===m.id?"var(--navy4)":"transparent", cursor:"pointer", textAlign:"left", marginBottom:2 }}>
              <span style={{ fontSize:9, fontFamily:"var(--font-mono)", fontWeight:600, padding:"2px 5px", borderRadius:3, letterSpacing:"0.05em", background:TAG_COLORS[m.tag]+"22", color:TAG_COLORS[m.tag], minWidth:44, textAlign:"center" }}>
                {m.tag}
              </span>
              <span style={{ fontSize:12, color:active===m.id?"var(--text)":"var(--sub)", fontFamily:"var(--font-sans)", fontWeight:active===m.id?500:400 }}>
                {m.label}
              </span>
            </button>
          ))}
        </nav>
        <div style={{ padding:"12px 18px", borderTop:"1px solid var(--border)", fontSize:10, color:"var(--slate)", fontFamily:"var(--font-mono)" }}>
          v1.0.0 · {MODULES.length} modules
        </div>
      </div>
      <div style={{ flex:1, overflow:"auto", background:"var(--navy)" }}>
        <div style={{ padding:"14px 24px", borderBottom:"1px solid var(--border)", background:"var(--navy2)", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:10 }}>
          <div>
            <div style={{ fontSize:14, fontWeight:500, color:"var(--text)" }}>{MODULES.find(m=>m.id===active)?.label}</div>
            <div style={{ fontSize:10, color:"var(--muted)", marginTop:2, fontFamily:"var(--font-mono)", letterSpacing:"0.06em" }}>Live calculation · updates on input change</div>
          </div>
          <div style={{ fontSize:10, fontFamily:"var(--font-mono)", color:"var(--accent)", background:"rgba(0,212,170,0.08)", padding:"4px 10px", borderRadius:4, border:"1px solid rgba(0,212,170,0.2)" }}>
            ● LIVE
          </div>
        </div>
        <div style={{ padding:24 }}>
          {ActivePage && <ActivePage />}
        </div>
      </div>
    </div>
  );
}
