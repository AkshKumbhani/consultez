import React from 'react';
import { Link } from 'react-router-dom';
import './NewsGrid.css';

const newsPosts = [
  {
    id: 1,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-two-image1.jpg',
    author: 'By admin',
    date: '15 December,2025',
    comments: '05',
    title: 'We focus on the solutions not on the problems',
  },
  {
    id: 2,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-two-image2.jpg',
    author: 'By admin',
    date: '20 December,2025',
    comments: '05',
    title: 'How to Create Viral Content That Drives Sales',
  },
  {
    id: 3,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-two-image3.jpg',
    author: 'By admin',
    date: '31 December,2025',
    comments: '05',
    title: 'How AI is Changing the Future of Online Shopping',
  },
  {
    id: 4,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-two-image3.jpg',
    author: 'By admin',
    date: '31 December,2025',
    comments: '05',
    title: 'How AI is Changing the Future of Online Shopping',
  },
  {
    id: 5,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-two-image1.jpg',
    author: 'By admin',
    date: '15 December,2025',
    comments: '05',
    title: 'We focus on the solutions not on the problems',
  },
  {
    id: 6,
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/blog/blog-two-image2.jpg',
    author: 'By admin',
    date: '20 December,2025',
    comments: '05',
    title: 'How to Create Viral Content That Drives Sales',
  }
];

const NewsGrid = () => {
  return (
    <div className="news-grid-page-wrapper">
      {/* Page Title Section */}
      <section className="page-title" style={{ backgroundImage: 'url(https://html.kodesolution.com/2025/consultez-html-v2/images/background/page-title-bg.jpg)' }}>
        <div className="auto-container">
          <div className="title-outer">
            <ul className="page-breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li>News</li>
            </ul>
            <h1 className="title">News Grid</h1>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="news-grid-section">
        <div className="auto-container">
          <div className="row">
            {newsPosts.map((post) => (
              <div className="col-lg-4 col-md-6 col-sm-12" key={post.id}>
                <div className="blog-card grid-card">
                  <div className="inner-box">
                    <div className="image-box">
                      <img src={post.image} alt={post.title} />
                      <span className="post-date">{post.date}</span>
                    </div>
                    <div className="content-box">
                      <ul className="post-info">
                        <li>
                          <i className="fa-regular fa-user"></i> {post.author}
                        </li>
                        <li>
                          <i className="fa-regular fa-comment"></i> {post.comments}
                        </li>
                      </ul>
                      <h4 className="post-title">
                        <Link to="/contact">{post.title}</Link>
                      </h4>
                      <div className="read-more">
                        <Link to="/contact">
                          Read More <i className="fa-solid fa-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsGrid;
