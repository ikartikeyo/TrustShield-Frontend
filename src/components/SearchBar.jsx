import React from "react";
export default function SearchBar({
  text,
  setText,
  chain,
  setChain,
  loading,
  onScan,
  error
}) {
  return (
    <section className="hero">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="0x... or domain"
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

      <button onClick={onScan} disabled={loading} className="btn">
        {loading ? "Scanning..." : "Check Safety"}
      </button>

      {error && <div className="error">{error}</div>}
    </section>
  );
}
