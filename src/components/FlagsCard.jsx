import React from "react";
export default function FlagsCard({ flags }) {
  return (
    <div className="panel">
      <h4>Flags</h4>
      <div className="flags">
        {flags && flags.length ? flags.map((f, i) => (
          <span key={i} className="flag">{f}</span>
        )) : "None"}
      </div>
    </div>
  );
}
