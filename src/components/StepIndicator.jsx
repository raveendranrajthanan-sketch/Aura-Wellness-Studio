import React from "react";
const labels = ["Service", "Date & time", "Your details", "Review"];
export default function StepIndicator({ current }) {
  return (
    <ol className="step-indicator" aria-label="Booking progress">
      {labels.map((label, index) => (
        <li
          key={label}
          className={`${index + 1 === current ? "current" : ""} ${index + 1 < current ? "complete" : ""}`}
        >
          <span>{index + 1 < current ? "✓" : index + 1}</span>
          <small>{label}</small>
        </li>
      ))}
    </ol>
  );
}
