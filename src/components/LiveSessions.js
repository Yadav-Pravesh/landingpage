import React, { useState } from "react";
import "../styles/LiveSessions.css";

const TABS = ["Live Sessions", "Online Clinic"];

const LiveSessions = () => {
  const [activeTab, setActiveTab] = useState(TABS[0]);

  return (
    <div className="live-sessions-container">
      {/* Header Section */}
      <div className="header-section">
        <div className="text-content">
          <h2>Live Sessions and Online Clinics</h2>
          <p>
            Learn from leading doctors and specialists through focused,
            digestible video content.
          </p>
        </div>

        <div
          className="button-group-box"
          role="tablist"
          data-active={TABS.indexOf(activeTab)}
        >
          <span className="tab-indicator" aria-hidden="true" />
          {TABS.map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={activeTab === tab}
              className={`btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Video Section (YouTube Embed) */}
      <div className="video-card">
        <div className="video-wrapper">
          <iframe
            src="https://www.youtube.com/embed/VRGFnhOpQU0"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>

        {/* Video Info with Button */}
        <div className="video-info-with-button">
          <div className="host">
            <div className="host-avatar" aria-hidden="true">DM</div>
            <div className="video-info">
              <h4>
                Doctor Mike hosts the AMA Tribute to the Medical School Class
                of 2023
              </h4>
              <p>By Doctor Malik</p>
            </div>
          </div>
          <button className="join-now-button">Join Now</button>
        </div>
      </div>
    </div>
  );
};

export default LiveSessions;