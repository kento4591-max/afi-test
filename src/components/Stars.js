import React from "react";

function Stars({ score }) {
  const full = Math.floor(score);
  const stars = "★".repeat(full) + "☆".repeat(5 - full);
  return (
    <span className="score-star" aria-label={`評価 ${score} / 5`}>
      {stars} <span style={{ color: "var(--ink-soft)" }}>{score.toFixed(1)}</span>
    </span>
  );
}

export default Stars;
