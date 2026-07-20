import React from "react";
import "./Analytic.css";

function Analytic() {
  const stats = [
    { label: "Total Posts", value: "2,456" },
    { label: "Community Members", value: "12,890" },
    { label: "Active Issues", value: "348" },
    { label: "Supporters Engaged", value: "45,230" },
  ];

  return (
    <div className="analytic-page">
      <h1>📊 Platform Analytics</h1>
      <p>Track the impact of rural issues awareness</p>
      <div className="stats-container">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <p className="stat-label">{stat.label}</p>
            <p className="stat-value">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Analytic;
