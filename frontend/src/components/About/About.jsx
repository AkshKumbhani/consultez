import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';
import { BsLightbulb } from 'react-icons/bs';
import { FaPencilRuler } from 'react-icons/fa';

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="auto-container">
        <div className="about-row">
          
          {/* Left Image Column */}
          <div className="about-image-column">
            <div className="about-image-box">
              <div className="main-image">
                <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/about/about-image1.jpg" alt="Main Office" />
              </div>
              <div className="sub-image">
                <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/about/about-image2.jpg" alt="Working Woman" />
              </div>
              <div className="team-card">
                <h6>Skilled Team</h6>
                <div className="team-avatars">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/about/about-info.png" alt="Team Avatars" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="about-content-column">
            <div className="about-content">
              <span className="about-subtitle">ABOUT US</span>
              <h2 className="about-title">The Journey Behind Our Business Success</h2>
              <p className="about-text">
                Consultez is the go-to hub for early adopters and innovation enthusiasts, offering cutting-edge technology
              </p>

              <div className="about-features">
                <div className="feature-item">
                  <div className="feature-icon">
                    <BsLightbulb />
                  </div>
                  <div className="feature-info">
                    <h4>Creative Solutions</h4>
                    <p>In today's competitive business landscape, the need for efficient IT solutions has been more critical.</p>
                  </div>
                </div>

                <div className="feature-item">
                  <div className="feature-icon">
                    <FaPencilRuler />
                  </div>
                  <div className="feature-info">
                    <h4>Actionable Solutions</h4>
                    <p>Innovation is the key to staying ahead in a changing world. We harness cutting-edge technology</p>
                  </div>
                </div>
              </div>

              <div className="about-progress">
                <div className="progress-header">
                  <h5>Business Success</h5>
                  <span>88%</span>
                </div>
                <div className="progress-bar-container">
                  <div className="progress-fill" style={{ width: '88%' }}></div>
                </div>
              </div>

              <div className="about-footer">
                <Link to="/services" className="find-services-btn">Find Services →</Link>
                <div className="founder-info">
                  <div className="founder-img">
                    <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/about/about-user.png" alt="Michel Devid" />
                  </div>
                  <div className="founder-details">
                    <h4 style={{ fontFamily: 'Dancing Script, cursive' }}>Michel Devid</h4>
                    <span>Founder</span>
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

export default About;
