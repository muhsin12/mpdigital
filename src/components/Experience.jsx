import React from "react";
import "./Experience.css";

const Experience = () => {
  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "Tech Company",
      period: "2020 - Present",
      description:
        "Leading development of scalable web applications using React, Node.js, and cloud technologies. Mentoring junior developers and architecting solutions.",
      achievements: [
        "Improved application performance by 40%",
        "Led a team of 5 developers",
        "Implemented CI/CD pipelines",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Startup Inc",
      period: "2017 - 2020",
      description:
        "Developed and maintained multiple web applications from concept to deployment. Worked with modern JavaScript frameworks and cloud infrastructure.",
      achievements: [
        "Built 3 production applications from scratch",
        "Reduced infrastructure costs by 30%",
        "Introduced automated testing",
      ],
    },
    {
      title: "Software Developer",
      company: "Digital Agency",
      period: "2013 - 2017",
      description:
        "Created custom web solutions for clients across various industries. Focused on delivering high-quality, maintainable code.",
      achievements: [
        "Delivered 20+ client projects",
        "Maintained 95% client satisfaction rate",
        "Optimized database queries",
      ],
    },
  ];

  return (
    <section className="section experience-section">
      <h2 className="section-title">Work Experience</h2>
      <div className="timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content card">
              <span className="timeline-period">{exp.period}</span>
              <h3 className="timeline-title">{exp.title}</h3>
              <h4 className="timeline-company gradient-text">{exp.company}</h4>
              <p className="timeline-description">{exp.description}</p>
              <ul className="timeline-achievements">
                {exp.achievements.map((achievement, i) => (
                  <li key={i}>{achievement}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
