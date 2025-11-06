import React from "react";
import "./HtmlCss.css"; // CSS file import

function HtmlCssPage() {
  return (
    <>
      {/* Header Section */}
      <header className="hero">
        <div className="overlay">
          <h1>Introducing Creative Meteor</h1>
          <p>Beautiful modern sites built with simplicity and power.</p>
          <a href="#" className="btn">Learn More</a>
        </div>
      </header>

      {/* What We Do Section */}
      <section className="services">
        <h2>What We Do</h2>
        <div className="service-boxes">
          <div className="box">
            <h3>Easy Customization</h3>
            <p>Modify designs easily using our flexible templates and layouts.</p>
          </div>
          <div className="box">
            <h3>Creative Ideas</h3>
            <p>We bring your imagination to life through unique digital experiences.</p>
          </div>
          <div className="box">
            <h3>Good Profit</h3>
            <p>Our designs are built to engage users and boost your business.</p>
          </div>
          <div className="box">
            <h3>Open to Public</h3>
            <p>We create transparent and open digital experiences for all users.</p>
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="offer">
        <div className="offer-content">
          <h2>New offers just arrived.<br />Get it now and take profit.</h2>
          <p>
            Grab exclusive design services and templates with incredible value. Elevate your web presence today.
          </p>
          <a href="#" className="btn">View Details</a>
          <a href="#" className="btn btn-alt">Get Offer</a>
        </div>

        <div className="offer-gallery">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=60" alt="Food 1" />
          <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=60" alt="Food 2" />
          <img src="https://images.unsplash.com/photo-1498579809087-ef1e558fd1da?auto=format&fit=crop&w=600&q=60" alt="Food 3" />
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=60" alt="Food 4" />
        </div>
      </section>

      {/* Portfolio */}
      <section className="portfolio">
        <div className="h2"><h2>Our Portfolio</h2></div>
        <div className="grid">
          <img src="https://images.unsplash.com/photo-1587613865768-4b8b0c6b2c7a?auto=format&fit=crop&w=400&q=60" alt="" />
          <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=60" alt="" />
          <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=60" alt="" />
          <img src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=400&q=60" alt="" />
          <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=60" alt="" />
          <img src="https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=400&q=60" alt="" />
          <img src="https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=400&q=60" alt="" />
          <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=400&q=60" alt="" />
        </div>
      </section>

      {/* Blog */}
      <section className="blog">
        <h2>Our Blog Posts</h2>
        <div className="blog-container">
          <div className="blog-card">
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=60" alt="" />
            <h3>Delicious Food Served</h3>
            <p>Posted on May 1st, 2025 | Category: Recipes</p>
          </div>
          <div className="blog-card">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=60" alt="" />
            <h3>Creative & Clean Workspace</h3>
            <p>Posted on May 2nd, 2025 | Category: Design</p>
          </div>
          <div className="blog-card">
            <img src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=600&q=60" alt="" />
            <h3>Captured Frame Collection</h3>
            <p>Posted on May 3rd, 2025 | Category: Photography</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="stat">
          <h3>926</h3>
          <p>Regular Visitors</p>
        </div>
        <div className="stat">
          <h3>214</h3>
          <p>Finished Projects</p>
        </div>
        <div className="stat">
          <h3>118</h3>
          <p>Happy Clients</p>
        </div>
        <div className="stat">
          <h3>16</h3>
          <p>Total Awards</p>
        </div>
      </section>

      {/* Contact */}
      <footer className="contact">
        <h2>Contact Us</h2>
        <div className="contact-container">
          <iframe src="https://www.google.com/maps?q=singapore&output=embed" title="map"></iframe>
          <form>
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Email Address" />
            <textarea placeholder="Your Message"></textarea>
            <button className="btn">Send Message</button>
          </form>
        </div>
        <p className="copyright">© 2025 Creative Meteor | Design Template</p>
      </footer>
    </>
  );
}

export default HtmlCssPage;
