import "./Navbar.css";

const NAV_ITEMS = [
  "HOME",
  "ABOUT",
  "SKILLS",
  "PROJECTS",
  "EDUCATION",
  "CONTACT",
];

export default function Navbar({ themeGlyph, toggleTheme, activeSection }) {
  return (
    <nav className="navbar">
      <a href="#home" className="navbar-logo">
        真 MANIESH
      </a>
      <div className="navbar-links nav-links">
        {NAV_ITEMS.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className={`navbar-link${item.toLowerCase() === activeSection ? " active" : ""}`}
            data-mag="1"
          >
            {item}
          </a>
        ))}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          data-mag="1"
          title="Toggle light / dark"
        >
          {themeGlyph}
        </button>
      </div>
    </nav>
  );
}
