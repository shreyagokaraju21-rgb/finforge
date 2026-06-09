import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:8000/api/v1" });

export const calcBSM        = (d) => api.post("/bsm", d);
export const calcDCF        = (d) => api.post("/dcf", d);
export const calcBond       = (d) => api.post("/bond", d);
export const calcLBO        = (d) => api.post("/lbo", d);
export const calcVaR        = (d) => api.post("/var", d);
export const calcComps      = (d) => api.post("/comps", d);
export const calcMNA        = (d) => api.post("/mna", d);
export const calcYieldCurve = (d) => api.post("/yield-curve", d);
export const calcMonteCarlo = (d) => api.post("/monte-carlo", d);
export const calcThreeStmt  = (d) => api.post("/three-statement", d);
