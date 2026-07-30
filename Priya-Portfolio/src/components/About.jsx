import "../styles/about.css";
import { FaDownload, FaUserGraduate, FaLaptopCode } from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-image">
        <img src="/images/profile.png" alt="Priya" />
      </div>

      <div className="about-content">
        <h2>About Me</h2>

        <p>
          Hello! I'm <span>Priya</span>, a passionate Web Developer and an
          aspiring Full Stack Developer. I enjoy creating responsive,
          user-friendly, and visually appealing websites using modern web
          technologies.
        </p>

        <p>
          I am currently pursuing my Bachelor's degree and continuously learning
          React, JavaScript, Node.js, and modern web development. I love solving
          problems and building real-world projects that improve my skills.
        </p>

        <div className="about-cards">
          <div className="card">
            <FaLaptopCode className="icon" />
            <h3>Projects</h3>
            <p>5+ Responsive Web Projects</p>
          </div>

          <div className="card">
            <FaUserGraduate className="icon" />
            <h3>Education</h3>
            <p>B.Tech AIML Student</p>
          </div>
        </div>

        <a href="/resume.pdf" className="resume-btn" download>
          <FaDownload />
          Download Resume
        </a>
      </div>
    </section>
  );
}

export default About;