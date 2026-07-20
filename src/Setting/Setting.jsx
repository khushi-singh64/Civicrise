import React, { useState } from "react";
import "./Setting.css";
import {Link} from 'react-router-dom';
function Setting() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    privateProfile: false,
    darkMode: false,
    emailDigest: true,
    messageAlerts: true,
  });

  const handleToggle = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="setting-page">
      <h1>⚙️ Settings</h1>
      <p>Customize your platform preferences</p>
      <div className="settings-container">
        
        <div className="settings-section">
          <h3>🔔 Notifications</h3>
          
          <div className="setting-item">
            <div className="setting-label">
              <label>Email Notifications</label>
              <p>Receive updates via email</p>
            </div>
            <input 
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={() => handleToggle('emailNotifications')}
            />
          </div>

          <div className="setting-item">
            <div className="setting-label">
              <label>Push Notifications</label>
              <p>Get instant alerts on your device</p>
            </div>
            <input 
              type="checkbox"
              checked={settings.pushNotifications}
              onChange={() => handleToggle('pushNotifications')}
            />
          </div>

          <div className="setting-item">
            <div className="setting-label">
              <label>Email Digest</label>
              <p>Weekly summary of top issues</p>
            </div>
            <input 
              type="checkbox"
              checked={settings.emailDigest}
              onChange={() => handleToggle('emailDigest')}
            />
          </div>

          <div className="setting-item">
            <div className="setting-label">
              <label>Message Alerts</label>
              <p>Notifications for new messages</p>
            </div>
            <input 
              type="checkbox"
              checked={settings.messageAlerts}
              onChange={() => handleToggle('messageAlerts')}
            />
          </div>
        </div>

        <div className="settings-section">
          <h3>👤 Privacy & Profile</h3>
          
          <div className="setting-item">
            <div className="setting-label">
              <label>Private Profile</label>
              <p>Only followers can see your posts</p>
            </div>
            <input 
              type="checkbox"
              checked={settings.privateProfile}
              onChange={() => handleToggle('privateProfile')}
            />
          </div>
        </div>

        <div className="settings-section">
          <h3>🎨 Display</h3>
          
          <div className="setting-item">
            <div className="setting-label">
              <label>Dark Mode</label>
              <p>Use dark theme for eye comfort</p>
            </div>
            <input 
              type="checkbox"
              checked={settings.darkMode}
              onChange={() => handleToggle('darkMode')}
            />
          </div>
        </div>

        <div className="settings-section">
          <h3>🔐 Account & Security</h3>
          
          <div className="button-group">
            <button className="btn edit-btn">✏️ Edit Profile</button>
            <button className="btn change-pwd-btn">🔑 Change Password</button>
            <button className="btn logout-btn" > <Link to="/LoginPage">🚪 Logout</Link></button>
            <button className="btn delete-btn">🗑️ Delete Account</button>
          </div>
        </div>

        <div className="settings-section help-section">
          <h3>❓ Help & Support</h3>
          <button className="help-btn">📖 FAQ & Documentation</button>
          <button className="help-btn">💬 Contact Support</button>
          <button className="help-btn">📜 Terms & Conditions</button>
          <button className="help-btn">🔒 Privacy Policy</button>
          <button className="help-btn">🐛 Report a Bug</button>
          <button className="help-btn">💡 Feature Request</button>
        </div>
      </div>
    </div>
  );
}

export default Setting;
