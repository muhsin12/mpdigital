import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./Projects.css";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-featured e-commerce platform with real-time inventory management, payment integration, and admin dashboard.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "#",
      demo: "#",
    },
    {
      title: "Task Management App",
      description:
        "Collaborative task management application with real-time updates, team collaboration features, and analytics.",
      tech: ["React", "TypeScript", "GraphQL", "PostgreSQL"],
      github: "#",
      demo: "#",
    },
    {
      title: "Social Media Dashboard",
      description:
        "Analytics dashboard for social media metrics with data visualization and automated reporting.",
      tech: ["React", "Python", "FastAPI", "AWS"],
      github: "#",
      demo: "#",
    },
    {
      title: "Real-Time Chat Application",
      description:
        "Scalable chat application with WebSocket support, file sharing, and group chat functionality.",
      tech: ["React", "Node.js", "Socket.io", "Redis"],
      github: "#",
      demo: "#",
    },
    {
      title: "AI Content Generator",
      description:
        "AI-powered content generation tool for marketing and creative writing with customizable templates.",
      tech: ["React", "Python", "OpenAI", "Docker"],
      github: "#",
      demo: "#",
    },
    {
      title: "DevOps Automation Tool",
      description:
        "CI/CD pipeline automation tool with Docker integration and cloud deployment capabilities.",
      tech: ["Node.js", "Docker", "Kubernetes", "AWS"],
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section className="section projects-section">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card card">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tech">
              {project.tech.map((tech, i) => (
                <span key={i} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
            <div className="project-links">
              <a href={project.github} className="project-link">
                <FaGithub /> Code
              </a>
              <a href={project.demo} className="project-link">
                <FaExternalLinkAlt /> Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
