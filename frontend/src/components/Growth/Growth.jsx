import React, { useEffect, useRef, useState } from 'react';
import './Growth.css';
import { Link } from 'react-router-dom';

const SkillItem = ({ skill, isVisible }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const end = skill.percentage;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isVisible, skill.percentage]);

  return (
    <div className="skill-item">
      <div className="skill-inner">
        <div className="graph-outer">
          <div className="circle-progress">
            <svg viewBox="0 0 100 100">
              <circle className="bg" cx="50" cy="50" r="45" />
              <circle 
                className="bar" 
                cx="50" 
                cy="50" 
                r="45" 
                style={{ 
                  strokeDashoffset: isVisible ? 283 - (283 * skill.percentage) / 100 : 283 
                }}
              />
            </svg>
            <div className="inner-text">
              <span className="count">{count}%</span>
            </div>
          </div>
        </div>
        <div className="skill-content">
          <h4>{skill.title}</h4>
          <p>{skill.text}</p>
        </div>
      </div>
    </div>
  );
};

const Growth = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const skills = [
    { title: 'Scalable Solutions', percentage: 90, text: 'End to end fiber optic cable nnectivity for stable' },
    { title: 'Automation Features', percentage: 95, text: 'End to end fiber optic cable nnectivity for stable' },
    { title: '24/7 Support', percentage: 75, text: 'End to end fiber optic cable nnectivity for stable' },
  ];

  return (
    <section className="growth-section" ref={sectionRef}>
      <div className="growth-bg" style={{ backgroundImage: 'url(https://html.kodesolution.com/2025/consultez-html-v2/images/bg/growth-bg.jpg)' }}></div>
      <div className="banner-shape" style={{ backgroundImage: 'url(/images/shape/dual-circle.png)' }}></div>
      <div className="auto-container">
        <div className={`upper-box ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <div className="sec-title-light">
            <span className="sub-title">Growth Rate</span>
            <h2>Building Connections For Grow <br/> Limitless Opportunities.</h2>
          </div>
          <div className="btn-box">
            <Link to="/about" className="growth-discover-btn">
              <span>Discover More</span>
            </Link>
          </div>
        </div>

        <div className={`skills-row ${isVisible ? 'animate-fadeInUp' : ''}`}>
          {skills.map((skill, index) => (
            <SkillItem key={index} skill={skill} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Growth;
