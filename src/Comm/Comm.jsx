import React, { useState } from "react";
import "./Comm.css";
import ap from "../assets/ap.jpeg";
import Arru from "../assets/Arru.jpeg";
import Bihar from "../assets/Bihar.jpeg";
import assam from "../assets/assam.jpeg";

const data = [
  { name: "Andhra Pradesh", img: ap },
  { name: "Arunachal Pradesh", img: Arru },
  { name: "Assam", img: assam },
  { name: "Bihar", img: Bihar },
  { name: "Chhattisgarh", img: ap },
  { name: "Goa", img: ap },
  { name: "Gujarat", img: ap },
  { name: "Haryana", img: ap },
  { name: "Himachal Pradesh", img: ap },
  { name: "Jharkhand", img: Arru },
  { name: "Karnataka", img: ap },
  { name: "Kerala", img: ap },
  { name: "Madhya Pradesh", img: ap },
  { name: "Maharashtra", img: ap },
  { name: "Manipur", img: ap },
  { name: "Meghalaya", img: ap },
  { name: "Mizoram", img: ap },
  { name: "Nagaland", img: ap },
  { name: "Odisha", img: ap },
  { name: "Punjab", img: Arru },
  { name: "Rajasthan", img: ap },
  { name: "Sikkim", img: ap },
  { name: "Tamil Nadu", img: ap },
  { name: "Telangana", img: ap },
  { name: "Tripura", img: ap },
  { name: "Uttar Pradesh", img: ap },
  { name: "Uttarakhand", img: ap },
  { name: "West Bengal", img: ap }
];

function Comm({ search }) {

  const [joined, setJoined] = useState({});

  // 🔥 FILTER LOGIC
  const filteredData = data.filter(item =>
    item.name.toLowerCase().includes((search || "").toLowerCase())
  );

  return (
    <div className="community-container">
      <div className="card-wrapper">

        {filteredData.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.img} alt={item.name} className="card-img" />
            <h3>{item.name}</h3>
            <p>Discover culture and tech</p>

            <button
              className="join"
              onClick={() =>
                setJoined({ ...joined, [index]: true })
              }
            >
              {joined[index] ? "Open" : "Join"}
            </button>
          </div>
        ))}

        {/* 🔥 No result */}
        {filteredData.length === 0 && (
          <p style={{ color: "white" }}>No state found 😢</p>
        )}

      </div>
    </div>
  );
}

export default Comm;