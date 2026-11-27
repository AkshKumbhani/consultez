import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Mission.css';

const Mission = () => {
  const [activeTab, setActiveTab] = useState('about');

  const tabContent = {
    about: {
      text: "At veroeos accusamus dignissimos ducimus blanditiis volupta delenite atque corrupti quos dolores et quas molestias excepturi sint occaecatie",
      features: [
        "Optimized Sprint Planning",
        "Continuous Improvement",
        "Incremental Delivery Approach",
        "Delivering Innovative"
      ]
    },
    mission: {
      text: "At veroeos accusamus dignissimos ducimus blanditiis volupta delenite atque corrupti quos dolores et quas molestias excepturi sint occaecatie",
      features: [
        "Optimized Sprint Planning",
        "Continuous Improvement",
        "Incremental Delivery Approach",
        "Delivering Innovative"
      ]
    },
    vision: {
      text: "At veroeos accusamus dignissimos ducimus blanditiis volupta delenite atque corrupti quos dolores et quas molestias excepturi sint occaecatie",
      features: [
        "Optimized Sprint Planning",
        "Continuous Improvement",
        "Incremental Delivery Approach",
        "Delivering Innovative"
      ]
    }
  };

  return (
    <section className="mission-section">
      <div className="auto-container">
        <div className="mission-row">
          
          {/* Left Content Column */}
          <div className="mission-content-column">
            <div className="mission-content">
              <span className="mission-label">MISSION & VISION</span>
              <h2 className="mission-title">
                We Handle Complexities, <br/> 
                So You Can Drive Growth <br/> 
                And Success.
              </h2>

              <div className="mission-tabs">
                <button 
                  className={`tab-btn ${activeTab === 'about' ? 'active' : ''}`}
                  onClick={() => setActiveTab('about')}
                >
                  About Us
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'mission' ? 'active' : ''}`}
                  onClick={() => setActiveTab('mission')}
                >
                  Our Mission
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'vision' ? 'active' : ''}`}
                  onClick={() => setActiveTab('vision')}
                >
                  Our Vision
                </button>
              </div>

              <div className="tab-content">
                <p className="tab-text">{tabContent[activeTab].text}</p>
                <ul className="mission-features">
                  {tabContent[activeTab].features.map((feature, index) => (
                    <li key={index}>
                      <span className="check-icon">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Link to="/about" className="discover-btn">Discover More</Link>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="mission-media-column">
            <div className="mission-media-box">
              <div className="mission-image">
                <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/choose/choose-image1.jpg" alt="Mission" />
              </div>
              
              <div className="progress-card">
                <div className="progress-item">
                  <div className="circle-progress">
                    <svg viewBox="0 0 36 36" className="circular-chart">
                      <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <path className="circle" strokeDasharray="95, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <text x="18" y="20.35" className="percentage">
                        <tspan className="arrow">↗</tspan>
                      </text>
                    </svg>
                  </div>
                  <div className="progress-info">
                    <h3>95%</h3>
                    <p>Project Done</p>
                  </div>
                </div>

                <div className="progress-item">
                  <div className="circle-progress">
                    <svg viewBox="0 0 36 36" className="circular-chart">
                      <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <path className="circle" strokeDasharray="50, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <text x="18" y="20.35" className="percentage">
                         <tspan className="arrow">↗</tspan>
                      </text>
                    </svg>
                  </div>
                  <div className="progress-info">
                    <h3>50%</h3>
                    <p>Complete Project</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Mission;
