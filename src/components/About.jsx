export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div>
          <span className="section-kicker">01 / Profile</span>
          <h2 className="section-heading">Building with purpose.</h2>
        </div>
        <div className="about-copy">
          <p>
            I am a Computer Science and Engineering student focused on web
            development and software engineering. I enjoy turning ideas into
            practical, polished applications and continuously improving my craft.
          </p>
          <p>
            My growing toolkit includes React, modern JavaScript, Tailwind CSS,
            Python, Django, Git, and GitHub. I am seeking opportunities to
            contribute, learn, and build meaningful software.
          </p>
          <div className="info-grid">
            <div className="info-card">
              <span>Location</span>
              <strong>Sylhet, Bangladesh</strong>
            </div>
            <div className="info-card">
              <span>Education</span>
              <strong>BSc in CSE</strong>
            </div>
            <div className="info-card">
              <span>University</span>
              <strong>Metropolitan University</strong>
            </div>
            <div className="info-card">
              <span>Goal</span>
              <strong>Software Engineer</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
