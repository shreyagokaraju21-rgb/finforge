import React from "react";

const s = {
  card: {
    background: "var(--card)", border: "1px solid var(--border)",
    borderRadius: 10, padding: "16px 18px", marginTop: 16,
  },
  resTitle: {
    fontSize: 10, letterSpacing: "0.1em", color: "var(--muted)",
    marginBottom: 12, textTransform: "uppercase", fontFamily: "var(--font-mono)",
  },
  metrics: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))",
    gap: 10, marginBottom: 12,
  },
  metric: {
    background: "var(--navy3)", borderRadius: 8,
    padding: "12px 14px", border: "1px solid var(--border)",
  },
  metricLabel: {
    fontSize: 10, color: "var(--muted)", marginBottom: 4,
    letterSpacing: "0.06em", textTransform: "uppercase",
  },
  divider: { height: 1, background: "var(--border)", margin: "10px 0" },
  detailRow: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "5px 0", borderBottom: "1px solid var(--border)", fontSize: 12,
  },
  detailKey: { color: "var(--sub)", fontFamily: "var(--font-mono)" },
  sectionHdr: {
    fontSize: 10, color: "var(--muted)", letterSpacing: "0.1em",
    textTransform: "uppercase", margin: "14px 0 8px",
    fontFamily: "var(--font-mono)",
  },
  group: { marginBottom: 13 },
  label: {
    display: "block", fontSize: 10, letterSpacing: "0.08em",
    color: "var(--muted)", marginBottom: 5, textTransform: "uppercase",
    fontFamily: "var(--font-mono)",
  },
  row2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 },
  row3: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 },
};

export const ResultCard = ({ title, children }) => (
  <div style={s.card}>
    <div style={s.resTitle}>{title}</div>
    {children}
  </div>
);

export const MetricsGrid = ({ children }) => <div style={s.metrics}>{children}</div>;

export const Metric = ({ label, value, color }) => (
  <div style={s.metric}>
    <div style={s.metricLabel}>{label}</div>
    <div style={{ fontSize: 20, fontWeight: 600, color: color || "var(--accent)", fontFamily: "var(--font-mono)", letterSpacing: "-0.02em" }}>
      {value ?? "—"}
    </div>
  </div>
);

export const DetailRow = ({ label, value, valueColor }) => (
  <div style={{ ...s.detailRow }}>
    <span style={s.detailKey}>{label}</span>
    <span style={{ fontWeight: 500, color: valueColor || "var(--text)", fontFamily: "var(--font-mono)", fontSize: 12 }}>{value ?? "—"}</span>
  </div>
);

export const Divider = () => <div style={s.divider} />;
export const SectionHdr = ({ children }) => <div style={s.sectionHdr}>{children}</div>;
export const Group = ({ children }) => <div style={s.group}>{children}</div>;
export const Row2 = ({ children }) => <div style={s.row2}>{children}</div>;
export const Row3 = ({ children }) => <div style={s.row3}>{children}</div>;

export const Field = ({ label, id, value, onChange, step, min, max, type = "number", children }) => (
  <div style={s.group}>
    <label style={s.label} htmlFor={id}>{label}</label>
    {children || (
      <input id={id} type={type} value={value} onChange={onChange}
        step={step} min={min} max={max} />
    )}
  </div>
);

export const SliderField = ({ label, id, value, onChange, min = 1, max = 100, step = 1, suffix = "%" }) => (
  <div style={s.group}>
    <label style={{ ...s.label, display: "flex", justifyContent: "space-between" }}>
      <span>{label}</span>
      <span style={{ color: "var(--accent)" }}>{value}{suffix}</span>
    </label>
    <input type="range" id={id} value={value} min={min} max={max} step={step}
      onChange={onChange} />
  </div>
);

export const SelectField = ({ label, id, value, onChange, options }) => (
  <div style={s.group}>
    <label style={s.label} htmlFor={id}>{label}</label>
    <select id={id} value={value} onChange={onChange}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

export const TwoCol = ({ left, right }) => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
    <div>{left}</div>
    <div>{right}</div>
  </div>
);

export const pct  = (v, d = 2) => v != null ? `${(v * 100).toFixed(d)}%` : "—";
export const usd  = (v, d = 2) => v != null ? `$${v.toFixed(d)}` : "—";
export const usdM = (v, d = 1) => v != null ? `$${v.toFixed(d)}M` : "—";
export const num  = (v, d = 2) => v != null ? v.toFixed(d) : "—";
export const x    = (v, d = 2) => v != null ? `${v.toFixed(d)}x` : "—";
