import React from "react";
import "./Portfolio.css";

const Portfolio = () => {
  const portfolioItems = [
    {
      id: 1,
      title: "Pointer Pointer",
      description: "Finds the exact spot your cursor is pointing at using clever photos.",
      image: "/Images/pointer pointer.jpg",
    },
    {
      id: 2,
      title: "Neal.fun",
      description: "A collection of creative and playful mini web projects by Neal Agarwal.",
      image: "/Images/Neal-fun.jpg",
    },
    {
      id: 3,
      title: "AutoDraw",
      description: "Turns your doodles into neat drawings using AI suggestions.",
      image: "/Images/Auto Draw.jpg",
    },
    {
      id: 4,
      title: "Patatap",
      description: "Make music and animations with your keyboard — pure fun!",
      image: "/Images/patatap.jpg",
    },
    {
      id: 5,
      title: "2048 Game",
      description: "Classic puzzle game — merge tiles to reach 2048!",
      image: "/Images/2048 Game.jpg",
    },
    {
      id: 6,
      title: "FutureMe",
      description: "Send a letter to your future self and receive it years later.",
      image: "/Images/Futureme.jpg",
    },
    {
      id: 7,
      title: "Omni Calculator",
      description: "Over 1000 smart calculators for science, math, and everyday life.",
      image: "/Images/omnicalculator.jpg",
    },
    {
      id: 8,
      title: "Adobe Portfolio",
      description: "Create a beautiful portfolio website in minutes with Adobe tools.",
      image: "/Images/Adobeportfolio.jpg",
    },
    {
      id: 9,
      title: "Behance",
      description: "Explore the world’s top creative work and connect with designers.",
      image: "/Images/Behance.jpg",
    },
    {
      id: 10,
      title: "Carbonmade",
      description: "Easy portfolio website builder for creative professionals.",
      image: "/Images/Carbonmade.jpg",
    },
    {
      id: 11,
      title: "Dribbble",
      description: "A global platform for designers to share, grow, and get hired.",
      image: "/Images/Dribble.jpg",
    },
    {
      id: 12,
      title: "Zoom Quilt",
      description: "An endless zooming art experience that keeps going forever.",
      image: "/Images/portfolio.jpg",
    },
  ];

  return (
    <div className="portfolio-page">
      <h1>My Portfolio</h1>
      <p className="subtitle">A collection of creative and inspiring projects 🌐</p>

      <div className="portfolio-grid">
        {portfolioItems.map((item) => (
          <div className="portfolio-card" key={item.id}>
            <img src={item.image} alt={item.title} className="portfolio-image" />
            <div className="portfolio-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
