import React from "react";

function About() {
  return (
    <section className="about">
      <div className="about-container">
        <h1>About Me</h1>
        <p className="intro">
          Hello! I’m <span className="highlight">Muhammad Subhan Hanif</span>, an
          18-year-old <b>Frontend Developer</b> and <b>MERN Stack enthusiast</b> from Lahore.
          I love transforming ideas into fully functional, beautiful websites and
          web apps.
        </p>

        <p>
          Currently, I’m pursuing my <b>BS in Computer Science</b> from
          <b> Punjab University</b>. I enjoy solving problems, building responsive
          interfaces, and learning new technologies that improve my workflow.
        </p>

        <p>
          I have experience working with <b>HTML, CSS, JavaScript, React, Node.js, Git,</b> 
          and even some <b>Python and C Language</b>. Besides coding, I’m also skilled in 
          <b>MS Word</b> and <b>MS Excel</b>.
        </p>

        <div className="traits">
          <h3>Core Strengths 💪</h3>
          <ul>
            <li>Teamwork & Collaboration</li>
            <li>Problem Solving</li>
            <li>Strong Communication</li>
            <li>Quick Learner</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
