import React, { useEffect, useRef, useState } from 'react';
import './Process.css';

const Process = () => {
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

  const steps = [
    {
      number: '01',
      title: 'Strategic Growth',
      text: 'Your Source for Market Trends & Business Intelligence'
    },
    {
      number: '02',
      title: 'Fuel Innovation',
      text: 'Sparking Innovation, Shaping Tomorrow successful'
    },
    {
      number: '03',
      title: 'Financial Planning',
      text: 'Helping You Stay on Track with Accurate Estimates'
    },
    {
      number: '04',
      title: 'Sustainable Success',
      text: 'Amazing Support! with lot of ele demos to choose from top'
    }
  ];

  return (
    <section 
      className="process-section" 
      ref={sectionRef}
      style={{ backgroundImage: 'url(https://html.kodesolution.com/2025/consultez-html-v2/images/background/7.jpg)' }}
    >
      <div className="auto-container">
        <div className={`sec-title text-center ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <div className="sub-title-box">
            <span className="sub-title">How It Works</span>
          </div>
          <h2>Connect, Collaborate, & Create <br /> Limitless Opportunities.</h2>
        </div>

        <div className="process-row">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className={`process-block ${isVisible ? 'animate-fadeInUp' : ''}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="inner-box">
                <div className="number-box">
                  <span className="bg-number">{step.number}</span>
                  <h3 className="number">{step.number}</h3>
                </div>
                <div className="content-box">
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`bottom-text text-center ${isVisible ? 'animate-fadeInUp' : ''}`} style={{ animationDelay: '0.8s' }}>
          <p>Embrace Innovation, Adapt Quickly, and Lead with Confidence. <a href="#">Consult Now</a></p>
        </div>
      </div>
    </section>
  );
};

export default Process;
