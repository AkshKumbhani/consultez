import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ServiceDetails.css';

// Default service data fallback matching screenshots
const defaultServicesData = {
  1: {
    title: 'Product Devlopment For Butter Business',
    subtitle: 'Business Planning',
    desc1: 'UX design refers to the term “user experience design”, while UI stands for “user interface design”. Both elements are crucial to a product and work closely together. But despite their professional relationship, the roles themselves are quite different, referring to very different aspects of the product development process and the design discipline.',
    desc2: 'In relation to websites and apps, UI design considers the look, feel, and interactivity of the product. It’s all about making sure that the user interface of a product is as intuitive as possible, and that means carefully considering each and every visual, interactive element the user might encounter.',
  },
  2: {
    title: 'Marketing & Branding Strategy',
    subtitle: 'Marketing & Branding',
    desc1: 'Marketing and branding are critical tools to establish a visual presence, tell your story, and build deep emotional bonds with your demographic. High-fidelity layouts combined with targeted messaging allow businesses to establish their presence and scale customer acquisition.',
    desc2: 'Through careful color palettes, cohesive styling guidelines, and customer journeys, we transform standard brands into premium, memorable industry leaders. Every aspect of visual design is polished to perfection.',
  },
  3: {
    title: 'Sales Consulting & Acceleration',
    subtitle: 'Sales Consulting',
    desc1: 'Sales consulting empowers organizations by reviewing pipeline dynamics, conversion funnels, and close rates. We provide direct actionable plans to align sales teams with modern, agile practices.',
    desc2: 'Through extensive client research and technical optimization, our consultancies design streamlined experiences to convert leads into loyal promoters, boosting close rates by up to 40%.',
  },
  4: {
    title: 'Financial Consulting & Strategy',
    subtitle: 'Financial Consulting',
    desc1: 'Our financial advisory strategies help organizations achieve stable margins and secure capital structures. We focus on long-term sustainability, working capital optimization, and financial forecasting.',
    desc2: 'Through thorough audits and rigorous cost analysis, we draft execution strategies that preserve capital, enhance credit viability, and unlock growth avenues.',
  },
  5: {
    title: 'Human Resources Management',
    subtitle: 'Human Resources',
    desc1: 'Building a premium workforce is the foundation of structural scale. Our HR consultancies restructure talent acquisition, performance systems, onboarding experiences, and positive work cultures.',
    desc2: 'We empower leadership to align corporate vision with daily operations, fostering high motivation, employee retention, and cohesive organizational growth.',
  },
  6: {
    title: 'Market Research & Analytics',
    subtitle: 'Market Research',
    desc1: 'Market research gathers direct empirical data from target user demographics to de-risk investments and product launches. We carry out deep consumer testing, competitor studies, and focus group analyses.',
    desc2: 'By transforming raw surveys and statistical analytics into clean visual charts, we enable product creators to build solutions tailored specifically to existing market gaps.',
  }
};

const ServiceDetails = () => {
  const { id } = useParams();
  const currentId = id ? parseInt(id) : 1;

  // Dynamic state hooks loaded from database (localStorage)
  const [currentService, setCurrentService] = useState({
    title: 'Product Devlopment For Butter Business',
    subtitle: 'Business Planning',
    desc1: 'UX design refers to the term “user experience design”, while UI stands for “user interface design”. Both elements are crucial to a product and work closely together. But despite their professional relationship, the roles themselves are quite different, referring to very different aspects of the product development process and the design discipline.',
    desc2: 'In relation to websites and apps, UI design considers the look, feel, and interactivity of the product. It’s all about making sure that the user interface of a product is as intuitive as possible, and that means carefully considering each and every visual, interactive element the user might encounter.',
  });

  // Sidebar contact settings states
  const [firmPhone, setFirmPhone] = useState('+1300 877 503');
  const [firmEmail, setFirmEmail] = useState('contact@fufo.com');
  const [firmAddress, setFirmAddress] = useState('New South Head Rd, Double Bay, 2028, New York');

  // Accordion state
  const [activeAccordion, setActiveAccordion] = useState(2); // 2 is active by default in the template screenshot

  // Video modal state
  const [showVideo, setShowVideo] = useState(false);

  // Form states
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formStatus, setFormStatus] = useState('');

  // Dynamically load data from database (localStorage) on mount / parameter change
  useEffect(() => {
    // 1. Smooth scroll to top on page change
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 2. Fetch service data
    const storedServices = localStorage.getItem('consultez_services');
    if (storedServices) {
      const parsed = JSON.parse(storedServices);
      const matched = parsed.find(srv => srv.id === currentId);
      if (matched) {
        setCurrentService({
          title: matched.title,
          subtitle: matched.subtitle || matched.title,
          desc1: matched.desc1 || defaultServicesData[currentId]?.desc1 || 'UX design refers to details...',
          desc2: matched.desc2 || defaultServicesData[currentId]?.desc2 || 'In relation to details...'
        });
      } else {
        // ID not matched in database, use fallback
        const fallback = defaultServicesData[currentId] || defaultServicesData[1];
        setCurrentService(fallback);
      }
    } else {
      // Database not seeded, use fallback
      const fallback = defaultServicesData[currentId] || defaultServicesData[1];
      setCurrentService(fallback);
    }

    // 3. Fetch custom contact details settings
    const storedPhone = localStorage.getItem('consultez_setting_phone');
    const storedEmail = localStorage.getItem('consultez_setting_email');
    const storedAddress = localStorage.getItem('consultez_setting_address');
    if (storedPhone) setFirmPhone(storedPhone);
    if (storedEmail) setFirmEmail(storedEmail);
    if (storedAddress) setFirmAddress(storedAddress);
  }, [currentId]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) {
      setFormStatus('Please fill in all fields.');
      return;
    }

    const newInquiry = {
      id: Date.now(),
      name: formName,
      email: formEmail,
      message: formMessage,
      source: `Service Sidebar (${currentService.subtitle})`,
      status: 'Pending',
      date: new Date().toLocaleDateString()
    };

    const existingInquiries = JSON.parse(localStorage.getItem('consultez_inquiries') || '[]');
    existingInquiries.push(newInquiry);
    localStorage.setItem('consultez_inquiries', JSON.stringify(existingInquiries));

    setFormStatus('Thank you! Your message has been sent successfully.');
    setFormName('');
    setFormEmail('');
    setFormMessage('');
    setTimeout(() => setFormStatus(''), 5000);
  };

  const accordions = [
    {
      id: 1,
      question: '1. Do you offer marketing contracts or relationships?',
      answer: 'Ne summo dictas pertinacia nam. Illum cetero vocent ei vim, case regione signiferumque vim te. Ex mea quem munere lobortis. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.'
    },
    {
      id: 2,
      question: '2. What kind of marketing efforts do you specialize ?',
      answer: 'Ne summo dictas pertinacia nam. Illum cetero vocent ei vim, case regione signiferumque vim te. Ex mea quem munere lobortis. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.'
    },
    {
      id: 3,
      question: '3. Can I use the demos made by Ewebot?',
      answer: 'Ne summo dictas pertinacia nam. Illum cetero vocent ei vim, case regione signiferumque vim te. Ex mea quem munere lobortis. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.'
    },
    {
      id: 4,
      question: '4. What everybody ought to know about digital marketing?',
      answer: 'Ne summo dictas pertinacia nam. Illum cetero vocent ei vim, case regione signiferumque vim te. Ex mea quem munere lobortis. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.'
    }
  ];

  const sidebarServices = [
    { name: 'Web Development', linkId: 1 },
    { name: 'UI/UX Design', linkId: 1, isCurrent: true },
    { name: 'Digital Marketing', linkId: 2 },
    { name: 'Product Design', linkId: 1 },
    { name: 'Branding & Illustration', linkId: 2 },
    { name: 'Mobile Solutions', linkId: 5 },
    { name: 'App Development', linkId: 6 }
  ];

  return (
    <div className="service-details-page">
      
      {/* 1. Page Title Header Section */}
      <section 
        className="page-title" 
        style={{ backgroundImage: 'url(https://html.kodesolution.com/2025/consultez-html-v2/images/background/page-title-bg.jpg)' }}
      >
        <div className="auto-container">
          <div className="title-outer">
            <h1 className="title">Service Details</h1>
            <ul className="page-breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li>Service Details</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Top Header Intro */}
      <section className="service-details-intro-section">
        <div className="auto-container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="sec-title mb-40">
                <span className="sub-title">{currentService.subtitle}</span>
                <h2 className="title" dangerouslySetInnerHTML={{ __html: currentService.title.replace('For ', 'For <br class="d-none d-lg-block">') }} />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="project-details-top-text mt-lg-5">
                <div className="intro-text">
                  Rorem ipsum dolor sit ametconsectetur adipiscing elit,tempor Rorem ipsum dolor sit ametconsectetur adipiscing elit, sed do eiusmod temporRorem ipsum dolor
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Hero Video Section */}
      <section className="service-details-video-section">
        <div className="auto-container">
          <div className="services-details-content-wrapper position-relative">
            <div className="hero-img-box">
              <img 
                src="https://html.kodesolution.com/2025/consultez-html-v2/images/resource/service-details.jpg" 
                alt="Service Hero Banner" 
                className="img-fluid hero-banner-image"
              />
              <div className="video-btn-wrapper">
                <button 
                  className="video-play-btn play-animation" 
                  onClick={() => setShowVideo(true)}
                  aria-label="Play video"
                >
                  <i className="fa-sharp fa-solid fa-play"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Split Content Layout */}
      <section className="service-details-content-section pt-80 pb-120">
        <div className="auto-container">
          <div className="row">
            {/* Left Main Content */}
            <div className="col-lg-8 col-md-12 pr-lg-30">
              <div className="services-details-left-content">
                
                {/* Description */}
                <h3 className="section-block-title">Description</h3>
                <p className="description-text mb-30">{currentService.desc1}</p>
                <p className="description-text mb-40">{currentService.desc2}</p>

                {/* Service Process */}
                <div className="service-process-wrapper mt-50">
                  <h3 className="section-block-title mb-30">Service Process</h3>
                  <div className="row">
                    <div className="col-md-6 col-sm-12">
                      <div className="process-card mb-40">
                        <h4 className="process-title">
                          <span className="process-number">01</span> Creative Analysis
                        </h4>
                        <p className="process-desc">
                          Creative analysis is important. It is common for marketers to measure campaign performance at a superficial level. But to fully understand it
                        </p>
                      </div>
                    </div>
                    <div className="col-md-6 col-sm-12">
                      <div className="process-card mb-40">
                        <h4 className="process-title">
                          <span className="process-number">02</span> Design & Scatches
                        </h4>
                        <p className="process-desc">
                          A design sketch is a graphical sketched representation of a design plan. A design sketch, see example figure, is a visualization
                        </p>
                      </div>
                    </div>
                    <div className="col-md-6 col-sm-12">
                      <div className="process-card mb-40">
                        <h4 className="process-title">
                          <span className="process-number">03</span> Prototype & Wireframing
                        </h4>
                        <p className="process-desc">
                          A prototype is a barebones, relatively simple working model of an app or webpage. They are typically the next step in the product design.
                        </p>
                      </div>
                    </div>
                    <div className="col-md-6 col-sm-12">
                      <div className="process-card mb-40">
                        <h4 className="process-title">
                          <span className="process-number">04</span> Delivery & Deploy
                        </h4>
                        <p className="process-desc">
                          Continuous delivery is an extension of continuous integration since it automatically deploys all to a testing and/or production
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Service Outcome */}
                <div className="service-outcome-wrapper mt-30">
                  <h3 className="section-block-title mb-20">Service Outcome</h3>
                  <ul className="outcome-checklist mb-40">
                    <li>
                      <i className="fa-regular fa-circle-check check-icon"></i>
                      <span>Excepteur sint occaecat cupidatat a deserunt mollit anim id est laborum.</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check check-icon"></i>
                      <span>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check check-icon"></i>
                      <span>accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check check-icon"></i>
                      <span>inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</span>
                    </li>
                  </ul>

                  {/* Showcase Images */}
                  <div className="showcase-images-grid mb-50">
                    <div className="row">
                      <div className="col-sm-6 col-12 mb-20">
                        <img 
                          src="https://html.kodesolution.com/2025/consultez-html-v2/images/resource/service-details-2.jpg" 
                          alt="Team collaboration showcase" 
                          className="img-fluid showcase-image"
                        />
                      </div>
                      <div className="col-sm-6 col-12 mb-20">
                        <img 
                          src="https://html.kodesolution.com/2025/consultez-html-v2/images/resource/service-details-3.jpg" 
                          alt="Business board showcase" 
                          className="img-fluid showcase-image"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Accordion FAQ */}
                <div className="faq-accordion-wrapper mt-40">
                  <ul className="accordion-list">
                    {accordions.map((item) => (
                      <li 
                        className={`accordion-item ${activeAccordion === item.id ? 'active' : ''}`} 
                        key={item.id}
                      >
                        <button 
                          className="accordion-header-btn" 
                          onClick={() => setActiveAccordion(activeAccordion === item.id ? null : item.id)}
                        >
                          <span className="question-text">{item.question}</span>
                          <span className="accordion-icon-box">
                            <i className={`fa-solid ${activeAccordion === item.id ? 'fa-minus' : 'fa-plus'}`}></i>
                          </span>
                        </button>
                        <div className={`accordion-collapse-panel ${activeAccordion === item.id ? 'expanded' : ''}`}>
                          <div className="accordion-content">
                            <p>{item.answer}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>

            {/* Right Sidebar */}
            <div className="col-lg-4 col-md-12 mt-50 mt-lg-0">
              <div className="service-details-sidebar">
                
                {/* 1. More Services Widget */}
                <div className="sidebar-widget service-list-widget mb-30">
                  <h4 className="widget-title">More Services</h4>
                  <ul className="sidebar-service-links">
                    {sidebarServices.map((service, idx) => (
                      <li key={idx}>
                        <Link 
                          to={`/services/${service.linkId}`} 
                          className={service.isCurrent ? 'current-active' : ''}
                        >
                          <i className="fa-solid fa-arrow-right list-arrow"></i>
                          <span>{service.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 2. Contact With Us Widget */}
                <div className="sidebar-widget contact-info-widget mb-30">
                  <h4 className="widget-title">Contact With us</h4>
                  <ul className="contact-info-list">
                    <li>
                      <i className="fa-solid fa-location-dot contact-icon"></i>
                      <div>
                        <span className="label">Location</span>
                        <p className="value" dangerouslySetInnerHTML={{ __html: firmAddress.replace(', New York', '<br />New York') }} />
                      </div>
                    </li>
                    <li>
                      <i className="fa-solid fa-envelope contact-icon"></i>
                      <div>
                        <span className="label">Email Address</span>
                        <a href={`mailto:${firmEmail}`} className="value hover-link">{firmEmail}</a>
                      </div>
                    </li>
                    <li>
                      <i className="fa-solid fa-phone contact-icon"></i>
                      <div>
                        <span className="label">Call Now</span>
                        <a href={`tel:${firmPhone.replace(/\s+/g, '')}`} className="value hover-link">{firmPhone}</a>
                      </div>
                    </li>
                  </ul>
                </div>

                {/* 3. Send Message Form Widget */}
                <div className="sidebar-widget quick-message-widget">
                  <h4 className="widget-title">More Services</h4>
                  <form onSubmit={handleFormSubmit} className="quick-contact-form">
                    <div className="form-group mb-20">
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Your Name" 
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group mb-20">
                      <input 
                        type="email" 
                        className="form-control" 
                        placeholder="Email Address" 
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group mb-20">
                      <textarea 
                        className="form-control" 
                        placeholder="Write a Message" 
                        rows="5"
                        value={formMessage}
                        onChange={(e) => setFormMessage(e.target.value)}
                        required
                      ></textarea>
                    </div>
                    <button type="submit" className="submit-message-btn">
                      Send Message Us
                    </button>
                    {formStatus && (
                      <div className={`form-response-alert ${formStatus.includes('successfully') ? 'success' : 'error'}`}>
                        {formStatus}
                      </div>
                    )}
                  </form>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Video Playback Iframe Popup Modal */}
      {showVideo && (
        <div className="video-modal-overlay" onClick={() => setShowVideo(false)}>
          <div className="video-modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="video-modal-close-btn" onClick={() => setShowVideo(false)} aria-label="Close video player">
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="video-iframe-ratio-box">
              <iframe 
                src="https://www.youtube.com/embed/Lplq8RjQ0zU?autoplay=1" 
                title="YouTube Video Player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceDetails;
