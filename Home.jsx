import React from "react";
import { ReactTyped } from "react-typed";


function Home() {
  return (
    <section className="home">
      <div className="content">
        <h1>👋 Hello!</h1>
<h2>
  <ReactTyped
    strings={[
      "I'm Muhammad Subhan Hanif.",
      "I'm a Frontend Developer.",
      "I create responsive and modern web apps.",
      "A passionate learner from Lahore.",
    ]}
    typeSpeed={60}
    backSpeed={40}
    loop
  />
</h2>

        <p>Welcome to my portfolio website — crafted with React.js 💻</p>
      </div>
    </section>
  );
}

export default Home;
