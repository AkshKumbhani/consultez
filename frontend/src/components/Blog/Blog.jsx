import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import './Blog.css';

const blogPosts = [
  {
    id: 1,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-image1.jpg',
    author: 'Devoid .H',
    comments: '03',
    title: 'Complete Guide Business Insurance Perfect',
  },
  {
    id: 2,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-image2.jpg',
    author: 'Robert .Q',
    comments: '03',
    title: 'How Scale Your Business Without Losing Quality',
  },
  {
    id: 3,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-image3.jpg',
    author: 'Beckhum .H',
    comments: '03',
    title: 'The Entrepreneur Guide To Work-Life Balance',
  },
  {
    id: 4,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-image1.jpg',
    author: 'Devoid .H',
    comments: '03',
    title: 'Complete Guide Business Insurance Perfect',
  },
  {
    id: 5,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-image2.jpg',
    author: 'Robert .Q',
    comments: '03',
    title: 'How Scale Your Business Without Losing Quality',
  },
  {
    id: 6,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-image3.jpg',
    author: 'Beckhum .H',
    comments: '03',
    title: 'The Entrepreneur Guide To Work-Life Balance',
  },
  {
    id: 7,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-image1.jpg',
    author: 'Devoid .H',
    comments: '03',
    title: 'Complete Guide Business Insurance Perfect',
  }
];

const Blog = () => {
  return (
    <section className="blog-section pb-120">
      <div className="container">
        <div className="sec-title mb-120">
          <span className="badge-title">NEW & BLOGS</span>
          <div className="flex-content">
            <h2 className="blog-title">Our News & Blogs</h2>
            <Link to="/news-grid" className="btn-all">All News & Blogs</Link>
          </div>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          loop={true}
          spaceBetween={30}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="blog-slider"
        >
          {blogPosts.map((post) => (
            <SwiperSlide key={post.id}>
              <div className="blog-card">
                <div className="inner-box">
                  <div className="image-box">
                    <img src={post.image} alt={post.title} />
                  </div>
                  <div className="content-box">
                    <ul className="post-info">
                      <li>
                        <i className="fa-regular fa-user"></i> {post.author}
                      </li>
                      <li>
                        <i className="fa-regular fa-comment"></i> Comments ({post.comments})
                      </li>
                    </ul>
                    <h4 className="post-title">
                      <a href="#0">{post.title}</a>
                    </h4>
                    <div className="read-more">
                      <a href="#0">Read More <i className="fa-solid fa-arrow-right"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Blog;
