// src/pages/Login.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Fake login success
    localStorage.setItem("isLoggedIn", "true");

    // ✅ Notify App.jsx immediately
    window.dispatchEvent(new Event("loginStatusChanged"));

    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <h2>Welcome!</h2>
        <div className="emoji">😊</div>
      </div>

      <div className="login-right">
        <div className="form-container">
          <h2>Login</h2>
          <form onSubmit={handleSubmit}>
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />

            <div className="login-options">
              <label>
                <input type="checkbox" />
                <span>Keep me logged in</span>
              </label>
              <a href="#" className="forgot-link">
                Forgot your password?
              </a>
            </div>

            <button type="submit" className="login-button">
              Login
            </button>

            <button
              type="button"
              className="back-home-btn"
              onClick={() => navigate("/")}
            >
              Back to Home
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
