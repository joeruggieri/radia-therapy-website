import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

const Header: React.FC = () => {
  const location = useLocation();

  return (
    <header className='header'>
      <div className='container'>
        <nav className='nav'>
          <div className='logo'>
            <Link to='/' className='logo-link'>
              <span className='logo-icon'></span>
              Radia Ruggieri
            </Link>
          </div>
          <ul className='nav-links'>
            <li>
              <Link
                to='/'
                className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to='/about'
                className={`nav-link ${location.pathname === "/about" ? "active" : ""}`}
              >
                About Me
              </Link>
            </li>
            <li>
              <Link
                to='/contact'
                className={`nav-link ${location.pathname === "/contact" ? "active" : ""}`}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
