import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import './Service.css';

const Service = () => {
  return (
    <section className="service-section">
      <div className="sec-shape">
        <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/shape/service-shape.png" alt="Shape" />
      </div>
      <div className="sec-line">
        <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/shape/service-line.png" alt="Line" />
      </div>

      <div className="auto-container">
        <div className="sec-title mb-50">
          <h6 className="sub-title">Service area</h6>
          <div className="flex-content">
            <h2 className="title">
              Empowering Your Brand <br />
              Innovative Solutions
            </h2>
            <Link className="btn-one" to="/services">
              All Services
            </Link>
            <figure className="arry">
              <img className="animation__arryLeftRight" src="https://html.kodesolution.com/2025/consultez-html-v2/images/shape/service-arry.png" alt="Image" />
            </figure>
          </div>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          speed={1000}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          slidesPerView={2}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 2 },
          }}
          className="service-slider"
        >
          {/* Slide 1 */}
          <SwiperSlide key="service-1">
            <div className="service-block">
              <a className="arry-btn" href="/services">
                <i className="fa-solid fa-arrow-right" style={{ transform: 'rotate(-45deg)', display: 'inline-block' }}></i>
              </a>
              <div className="content-box">
                <div className="icon">
                  <svg width="84" height="85" viewBox="0 0 84 85" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.24999 42.9551C5.32958 42.955 5.40908 42.9497 5.48799 42.9394C18.3434 41.195 30.8814 37.6123 42.7175 32.3011C54.6704 26.9232 65.7759 19.8324 75.684 11.2521L73.5525 19.7816C73.4402 20.2315 73.5112 20.7077 73.7497 21.1053C73.9883 21.503 74.3749 21.7898 74.8247 21.9026C74.9639 21.937 75.1067 21.9546 75.25 21.9551C75.6401 21.9546 76.0188 21.8238 76.326 21.5835C76.6332 21.3431 76.8513 21.0071 76.9457 20.6286L80.4457 6.62858C80.51 6.3708 80.5148 6.10177 80.4597 5.84188C80.4045 5.58199 80.2909 5.33807 80.1275 5.12861C79.9641 4.91914 79.7551 4.74963 79.5164 4.63294C79.2778 4.51624 79.0157 4.45542 78.75 4.45508H64.75C64.2859 4.45508 63.8407 4.63945 63.5126 4.96764C63.1844 5.29583 63 5.74095 63 6.20508C63 6.66921 63.1844 7.11433 63.5126 7.44252C63.8407 7.77071 64.2859 7.95508 64.75 7.95508H74.1457C64.3053 16.6028 53.2288 23.7328 41.2825 29.1091C29.7518 34.2829 17.5373 37.7725 5.01374 39.4709C4.57375 39.5303 4.1728 39.7547 3.89211 40.0987C3.61142 40.4427 3.47196 40.8805 3.502 41.3235C3.53203 41.7665 3.72931 42.1814 4.05387 42.4844C4.37843 42.7873 4.80601 42.9556 5.24999 42.9551Z" fill="#C6D936" />
                    <path d="M78.75 77.9551H77V30.7051C77 30.2409 76.8157 29.7958 76.4875 29.4676C76.1593 29.1395 75.7142 28.9551 75.25 28.9551H57.75C57.2859 28.9551 56.8408 29.1395 56.5126 29.4676C56.1844 29.7958 56 30.2409 56 30.7051V77.9551H52.5V41.2051C52.5 40.7409 52.3157 40.2958 51.9875 39.9676C51.6593 39.6395 51.2142 39.4551 50.75 39.4551H33.25C32.7859 39.4551 32.3408 39.6395 32.0126 39.9676C31.6844 40.2958 31.5 40.7409 31.5 41.2051V77.9551H28V51.7051C28 51.2409 27.8156 50.7958 27.4875 50.4676C27.1593 50.1395 26.7141 49.9551 26.25 49.9551H8.75C8.28587 49.9551 7.84075 50.1395 7.51257 50.4676C7.18438 50.7958 7 51.7051V77.9551H5.25C4.78587 77.9551 4.34075 78.1395 4.01256 78.4676C3.68437 78.7958 3.5 79.2409 3.5 79.7051C3.5 80.1692 3.68437 80.6143 4.01256 80.9425C4.34075 81.2707 4.78587 81.4551 5.25 81.4551H78.75C79.2142 81.4551 79.6593 81.2707 79.9875 80.9425C80.3157 80.6143 80.5 80.1692 80.5 79.7051C80.5 79.2409 80.3157 78.7958 79.9875 78.4676C79.6593 78.1395 79.2142 77.9551 78.75 77.9551ZM59.5 32.4551H73.5V77.9551H59.5V32.4551ZM35 42.9551H49V77.9551H35V42.9551ZM10.5 53.4551H24.5V77.9551H10.5V53.4551Z" fill="#C6D936" />
                  </svg>
                </div>
                <figure className="shape">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/shape/service-item-shape.png" alt="Shape" />
                </figure>
                <div className="content">
                  <span className="number">01</span>
                  <h4 className="title">
                    <a href="/services">Market Research</a>
                  </h4>
                  <p className="text">Sed ut perspiciatis unde is voluptatem accusant</p>
                </div>
              </div>
              <div className="image-box">
                <figure className="image">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/service/service-image1.jpg" alt="Market Research" />
                </figure>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide key="service-2">
            <div className="service-block">
              <a className="arry-btn" href="/services">
                <i className="fa-solid fa-arrow-right" style={{ transform: 'rotate(-45deg)', display: 'inline-block' }}></i>
              </a>
              <div className="content-box">
                <div className="icon">
                  <svg width="92" height="93" viewBox="0 0 92 93" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24.6109 58.8567C25.47 58.3611 25.7641 57.2613 25.2686 56.4021C24.7723 55.5437 23.6732 55.2489 22.814 55.7444C21.9549 56.2407 21.6601 57.3406 22.1563 58.199C22.6519 59.0581 23.7518 59.3529 24.6109 58.8567Z" fill="#C6D936" />
                    <path d="M17.2472 71.2591L26.2961 86.9333C28.2488 90.3193 32.6413 91.5729 36.1151 89.5647C39.5523 87.5783 40.7336 83.1865 38.7451 79.7465L33.3545 70.4083L38.0228 67.713C38.882 67.2161 39.1768 66.1176 38.6805 65.2585L36.3439 61.2113C36.6225 61.1573 38.4545 60.7979 70.7611 54.4604C74.7549 54.2435 77.1477 49.8756 75.1304 46.3836L69.1586 36.0403L72.9749 30.2601C73.3497 29.6916 73.3721 28.9609 73.0317 28.3713L69.438 22.1468C69.438 22.1468 69.438 22.1468 69.438 22.1468L69.438 22.1468C69.0975 21.5572 68.4511 21.2119 67.7738 21.2519L60.8607 21.6667L54.2312 10.1836C53.271 8.52008 51.5506 7.51285 49.6302 7.48898C49.6071 7.48828 49.5846 7.48828 49.5614 7.48828C47.7056 7.48828 46.021 8.41199 45.0229 9.97372L21.5498 39.8762L6.28974 48.6865C0.287752 52.1504 -1.79129 59.8503 1.68595 65.8684C4.86276 71.3714 11.5603 73.536 17.2472 71.2591ZM35.6336 81.5441C36.626 83.2609 36.0386 85.4579 34.3168 86.4525C32.5894 87.4513 30.3896 86.8378 29.4084 85.1371L20.424 69.5738L26.6485 65.98C37.0465 83.9923 35.4665 81.2556 35.6336 81.5441ZM31.5576 67.2954L29.7607 64.1832L32.873 62.3863L34.6698 65.4985L31.5576 67.2954ZM66.8809 24.9053L69.3643 29.2066L67.1498 32.5603L62.8695 25.1461L66.8809 24.9053ZM48.0285 11.944C48.5107 11.155 49.2758 11.0736 49.586 11.082C49.8927 11.0855 50.6571 11.181 51.1183 11.9798L72.0182 48.1805C72.699 49.359 71.8715 50.8407 70.5063 50.8744C70.2613 50.88 70.1483 50.9242 69.5208 51.0414L47.4129 12.7491C47.8769 12.1524 47.9365 12.0949 48.0285 11.944ZM45.0215 15.7953L65.793 51.7728L34.4445 57.9215L24.9127 41.412L45.0215 15.7953ZM4.79819 64.0716C4.00925 62.7064 3.59232 61.1566 3.59232 59.5885C3.59232 56.3836 5.31479 53.3991 8.08661 51.7988L22.0917 43.7128L31.0761 59.274L17.071 67.3607C12.7802 69.837 7.27521 68.3616 4.79819 64.0716Z" fill="#C6D936" />
                    <path d="M19.044 59.9963C18.5478 59.1372 17.4486 58.8424 16.5895 59.3387L13.4772 61.1355C12.6195 61.6311 11.5182 61.3356 11.0227 60.4778C10.5264 59.6187 9.42725 59.3239 8.56812 59.8202C7.70899 60.3164 7.41418 61.4156 7.91043 62.2747C9.38935 64.8367 12.6883 65.74 15.2741 64.2478L18.3864 62.4509C19.2455 61.9546 19.5403 60.8562 19.044 59.9963Z" fill="#C6D936" />
                    <path d="M89.3292 11.3308L79.3165 16.9026C78.4497 17.3855 78.1373 18.4797 78.6202 19.3466C79.1018 20.2127 80.1953 20.5265 81.0643 20.0429L91.0762 14.4712C91.9438 13.9883 92.2554 12.894 91.7725 12.0271C91.2903 11.1596 90.196 10.8479 89.3292 11.3308Z" fill="#C6D936" />
                    <path d="M88.2792 29.9413L81.3366 28.0812C80.3778 27.8243 79.3924 28.3929 79.1355 29.3517C78.8786 30.3105 79.4478 31.2953 80.4066 31.5522L87.3498 33.4122C88.3143 33.6712 89.2948 33.0935 89.5503 32.1418C89.8072 31.183 89.238 30.1975 88.2792 29.9413Z" fill="#C6D936" />
                    <path d="M70.8327 4.80287L68.9705 11.7461C68.7136 12.7049 69.2822 13.6897 70.241 13.9473C71.1991 14.2035 72.1846 13.6363 72.4421 12.6768L74.3036 5.73359C74.5605 4.77479 73.992 3.78931 73.0332 3.53242C72.0751 3.27552 71.0896 3.84406 70.8327 4.80287Z" fill="#C6D936" />
                  </svg>
                </div>
                <figure className="shape">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/shape/service-item-shape.png" alt="Shape" />
                </figure>
                <div className="content">
                  <span className="number">02</span>
                  <h4 className="title">
                    <a href="/services">Financial Consulting</a>
                  </h4>
                  <p className="text">Sed ut perspiciatis unde is voluptatem accusant</p>
                </div>
              </div>
              <div className="image-box">
                <figure className="image">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/service/service-image2.jpg" alt="Financial Consulting" />
                </figure>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide key="service-3">
            <div className="service-block">
              <a className="arry-btn" href="/services">
                <i className="fa-solid fa-arrow-right" style={{ transform: 'rotate(-45deg)', display: 'inline-block' }}></i>
              </a>
              <div className="content-box">
                <div className="icon">
                  <svg width="84" height="85" viewBox="0 0 84 85" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M57.75 60.7051C66.5866 60.7051 73.75 53.5416 73.75 44.7051C73.75 35.8685 66.5866 28.7051 57.75 28.7051C48.9134 28.7051 41.75 35.8685 41.75 44.7051C41.75 53.5416 48.9134 60.7051 57.75 60.7051Z" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" />
                    <path d="M57.75 21.7051V11.2051" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M57.75 78.2051V67.7051" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M26.25 44.7051H15.75" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M26.25 60.7051H19.25" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M26.25 28.7051H19.25" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M35 18.7051L29.75 13.4551" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M35 70.7051L29.75 75.9551" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                  </svg>
                </div>
                <figure className="shape">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/shape/service-item-shape.png" alt="Shape" />
                </figure>
                <div className="content">
                  <span className="number">03</span>
                  <h4 className="title">
                    <a href="/services">Branding Consulting</a>
                  </h4>
                  <p className="text">Sed ut perspiciatis unde is voluptatem accusant</p>
                </div>
              </div>
              <div className="image-box">
                <figure className="image">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/service/service-image3.jpg" alt="Branding Consulting" />
                </figure>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 4 (Duplicate of Slide 1 for perfect Swiper Loop support) */}
          <SwiperSlide key="service-4">
            <div className="service-block">
              <a className="arry-btn" href="/services">
                <i className="fa-solid fa-arrow-right" style={{ transform: 'rotate(-45deg)', display: 'inline-block' }}></i>
              </a>
              <div className="content-box">
                <div className="icon">
                  <svg width="84" height="85" viewBox="0 0 84 85" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.24999 42.9551C5.32958 42.955 5.40908 42.9497 5.48799 42.9394C18.3434 41.195 30.8814 37.6123 42.7175 32.3011C54.6704 26.9232 65.7759 19.8324 75.684 11.2521L73.5525 19.7816C73.4402 20.2315 73.5112 20.7077 73.7497 21.1053C73.9883 21.503 74.3749 21.7898 74.8247 21.9026C74.9639 21.937 75.1067 21.9546 75.25 21.9551C75.6401 21.9546 76.0188 21.8238 76.326 21.5835C76.6332 21.3431 76.8513 21.0071 76.9457 20.6286L80.4457 6.62858C80.51 6.3708 80.5148 6.10177 80.4597 5.84188C80.4045 5.58199 80.2909 5.33807 80.1275 5.12861C79.9641 4.91914 79.7551 4.74963 79.5164 4.63294C79.2778 4.51624 79.0157 4.45542 78.75 4.45508H64.75C64.2859 4.45508 63.8407 4.63945 63.5126 4.96764C63.1844 5.29583 63 5.74095 63 6.20508C63 6.66921 63.1844 7.11433 63.5126 7.44252C63.8407 7.77071 64.2859 7.95508 64.75 7.95508H74.1457C64.3053 16.6028 53.2288 23.7328 41.2825 29.1091C29.7518 34.2829 17.5373 37.7725 5.01374 39.4709C4.57375 39.5303 4.1728 39.7547 3.89211 40.0987C3.61142 40.4427 3.47196 40.8805 3.502 41.3235C3.53203 41.7665 3.72931 42.1814 4.05387 42.4844C4.37843 42.7873 4.80601 42.9556 5.24999 42.9551Z" fill="#C6D936" />
                    <path d="M78.75 77.9551H77V30.7051C77 30.2409 76.8157 29.7958 76.4875 29.4676C76.1593 29.1395 75.7142 28.9551 75.25 28.9551H57.75C57.2859 28.9551 56.8408 29.1395 56.5126 29.4676C56.1844 29.7958 56 30.2409 56 30.7051V77.9551H52.5V41.2051C52.5 40.7409 52.3157 40.2958 51.9875 39.9676C51.6593 39.6395 51.2142 39.4551 50.75 39.4551H33.25C32.7859 39.4551 32.3408 39.6395 32.0126 39.9676C31.6844 40.2958 31.5 40.7409 31.5 41.2051V77.9551H28V51.7051C28 51.2409 27.8156 50.7958 27.4875 50.4676C27.1593 50.1395 26.7141 49.9551 26.25 49.9551H8.75C8.28587 49.9551 7.84075 50.1395 7.51257 50.4676C7.18438 50.7958 7 51.7051V77.9551H5.25C4.78587 77.9551 4.34075 78.1395 4.01256 78.4676C3.68437 78.7958 3.5 79.2409 3.5 79.7051C3.5 80.1692 3.68437 80.6143 4.01256 80.9425C4.34075 81.2707 4.78587 81.4551 5.25 81.4551H78.75C79.2142 81.4551 79.6593 81.2707 79.9875 80.9425C80.3157 80.6143 80.5 80.1692 80.5 79.7051C80.5 79.2409 80.3157 78.7958 79.9875 78.4676C79.6593 78.1395 79.2142 77.9551 78.75 77.9551ZM59.5 32.4551H73.5V77.9551H59.5V32.4551ZM35 42.9551H49V77.9551H35V42.9551ZM10.5 53.4551H24.5V77.9551H10.5V53.4551Z" fill="#C6D936" />
                  </svg>
                </div>
                <figure className="shape">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/shape/service-item-shape.png" alt="Shape" />
                </figure>
                <div className="content">
                  <span className="number">01</span>
                  <h4 className="title">
                    <a href="/services">Market Research</a>
                  </h4>
                  <p className="text">Sed ut perspiciatis unde is voluptatem accusant</p>
                </div>
              </div>
              <div className="image-box">
                <figure className="image">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/service/service-image1.jpg" alt="Market Research" />
                </figure>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 5 (Duplicate of Slide 2 for perfect Swiper Loop support) */}
          <SwiperSlide key="service-5">
            <div className="service-block">
              <a className="arry-btn" href="/services">
                <i className="fa-solid fa-arrow-right" style={{ transform: 'rotate(-45deg)', display: 'inline-block' }}></i>
              </a>
              <div className="content-box">
                <div className="icon">
                  <svg width="92" height="93" viewBox="0 0 92 93" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24.6109 58.8567C25.47 58.3611 25.7641 57.2613 25.2686 56.4021C24.7723 55.5437 23.6732 55.2489 22.814 55.7444C21.9549 56.2407 21.6601 57.3406 22.1563 58.199C22.6519 59.0581 23.7518 59.3529 24.6109 58.8567Z" fill="#C6D936" />
                    <path d="M17.2472 71.2591L26.2961 86.9333C28.2488 90.3193 32.6413 91.5729 36.1151 89.5647C39.5523 87.5783 40.7336 83.1865 38.7451 79.7465L33.3545 70.4083L38.0228 67.713C38.882 67.2161 39.1768 66.1176 38.6805 65.2585L36.3439 61.2113C36.6225 61.1573 38.4545 60.7979 70.7611 54.4604C74.7549 54.2435 77.1477 49.8756 75.1304 46.3836L69.1586 36.0403L72.9749 30.2601C73.3497 29.6916 73.3721 28.9609 73.0317 28.3713L69.438 22.1468C69.438 22.1468 69.438 22.1468 69.438 22.1468L69.438 22.1468C69.0975 21.5572 68.4511 21.2119 67.7738 21.2519L60.8607 21.6667L54.2312 10.1836C53.271 8.52008 51.5506 7.51285 49.6302 7.48898C49.6071 7.48828 49.5846 7.48828 49.5614 7.48828C47.7056 7.48828 46.021 8.41199 45.0229 9.97372L21.5498 39.8762L6.28974 48.6865C0.287752 52.1504 -1.79129 59.8503 1.68595 65.8684C4.86276 71.3714 11.5603 73.536 17.2472 71.2591ZM35.6336 81.5441C36.626 83.2609 36.0386 85.4579 34.3168 86.4525C32.5894 87.4513 30.3896 86.8378 29.4084 85.1371L20.424 69.5738L26.6485 65.98C37.0465 83.9923 35.4665 81.2556 35.6336 81.5441ZM31.5576 67.2954L29.7607 64.1832L32.873 62.3863L34.6698 65.4985L31.5576 67.2954ZM66.8809 24.9053L69.3643 29.2066L67.1498 32.5603L62.8695 25.1461L66.8809 24.9053ZM48.0285 11.944C48.5107 11.155 49.2758 11.0736 49.586 11.082C49.8927 11.0855 50.6571 11.181 51.1183 11.9798L72.0182 48.1805C72.699 49.359 71.8715 50.8407 70.5063 50.8744C70.2613 50.88 70.1483 50.9242 69.5208 51.0414L47.4129 12.7491C47.8769 12.1524 47.9365 12.0949 48.0285 11.944ZM45.0215 15.7953L65.793 51.7728L34.4445 57.9215L24.9127 41.412L45.0215 15.7953ZM4.79819 64.0716C4.00925 62.7064 3.59232 61.1566 3.59232 59.5885C3.59232 56.3836 5.31479 53.3991 8.08661 51.7988L22.0917 43.7128L31.0761 59.274L17.071 67.3607C12.7802 69.837 7.27521 68.3616 4.79819 64.0716Z" fill="#C6D936" />
                    <path d="M19.044 59.9963C18.5478 59.1372 17.4486 58.8424 16.5895 59.3387L13.4772 61.1355C12.6195 61.6311 11.5182 61.3356 11.0227 60.4778C10.5264 59.6187 9.42725 59.3239 8.56812 59.8202C7.70899 60.3164 7.41418 61.4156 7.91043 62.2747C9.38935 64.8367 12.6883 65.74 15.2741 64.2478L18.3864 62.4509C19.2455 61.9546 19.5403 60.8562 19.044 59.9963Z" fill="#C6D936" />
                    <path d="M89.3292 11.3308L79.3165 16.9026C78.4497 17.3855 78.1373 18.4797 78.6202 19.3466C79.1018 20.2127 80.1953 20.5265 81.0643 20.0429L91.0762 14.4712C91.9438 13.9883 92.2554 12.894 91.7725 12.0271C91.2903 11.1596 90.196 10.8479 89.3292 11.3308Z" fill="#C6D936" />
                    <path d="M88.2792 29.9413L81.3366 28.0812C80.3778 27.8243 79.3924 28.3929 79.1355 29.3517C78.8786 30.3105 79.4478 31.2953 80.4066 31.5522L87.3498 33.4122C88.3143 33.6712 89.2948 33.0935 89.5503 32.1418C89.8072 31.183 89.238 30.1975 88.2792 29.9413Z" fill="#C6D936" />
                    <path d="M70.8327 4.80287L68.9705 11.7461C68.7136 12.7049 69.2822 13.6897 70.241 13.9473C71.1991 14.2035 72.1846 13.6363 72.4421 12.6768L74.3036 5.73359C74.5605 4.77479 73.992 3.78931 73.0332 3.53242C72.0751 3.27552 71.0896 3.84406 70.8327 4.80287Z" fill="#C6D936" />
                  </svg>
                </div>
                <figure className="shape">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/shape/service-item-shape.png" alt="Shape" />
                </figure>
                <div className="content">
                  <span className="number">02</span>
                  <h4 className="title">
                    <a href="/services">Financial Consulting</a>
                  </h4>
                  <p className="text">Sed ut perspiciatis unde is voluptatem accusant</p>
                </div>
              </div>
              <div className="image-box">
                <figure className="image">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/service/service-image2.jpg" alt="Financial Consulting" />
                </figure>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 6 (Duplicate of Slide 3 for perfect Swiper Loop support) */}
          <SwiperSlide key="service-6">
            <div className="service-block">
              <a className="arry-btn" href="/services">
                <i className="fa-solid fa-arrow-right" style={{ transform: 'rotate(-45deg)', display: 'inline-block' }}></i>
              </a>
              <div className="content-box">
                <div className="icon">
                  <svg width="84" height="85" viewBox="0 0 84 85" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M57.75 60.7051C66.5866 60.7051 73.75 53.5416 73.75 44.7051C73.75 35.8685 66.5866 28.7051 57.75 28.7051C48.9134 28.7051 41.75 35.8685 41.75 44.7051C41.75 53.5416 48.9134 60.7051 57.75 60.7051Z" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" />
                    <path d="M57.75 21.7051V11.2051" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M57.75 78.2051V67.7051" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M26.25 44.7051H15.75" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M26.25 60.7051H19.25" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M26.25 28.7051H19.25" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M35 18.7051L29.75 13.4551" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M35 70.7051L29.75 75.9551" stroke="#C6D936" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
                  </svg>
                </div>
                <figure className="shape">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/shape/service-item-shape.png" alt="Shape" />
                </figure>
                <div className="content">
                  <span className="number">03</span>
                  <h4 className="title">
                    <a href="/services">Branding Consulting</a>
                  </h4>
                  <p className="text">Sed ut perspiciatis unde is voluptatem accusant</p>
                </div>
              </div>
              <div className="image-box">
                <figure className="image">
                  <img src="https://html.kodesolution.com/2025/consultez-html-v2/images/service/service-image3.jpg" alt="Branding Consulting" />
                </figure>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default Service;