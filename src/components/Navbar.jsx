import "./Navbar.css";

const NAV_ITEMS = [
  "HOME",
  "ABOUT",
  "SKILLS",
  "PROJECTS",
  "CONTACT",
];

export default function Navbar({ activeSection }) {
  return (
    <nav className="navbar">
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
      </div>
    </nav>
  );
}
