import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [dropdown, setDropdown] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="nav-container">

        {/* LOGO */}
        <div className="logo">
          <Link to="/">
            <img src="/logo1.webp" alt="logo" />
          </Link>
        </div>

        {/* NAVBAR */}
        <nav className="nav">
          <ul>

            {/* INDUSTRIES */}
            <li
              onMouseEnter={() => setDropdown("industries")}
              onMouseLeave={() => setDropdown(null)}
            >
              INDUSTRIES <span className="arrow">▾</span>

              {dropdown === "industries" && (
                <div className="dropdown">

                  <Link to="/electronics" className="dropdown-link">
                    Electronics
                  </Link>

                  <p>Aerospace and defence</p>
                  <p>Energy transition</p>
                  <p>Capital Goods</p>
                  <p>Product and technology</p>
                  <p>Commodities</p>
                  <p>Precision Manufacturing</p>
                </div>
              )}
            </li>

            {/* PEOPLE */}
            <li
              onMouseEnter={() => setDropdown("people")}
              onMouseLeave={() => setDropdown(null)}
            >
              PEOPLE <span className="arrow">▾</span>

              {dropdown === "people" && (
                <div className="dropdown">
                  <p>Our Team</p>
                  <p>Board & Advisors</p>
                  <p>Life at Zetwerk</p>
                  <p>Careers</p>
                </div>
              )}
            </li>

            {/* RESOURCES */}
            <li
              onMouseEnter={() => setDropdown("resources")}
              onMouseLeave={() => setDropdown(null)}
            >
              RESOURCES <span className="arrow">▾</span>

              {dropdown === "resources" && (
                <div className="dropdown">
                  <p>Press Release</p>
                  <p>Media Centre</p>
                </div>
              )}
            </li>

            <li>INVESTOR RELATIONS</li>

          </ul>
        </nav>

        {/* BUTTON */}
        <button className="cta-btn">
          Get a Quote Now →
        </button>

        {/* MOBILE MENU ICON */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>
        <div className="close-btn" onClick={() => setMenuOpen(false)}>✕</div>

        <ul className="mobile-nav">

          <li>
            INDUSTRIES
            <div className="mobile-sub">
              <Link to="/electronics" onClick={() => setMenuOpen(false)}>
                Electronics
              </Link>
              <p>Aerospace and defence</p>
              <p>Energy transition</p>
              <p>Capital Goods</p>
              <p>Product and technology</p>
              <p>Commodities</p>
              <p>Precision Manufacturing</p>
            </div>
          </li>

          <li>
            PEOPLE
            <div className="mobile-sub">
              <p>Our Team</p>
              <p>Board & Advisors</p>
              <p>Life at Zetwerk</p>
              <p>Careers</p>
            </div>
          </li>

          <li>
            RESOURCES
            <div className="mobile-sub">
              <p>Press Release</p>
              <p>Media Centre</p>
            </div>
          </li>

          <li>INVESTOR RELATIONS</li>

        </ul>

        <button className="mobile-cta">
          Get a Quote Now →
        </button>

        <div className="mobile-links">
          <p>CSR POLICY</p>
          <p>WHISTLE BLOWER POLICY</p>
          <p>DISCLOSURE</p>
        </div>
      </div>

    </header>
  );
};

export default Header;