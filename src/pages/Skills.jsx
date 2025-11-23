import React from "react";

const skills = [
  { language: "HTML", level: "Advanced", percent: 95 },
  { language: "CSS", level: "Advanced", percent: 90 },
  { language: "JavaScript", level: "Intermediate", percent: 80 },
  { language: "React.js", level: "Intermediate", percent: 75 },
  { language: "Node.js", level: "Intermediate", percent: 70 },
  { language: "MySQL", level: "Intermediate", percent: 65 },
  { language: "Python", level: "Intermediate", percent: 72 },
  { language: "Java", level: "Intermediate", percent: 68 },
  { language: "MongoDB", level: "Beginner", percent: 55 },
  { language: "Git & GitHub", level: "Advanced", percent: 85 },
];

const Skills = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>💡 My Technical Skills</h2>
      <p style={styles.subtext}>
        A showcase of my technical proficiency and continuous learning mindset.
      </p>

      <div style={styles.skillsGrid}>
        {skills.map((skill, index) => (
          <div key={index} style={styles.skillCard}>
            <div style={styles.skillHeader}>
              <span style={styles.language}>{skill.language}</span>
              <span style={styles.level}>{skill.level}</span>
            </div>

            <div style={styles.progressBar}>
              <div
                style={{
                  ...styles.progress,
                  width: `${skill.percent}%`,
                  background: `linear-gradient(90deg, #4CAF50, #81C784)`,
                }}
              ></div>
            </div>
            <span style={styles.percent}>{skill.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "60px 20px",
    textAlign: "center",
    background: "linear-gradient(135deg, #f3f4f7, #ffffff)",
    borderRadius: "12px",
    boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
    fontFamily: "'Poppins', sans-serif",
    minHeight: "100vh",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "10px",
    color: "#222",
  },
  subtext: {
    color: "#555",
    fontSize: "1rem",
    marginBottom: "40px",
  },
  skillsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "25px",
    maxWidth: "900px",
    margin: "0 auto",
  },
  skillCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  skillCardHover: {
    transform: "scale(1.03)",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
  },
  skillHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
  },
  language: {
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#222",
  },
  level: {
    fontSize: "0.9rem",
    color: "#777",
  },
  progressBar: {
    width: "100%",
    height: "10px",
    backgroundColor: "#eee",
    borderRadius: "5px",
    overflow: "hidden",
    marginBottom: "5px",
  },
  progress: {
    height: "100%",
    borderRadius: "5px",
    transition: "width 0.8s ease-in-out",
  },
  percent: {
    fontSize: "0.85rem",
    color: "#444",
  },
};

export default Skills;
