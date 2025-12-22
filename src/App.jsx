import React, { useState } from "react";
import axios from "axios";
import "./styles.css";

export default function App() {
  const [text, setText] = useState("");
  const [chain, setChain] = useState("ethereum");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [displayScore, setDisplayScore] = useState(0);
  const [error, setError] = useState("");

  const animateScore = (finalScore) => {
    let current = 0;
    const step = Math.max(1, Math.floor(finalScore / 30));
    const interval = setInterval(() => {
      current += step;
      if (current >= finalScore) {
        current = finalScore;
        clearInterval(interval);
      }
      setDisplayScore(current);
    }, 12);
  };

  const doScan = async () => {
    setError("");
    setResult(null);
    setDisplayScore(0);

    if (!text.trim()) {
      setError("Enter a wallet address");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("https://trust-shield-backend-2.onrender.com/api/scan", {
        input: text,
        chain
      });
      setResult(res.data);
      animateScore(res.data.score || 0);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || "Scan failed");
    }
    setLoading(false);
  };

  const copyJSON = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
  };

  const prettyTime = (ts) => {
    if (!ts) return "—";
    return ts;
  };

  return (
    <div className="ts-app redesign v2">
      <header className="topbar">
        <div className="brand">TrustShield</div>
      </header>

      <main className="container">
        <section className="hero">
          <div className="left">
            <h1>Trust Wallet Safety Checker</h1>

            <div className="search-row">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="0x..."
                className="input"
              />

              <select
                value={chain}
                onChange={(e) => setChain(e.target.value)}
                className="select"
              >
                <option value="ethereum">Ethereum</option>
                <option value="bsc">BSC</option>
                <option value="polygon">Polygon</option>
              </select>

              <button onClick={doScan} className="btn" disabled={loading}>
                {loading ? "Scanning..." : "Check Safety"}
              </button>
            </div>

            {error && <div className="error">{error}</div>}
          </div>

          <div className="right-visual">
            <div className="card-visual">
              <div
                className={`score-circle ${
                  result
                    ? result.score < 40
                      ? "bad"
                      : result.score < 70
                      ? "warn"
                      : "good"
                    : ""
                }`}
              >
                {displayScore}
              </div>
              <div className="score-meta">
                {result ? result.label : "No result yet"}
              </div>
              <button className="btn small" onClick={copyJSON} disabled={!result}>
                Copy JSON
              </button>
            </div>
          </div>
        </section>

        <section className="result-area">
          {result && (
            <>
              <div className="grid-3">
                <div className="panel summary">
                  <h4>Summary</h4>
                  <div><strong>Score:</strong> {result.score}</div>
                  <div><strong>Total Tx:</strong> {result.summary?.total_tx}</div>
                  <div><strong>Wallet Age:</strong> {result.summary?.age_days} days</div>
                </div>

                <div className="panel patterns">
                  <h4>Flags</h4>
                  {result.flags?.length
                    ? result.flags.map((f, i) => (
                        <span key={i} className="flag">{f}</span>
                      ))
                    : "None"}
                </div>

                <div className="panel ai">
                  <h4>AI Recommendation</h4>
                  <p
                    style={{
                      fontWeight: 600,
                      color:
                        result.score < 40
                          ? "#ef4444"
                          : result.score < 70
                          ? "#f59e0b"
                          : "#22c55e"
                    }}
                  >
                    {result.ai_recommendation}
                  </p>
                </div>
              </div>

              {/* ✅ APPROVALS */}
              <div className="panel approvals big">
                <h4>Active Approvals</h4>
                {result.approvals?.length ? (
                  <table className="approvals-table">
                    <thead>
                      <tr>
                        <th>Contract</th>
                        <th>Spender</th>
                        <th>Tx</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.approvals.map((a, i) => (
                        <tr key={i}>
                          <td className="mono">{a.contract}</td>
                          <td className="mono">{a.spender}</td>
                          <td>
                            <a
                              href={`https://etherscan.io/tx/${a.tx}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              View
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div>None</div>
                )}
              </div>

              {/* ✅ LAST 5 TRANSACTIONS */}
              <div className="panel txs">
                <h4>Last 5 Transactions</h4>
                {result.summary?.last5?.length ? (
                  <ul className="tx-list">
                    {result.summary.last5
                      .slice()
                      .reverse()
                      .map((t, i) => (
                        <li key={i}>
                          <a
                            href={`https://etherscan.io/tx/${t.hash}`}
                            target="_blank"
                            rel="noreferrer"
                            className="mono"
                          >
                            {t.hash}
                          </a>
                          <div className="tx-meta">
                            {t.from} → {t.to} | {prettyTime(t.timeStamp)}
                          </div>
                        </li>
                      ))}
                  </ul>
                ) : (
                  <div>None</div>
                )}
              </div>
            </>
          )}
        </section>
      </main>

      <footer className="footer">© TrustShield</footer>
    </div>
  );
}
