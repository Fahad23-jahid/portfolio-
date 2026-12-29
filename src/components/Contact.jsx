export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <span className="section-kicker"> Contact</span>
        <h2 className="section-heading">
          Let&apos;s build something together.
        </h2>
        <div className="contact-grid">
          <a className="contact-card" href="mailto:your-email@gmail.com">
            <span className="contact-icon" aria-hidden="true">
              ✉
            </span>
            <div>
              <span>Email</span>
              <strong>fferdous321@gmail.com</strong>
            </div>
          </a>
          <a
            className="contact-card"
            href="https://www.linkedin.com/in/fahad-ferdous-jahid-3937193a8/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-icon contact-linkedin" aria-hidden="true">
              in
            </span>
            <div>
              <span>LinkedIn</span>
              <strong>Connect on LinkedIn</strong>
            </div>
          </a>
          <a
            className="contact-card"
            href="https://github.com/Fahad23-jahid"
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-icon" aria-hidden="true">
              <svg className="contact-github-mark" viewBox="0 0 19 19">
                <use href="/icons.svg#github-icon" />
              </svg>
            </span>
            <div>
              <span>GitHub</span>
              <strong>View my repositories</strong>
            </div>
          </a>
          <div className="contact-card">
            <span className="contact-icon" aria-hidden="true">
              ⌖
            </span>
            <div>
              <span>Location</span>
              <strong>Sylhet, Bangladesh</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
