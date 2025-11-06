import React from "react";

function Experience() {
  return (
    <section className="experience-section">
      <h2 className="experience-title">My Experience</h2>
      <p className="experience-intro">
        Over time, I’ve gained valuable experience by working on several real-world projects, 
        focusing on <span>frontend development</span>, <span>UI/UX enhancement</span>, and 
        responsive web design.
      </p>

      <div className="experience-details">
        <div className="exp-item">
          <h3>💻 Frontend Developer (Freelance)</h3>
          <p>Designed and developed interactive websites using React, JavaScript, and modern CSS frameworks.</p>
        </div>

        <div className="exp-item">
          <h3>🎨 UI/UX Designer</h3>
          <p>Improved user interfaces with creative layouts and seamless user experience for portfolio and small business sites.</p>
        </div>

        <div className="exp-item">
          <h3>🤝 Team Projects</h3>
          <p>Collaborated with developers and designers on GitHub to build responsive and dynamic web applications.</p>
        </div>
      </div>
    </section>
  );
}

export default Experience;
