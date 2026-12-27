import React from 'react';
import '../intro.css';
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import member1 from '../../assets/finalpic.jpeg';

const ProfileCard = () => {
  return (
    <div className="profile-card">
      {/* Image */}
      <div className="profile-image">
        <img src={member1} className="team-img" alt="Anup Sharma" />
        <h2 className="profile-name">Anup Sharma <br/>(Founder & CEO) </h2>
      </div>

      {/* Content */}
      <div className="profile-content">
        {/* <p className="title">Founder & CEO</p> */}

        {/* Icons */}
        <div className="social-links">
        <a href="https://wa.me/917549091730" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
  <FaWhatsapp />
</a>

<a href="https://www.linkedin.com/in/anup-sharma-86399b173?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" aria-label="Linkdin">
  <FaLinkedin />
</a>
        </div>

        {/* Description */}
        <div className="profile-description">
        <p>
    Anup Sharma is the founder and Chief Executive Officer of Fourth Wall Architect, 
    a forward-thinking technology company dedicated to transforming how creative and architectural teams collaborate, 
    communicate, and deliver high-quality work. Through its innovative digital platform, Fourth Wall Architect enables architects, 
    designers, and project stakeholders to manage complex workflows with ease, ensuring transparency, accountability, and alignment at every 
    stage of the design process. The company has quickly gained recognition for its commitment to streamlining project oversight and bridging
     the gap between clients and creators, making it a trusted partner for design professionals seeking efficiency and excellence.
  </p>
  <p>
    Since founding the company, Anup has led Fourth Wall Architect through significant milestones, 
    including the development and launch of its flagship collaboration and project management platform.
     His strategic vision has driven the company’s expansion into diverse markets, serving clients across residential, commercial, and institutional design sectors. Under his leadership, the company has introduced a range of user-centric features—such as real-time project updates, client access portals, and milestone tracking tools—that empower both internal teams and clients to stay engaged, informed, and confident in project progress. His focus on innovation and customer satisfaction has positioned Fourth Wall Architect as a pioneer in digital transformation within the design and architecture industries.
  </p>
  <p>
    Anup Sharma brings more than a decade of experience at the intersection of technology, design, and business strategy.
     Before founding Fourth Wall Architect, he held key positions in leading software and consulting firms where 
     he was instrumental in delivering scalable digital solutions and improving team productivity. His deep understanding of 
     both the technical and creative aspects of the industry allows him to bridge gaps between stakeholders and deliver platforms that not 
     only solve real-world problems but also enhance the way teams work together. Anup continues to be driven by a mission to simplify
      complex workflows and build tools that empower professionals to do their best work.
  </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
