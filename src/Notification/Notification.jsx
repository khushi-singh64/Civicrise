import React from "react";
import "./Notification.css";

function Notifications() {
  return (
    <div className="notif-box">
  <h3>Notifications</h3>

  <div className="tabs">
    <span className="active">All</span>
    <span>Unread</span>
    <span>See all</span>
  </div>

  <div className="notif-item">
    <div className="notif-left">
      <div className="logo">U</div>
    </div>

    <div className="notif-middle">
      <p>Welcome to UrbanCare 🎉</p>
      <span>1 min ago</span>
    </div>
  </div>

  <div className="notif-item">
    <div className="notif-left">
      <div className="logo">U</div>
    </div>

    <div className="notif-middle">
      <p>Your request has been submitted</p>
      <span>5 min ago</span>
    </div>
  </div>

  </div>

  );
}

export default Notifications;