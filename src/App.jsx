// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Pages
import Home from "./pages/Home.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Blog from "./pages/Blog.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx";
import Skills from "./pages/Skills.jsx";
import Market from "./pages/Market.jsx";

import "./App.css";

function App() {
  const [submitted, setSubmitted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ Check login status and listen for changes
  useEffect(() => {
    const checkLoginStatus = () => {
      const loggedIn = localStorage.getItem("isLoggedIn") === "true";
      setIsLoggedIn(loggedIn);
    };

    checkLoginStatus();

    // ✅ Listen for custom event (when login/logout happens)
    window.addEventListener("loginStatusChanged", checkLoginStatus);

    // ✅ Listen for changes from other tabs too
    window.addEventListener("storage", checkLoginStatus);

    return () => {
      window.removeEventListener("loginStatusChanged", checkLoginStatus);
      window.removeEventListener("storage", checkLoginStatus);
    };
  }, []);

  const handleSubmitWebsite = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);

    // ✅ Trigger event to update UI everywhere
    window.dispatchEvent(new Event("loginStatusChanged"));

    window.location.href = "/login"; // redirect to login
  };

  return (
    <Router>
      <div className="App">
        {/* ✅ Navbar */}
        <nav className="top-navbar">
          <div className="logo">Portfolio</div>

          <div className="menu">
            <Link to="/">Home</Link>
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/blog">Academy</Link>
            <Link to="/skills">Skills</Link>
            <Link to="/market">Market</Link>
          </div>

          {/* ✅ Search Bar */}
          <div className="search-container">
            <input
              type="text"
              placeholder="Search by Websites"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* ✅ Auth Buttons */}
          <div className="auth-buttons">
            {isLoggedIn ? (
              <button className="auth-btn" onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" className="auth-btn">
                  Login
                </Link>
                <Link to="/signup" className="auth-btn">
                  Sign Up
                </Link>
              </>
            )}

            <button className="auth-btn" onClick={handleSubmitWebsite}>
              Submit Website
            </button>
          </div>
        </nav>

        {/* ✅ Submit success message */}
        {submitted && (
          <div className="submit-message">
            ✅ Website Submitted Successfully!
          </div>
        )}

        {/* ✅ Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/market" element={<Market searchQuery={searchQuery} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
