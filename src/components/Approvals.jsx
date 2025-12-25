import React from "react";
export default function Approvals({ approvals }) {
  return (
    <div className="panel big">
      <h4>Active Approvals</h4>
      {approvals && approvals.length ? (
        <table>
          <thead>
            <tr>
              <th>Contract</th>
              <th>Spender</th>
              <th>Tx</th>
            </tr>
          </thead>
          <tbody>
            {approvals.map((a, i) => (
              <tr key={i}>
                <td>{a.contract}</td>
                <td>{a.spender}</td>
                <td>
                  <a href={`https://etherscan.io/tx/${a.tx}`} target="_blank">
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        "None"
      )}
    </div>
  );
}
