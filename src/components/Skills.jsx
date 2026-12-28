const skills = [
  "C",
  "C++",
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Tailwind CSS",
  "Python",
  "Django",
  "Git & GitHub",
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <span className="section-kicker">02 / Expertise</span>
        <h2 className="section-heading">Tools I work with.</h2>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill} className="skill-card">
              <span className="skill-name">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
