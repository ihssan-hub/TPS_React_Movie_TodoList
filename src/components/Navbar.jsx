import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaUser, FaSignOutAlt, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import "./Navbar.css";

function Navbar({ isAuthenticated, user, onLogout }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    onLogout();
    setMenuOpen(false);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">
          Disney <span className="logo-sub">Movies</span>
        </Link>
      </div>

      <button
        type="button"
        className="mobile-menu-btn"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {isAuthenticated && (
        <div className={`navbar-center ${menuOpen ? "is-open" : ""}`}>
          <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            Accueil
          </Link>
          <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            Films
          </Link>
          <Link to="/todo" className="nav-link" onClick={() => setMenuOpen(false)}>
            To Do List
          </Link>
          <Link to="/profil" className="nav-link" onClick={() => setMenuOpen(false)}>
            Profil
          </Link>
        </div>
      )}

      <div className="navbar-right">
        <button className="search-btn">
          <FaSearch />
        </button>

        {isAuthenticated ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="avatar-btn">
              <div className="avatar-circle">{user.getInitials()}</div>
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-56 text-gray-800 mt-3"
            >
              <li className="menu-title px-4 py-2 text-gray-500 text-xs">
                Connecté en tant que
              </li>
              <li className="px-4 py-2 font-bold text-gray-900 border-b border-gray-200 mb-1">
                {user.name}
              </li>
              <li>
                <Link to="/profil" className="flex items-center gap-2">
                  <FaUser /> Mon Profil
                </Link>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-500 hover:bg-red-50 w-full"
                >
                  <FaSignOutAlt /> Déconnexion
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/login" className="nav-login-btn">
            Connexion
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;