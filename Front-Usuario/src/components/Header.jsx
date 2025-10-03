import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsDropdownOpen(false); // Cerrar dropdown al navegar
  };

  const handleLogout = () => {
    console.log("Cerrando sesión...");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-custom">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <span className="brand-text">EPS RFAST</span>
        </a>

        {/* Botón hamburguesa */}
        <button
          className="navbar-toggler custom-toggler"
          type="button"
          onClick={toggleMenu}
          aria-controls="navbarNav"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon custom-toggler-icon">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        {/* Menú principal */}
        <div
          className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto">
            {/* Menú hamburguesa para dropdown */}
            <li className={`nav-item dropdown ${isDropdownOpen ? "show" : ""}`}>
              <button
                className="btn hamburger-menu-btn"
                type="button"
                onClick={toggleDropdown}
                aria-expanded={isDropdownOpen}
                aria-label="Menú de usuario"
              >
                <span className="hamburger-icon">
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
              </button>
              <ul
                className={`dropdown-menu dropdown-menu-end user-dropdown ${
                  isDropdownOpen ? "show" : ""
                }`}
              >
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => handleNavigation("/perfil")}
                  >
                    <i className="bi bi-person"></i>
                    <span>Perfil</span>
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => handleNavigation("/ordenes")}
                  >
                    <i className="bi bi-clipboard-data"></i>
                    <span>Órdenes</span>
                  </button>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <button
                    className="dropdown-item logout-item"
                    onClick={handleLogout}
                  >
                    <i className="bi bi-box-arrow-right"></i>
                    <span>Cerrar sesión</span>
                  </button>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
