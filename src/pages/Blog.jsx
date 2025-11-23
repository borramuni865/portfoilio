// src/pages/Blog.jsx
import React from "react";
import "./Blog.css";

const Blog = () => {
  const categories = [
    { id: 1, title: "Frontend Development", desc: "Learn React, Vue, Angular, and modern frontend tools." },
    { id: 2, title: "Backend Development", desc: "Dive into Node.js, Django, databases, and APIs." },
    { id: 3, title: "UI/UX Design", desc: "Master design principles, Figma, and accessibility." },
    { id: 4, title: "Career & Soft Skills", desc: "Interview tips, resume hacks, and career growth advice." },
  ];

  const articles = [
    {
      id: 1,
      title: "Getting Started with React",
      author: "John Doe",
      date: "Sep 20, 2025",
      link: "#"
    },
    {
      id: 2,
      title: "Mastering CSS Grid & Flexbox",
      author: "Jane Smith",
      date: "Sep 10, 2025",
      link: "#"
    },
    {
      id: 3,
      title: "Database Design Principles",
      author: "Michael Lee",
      date: "Aug 28, 2025",
      link: "#"
    }
  ];

  return (
    <div className="academy-container">
      <h1 className="academy-title">Academy</h1>
      <p className="academy-subtitle">Learn. Build. Grow. 🚀</p>

      {/* Categories Section */}
      <section className="categories">
        <h2>Explore Categories</h2>
        <div className="categories-grid">
          {categories.map((cat) => (
            <div key={cat.id} className="category-card">
              <h3>{cat.title}</h3>
              <p>{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Articles Section */}
      <section className="articles">
        <h2>Latest Articles</h2>
        <ul>
          {articles.map((art) => (
            <li key={art.id} className="article-item">
              <a href={art.link}>{art.title}</a>
              <span> — {art.author}, {art.date}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Call To Action */}
      
    </div>
  );
};

export default Blog;
