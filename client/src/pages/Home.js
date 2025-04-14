import React from "react";
import { Instagram } from "lucide-react";
import "./Style.css";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Home = () => {
  const instagramLoginUrl = `${BACKEND_URL}/auth/instagram`;

  const handleLogin = () => {
    window.location.href = instagramLoginUrl;
  };

  return (
    <div className="home-wrapper">
      <header className="navbar-home">
        <div className="navbar-content">
          <Instagram className="navbar-icon" />
          <h1 className="navbar-title">Instagram Business</h1>
        </div>
      </header>

      <main className="main-content">
        <div className="login-box">
          <div className="text-center">
            <h2 className="title">Instagram Business Login</h2>
            <p className="subtitle">
              Connect your Instagram Business account to manage your profile and
              media.
            </p>
          </div>
          <button onClick={handleLogin} className="login-button">
            <Instagram className="button-icon" />
            Continue with Instagram
          </button>
        </div>
      </main>
    </div>
  );
};

export default Home;
