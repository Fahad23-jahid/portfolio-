const projects = [
  {
    id: 1,
    name: "Bank Management System",
    description: "A simple banking application using React.",
    technology: "React, JavaScript",
    github: "https://github.com/Fahad23-jahid/Bank-Management-System.git",
  },
  {
    id: 2,
    name: "Weather App",
    description: "A weather application using API.",
    technology: "React, Tailwind CSS",
    github:
      "https://github.com/Fahad23-jahid/A-Basic-Weather-Checker-Using-React.js.git",
  },
  {
    id: 3,
    name: "Job Tracker",
    description: "An application to manage job applications.",
    technology: "Python, Django",
    github: "https://github.com/Fahad23-jahid/django-basic-project.git",
  },
  {
    id: 4,
    name: "Task Manager",
    description: "An application to manage daily tasks.",
    technology: "React, CSS",
    github: "https://github.com/Fahad23-jahid/Student-management-system-.git",
  },
  {
    id: 5,
    name: "ECOMMERCE ",
    description:
      "A REST API project demonstrating backend development and API design.",
    technology: "REST API, Backend Development",
    github: "https://github.com/Fahad23-jahid/RESTAPI-.git",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <span className="section-kicker">Selected Work</span>
        <h2 className="section-heading">
          Projects that demonstrate my growth.
        </h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <div>
                <span className="project-index">
                  PROJECT {String(project.id).padStart(2, "0")}
                </span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <a
                  className="project-link"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="project-tech">
                {project.technology.split(", ").map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
