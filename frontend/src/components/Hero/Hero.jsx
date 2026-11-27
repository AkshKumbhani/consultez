import React, { useState, useEffect } from 'react';
import './Hero.css';

const slides = [
  {
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/banner/banner-image1.jpg',
    subtitle: 'Growth, Innovation, and Success',
    title: (
      <>
        Transforming <br />
        <span>Business Growth</span> <br />
        Drive Success
      </>
    ),
    description: 'Take your brand to new heights Agency offering everything from strategy business.',
    btnText: 'free consultation'
  },
  {
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/banner/banner-image2.jpg',
    subtitle: 'Growth, Innovation, and Success',
    title: (
      <>
        Creative <br />
        <span>Business Solutions</span> <br />
        Drive Success
      </>
    ),
    description: 'Take your brand to new heights Agency offering everything from strategy business.',
    btnText: 'free consultation'
  },
  {
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/banner/banner-image3.jpg',
    subtitle: 'Growth, Innovation, and Success',
    title: (
      <>
        Expert <br />
        <span>Financial Advice</span> <br />
        Drive Success
      </>
    ),
    description: 'Take your brand to new heights Agency offering everything from strategy business.',
    btnText: 'free consultation'
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="banner-section-one">
      <div className="banner-slider">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide-item ${index === current ? 'active' : ''}`}
          >
            <div
              className="slide-bg"
              style={{ backgroundImage: `url(${slide.image})` }}
            ></div>

            {/* Shapes */}
            <div
              className="banner-shape"
              style={{ backgroundImage: 'url(https://html.kodesolution.com/2025/consultez-html-v2/images/shape/banner-shape.png)' }}
            ></div>
            <div
              className="banner-arry-shape"
              style={{ backgroundImage: 'url(https://html.kodesolution.com/2025/consultez-html-v2/images/shape/banner-arry.png)' }}
            ></div>

            <div className="auto-container">
              <div className="content-outer">
                <div className="row g-0 align-items-end">
                  {/* Left Column: Occupies 8/12 grid spaces */}
                  <div className="col-lg-8 content-column text-left">
                    <div className="inner-column">
                      <span className="subtitle">
                        {slide.subtitle}
                      </span>
                      <h1 className="title">
                        {slide.title}
                      </h1>
                      <div className="btn-box">
                        <a href="/contact" className="hero-btn-one">
                          {slide.btnText}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Occupies 4/12 grid spaces */}
                  <div className="col-lg-4 description-column">
                    <p className="description">
                      {slide.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination-numbers">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`number ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
          >
            {String(index + 1).padStart(2, '0')}
          </div>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-down-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  );
};

export default Hero;
