"use client";
import { useState } from "react";
import "./navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const routes = ["Events", "About", "Register", "Documents","Contact Us"];

  return (
    <nav className={`navbar ${menuOpen ? "menu-active" : ""}`}>
      <img src="/GHC-logo.png" alt="GHC Logo" className="nav-logo" />

      <ul className={`nav-links ${menuOpen ? "fade-out" : ""}`}>
        {routes.map((route) => (
          <li key={route}>
            <a href={`#${route.toLowerCase()}`}>{route}</a>
          </li>
        ))}
      </ul>

      <div
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className={`overlay ${menuOpen ? "show" : ""}`}>
        <div className="overlay-blur"></div>
        <ul className="overlay-links">
          {routes.map((route, index) => (
            <li
              key={route}
              style={{ animationDelay: `${0.2 * index}s` }}
              onClick={() => setMenuOpen(false)}
            >
              <a href={`#${route.toLowerCase()}`}>{route}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
