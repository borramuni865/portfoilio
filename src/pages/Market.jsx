import React from "react";
import "./Market.css";

const Market = ({ searchQuery }) => {
  const items = [
    { id: 1, name: "Pointer Pointer", category: "Fun" },
    { id: 2, name: "Neal.fun", category: "Fun" },
    { id: 3, name: "Product Hunt", category: "Tools" },
    { id: 4, name: "Dribbble", category: "Design" },
    { id: 5, name: "Behance", category: "Design" },
    { id: 6, name: "Awwwards", category: "Inspiration" },
    { id: 7, name: "CSS Battle", category: "Coding Challenge" },
    { id: 8, name: "Frontend Mentor", category: "Learning" },
    { id: 9, name: "CodePen", category: "Development" },
    { id: 10, name: "Dev.to", category: "Community" },
    { id: 11, name: "GitHub", category: "Development" },
    { id: 12, name: "Hashnode", category: "Blogging" },
    { id: 13, name: "Figma Community", category: "Design" },
    { id: 14, name: "Notion", category: "Productivity" },
    { id: 15, name: "Vercel", category: "Deployment" },

  ];

  // Filter and highlight matching text
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const highlightMatch = (name) => {
    if (!searchQuery) return name;
    const regex = new RegExp(`(${searchQuery})`, "gi");
    return name.replace(regex, "<mark>$1</mark>");
  };

  return (
    <div className="market-page">
      <h1>Developer Market</h1>

      {filteredItems.length > 0 ? (
        <div className="market-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="market-card">
              <h3 dangerouslySetInnerHTML={{ __html: highlightMatch(item.name) }} />
              <span className="badge">{item.category}</span>
            </div>
          ))}
        </div>
      ) : (
        <p>No results found for "{searchQuery}"</p>
      )}
    </div>
  );
};

export default Market;
