import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ isAuthenticated, user }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Instagram App</Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            
            {isAuthenticated ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/profile">Profile</Link>
                </li>
                <li className="nav-item">
                  <a 
                    className="nav-link" 
                    href="http://localhost:5000/auth/logout"
                  >
                    Logout
                  </a>
                </li>
                {user && (
                  <li className="nav-item">
                    <span className="nav-link text-light">
                      @{user.username}
                    </span>
                  </li>
                )}
              </>
            ) : (
              <li className="nav-item">
                <a 
                  className="nav-link" 
                  href="http://localhost:5000/auth/instagram"
                >
                  Login
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;