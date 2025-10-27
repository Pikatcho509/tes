import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ user, onLogout }) => {
  const location = useLocation();

  const handleLogout = () => {
    onLogout();
  };

  return (
    <header className="header">
      <nav>
        <Link to="/" className="logo">
          💙 Soutien Ensemble
        </Link>
        
        <div className="nav-links">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Accueil
          </Link>
          <Link to="/posts" className={location.pathname === '/posts' ? 'active' : ''}>
            Publications
          </Link>
          <Link to="/supporters" className={location.pathname === '/supporters' ? 'active' : ''}>
            Soutien
          </Link>
        </div>

        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/create-post" className="btn btn-primary">
                ✍️ Exprimer
              </Link>
              <Link to="/profile" className="btn btn-outline">
                👤 Profil
              </Link>
              <button onClick={handleLogout} className="btn btn-outline">
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">
                Connexion
              </Link>
              <Link to="/register" className="btn btn-primary">
                Inscription
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;