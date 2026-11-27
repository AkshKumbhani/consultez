import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaFacebookF, 
  FaInstagram, 
  FaTwitter, 
  FaLinkedinIn, 
  FaChevronDown, 
  FaBars, 
  FaTimes, 
  FaPhone, 
  FaClock, 
  FaPinterestP 
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdownIndex, setOpenDropdownIndex] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 991);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 991);
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('mobile-menu-visible');
    } else {
      document.body.classList.remove('mobile-menu-visible');
    }
    return () => {
      document.body.classList.remove('mobile-menu-visible');
    };
  }, [isMobileMenuOpen]);

  const isHomepage = location.pathname === '/' || location.pathname === '/index.html';

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setOpenDropdownIndex(null);
  };

  const toggleDropdown = (index, e) => {
    e.preventDefault();
    e.stopPropagation();
    setOpenDropdownIndex(openDropdownIndex === index ? null : index);
  };

  const menuItems = [
    { 
      title: 'Home', 
      link: '/',
      dropdown: ['Home Page 01', 'Home Page 02', 'Home Page 03', 'Home Page 04', 'Home Page 05', 'Home Page 06', 'Home Page 07', 'Single Styles', 'Dark Styles', 'RTL Style'] 
    },
    { 
      title: 'Pages', 
      dropdown: ['About', 'Faq', 'Pricing', 'Team', 'Shop', 'Testimonials', '404'] 
    },
    { 
      title: 'Services', 
      link: '/services',
      dropdown: ['Services', 'Services Details'] 
    },
    { 
      title: 'Portfolio', 
      dropdown: ['Portfolio', 'Portfolio Details'] 
    },
    { 
      title: 'News', 
      dropdown: ['News Grid', 'News List', 'News Details'] 
    },
    { 
      title: 'Contact', 
      link: '/contact',
      dropdown: null 
    },
  ];

  return (
    <>
      <nav className={`navbar-container ${isScrolled ? 'scrolled' : ''}`}>
        {/* Top Bar */}
        <div className="top-bar">
          <div className="auto-container top-bar-content">
            <div className="top-bar-left">
              <div className="contact-item">
                <FaEnvelope className="icon" />
                <span>needhelp@company.com</span>
              </div>
              <div className="contact-item">
                <FaMapMarkerAlt className="icon" />
                <span>6391 Elgin St. Celina, Delaware 10299</span>
              </div>
            </div>
            <div className="top-bar-right">
              <div className="quick-links">
                <Link to="/about">About</Link>
                <Link to="/faq">Faqs</Link>
                <Link to="/contact">Contact</Link>
              </div>
              <div className="social-links">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaInstagram /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaLinkedinIn /></a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="main-navbar">
          <div className="auto-container main-navbar-content">
            <div className="logo">
              <Link to="/">
                <img src="/images/logo.png" alt="Consultez Logo" />
              </Link>
            </div>

            <div className="nav-links">
              <ul className="navigation">
                {menuItems.map((item, index) => (
                  <li key={index} className={`${item.dropdown ? 'dropdown' : ''} ${openDropdownIndex === index ? 'open' : ''}`}>
                    <Link to={item.link || '#'} onClick={item.dropdown ? (e) => toggleDropdown(index, e) : undefined}>
                      {item.title} {item.dropdown && <FaChevronDown className="dropdown-icon" />}
                    </Link>
                    {item.dropdown && (
                      <ul className="dropdown-menu">
                        {item.dropdown.map((subItem, subIndex) => {
                          let subLink = '#';
                          if (subItem === 'About') subLink = '/about';
                          if (subItem === 'Services') subLink = '/services';
                          if (subItem === 'Contact') subLink = '/contact';
                          if (subItem === 'News Grid') subLink = '/news-grid';
                          if (subItem === 'Pricing') subLink = '/pricing';
                          return (
                            <li key={subIndex}>
                              <Link to={subLink}>{subItem}</Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="navbar-actions">
              <Link to="/contact" className="btn-two d-none d-lg-flex">Contact Now</Link>
              <div className="mobile-toggle" onClick={toggleMobileMenu}>
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'mobile-menu-visible' : ''}`}>
        <div className="menu-backdrop" onClick={toggleMobileMenu}></div>
        <nav className="menu-box">
          <div className="upper-box">
            <div className="nav-logo">
              <Link to="/" onClick={toggleMobileMenu}>
                <img src="/images/logo-light.png" alt="Consultez Logo" />
              </Link>
            </div>
            <div className="close-btn" onClick={toggleMobileMenu}>
              <FaTimes />
            </div>
          </div>
          
          <ul className="navigation">
            {menuItems.map((item, index) => (
              <li key={index} className={`${item.dropdown ? 'dropdown' : ''} ${openDropdownIndex === index ? 'open' : ''}`}>
                {item.link ? (
                  <Link to={item.link} onClick={toggleMobileMenu}>
                    {item.title}
                  </Link>
                ) : (
                  <a href="#" onClick={(e) => toggleDropdown(index, e)}>
                    {item.title}
                  </a>
                )}
                {item.dropdown && (
                  <div className={`dropdown-btn ${openDropdownIndex === index ? 'active' : ''}`} onClick={(e) => toggleDropdown(index, e)}>
                    <FaChevronDown />
                  </div>
                )}
                {item.dropdown && (
                  <ul className="dropdown-menu-mobile" style={{ display: openDropdownIndex === index ? 'block' : 'none' }}>
                    {item.dropdown.map((subItem, subIndex) => {
                      let subLink = '#';
                      if (subItem === 'About') subLink = '/about';
                      if (subItem === 'Services') subLink = '/services';
                      if (subItem === 'Contact') subLink = '/contact';
                      if (subItem === 'News Grid') subLink = '/news-grid';
                      if (subItem === 'Pricing') subLink = '/pricing';
                      return (
                        <li key={subIndex}>
                          <Link to={subLink} onClick={toggleMobileMenu}>
                            {subItem}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <ul className="contact-list-one">
            <li>
              <div className="contact-info-box">
                <FaPhone className="icon" />
                <span className="title">Call Now</span>
                <a href="tel:+92880098670">+92 (8800) - 98670</a>
              </div>
            </li>
            <li>
              <div className="contact-info-box">
                <FaEnvelope className="icon" />
                <span className="title">Send Email</span>
                <a href="mailto:help@company.com">help@company.com</a>
              </div>
            </li>
            <li>
              <div className="contact-info-box">
                <FaClock className="icon" />
                <span className="title">Send Email</span>
                <span className="text">Mon - Sat 8:00 - 6:30, Sunday - CLOSED</span>
              </div>
            </li>
          </ul>

          <ul className="social-links-mobile">
            <li><a href="#"><FaXTwitter /></a></li>
            <li><a href="#"><FaFacebookF /></a></li>
            <li><a href="#"><FaPinterestP /></a></li>
            <li><a href="#"><FaInstagram /></a></li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
