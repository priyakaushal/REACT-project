import { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import "../styles/contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  }

  return (
    <section className="contact" id="contact">
      <h2>Get In Touch</h2>

      <p className="contact-subtitle">
        Have a project idea or want to connect? Feel free to message me.
      </p>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Let's Connect 🚀</h3>

          <p>
            I'm always open to learning, collaborating, and discussing new
            opportunities.
          </p>

          <div className="social-links">
            <a href="mailto:yourmail@gmail.com">
              <FaEnvelope />
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Your Message"
            required
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit">
            Send Message
          </button>

          {submitted && (
            <p className="success-message">
              Message sent successfully ✅
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;