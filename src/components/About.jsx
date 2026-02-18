import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="section about-section">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p className="about-paragraph">
            I'm a passionate Full Stack Developer with over 12 years of
            experience in crafting robust and scalable web applications. My
            journey in software development has equipped me with a deep
            understanding of both frontend and backend technologies.
          </p>
          <p className="about-paragraph">
            Throughout my career, I've had the privilege of working with diverse
            teams on challenging projects, ranging from startups to
            enterprise-level applications. I thrive on solving complex problems
            and turning ideas into reality.
          </p>
          <p className="about-paragraph">
            When I'm not coding, I enjoy staying up-to-date with the latest tech
            trends, contributing to open-source projects, and mentoring aspiring
            developers.
          </p>
        </div>
        <div className="about-stats">
          <div className="stat-card">
            <h3 className="stat-number gradient-text">12+</h3>
            <p className="stat-label">Years Experience</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number gradient-text">100+</h3>
            <p className="stat-label">Projects Completed</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number gradient-text">50+</h3>
            <p className="stat-label">Happy Clients</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
