import React from "react";

function Education() {
  return (
    <section className="education">
      <div className="edu-container">
        <h1>Education</h1>

        <div className="edu-cards">
          <div className="edu-card">
            <h2>Matriculation</h2>
            <p><b>Wissen Grammar School</b> (2022 - 2023)</p>
            <p>Completed with strong foundation in Computer Science and Mathematics.</p>
          </div>

          <div className="edu-card">
            <h2>Intermediate</h2>
            <p><b>Govt. Graduate College</b> (2023 - 2024)</p>
            <p>Focused on Pre-Engineering subjects and web fundamentals.</p>
          </div>

          <div className="edu-card">
            <h2>Bachelor’s in Computer Science (BS-CS)</h2>
            <p><b>Punjab University</b> (Continue - 1st Semester)</p>
            <p>Currently learning programming, data structures, and MERN stack.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
