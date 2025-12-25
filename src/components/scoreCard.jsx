import React from "react";
import RiskRing from "./RiskRing";

export default function ScoreCard({ score, label }) {
  return (
    <div className="score-float-card">
      <RiskRing score={score} label={label} />
    </div>
  );
}
