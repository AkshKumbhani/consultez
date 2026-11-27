import { useState } from 'react';
import './Team.css';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaBehance, FaPlus, FaTimes } from 'react-icons/fa';

const teamMembers = [
  {
    name: 'Guy Hawkins',
    role: 'Admin',
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/team/team-image1.jpg',
  },
  {
    name: 'Jacob Jones',
    role: 'Manager',
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/team/team-image2.jpg',
  },
  {
    name: 'Kristin Watson',
    role: 'Consultant',
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/team/team-image3.jpg',
  },
  {
    name: 'Bessie Cooper',
    role: 'Founder',
    image: 'https://html.kodesolution.com/2025/consultez-html-v2/images/team/team-image4.jpg',
  },
];

const Team = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="team-section pt-120 pb-120">
      <div className="team-shape">
        <img className="sway-animation" src="https://html.kodesolution.com/2025/consultez-html-v2/images/shape/team-shape.png" alt="Shape" />
      </div>
      <div className="container">
        <div className="team-header mb-50">
          <h6 className="team-sub-title">Top Consultant</h6>
          <h2 className="team-main-title">Enhance Your Experience With <br/> Expert Consulting</h2>
        </div>

        <div className="team-row">
          {teamMembers.map((member, index) => (
            <div 
              className={`team-col ${hoveredIndex === index ? 'hovered' : ''}`} 
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="team-block">
                <div className="inner-box">
                  <figure className="image">
                    <img src={member.image} alt={member.name} />
                  </figure>
                  <div className="content-box">
                    <div className={`team-socials ${hoveredIndex === index ? 'active' : ''}`}>
                      <div className="team-toggle-icon">
                        {hoveredIndex === index ? <FaTimes /> : <FaPlus />}
                      </div>
                      <ul className="team-social-links">
                        <li><a href="#0"><FaFacebookF /></a></li>
                        <li><a href="#0"><FaInstagram /></a></li>
                        <li><a href="#0"><FaLinkedinIn /></a></li>
                        <li><a href="#0"><FaBehance /></a></li>
                      </ul>
                    </div>
                    <h4 className="name"><a href="#0">{member.name}</a></h4>
                    <p className="role">{member.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
