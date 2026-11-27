import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './AdminPanel.css';
import PricingAdmin from './PricingAdmin';

// Default inquiries to seed if database is empty
const defaultInquiries = [
  {
    id: 101,
    name: 'Alice Johnson',
    email: 'alice@inbound.com',
    message: 'We would love to schedule a custom consulting audit for our retail branch next month.',
    source: 'Contact Page',
    status: 'Pending',
    date: new Date(Date.now() - 86400000 * 2).toLocaleDateString()
  },
  {
    id: 102,
    name: 'Robert Davis',
    email: 'davis.robert@salesops.com',
    message: 'Could you clarify if your Sales Acceleration services support CRM integrations out-of-the-box?',
    source: 'Service Sidebar (Sales Consulting)',
    status: 'Replied',
    date: new Date(Date.now() - 86400000).toLocaleDateString()
  },
  {
    id: 103,
    name: 'Clara Oswald',
    email: 'clara@spacetime.io',
    message: 'Requesting a brochure detailing your standard contract pricing models.',
    source: 'Contact Page',
    status: 'Closed',
    date: new Date().toLocaleDateString()
  }
];

// Default services to seed if not already present in localStorage
const defaultServices = [
  {
    id: 1,
    title: 'Business Planning',
    description: 'Lorem is Ipsum is simply is design iomyi is text Lorem Ipsum is simply is our busi designer Lorem is Ipsum is',
    subtitle: 'Business Planning',
    icon: 'fa-solid fa-user-gear',
    desc1: 'UX design refers to the term “user experience design”, while UI stands for “user interface design”. Both elements are crucial to a product and work closely together. But despite their professional relationship, the roles themselves are quite different, referring to very different aspects of the product development process and the design discipline.',
    desc2: 'In relation to websites and apps, UI design considers the look, feel, and interactivity of the product. It’s all about making sure that the user interface of a product is as intuitive as possible, and that means carefully considering each and every visual, interactive element the user might encounter.',
  },
  {
    id: 2,
    title: 'Marketing & Branding',
    description: 'Lorem is Ipsum is simply is design iomyi is text Lorem Ipsum is simply is our busi designer Lorem is Ipsum is',
    subtitle: 'Marketing & Branding',
    icon: 'fa-solid fa-bullhorn',
    desc1: 'Marketing and branding are critical tools to establish a visual presence, tell your story, and build deep emotional bonds with your demographic. High-fidelity layouts combined with targeted messaging allow businesses to establish their presence and scale customer acquisition.',
    desc2: 'Through careful color palettes, cohesive styling guidelines, and customer journeys, we transform standard brands into premium, memorable industry leaders. Every aspect of visual design is polished to perfection.',
  },
  {
    id: 3,
    title: 'Sales Consulting',
    description: 'Lorem is Ipsum is simply is design iomyi is text Lorem Ipsum is simply is our busi designer Lorem is Ipsum is',
    subtitle: 'Sales Consulting',
    icon: 'fa-solid fa-chart-line',
    desc1: 'Sales consulting empowers organizations by reviewing pipeline dynamics, conversion funnels, and close rates. We provide direct actionable plans to align sales teams with modern, agile practices.',
    desc2: 'Through extensive client research and technical optimization, our consultancies design streamlined experiences to convert leads into loyal promoters, boosting close rates by up to 40%.',
  },
  {
    id: 4,
    title: 'Financial Consulting',
    description: 'Lorem is Ipsum is simply is design iomyi is text Lorem Ipsum is simply is our busi designer Lorem is Ipsum is',
    subtitle: 'Financial Consulting',
    icon: 'fa-solid fa-hand-holding-dollar',
    desc1: 'Our financial advisory strategies help organizations achieve stable margins and secure capital structures. We focus on long-term sustainability, working capital optimization, and financial forecasting.',
    desc2: 'Through thorough audits and rigorous cost analysis, we draft execution strategies that preserve capital, enhance credit viability, and unlock growth avenues.',
  },
  {
    id: 5,
    title: 'Human Resources',
    description: 'Lorem is Ipsum is simply is design iomyi is text Lorem Ipsum is simply is our busi designer Lorem is Ipsum is',
    subtitle: 'Human Resources',
    icon: 'fa-solid fa-users-gear',
    desc1: 'Building a premium workforce is the foundation of structural scale. Our HR consultancies restructure talent acquisition, performance systems, onboarding experiences, and positive work cultures.',
    desc2: 'We empower leadership to align corporate vision with daily operations, fostering high motivation, employee retention, and cohesive organizational growth.',
  },
  {
    id: 6,
    title: 'Market Research',
    description: 'Lorem is Ipsum is simply is design iomyi is text Lorem Ipsum is simply is our busi designer Lorem is Ipsum is',
    subtitle: 'Market Research',
    icon: 'fa-solid fa-magnifying-glass-chart',
    desc1: 'Market research gathers direct empirical data from target user demographics to de-risk investments and product launches. We carry out deep consumer testing, competitor studies, and focus group analyses.',
    desc2: 'By transforming raw surveys and statistical analytics into clean visual charts, we enable product creators to build solutions tailored specifically to existing market gaps.',
  }
];

const AdminPanel = () => {
  // Tab State: 'dashboard' | 'services' | 'inquiries' | 'settings'
  const [activeTab, setActiveTab] = useState('dashboard');

  // Local storage state
  const [inquiries, setInquiries] = useState([]);
  const [services, setServices] = useState([]);

  // Editor states
  const [editingService, setEditingService] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editSubtitle, setEditSubtitle] = useState('');
  const [editIcon, setEditIcon] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editDesc1, setEditDesc1] = useState('');
  const [editDesc2, setEditDesc2] = useState('');

  // Settings states
  const [firmPhone, setFirmPhone] = useState('+1300 877 503');
  const [firmEmail, setFirmEmail] = useState('contact@fufo.com');
  const [firmAddress, setFirmAddress] = useState('New South Head Rd, Double Bay, 2028, New York');
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Initialize and load databases from localStorage
  useEffect(() => {
    // Fix body styling for admin panel (remove public site padding & white bg)
    document.body.classList.add('admin-active');
    document.body.style.paddingTop = '0';
    document.body.style.backgroundColor = '#f5f7fa';

    // 1. Inquiries seeding
    const storedInquiries = localStorage.getItem('consultez_inquiries');
    if (storedInquiries) {
      setInquiries(JSON.parse(storedInquiries));
    } else {
      localStorage.setItem('consultez_inquiries', JSON.stringify(defaultInquiries));
      setInquiries(defaultInquiries);
    }

    // 2. Services seeding
    const storedServices = localStorage.getItem('consultez_services');
    if (storedServices) {
      setServices(JSON.parse(storedServices));
    } else {
      localStorage.setItem('consultez_services', JSON.stringify(defaultServices));
      setServices(defaultServices);
    }

    // 3. Load settings
    const storedPhone = localStorage.getItem('consultez_setting_phone');
    const storedEmail = localStorage.getItem('consultez_setting_email');
    const storedAddress = localStorage.getItem('consultez_setting_address');
    if (storedPhone) setFirmPhone(storedPhone);
    if (storedEmail) setFirmEmail(storedEmail);
    if (storedAddress) setFirmAddress(storedAddress);

    // Cleanup: restore body styles when leaving admin
    return () => {
      document.body.classList.remove('admin-active');
      document.body.style.paddingTop = '170px';
      document.body.style.backgroundColor = '';
      document.body.style.overflow = '';
    };
  }, []);

  // Inquiries Actions
  const toggleInquiryStatus = (id) => {
    const updated = inquiries.map(inq => {
      if (inq.id === id) {
        let nextStatus = 'Pending';
        if (inq.status === 'Pending') nextStatus = 'Replied';
        else if (inq.status === 'Replied') nextStatus = 'Closed';
        return { ...inq, status: nextStatus };
      }
      return inq;
    });
    setInquiries(updated);
    localStorage.setItem('consultez_inquiries', JSON.stringify(updated));
  };

  const deleteInquiry = (id) => {
    const updated = inquiries.filter(inq => inq.id !== id);
    setInquiries(updated);
    localStorage.setItem('consultez_inquiries', JSON.stringify(updated));
  };

  // Service Editor Actions
  const selectServiceForEdit = (srv) => {
    setEditingService(srv);
    setEditTitle(srv.title);
    setEditSubtitle(srv.subtitle || srv.title);
    setEditIcon(srv.icon);
    setEditDescription(srv.description);
    setEditDesc1(srv.desc1 || '');
    setEditDesc2(srv.desc2 || '');
  };

  const handleSaveService = (e) => {
    e.preventDefault();
    if (!editingService) return;

    const updated = services.map(srv => {
      if (srv.id === editingService.id) {
        return {
          ...srv,
          title: editTitle,
          subtitle: editSubtitle,
          icon: editIcon,
          description: editDescription,
          desc1: editDesc1,
          desc2: editDesc2
        };
      }
      return srv;
    });

    setServices(updated);
    localStorage.setItem('consultez_services', JSON.stringify(updated));
    setEditingService(null);
  };

  // Settings Actions
  const handleSaveSettings = (e) => {
    e.preventDefault();
    localStorage.setItem('consultez_setting_phone', firmPhone);
    localStorage.setItem('consultez_setting_email', firmEmail);
    localStorage.setItem('consultez_setting_address', firmAddress);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  // Calculate metrics
  const totalInquiries = inquiries.length;
  const pendingInquiries = inquiries.filter(i => i.status === 'Pending').length;
  const repliedInquiries = inquiries.filter(i => i.status === 'Replied').length;
  const closedInquiries = inquiries.filter(i => i.status === 'Closed').length;

  return (
    <div className="admin-dashboard-layout">
      
      {/* 1. Admin Sidebar Navigation */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <i className="fa-solid fa-compass-drafting brand-logo"></i>
          <div>
            <h3>Consultez</h3>
            <span className="badge">Admin Panel</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => { setActiveTab('dashboard'); setEditingService(null); }}
              >
                <i className="fa-solid fa-chart-line"></i> Dashboard
              </button>
            </li>
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'inquiries' ? 'active' : ''}`}
                onClick={() => { setActiveTab('inquiries'); setEditingService(null); }}
              >
                <i className="fa-regular fa-envelope-open"></i> Inquiries 
                {pendingInquiries > 0 && <span className="pill-alert">{pendingInquiries}</span>}
              </button>
            </li>
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'services' ? 'active' : ''}`}
                onClick={() => { setActiveTab('services'); setEditingService(null); }}
              >
                <i className="fa-solid fa-sliders"></i> Edit Services
              </button>
            </li>
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'pricing' ? 'active' : ''}`}
                onClick={() => { setActiveTab('pricing'); setEditingService(null); }}
              >
                <i className="fa-solid fa-tag"></i> Pricing
              </button>
            </li>
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => { setActiveTab('settings'); setEditingService(null); }}
              >
                <i className="fa-solid fa-gears"></i> Site Settings
              </button>
            </li>
          </ul>
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-user-profile mb-20">
            <div className="avatar">AD</div>
            <div className="info">
              <h4>Administrator</h4>
              <p>Online Session</p>
            </div>
          </div>
          <Link to="/" className="logout-btn">
            <i className="fa-solid fa-arrow-left"></i> Return to Site
          </Link>
        </div>
      </aside>

      {/* 2. Main Dashboard Content Block */}
      <main className="admin-main-viewport">
        
        {/* Header Bar */}
        <header className="viewport-header">
          <div className="header-left">
            <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Overview</h2>
            <p>Real-time analytics and management controls</p>
          </div>
          <div className="header-right">
            <Link to="/" className="visit-site-link">
              <i className="fa-solid fa-globe"></i> Visit Website
            </Link>
          </div>
        </header>

        {/* Tab content rendering */}
        <div className="viewport-content-container">

          {/* TAB 1: DASHBOARD VIEW */}
          {activeTab === 'dashboard' && (
            <div className="tab-dashboard-view animate-fade">
              
              {/* Summary Cards */}
              <div className="kpi-grid">
                <div className="kpi-card glassmorphic">
                  <div className="kpi-info">
                    <span className="label">Total Leads</span>
                    <h3>{totalInquiries}</h3>
                    <p className="trend positive"><i className="fa-solid fa-arrow-trend-up"></i> +12% this week</p>
                  </div>
                  <div className="kpi-icon teal-tint"><i className="fa-solid fa-user-tag"></i></div>
                </div>

                <div className="kpi-card glassmorphic">
                  <div className="kpi-info">
                    <span className="label">Pending Replies</span>
                    <h3>{pendingInquiries}</h3>
                    <p className="trend neutral">Needs urgent review</p>
                  </div>
                  <div className="kpi-icon yellow-tint"><i className="fa-regular fa-clock"></i></div>
                </div>

                <div className="kpi-card glassmorphic">
                  <div className="kpi-info">
                    <span className="label">Active Services</span>
                    <h3>{services.length}</h3>
                    <p className="trend positive">Fully operational</p>
                  </div>
                  <div className="kpi-icon lime-tint"><i className="fa-solid fa-puzzle-piece"></i></div>
                </div>

                <div className="kpi-card glassmorphic">
                  <div className="kpi-info">
                    <span className="label">Inquiries Conversion</span>
                    <h3>{totalInquiries > 0 ? Math.round(((repliedInquiries + closedInquiries) / totalInquiries) * 100) : 0}%</h3>
                    <p className="trend positive"><i className="fa-solid fa-circle-check"></i> Great response time</p>
                  </div>
                  <div className="kpi-icon blue-tint"><i className="fa-solid fa-chart-pie"></i></div>
                </div>
              </div>

              {/* Analytics Section */}
              <div className="analytics-section mt-40">
                <div className="analytics-card glassmorphic">
                  <h4 className="card-title">Inquiry Inflow & Leads Analytics</h4>
                  
                  {/* SVG Chart */}
                  <div className="svg-chart-container">
                    <svg viewBox="0 0 500 200" className="analytics-chart">
                      {/* Grid Lines */}
                      <line x1="0" y1="150" x2="500" y2="150" stroke="#f1f4ef" strokeWidth="1" />
                      <line x1="0" y1="100" x2="500" y2="100" stroke="#f1f4ef" strokeWidth="1" />
                      <line x1="0" y1="50" x2="500" y2="50" stroke="#f1f4ef" strokeWidth="1" />
                      
                      {/* Spline Area Fill */}
                      <path 
                        d="M 20 180 Q 100 130 180 150 T 340 70 T 480 40 L 480 180 Z" 
                        fill="rgba(198, 217, 54, 0.15)"
                      />
                      
                      {/* Spline Line Path */}
                      <path 
                        d="M 20 180 Q 100 130 180 150 T 340 70 T 480 40" 
                        fill="transparent" 
                        stroke="var(--primary-color)" 
                        strokeWidth="3"
                        strokeLinecap="round"
                        className="chart-stroke-animation"
                      />
                      
                      {/* Chart dots */}
                      <circle cx="20" cy="180" r="4" fill="var(--secondary-color)" />
                      <circle cx="100" cy="130" r="4" fill="var(--secondary-color)" />
                      <circle cx="180" cy="150" r="4" fill="var(--secondary-color)" />
                      <circle cx="260" cy="110" r="4" fill="var(--secondary-color)" />
                      <circle cx="340" cy="70" r="4" fill="var(--secondary-color)" />
                      <circle cx="410" cy="55" r="4" fill="var(--secondary-color)" />
                      <circle cx="480" cy="40" r="4" fill="var(--secondary-color)" />
                    </svg>
                    <div className="chart-labels">
                      <span>Mon</span>
                      <span>Tue</span>
                      <span>Wed</span>
                      <span>Thu</span>
                      <span>Fri</span>
                      <span>Sat</span>
                      <span>Sun</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Inquiry Table */}
              <div className="quick-table-section mt-40">
                <div className="table-card glassmorphic">
                  <div className="card-header">
                    <h4>Recent Inbound Inquiries</h4>
                    <button className="view-all-btn" onClick={() => setActiveTab('inquiries')}>
                      View All Inquiries <i className="fa-solid fa-arrow-right-long"></i>
                    </button>
                  </div>
                  <div className="table-responsive">
                    <table className="dashboard-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Source</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inquiries.slice(-3).reverse().map((inq) => (
                          <tr key={inq.id}>
                            <td>{inq.date}</td>
                            <td className="font-bold">{inq.name}</td>
                            <td>{inq.email}</td>
                            <td><span className="source-badge">{inq.source}</span></td>
                            <td>
                              <span className={`status-pill ${inq.status.toLowerCase()}`}>
                                {inq.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: INQUIRIES VIEW */}
          {activeTab === 'inquiries' && (
            <div className="tab-inquiries-view animate-fade">
              <div className="table-card glassmorphic">
                <div className="table-header-filters">
                  <h4>Leads Database ({inquiries.length} items)</h4>
                </div>
                <div className="table-responsive mt-20">
                  <table className="dashboard-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Sender Name</th>
                        <th>Email Contact</th>
                        <th>Inquiry Details Message</th>
                        <th>Source Page</th>
                        <th>Toggle Status</th>
                        <th>Delete</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inquiries.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="no-data-cell">No inquiries found. Submit forms on Contact or Service pages to add live entries!</td>
                        </tr>
                      ) : (
                        inquiries.map((inq) => (
                          <tr key={inq.id}>
                            <td>{inq.date}</td>
                            <td className="font-bold">{inq.name}</td>
                            <td><a href={`mailto:${inq.email}`} className="email-click-link">{inq.email}</a></td>
                            <td className="message-cell">{inq.message}</td>
                            <td><span className="source-badge">{inq.source}</span></td>
                            <td>
                              <button 
                                className={`status-pill-toggle ${inq.status.toLowerCase()}`}
                                onClick={() => toggleInquiryStatus(inq.id)}
                                title="Click to toggle status (Pending -> Replied -> Closed)"
                              >
                                {inq.status} <i className="fa-solid fa-arrows-rotate pill-icon"></i>
                              </button>
                            </td>
                            <td>
                              <button 
                                className="table-delete-btn"
                                onClick={() => deleteInquiry(inq.id)}
                                aria-label="Delete inquiry"
                              >
                                <i className="fa-regular fa-trash-can"></i>
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SERVICES MANAGEMENT VIEW */}
          {activeTab === 'services' && (
            <div className="tab-services-view animate-fade">
              <div className="row">
                {/* Services List Table */}
                <div className="col-lg-6 col-md-12 mb-30">
                  <div className="table-card glassmorphic">
                    <div className="card-header">
                      <h4>Active Services Grid</h4>
                    </div>
                    <div className="services-grid-editor-list mt-20">
                      {services.map((srv) => (
                        <div 
                          className={`service-editor-item-card ${editingService?.id === srv.id ? 'editing' : ''}`}
                          key={srv.id}
                        >
                          <div className="card-left">
                            <span className="card-icon-box"><i className={srv.icon}></i></span>
                            <div>
                              <h4>{srv.title}</h4>
                              <p className="category">{srv.subtitle || srv.title}</p>
                            </div>
                          </div>
                          <button 
                            className="edit-select-btn"
                            onClick={() => selectServiceForEdit(srv)}
                          >
                            <i className="fa-solid fa-pen-to-square"></i> Edit
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Service Editor Form */}
                <div className="col-lg-6 col-md-12">
                  <div className="table-card glassmorphic editor-container">
                    {editingService ? (
                      <form onSubmit={handleSaveService} className="service-editor-form animate-fade">
                        <div className="card-header mb-20">
                          <h4>Modifying Service Details</h4>
                          <span className="edit-id-badge">ID: {editingService.id}</span>
                        </div>
                        
                        <div className="form-group mb-20">
                          <label className="form-label">Service Title</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            required
                          />
                        </div>

                        <div className="form-group mb-20">
                          <label className="form-label">Category Subtitle</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            value={editSubtitle}
                            onChange={(e) => setEditSubtitle(e.target.value)}
                            required
                          />
                        </div>

                        <div className="form-group mb-20">
                          <label className="form-label">FontAwesome Icon Class</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            value={editIcon}
                            onChange={(e) => setEditIcon(e.target.value)}
                            required
                          />
                        </div>

                        <div className="form-group mb-20">
                          <label className="form-label">Grid Brief Description</label>
                          <textarea 
                            className="form-control" 
                            rows="3" 
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            required
                          ></textarea>
                        </div>

                        <div className="form-group mb-20">
                          <label className="form-label">Main Details Paragraph 1</label>
                          <textarea 
                            className="form-control" 
                            rows="4" 
                            value={editDesc1}
                            onChange={(e) => setEditDesc1(e.target.value)}
                            required
                          ></textarea>
                        </div>

                        <div className="form-group mb-20">
                          <label className="form-label">Main Details Paragraph 2</label>
                          <textarea 
                            className="form-control" 
                            rows="4" 
                            value={editDesc2}
                            onChange={(e) => setEditDesc2(e.target.value)}
                            required
                          ></textarea>
                        </div>

                        <div className="editor-form-buttons">
                          <button type="submit" className="save-changes-btn">
                            Save Changes site-wide
                          </button>
                          <button 
                            type="button" 
                            className="cancel-edit-btn"
                            onClick={() => setEditingService(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="no-editor-placeholder">
                        <i className="fa-solid fa-bezier-curve icon-placeholder"></i>
                        <h4>Service Editor Idle</h4>
                        <p>Select any active service from the list on the left to start editing its copy text, main descriptions, icons, and titles in real-time.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SITE SETTINGS VIEW */}
          {activeTab === 'settings' && (
            <div className="tab-settings-view animate-fade">
              <div className="row">
                <div className="col-lg-8 col-md-12">
                  <div className="table-card glassmorphic">
                    <div className="card-header mb-30">
                      <h4>Contact Details Settings</h4>
                    </div>

                    <form onSubmit={handleSaveSettings} className="settings-editor-form">
                      <div className="form-group mb-20">
                        <label className="form-label">Office Location Address</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={firmAddress}
                          onChange={(e) => setFirmAddress(e.target.value)}
                          required
                        />
                      </div>

                      <div className="form-group mb-20">
                        <label className="form-label">Inbound Contact Phone</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={firmPhone}
                          onChange={(e) => setFirmPhone(e.target.value)}
                          required
                        />
                      </div>

                      <div className="form-group mb-20">
                        <label className="form-label">Administration Inquiries Email</label>
                        <input 
                          type="email" 
                          className="form-control" 
                          value={firmEmail}
                          onChange={(e) => setFirmEmail(e.target.value)}
                          required
                        />
                      </div>

                      <div className="settings-action-block">
                        <button type="submit" className="save-settings-btn">
                          Update Contact Settings
                        </button>
                        {settingsSaved && (
                          <span className="save-feedback animate-fade">
                            <i className="fa-solid fa-circle-check"></i> System configuration updated.
                          </span>
                        )}
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PRICING MANAGEMENT VIEW */}
          {activeTab === 'pricing' && (
            <div className="tab-pricing-view animate-fade">
              <PricingAdmin />
            </div>
          )}

        </div>

      </main>

    </div>
  );
};

export default AdminPanel;
