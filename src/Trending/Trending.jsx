import React from "react";
import "./Trending.css";

function Trending() {
  const trends = [
    { rank: 1, title: "Broken Pipeline in Punjab", views: "2.5K" },
    { rank: 2, title: "Rural Waste Collection Crisis", views: "2.1K" },
    { rank: 3, title: "Road Damage - Bihar State", views: "1.8K" },
    { rank: 4, title: "Water Supply Emergency", views: "1.5K" },
    { rank: 5, title: "Agricultural Infrastructure Damage", views: "1.2K" },
  ];

  return (
    <div className="trending-page">
      <h1>🔥 Trending Topics</h1>
      <p>Most discussed rural issues right now</p>
      <div className="trending-content">
        {trends.map((trend) => (
          <div key={trend.rank} className="trending-item">
            <span className="rank">#{trend.rank}</span>
            <div className="trend-info">
              <h3>{trend.title}</h3>
              <p>👁️ {trend.views} views</p>
            </div>
            <button className="join-btn">Join</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Trending;
