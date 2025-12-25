import React from "react";

export default function AICard({ ai }) {
  return (
    <div className="panel">
      <h4>AI Recommendation</h4>

      <p>
        <strong>AI Risk Score:</strong>{" "}
        {ai?.score ?? 0}
      </p>

      <p className="ai-text">
        {ai?.recommendation ??
          "No AI recommendation available."}
      </p>
    </div>
  );
}
