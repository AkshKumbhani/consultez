import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

const defaultServices = [
  {
    id: 1,
    title: 'Business Planning',
    description: 'Lorem is Ipsum is simply is design iomyi is text Lorem Ipsum is simply is our busi designer Lorem is Ipsum is',
    icon: 'fa-solid fa-user-gear'
  },
  {
    id: 2,
    title: 'Marketing & Branding',
    description: 'Lorem is Ipsum is simply is design iomyi is text Lorem Ipsum is simply is our busi designer Lorem is Ipsum is',
    icon: 'fa-solid fa-bullhorn'
  },
  {
    id: 3,
    title: 'Sales Consulting',
    description: 'Lorem is Ipsum is simply is design iomyi is text Lorem Ipsum is simply is our busi designer Lorem is Ipsum is',
    icon: 'fa-solid fa-chart-line'
  },
  {
    id: 4,
    title: 'Financial Consulting',
    description: 'Lorem is Ipsum is simply is design iomyi is text Lorem Ipsum is simply is our busi designer Lorem is Ipsum is',
    icon: 'fa-solid fa-hand-holding-dollar'
  },
  {
    id: 5,
    title: 'Human Resources',
    description: 'Lorem is Ipsum is simply is design iomyi is text Lorem Ipsum is simply is our busi designer Lorem is Ipsum is',
    icon: 'fa-solid fa-users-gear'
  },
  {
    id: 6,
    title: 'Market Research',
    description: 'Lorem is Ipsum is simply is design iomyi is text Lorem Ipsum is simply is our busi designer Lorem is Ipsum is',
    icon: 'fa-solid fa-magnifying-glass-chart'
  }
];

const Services = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('consultez_services');
    if (stored) {
      setServices(JSON.parse(stored));
    } else {
      localStorage.setItem('consultez_services', JSON.stringify(defaultServices));
      setServices(defaultServices);
    }
  }, []);

  return (
    <div className="services-page-wrapper">
      {/* Page Title Section */}
      <section className="page-title" style={{ backgroundImage: 'url(https://html.kodesolution.com/2025/consultez-html-v2/images/bg/page-title-bg.jpg)' }}>
        <div className="auto-container">
          <div className="title-outer">
            <ul className="page-breadcrumb">
              <li><a href="/">Home</a></li>
              <li>Service Grid</li>
            </ul>
            <h1 className="title">Service Grid</h1>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="services-grid-section">
        <div className="auto-container">
          <div className="row">
            {services.map((service) => (
              <div className="col-lg-4 col-md-6 mb-30" key={service.id}>
                <div className="service-info-card">
                  <div className="inner-box">
                    <div className="icon-box">
                      <i className={service.icon}></i>
                    </div>
                    <div className="content-box">
                      <h4 className="title">{service.title}</h4>
                      <div className="text">{service.description}</div>
                      <Link to={`/services/${service.id}`} className="learn-more-btn">
                        Learn More
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

