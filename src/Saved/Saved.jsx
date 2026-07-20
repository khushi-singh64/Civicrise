import React from "react";
import "./Saved.css";

import img1 from "../assets/garbage.jpg";
import img2 from "../assets/road.jpg";

function Saved() {
  return (
    <div className="saved-page">
      <h2>📌 Saved Posts</h2>

      {/* 🔴 Garbage Post */}
      <div className="saved-post">
        <img src={img1} alt="Garbage Issue" className="saved-post-img" />

        <div className="saved-post-content">
          <h3>📍 Naini, Prayagraj</h3>

          <p>
            There is a lot of garbage outside my house. It creates bad smell and
            is not good for health.
          </p>

          <p>Please clean this area as soon as possible.</p>

          <p className="saved-hashtags">
            #GarbageIssue #CleanIndia #PublicIssue
          </p>
        </div>
      </div>

      {/* 🔵 Road Post */}
      <div className="saved-post">
        <img src={img2} alt="Road Damage" className="saved-post-img" />

        <div className="saved-post-content">
          <h3>📍 Varanasi</h3>

          <p>
            This road is broken and full of holes and water. It is unsafe for
            people and vehicles.
          </p>

          <p>Please repair this road soon.</p>

          <p className="saved-hashtags">
            #RoadDamage #RoadSafety #NeedAction
          </p>
        </div>
      </div>
    </div>
  );
}

export default Saved;