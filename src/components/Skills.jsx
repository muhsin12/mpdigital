import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaAws,
  FaDatabase,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiMongodb,
  SiPostgresql,
  SiKubernetes,
  SiGraphql,
} from "react-icons/si";
import "./Skills.css";

const Skills = () => {
  const skills = [
    { name: "React", icon: <FaReact />, level: 95 },
    { name: "Node.js", icon: <FaNodeJs />, level: 92 },
    { name: "JavaScript", icon: <SiJavascript />, level: 98 },
    { name: "TypeScript", icon: <SiTypescript />, level: 90 },
    { name: "Python", icon: <FaPython />, level: 85 },
    { name: "MongoDB", icon: <SiMongodb />, level: 88 },
    { name: "PostgreSQL", icon: <SiPostgresql />, level: 87 },
    { name: "Docker", icon: <FaDocker />, level: 83 },
    { name: "AWS", icon: <FaAws />, level: 80 },
    { name: "GraphQL", icon: <SiGraphql />, level: 85 },
    { name: "Kubernetes", icon: <SiKubernetes />, level: 75 },
    { name: "Database Design", icon: <FaDatabase />, level: 90 },
  ];

  return (
    <section className="section skills-section">
      <h2 className="section-title">Technical Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card card">
            <div className="skill-icon">{skill.icon}</div>
            <h3 className="skill-name">{skill.name}</h3>
            <div className="skill-bar">
              <div
                className="skill-progress"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
            <span className="skill-level">{skill.level}%</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
