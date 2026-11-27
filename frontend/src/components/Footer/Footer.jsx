import React, { useState, useEffect } from 'react';
import './Footer.css';

const Footer = () => {
  const [firmPhone, setFirmPhone] = useState('+1-2345-2345-54');
  const [firmEmail, setFirmEmail] = useState('info@help.com');
  const [firmAddress, setFirmAddress] = useState('New South Head Rd, Double Bay, 2028, New York');

  useEffect(() => {
    const storedPhone = localStorage.getItem('consultez_setting_phone');
    const storedEmail = localStorage.getItem('consultez_setting_email');
    const storedAddress = localStorage.getItem('consultez_setting_address');
    if (storedPhone) setFirmPhone(storedPhone);
    if (storedEmail) setFirmEmail(storedEmail);
    if (storedAddress) setFirmAddress(storedAddress);
  }, []);
  return (
    <footer className="main-footer">
      <div className="outer-box">
        {/* Left Sidebar */}
        <div className="footer-left">
          <div className="logo">
            <a href="index.html">
              <img src="/images/logo-light.png" alt="Logo" />
            </a>
          </div>
        </div>

        <div className="footer-content-wrapper">
          <div className="footer-main-row">
            {/* Left Column (Main) */}
            <div className="footer-left-column">
              <div className="footer-top">
                <div className="footer-info-row">
                  <div className="info-column">
                    <div className="info-item">
                      <div className="icon-box"><i className="fa-solid fa-phone"></i></div>
                      <div className="text-box">
                        <span className="label">Call Us:</span>
                        <div className="footer-info-text">{firmPhone}</div>
                      </div>
                    </div>
                  </div>
                  <div className="info-column">
                    <div className="info-item">
                      <div className="icon-box"><i className="fa-solid fa-envelope"></i></div>
                      <div className="text-box">
                        <span className="label">Email Us:</span>
                        <div className="footer-info-text"><a href={`mailto:${firmEmail}`}>{firmEmail}</a></div>
                      </div>
                    </div>
                  </div>
                  <div className="info-column">
                    <div className="info-item">
                      <div className="icon-box"><i className="fa-solid fa-location-dot"></i></div>
                      <div className="text-box">
                        <span className="label">Hours:</span>
                        <div className="footer-info-text">Daily: 8 AM to 5 PM</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="widgets-section">
                <div className="footer-widgets-row">
                  <div className="widget-column">
                    <div className="footer-widget links-widget">
                      <h4 className="widget-title">Services</h4>
                      <ul className="user-links">
                        <li><a href="#0">Digital Marketing</a></li>
                        <li><a href="#0">Innovation Space</a></li>
                        <li><a href="#0">Competitive Analysis</a></li>
                        <li><a href="#0">Market Research</a></li>
                        <li><a href="#0">HR Management</a></li>
                      </ul>
                    </div>
                  </div>

                  <div className="widget-column">
                    <div className="footer-widget links-widget">
                      <h4 className="widget-title">Pages</h4>
                      <ul className="user-links">
                        <li><a href="#0">Our Blog</a></li>
                        <li><a href="#0">Success Stories</a></li>
                        <li><a href="#0">Customers Review</a></li>
                        <li><a href="#0">Contact Us</a></li>
                        <li><a href="#0">About Us</a></li>
                      </ul>
                    </div>
                  </div>

                  <div className="widget-column">
                    <div className="footer-widget newsletter-widget">
                      <h4 className="widget-title">Signup Newsletter</h4>
                      <div className="newsletter-form">
                        <div className="input-field">
                          <input type="email" placeholder="Email Address" />
                        </div>
                        <button className="btn-one-rounded">Sign Up Now <i className="fa-solid fa-chevron-right"></i></button>
                      </div>
                      <ul className="social-nav">
                        <li><a href="#0"><i className="fa-brands fa-facebook-f"></i></a></li>
                        <li><a href="#0"><i className="fa-brands fa-x-twitter"></i></a></li>
                        <li><a href="#0"><i className="fa-brands fa-vimeo-v"></i></a></li>
                        <li><a href="#0"><i className="fa-brands fa-pinterest-p"></i></a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="footer-bottom">
                <p className="copyright-text">© Copyright 2025. All Right by <a href="/">Consultez</a></p>
              </div>
              {/* Background Shape for Left Column */}
              <div className="footer-shape-left">
                <img src="/images/shape/footer-one-shape.png" alt="Shape" />
              </div>
            </div>

            {/* Right Column (CTA) */}
            <div className="footer-right-column">
              <div className="inner-column">
                <h3 className="cta-title">Have a Project in <br /> your Mind?</h3>
                <div className="contact-circle-box">
                  <a className="circle-btn" href="page-contact.html">
                    <span>Contact Us</span>
                    <i className="fa-solid fa-arrow-up-right"></i>
                  </a>
                  <div className="small-dot"></div>
                </div>
                <div className="schedule-info">
                  <h5 className="time">09 : 00 AM - 10 : 30 PM</h5>
                  <p className="date">Saturday - Thursday</p>
                </div>
              </div>
              <div className="footer-shape">
                <img src="/images/shape/footer-one-shape.png" alt="Shape" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
