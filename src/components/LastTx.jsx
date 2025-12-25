import React from "react";
export default function LastTx({ txs }) {
  return (
    <div className="panel">
      <h4>Last 5 Transactions</h4>
      {txs && txs.length ? (
        <ul>
          {txs.slice().reverse().map((t, i) => (
            <li key={i}>
              <a href={`https://etherscan.io/tx/${t.hash}`} target="_blank">
                {t.hash}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        "None"
      )}
    </div>
  );
}
