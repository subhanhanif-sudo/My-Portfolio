import React from "react";
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGitAlt, FaPython } from "react-icons/fa";

import { MdGroup, MdChat, MdPsychology } from "react-icons/md";

function Skills() {
  return (
    <section className="skills">
      <div className="skills-container">
        <h1>My Skills</h1>

        {/* Technical Skills */}
        <div className="skills-section">
          <h2>💻 Technical Skills</h2>
          <div className="skills-grid">
            <div className="skill-card"><FaHtml5 className="icon html" /><p>HTML</p></div>
            <div className="skill-card"><FaCss3Alt className="icon css" /><p>CSS</p></div>
            <div className="skill-card"><FaReact className="icon react" /><p>React.js</p></div>
            <div className="skill-card"><FaNodeJs className="icon node" /><p>Node.js</p></div>
            <div className="skill-card"><FaGitAlt className="icon git" /><p>Git</p></div>
            
            <div className="skill-card"><FaPython className="icon python" /><p>Python</p></div>
            
          </div>
        </div>

        {/* Soft Skills */}
        <div className="skills-section soft">
          <h2>🌟 Soft Skills</h2>
          <div className="skills-grid">
            <div className="skill-card"><MdGroup className="icon" /><p>Teamwork</p></div>
            <div className="skill-card"><MdPsychology className="icon" /><p>Problem Solving</p></div>
            <div className="skill-card"><MdChat className="icon" /><p>Communication</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
