// src/pages/Home.jsx
import React from "react";
import "./Home.css";
import Portfolio from "./Portfolio";

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <div className="hero-content">
          <h1>Start building for free</h1>
          <p>Run anywhere, scale confidently, and reduce complexity.</p>

          <div className="hero-buttons">
            <button
              className="hero-btn"
              onClick={() =>
                window.open(
                  "https://account.mongodb.com/account/register",
                  "_blank"
                )
              }
            >
              Get Started →
            </button>
          </div>
        </div>
      </div>

      <Portfolio />
    </div>
  );
}

export default Home;
