import React, { useState } from "react";
import axios from "axios";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ScoreCard from "./components/scoreCard";
import SummaryCard from "./components/SummaryCard";
import FlagsCard from "./components/FlagsCard";
import AICard from "./components/AICard";
import Evidence from "./components/Evidence";
import Approvals from "./components/Approvals";
import LastTx from "./components/LastTx";

import "./index.css";

export default function App() {
  const [text, setText] = useState("");
  const [chain, setChain] = useState("ethereum");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const doScan = async () => {
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("https://trustshield-backend-yt50.onrender.com/api/scan", {
        input: text,
        chain
      });
      setResult(res.data);
    } catch {
      setError("Scan failed");
    }

    setLoading(false);
  };

  const score = result?.score ?? 0;
  const label = result?.label ?? "Not Scanned";

  return (
    <div className="ts-app">
      <Header />

      <main className="container">
        {/* 🔹 SEARCH + SCORE */}
        <h1 className="hero-title">
  <span className="gradient-text">
    AI-Powered Crypto Risk
  </span>
  <br />
  <span className="gradient-text secondary">
    Intelligence Platform
  </span>
</h1>

        <div className="top-section">
          
          
          
          <SearchBar
            text={text}
            setText={setText}
            chain={chain}
            setChain={setChain}
            loading={loading}
            onScan={doScan}
            error={error}
          />

          <div className="score-float-card">
            <ScoreCard score={score} label={label} />
          </div>
        </div>

        {result && (
          <>
            <div className="cards-grid">
              <SummaryCard summary={result.summary} score={score} />
              <FlagsCard flags={result.flags} />
              <AICard ai={result.ai} />
            </div>

            <div className="cards-grid">
              <Evidence evidence={result.evidence} />
              <Approvals approvals={result.approvals} />
            </div>

            <div className="cards-grid">
              <LastTx txs={result.summary?.last5} />
            </div>
          </>
        )}
      </main>
      <footer class="ts-footer">
  <div class="footer-text">
    Developed by <span>Cipher Squad</span>, led by <span>Kartikey Pandey</span>
  </div>
  <div class="footer-brand">TrustShield ©</div>
</footer>

    </div>
  );
}
