import React from "react";
import { useEffect, useState } from "react";

export default function RiskRing({ score, label }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let v = 0;
    const step = Math.max(1, Math.floor(score / 30));
    const i = setInterval(() => {
      v += step;
      if (v >= score) {
        v = score;
        clearInterval(i);
      }
      setValue(v);
    }, 12);
    return () => clearInterval(i);
  }, [score]);

  const dash = 440 - (440 * value) / 100;
  const risk =
    score < 40 ? "danger" : score < 70 ? "warn" : "safe";

  return (
    <div className={`risk-ring ${risk}`}>
      <svg width="180" height="180">
        <circle cx="90" cy="90" r="70" />
        <circle cx="90" cy="90" r="70" style={{ strokeDashoffset: dash }} />
      </svg>
      <div className="score">{value}</div>
      <div className="score-label">{label}</div>
    </div>
  );
}
