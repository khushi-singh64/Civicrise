import React from "react";
import "./Explore.css";

function Explore() {
  return (
    <div className="explore-page">
      <h1>🔍 Explore Rural Issues</h1>
      <p>Discover and support rural problems that need attention</p>
      <div className="explore-content">
        <p>Trending Topics:</p>
        <ul>
          <li>Broken Pipeline Issues</li>
          <li>Road Damage Reports</li>
          <li>Waste Management Crisis</li>
          <li>Water Supply Issues</li>
        </ul>
      </div>
    </div>
  );
}

export default Explore;
