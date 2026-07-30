import "../styles/projects.css";

const projects = [
  {
    title: "Weather App",
    image: "/images/weather.webp",
    description:
      "A React weather application that fetches real-time weather data using an API.",

    technologies: ["React", "API", "CSS"],

    github: "https://github.com/",

    live: "https://your-live-demo.com",
  },

  {
    title: "Portfolio Website",
    image: "/images/portfolio.png",

    description:
      "A modern responsive portfolio website developed using React and Vite.",

    technologies: ["React", "Vite", "CSS"],

    github: "https://github.com/",

    live: "https://your-live-demo.com",
  },

  {
    title: "E-Commerce Website",
    image: "/images/ecommerce.png",

    description:
      "An online shopping website with cart functionality and responsive UI.",

    technologies: ["React", "Node", "MongoDB"],

    github: "https://github.com/",

    live: "https://your-live-demo.com",
  },

  {
    title: "Task Manager",

    image: "/images/taskmanager.webp",

    description:
      "A task management application to organize daily activities efficiently.",

    technologies: ["React", "Firebase"],

    github: "https://github.com/",

    live: "https://your-live-demo.com",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>

      <p className="project-subtitle">
        Here are some of my recent projects.
      </p>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} alt={project.title} />

            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">
                {project.technologies.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>

              <div className="project-buttons">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;