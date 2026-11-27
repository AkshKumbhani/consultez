import React, { useState, useEffect, useRef } from 'react';
import './Strategy.css';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const Strategy = () => {
  const [activeAccordion, setActiveAccordion] = useState(0);
  const overlayRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (overlayRef.current && overlayRef.current.parentElement) {
        const rect = overlayRef.current.parentElement.getBoundingClientRect();
        // Create parallax effect: move up as you scroll down.
        // A multiplier of 0.3 makes it 3x stronger.
        const yPos = rect.top * 0.3; 
        overlayRef.current.style.transform = `translateY(${yPos}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial position
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const accordionData = [
    {
      title: "Ensure Business Continuity",
      content: "Drive innovation faster with world-class tech teams. We'll connect you with a fully remote team"
    },
    {
      title: "Browser Safety & Protection",
      content: "Drive innovation faster with world-class tech teams. We'll connect you with a fully remote team"
    },
    {
      title: "Cutting-Edge IT Solutions",
      content: "Drive innovation faster with world-class tech teams. We'll connect you with a fully remote team"
    },
    {
      title: "Expert Guidance & Assistance",
      content: "Drive innovation faster with world-class tech teams. We'll connect you with a fully remote team"
    }
  ];

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  return (
    <section className="strategy-section pt-120 pb-120">
      <div className="sec-shape">
        <img className="animation-rotate" src="https://html.kodesolution.com/2025/consultez-html-v2/images/shape/stategy-globe.png" alt="Globe" />
      </div>
      <div className="container">
        <div className="strategy-content">
          <div className="strategy-image-column">
            <div className="image-box">
              <figure className="image">
                <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/strategy/strategy-image.jpg" alt="Strategy" />
              </figure>
              <div className="info-overlay" ref={overlayRef}>
                <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/strategy/strategy-info.png" alt="Daily Traffic" />
              </div>
            </div>
          </div>
          <div className="strategy-text-column">
            <div className="inner-column">
              <div className="strategy-header mb-30">
                <h6 className="sub-title">BUSINESS STRATEGY</h6>
                <h2 className="section-title">Driving Success Through Tailored Solutions and Proven Expertise.</h2>
              </div>
              <div className="accordion-area">
                <div className="accordion">
                  {accordionData.map((item, index) => (
                    <div className={`accordion-item ${activeAccordion === index ? 'active' : ''}`} key={index}>
                      <h2 className="accordion-header" onClick={() => toggleAccordion(index)}>
                        <button className="accordion-button" type="button">
                          {item.title}
                          <span className="icon">
                            {activeAccordion === index ? <FiChevronUp /> : <FiChevronDown />}
                          </span>
                        </button>
                      </h2>
                      <div className={`accordion-collapse ${activeAccordion === index ? 'show' : ''}`}>
                        <div className="accordion-body">
                          <p className="text">{item.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Strategy;
