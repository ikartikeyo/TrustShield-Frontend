import React, { useState, useEffect } from "react";
import axios from "axios";
import "./styles.css";

export default function App() {
  const [text, setText] = useState("");
  const [chain, setChain] = useState("ethereum");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [displayScore, setDisplayScore] = useState(0);
  const [error, setError] = useState("");

  const animateScore = (final) => {
    let current = 0;
    const step = Math.max(1, Math.floor(final / 30));
    const interval = setInterval(() => {
      current += step;
      if (current >= final) {
        current = final;
        clearInterval(interval);
      }
      setDisplayScore(current);
    }, 20);
  };

  const doScan = async () => {
    setError("");
    setResult(null);
    setDisplayScore(0);

    if (!text) {
      setError("Enter wallet address or website");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8000/api/scan", {
        input: text,
        chain,
      });

      setResult(res.data);
      animateScore(res.data.score);

    } catch (e) {
      setError(e.response?.data?.detail || e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ts-app">
      <header className="hero">
        <div className="nav">
          <div className="logo">TrustShield</div>
          <div className="nav-right">
            <a href="#">Docs</a>
            <a href="#">GitHub</a>
          </div>
        </div>

        <div className="hero-body">
          <div className="copy">
            <h1>Trust Wallet Safety Checker</h1>
            <p>
              Before sending crypto, know it's safe. Instant safety scores for Ethereum, BSC and Polygon.
            </p>

            <div className="search">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste wallet address or website..."
              />

              <select value={chain} onChange={(e) => setChain(e.target.value)}>
                <option value="ethereum">Ethereum</option>
                <option value="bsc">BSC</option>
                <option value="polygon">Polygon</option>
              </select>

              <button onClick={doScan} className="check">
                {loading ? "Scanning..." : "Check Safety"}
              </button>
            </div>
          </div>

          <div className="hero-art">
            <img src="hero.png" alt="hero" />
          </div>
        </div>
      </header>

      <main className="content">
        <section className="features">
          <div className="f">Instant Risk Score</div>
          <div className="f">On-Chain Red Flags</div>
          <div className="f">AI Website Scam Detector</div>
        </section>

        <section className="result-area">
          {loading && <div className="loading-spinner"></div>}

          {!result && !loading && (
            <div className="placeholder fade-in">
              Paste an address and press <strong>Check Safety</strong>
            </div>
          )}

          {result && (
            <div className="result-card fade-in">
              <div className="left">
                <div className={`circle ${
                    result.score < 40 ? "bad" : result.score < 70 ? "warn" : "good"
                  }`}>
                  {displayScore}
                </div>
                <div className="status">{result.label}</div>

                <div className="flags">
                  <h4>Red Flags</h4>
                  <ul>
                    {result.reasons?.length
                      ? result.reasons.map((r, i) => <li key={i}>{r}</li>)
                      : <li>No flags</li>}
                  </ul>
                </div>
              </div>

              <div className="right">
                <h4>Details</h4>
                <pre>{JSON.stringify(result, null, 2)}</pre>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">© TrustShield</footer>
    </div>
  );
}
