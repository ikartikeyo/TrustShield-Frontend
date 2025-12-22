import React, { useState } from "react";
import axios from "axios";
import "./styles.css";

const API_URL = "https://trust-shield-backend-2.onrender.com/api/scan";

export default function App() {
  const [input, setInput] = useState("");
  const [chain, setChain] = useState("ethereum");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const [error, setError] = useState("");

  const animateScore = (finalScore) => {
    let current = 0;
    const step = Math.max(1, Math.floor(finalScore / 25));
    const interval = setInterval(() => {
      current += step;
      if (current >= finalScore) {
        current = finalScore;
        clearInterval(interval);
      }
      setScore(current);
    }, 15);
  };

  const scan = async () => {
    if (!input.trim()) {
      setError("Please enter a wallet address");
      return;
    }

    setError("");
    setResult(null);
    setScore(0);
    setLoading(true);

    try {
      const res = await axios.post(API_URL, {
        input,
        chain,
      });

      setResult(res.data);
      animateScore(res.data.score || 0);
    } catch (err) {
      setError(err.response?.data?.detail || "Scan failed");
    } finally {
      setLoading(false);
    }
  };

  const copyJSON = () => {
    if (result) {
      navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>TrustShield</h1>
        <p>AI-powered Crypto Scam Detection</p>
      </header>

      <section className="search">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="0x... wallet address"
        />

        <select value={chain} onChange={(e) => setChain(e.target.value)}>
          <option value="ethereum">Ethereum</option>
          <option value="bsc">BSC</option>
          <option value="polygon">Polygon</option>
        </select>

        <button onClick={scan} disabled={loading}>
          {loading ? "Scanning..." : "Scan Wallet"}
        </button>

        {error && <div className="error">{error}</div>}
      </section>

      {result && (
        <section className="result">
          <div
            className={`score ${
              score < 40 ? "bad" : score < 70 ? "warn" : "good"
            }`}
          >
            {score}
          </div>

          <div className="label">{result.label}</div>

          <div className="box">
            <h3>Summary</h3>
            <p><strong>Address:</strong> {result.address}</p>
            <p><strong>Chain:</strong> {result.chain}</p>
            <p><strong>Total TX:</strong> {result.summary?.total_tx ?? "—"}</p>
            <p><strong>Wallet Age:</strong> {result.summary?.age_days ?? "—"} days</p>
          </div>

          <div className="box">
            <h3>Flags</h3>
            {result.flags?.length ? (
              <ul>
                {result.flags.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            ) : (
              <p>No flags detected</p>
            )}
          </div>

          <div className="box">
            <h3>Evidence</h3>
            {result.evidence?.length ? (
              <ul>
                {result.evidence.map((e, i) => (
                  <li key={i}>{typeof e === "string" ? e : e.msg}</li>
                ))}
              </ul>
            ) : (
              <p>No evidence</p>
            )}
          </div>

          {result.ai_recommendation && (
            <div className="alert">{result.ai_recommendation}</div>
          )}

          <button className="copy" onClick={copyJSON}>
            Copy Full JSON
          </button>
        </section>
      )}

      <footer className="footer">
        Cipher Squad © TrustShield
      </footer>
    </div>
  );
}
