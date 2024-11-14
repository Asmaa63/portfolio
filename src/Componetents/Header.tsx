import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="bg-gray-800 shadow-lg">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <div className="text-white text-3xl font-bold">Asmaa's Portfolio</div>
        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="text-white text-lg hover:underline">
            Home
          </Link>
          <Link to="/about" className="text-white text-lg hover:underline">
            About
          </Link>
          <Link to="/services" className="text-white text-lg hover:underline">
            Services
          </Link>
          <Link to="/projects" className="text-white text-lg hover:underline">
            Projects
          </Link>
          <Link to="/skills" className="text-white text-lg hover:underline">
            Skills
          </Link>
          {/* <Link to="/certificates" className="text-white text-lg hover:underline">
            Certificates
          </Link> */}
        </nav>
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-white text-lg">
            
            <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} size="lg" />
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="md:hidden bg-gray-800">
          <ul className="space-y-4 text-center p-4">
            <li>
              <Link to="/" className="text-white text-lg hover:underline" onClick={toggleMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-white text-lg hover:underline" onClick={toggleMenu}>
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className="text-white text-lg hover:underline" onClick={toggleMenu}>
                Services
              </Link>
            </li>
            <li>
              <Link to="/projects" className="text-white text-lg hover:underline" onClick={toggleMenu}>
                Projects
              </Link>
            </li>
            <li>
              <Link to="/skills" className="text-white text-lg hover:underline" onClick={toggleMenu}>
                Skills
              </Link>
            </li>
            {/* <li>
              <Link to="/certificates" className="text-white text-lg hover:underline" onClick={toggleMenu}>
                Certificate
              </Link>
            </li> */}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
