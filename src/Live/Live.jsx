import React from "react";
import "./Live.css";

function Live() {
  return (
    <div className="live-page">
      <h1>🔴 Live Streams</h1>
      <p>Watch live discussions about rural area issues</p>
      <div className="live-content">
        <div className="stream-item">
          <h3>Pipeline Damage Assessment - Punjab</h3>
          <p>👥 342 viewers</p>
          <button className="watch-btn">Watch Now</button>
        </div>
        <div className="stream-item">
          <h3>Community Cleanup Drive - Bihar</h3>
          <p>👥 287 viewers</p>
          <button className="watch-btn">Watch Now</button>
        </div>
      </div>
    </div>
  );
}

export default Live;
