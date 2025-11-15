// components/Navbar.jsx
"use client";

export default function Navbar() {
  const scrollToId = (id) => {
    if (typeof window === "undefined") return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="logo">
          Next<span>Site</span>
        </div>
        <nav className="nav-links">
          <button className="nav-link" onClick={() => scrollToId("features")}>
            Features
          </button>
          <button className="nav-link" onClick={() => scrollToId("cta")}>
            Get Started
          </button>
          <a className="nav-link" href="https://nextjs.org" target="_blank" rel="noreferrer">
            Docs
          </a>
        </nav>
      </div>
    </header>
  );
}
