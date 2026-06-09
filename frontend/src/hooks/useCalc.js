import { useState, useEffect, useRef } from "react";

export function useCalc(apiFn, defaultInputs) {
  const [inputs, setInputs] = useState(defaultInputs);
  const [result, setResult] = useState(null);
  const [error, setError]   = useState(null);
  const timerRef = useRef(null);

  const set = (key, val) => setInputs(prev => ({ ...prev, [key]: val }));
  const setNum = (key) => (e) => set(key, parseFloat(e.target.value) || 0);

  useEffect(() => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      try {
        const res = await apiFn(inputs);
        setResult(res.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.detail || "Calculation error");
      }
    }, 250);
    return () => clearTimeout(timerRef.current);
  }, [inputs]);

  return { inputs, set, setNum, result, error };
}
