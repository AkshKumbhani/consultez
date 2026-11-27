import React, { useState, useEffect } from 'react';
import './Contact.css';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  // Contact settings from Admin Panel
  const [firmPhone, setFirmPhone] = useState('+1255 - 568 - 6523');
  const [firmEmail, setFirmEmail] = useState('email@example.com');
  const [firmAddress, setFirmAddress] = useState('Bowery St, New York, 37 USA');

  useEffect(() => {
    const storedPhone = localStorage.getItem('consultez_setting_phone');
    const storedEmail = localStorage.getItem('consultez_setting_email');
    const storedAddress = localStorage.getItem('consultez_setting_address');
    if (storedPhone) setFirmPhone(storedPhone);
    if (storedEmail) setFirmEmail(storedEmail);
    if (storedAddress) setFirmAddress(storedAddress);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
      setStatus('Please fill in required fields.');
      return;
    }

    const newInquiry = {
      id: Date.now(),
      name,
      email,
      message: message || 'N/A',
      source: 'Contact Page',
      status: 'Pending',
      date: new Date().toLocaleDateString()
    };

    const existingInquiries = JSON.parse(localStorage.getItem('consultez_inquiries') || '[]');
    existingInquiries.push(newInquiry);
    localStorage.setItem('consultez_inquiries', JSON.stringify(existingInquiries));

    setStatus('Thank you! Your message has been sent successfully.');
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setStatus(''), 5000);
  };

  return (
    <div className="contact-page-wrapper">
      {/* Page Title Section */}
      <section className="page-title" style={{ backgroundImage: 'url(https://html.kodesolution.com/2025/consultez-html-v2/images/bg/page-title-bg.jpg)' }}>
        <div className="auto-container">
          <div className="title-outer">
            <ul className="page-breadcrumb">
              <li><a href="/">Home</a></li>
              <li>Contact Us</li>
            </ul>
            <h1 className="title">Contact Us</h1>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info-section">
        <div className="auto-container">
          <div className="row">
            {/* Address Card */}
            <div className="col-lg-4 col-md-6">
              <div className="contact-info-card">
                <div className="inner-box">
                  <div className="icon-box">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>
                  <div className="content-box">
                    <div className="title-text">Address Line</div>
                    <div className="text">{firmAddress}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="col-lg-4 col-md-6">
              <div className="contact-info-card">
                <div className="inner-box">
                  <div className="icon-box">
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <div className="content-box">
                    <div className="title-text">Address Line</div>
                    <div className="text">
                      <a href={`tel:${firmPhone}`}>{firmPhone}</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="col-lg-4 col-md-6">
              <div className="contact-info-card">
                <div className="inner-box">
                  <div className="icon-box">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div className="content-box">
                    <div className="title-text">Mail Adress</div>
                    <div className="text">
                      <a href={`mailto:${firmEmail}`}>{firmEmail}</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="auto-container">
          <div className="row align-items-center">
            {/* Map Column */}
            <div className="col-lg-6 map-column">
              <div className="inner-column">
                <div className="contact-map">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.3059445135!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1644316104729!5m2!1sen!2sbd"
                    width="100%"
                    height="550"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="col-lg-6 form-column">
              <div className="inner-column">
                <div className="contact-form-box">
                  <div className="sec-title">
                    <span className="sub-title">Get in touch</span>
                    <h2 className="title">Fill Up The Form</h2>
                    <div className="text">
                      Your email address will not be published. Required fields are marked *
                    </div>
                  </div>

                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-lg-12 col-md-12 form-group">
                        <span className="icon"><i className="fa-regular fa-user"></i></span>
                        <input 
                          type="text" 
                          name="username" 
                          placeholder="Your Name*" 
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required 
                        />
                      </div>

                      <div className="col-lg-12 col-md-12 form-group">
                        <span className="icon"><i className="fa-regular fa-envelope"></i></span>
                        <input 
                          type="email" 
                          name="email" 
                          placeholder="Email Address*" 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required 
                        />
                      </div>

                      <div className="col-lg-12 col-md-12 form-group">
                        <span className="icon"><i className="fa-regular fa-pen-to-square"></i></span>
                        <textarea 
                          name="message" 
                          placeholder="Enter Your Message here"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                        ></textarea>
                      </div>

                      <div className="col-lg-12 col-md-12 form-group">
                        <button type="submit" className="theme-btn btn-style-one">
                          <span className="btn-title"><i className="fa-solid fa-paper-plane"></i> Get In Touch</span>
                        </button>
                      </div>
                    </div>
                    {status && (
                      <div className={`form-response-alert ${status.includes('successfully') ? 'success' : 'error'}`} style={{ marginTop: '15px', padding: '10px', borderRadius: '5px', textAlign: 'center', backgroundColor: status.includes('successfully') ? '#d1e7dd' : '#f8d7da', color: status.includes('successfully') ? '#0f5132' : '#842029', border: status.includes('successfully') ? '1px solid #badbcc' : '1px solid #f5c2c7' }}>
                        {status}
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

