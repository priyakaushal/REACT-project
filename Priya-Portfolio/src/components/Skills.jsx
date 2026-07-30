import "../styles/skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa";
import { SiMongodb, SiVite } from "react-icons/si";

function Skills() {
  const skills = [
    {
      icon: <FaHtml5 />,
      name: "HTML",
      level: "95%",
      color: "#E34F26",
    },
    {
      icon: <FaCss3Alt />,
      name: "CSS",
      level: "90%",
      color: "#1572B6",
    },
    {
      icon: <FaJsSquare />,
      name: "JavaScript",
      level: "85%",
      color: "#F7DF1E",
    },
    {
      icon: <FaReact />,
      name: "React",
      level: "80%",
      color: "#61DAFB",
    },
    {
      icon: <FaNodeJs />,
      name: "Node JS",
      level: "70%",
      color: "#3C873A",
    },
    {
      icon: <SiMongodb />,
      name: "MongoDB",
      level: "65%",
      color: "#4DB33D",
    },
    {
      icon: <FaGithub />,
      name: "GitHub",
      level: "85%",
      color: "#ffffff",
    },
    {
      icon: <SiVite />,
      name: "Vite",
      level: "80%",
      color: "#8A2BE2",
    },
  ];

  return (
    <section className="skills" id="skills">
      <h2>My Skills</h2>
      <p className="skills-subtitle">
        Technologies I use to build responsive and modern web applications.
      </p>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div
              className="skill-icon"
              style={{ color: skill.color }}
            >
              {skill.icon}
            </div>

            <h3>{skill.name}</h3>

            <div className="progress-bar">
              <div
                className="progress"
                style={{ width: skill.level }}
              ></div>
            </div>

            <span>{skill.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;