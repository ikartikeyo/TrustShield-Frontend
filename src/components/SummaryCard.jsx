import React from "react";

export default function SummaryCard({ summary, score }) {
  return (
    <div className="panel">
      <h4>Summary</h4>

      <p>
        <strong>Score:</strong> {score}
      </p>

      <p>
        <strong>Total Transactions:</strong>{" "}
        {summary?.total_tx ?? "—"}
      </p>

      <p>
        <strong>Wallet Age:</strong>{" "}
        {summary?.wallet_age_days
          ? `${summary.wallet_age_days} days`
          : "—"}
      </p>
    </div>
  );
}
