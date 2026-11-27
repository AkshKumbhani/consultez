import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import './CaseStudy.css';
import { FiArrowUpRight } from 'react-icons/fi';

const CaseStudy = () => {
  const caseData = [
    {
      id: 1,
      image: "https://html.kodesolution.com/2025/consultez-html-v2/images/case/case-image3.jpg",
      subTitle: "Business Consultation",
      title: "Business Strategy to Cut Costs by 30%"
    },
    {
      id: 2,
      image: "https://html.kodesolution.com/2025/consultez-html-v2/images/case/case-image4.jpg",
      subTitle: "Digital Agency",
      title: "Transforming Legacy Systems"
    },
    {
      id: 3,
      image: "https://html.kodesolution.com/2025/consultez-html-v2/images/case/case-image1.jpg",
      subTitle: "Cyber Security",
      title: "Revolutionizing Brand Strategy"
    },
    {
      id: 4,
      image: "https://html.kodesolution.com/2025/consultez-html-v2/images/case/case-image2.jpg",
      subTitle: "IT Solution",
      title: "Technology and artificial Maintenance"
    }
  ];

  return (
    <section className="case-study-section pt-120 pb-120">
      <div className="container">
        <div className="case-study-header">
          <h6 className="sub-title">CASE STUDY</h6>
          <h2 className="section-title">Showcasing Project & Solutions <br /> For Clients Case Study.</h2>
        </div>
        <div className="case-study-slider">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1200: {
                slidesPerView: 3,
              },
            }}
          >
            {caseData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="case-block">
                  <div className="inner-box">
                    <figure className="image">
                      <img src={item.image} alt={item.title} />
                      <div className="overlay"></div>
                    </figure>
                    <div className="content-box">
                      <span className="card-sub-title">{item.subTitle}</span>
                      <h4 className="card-title"><a href="#">{item.title}</a></h4>
                    </div>
                    <a className="arry-btn" href="#"><FiArrowUpRight /></a>
                    <div className="hover-content">
                      <span className="card-sub-title">{item.subTitle}</span>
                      <h4 className="card-title"><a href="#">{item.title}</a></h4>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
