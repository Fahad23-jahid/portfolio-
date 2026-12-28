import profileImage from "../assets/profile.jpeg";

export default function Home() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" aria-hidden="true" />
            Available for opportunities
          </div>
          <h1>
            Fahad
            <span>Ferdous.</span>
          </h1>
          <p className="hero-role">Full Stack Developer</p>
          <p className="hero-copy">
            I build clean, responsive web applications with React, JavaScript,
            Python, and Django, with a focus on thoughtful interfaces and reliable functionality.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              View Projects
              <span aria-hidden="true">↘</span>
            </a>
            <a href="#contact" className="button button-secondary">
              Let&apos;s Connect
            </a>
          </div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-frame">
            <img src={profileImage} alt="Fahad Ferdous" />
          </div>
          <div className="portrait-badge">
            <strong>CSE Student</strong>
            <span>Metropolitan University</span>
          </div>
        </div>
      </div>
    </section>
  );
}
