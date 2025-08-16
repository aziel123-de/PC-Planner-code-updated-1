import React, { useState } from 'react';
import './UserSettings.css';
import logo from './LOGO.png';
import profDefault from './profDefault.webp';
import { FaUserCircle } from 'react-icons/fa';
import { RiDashboardFill } from 'react-icons/ri';
import { FiLogOut } from 'react-icons/fi';
import { User } from 'lucide-react';

function UserSettings({ onBack, onLogout }) {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="user-settings-wrapper">
      {/* Top Nav */}
      <header className="top-nav">
        <div className="logo-title">
          <img src={logo} alt="LOGO" className="logo" />
          <h1 className="app-title">PC Planner</h1>
        </div>
        <nav className="settings-nav">
          <a href="#" className="settings-nav-link">PC Builder</a>
          <a href="#" className="settings-nav-link">Pre-built PCs</a>
          <a href="#" className="settings-nav-link">Components</a>
        </nav>
      </header>

      <div className="profile-page-container">
        {/* Sidebar */}
        <aside className="sidebar-settings">
          <div className="sidebar-overlay-settings"></div>
          <div className="decorative-element"></div>
          <div className="decorative-element-2"></div>

          <div className="sidebar-content">
            <div className="profile-header">
            
              <img src={profDefault} alt="User" className="profile-avatar" />
              <h2 className="profile-name">Hazel De Guzman Sadangsal</h2>
              <p className="profile-email">sadangsalazie@gmail.com</p>
            </div>
            <div className="settings-underline"></div>

            <div className="buttons-container-settings">
              <button className="sidebar-btn styled-btn" onClick={onBack}>
                <RiDashboardFill className="button-icon" />
                Back to Dashboard
              </button>

              <button
                className="sidebar-btn styled-btn logout-btn"
                onClick={() => setShowConfirm(true)}
              >
                <FiLogOut className="button-icon" />
                Sign Out
              </button>
            </div>
          </div>

          {showConfirm && (
            <div className="popup-overlay">
              <div className="popup-box">
                <p className='popup-message'>Are you sure you want to log out?</p>
                <div className="popup-buttons">
                 <button onClick={()=> {setShowConfirm(false); onLogout();}}className='confirm-btn'>Yes</button>
                  <button onClick={() => setShowConfirm(false)} className="cancel-btn">Cancel</button>
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="profile-content">
          <h2>Edit Profile</h2>
          <p>Update your personal information</p>

          <form className="edit-profile-form">
            <label>Full Name</label>
            <input type="text" value="Hazel Ann De Guzman Sadangsal" readOnly />

            <label>Email</label>
            <input type="email" value="sadangsalazie@gmail.com" readOnly />

            <label>Profile Picture</label>
            <input type="file" />
            <small>Maximum file size: 2MB. Supported formats: JPEG, PNG</small>

            <button type="submit">Save Changes</button>
          </form>
        </main>
      </div>
    </div>
  );
}

export default UserSettings;
