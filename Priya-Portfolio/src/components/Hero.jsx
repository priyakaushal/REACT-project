import "../styles/hero.css";
import { FaGithub, FaLinkedin, FaArrowDown } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="hero">

      <div className="hero-content">

        <h3>Hello 👋</h3>

        <h1>
          I'm <span>Priya</span>
        </h1>

        <h2>Frontend Developer | React Developer</h2>

        <p>
          I build modern, responsive and user-friendly web applications using
          HTML, CSS, JavaScript and React. I enjoy turning ideas into beautiful,
          interactive websites.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary">
            View Projects
          </a>

          <a href="#contact" className="btn secondary">
            Contact Me
          </a>
        </div>

        <div className="social-icons">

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

        <a href="#about" className="scroll-down">
          <FaArrowDown />
        </a>

      </div>

      <div className="hero-image">
        <img
          src="/images/profile.png"
          alt="Priya"
        />
      </div>

    </section>
  );
}

export default Hero;