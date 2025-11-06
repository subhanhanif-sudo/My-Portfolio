import React from "react";
import { Mail, Phone, Instagram } from "lucide-react"; // icons ke liye

function Contact() {
  return (
    <section className="contact-section">
      <h2 className="contact-title">Get in Touch</h2>
      <p className="contact-intro">
        I’d love to connect! Feel free to reach out for collaborations, projects, or just a friendly chat.
      </p>

      <div className="contact-details">
        <div className="contact-card">
          <Mail size={26} className="icon" />
          <a href="mailto:iamsubhanhanif@gmail.com" className="contact-link">
            iamsubhanhanif@gmail.com
          </a>
        </div>

        <div className="contact-card">
          <Phone size={26} className="icon" />
          <a href="tel:03019306424" className="contact-link">
            0301-9306424
          </a>
        </div>

        <div className="contact-card">
          <Instagram size={26} className="icon" />
          <a
            href="https://instagram.com/subhan_hanif123"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            @subhan_hanif123
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
