export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <a className="brand" href="#home" aria-label="Fahad Ferdous home">
          <span className="brand-mark">FF</span>
          <span>Fahad Ferdous</span>
        </a>
        <div className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}
