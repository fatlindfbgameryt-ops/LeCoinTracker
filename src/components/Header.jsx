import React from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  const navItem = (to, label) => {
    const isActive = location.pathname === to;

    return (
      <Link
        to={to}
        className={`nav-link ${isActive ? "active" : ""}`}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="app-header">
      <div className="header-inner">
        {/* Logo */}
        <div className="brand">
          <div className="brand-icon">💸</div>
          <div className="brand-text">
            <span className="brand-title">LeCrypto Tracker</span>
            <span className="brand-subtitle">Live market pulse</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="nav">
          {navItem("/", "Über uns")}
          {navItem("/dashboard", "Dashboard")}
          {navItem("/favorites", "Favoriten")}
        </nav>
      </div>
    </header>
  );
};

export default Header;
