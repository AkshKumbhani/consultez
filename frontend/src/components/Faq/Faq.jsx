import { useState } from 'react';
import './Faq.css';
import { FiChevronRight, FiChevronDown } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const faqData = [
  {
    question: "How Can Business Consulting Benefit My Company?",
    answer: "It is widely recognized that a reader's attention can be diverted by the content layout of a page. Many desktop publishing software and website editors now use Lorem Ipsum as their default placeholder text."
  },
  {
    question: "What Are the Costs of Your Consulting Services?",
    answer: "It is widely recognized that a reader's attention can be diverted by the content layout of a page. Many desktop publishing software and website editors now use Lorem Ipsum as their default placeholder text."
  },
  {
    question: "How Do You Measure the Success of a Project?",
    answer: "It is widely recognized that a reader's attention can be diverted by the content layout of a page. Many desktop publishing software and website editors now use Lorem Ipsum as their default placeholder text."
  },
  {
    question: "Do You Provide Remote Consulting Services?",
    answer: "It is widely recognized that a reader's attention can be diverted by the content layout of a page. Many desktop publishing software and website editors now use Lorem Ipsum as their default placeholder text."
  },
  {
    question: "What Industries Do You Specialize In?",
    answer: "It is widely recognized that a reader's attention can be diverted by the content layout of a page. Many desktop publishing software and website editors now use Lorem Ipsum as their default placeholder text."
  }
];

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Second one is open by default in image 4

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-row">
        <div className="faq-image-col">
          <figure className="image">
            <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/faq/faq-image1.jpg" alt="FAQ" />
          </figure>
        </div>

        <div className="faq-content-col">
          <div className="faq-content-inner">
            <div className="map-shape">
              <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/shape/faq-map.png" alt="Map Shape" />
            </div>
            <div className="faq-header-row">
              <div className="faq-title-area">
                <h6 className="sub-title">FAQ’S</h6>
                <h2 className="faq-main-title">Frequently Asked Questions</h2>
                <p className="faq-desc-text">
                  Consultez is the hub for early adopters and innovation enthusiasts, offering vibrant, imaginative technology before it becomes mainstream.
                </p>
                <Link to="/contact" className="btn-get-quote">Get A Quate</Link>
              </div>

              <div className="faq-accordion-area">
                <div className="accordion">
                  {faqData.map((item, index) => (
                    <div className={`accordion-item ${activeIndex === index ? 'active' : ''}`} key={index}>
                      <h2 className="accordion-header" onClick={() => toggleAccordion(index)}>
                        <button className="accordion-button" type="button">
                          {item.question}
                          <span className="icon">
                            {activeIndex === index ? <FiChevronDown /> : <FiChevronRight />}
                          </span>
                        </button>
                      </h2>
                      <div className={`accordion-collapse ${activeIndex === index ? 'show' : ''}`}>
                        <div className="accordion-body">
                          <p>{item.answer}</p>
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

export default Faq;
