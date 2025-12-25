import React from "react";

export default function Evidence({ evidence }) {
  return (
    <div className="panel big">
      <h4>Evidence</h4>
      {evidence && evidence.length ? (
        <ul>
          {evidence.map((e, i) => (
            <li key={i}>
              {typeof e === "string" ? e : e.msg}
            </li>
          ))}
        </ul>
      ) : (
        "None"
      )}
    </div>
  );
}
