const skills = [
  "C",
  "C++",
  "DSA",
  "OOP",
  "JavaScript",
  "React.js",
  "Tailwind CSS",
  "Python",
  "Django",
  "Git & GitHub",
  "MySQL",
  "PostgreSQL",
  "HTML",
  "CSS",
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <span className="section-kicker"> Expertise</span>
        <h2 className="section-heading">Tools I work with.</h2>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill} className="skill-card">
              <span className="skill-mark" aria-hidden="true">
                {skill === "PostgreSQL"
                  ? "Pg"
                  : skill === "JavaScript"
                    ? "JS"
                    : skill === "Tailwind CSS"
                      ? "TW"
                      : skill === "Git & GitHub"
                        ? "GH"
                        : skill.slice(0, 2).toUpperCase()}
              </span>
              <span className="skill-name">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
