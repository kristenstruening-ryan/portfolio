import React from "react";
import { motion } from "framer-motion";
import "./About.css";
import profilePic from "../assets/profile-pic.jpg";

const About = () => {
  const skills = [
    "JavaScript",
    "TypeScript",
    "Python",
    "Node.js",
    "React",
    "Redux",
    "AWS",
    "CSS3",
    "HTML5",
    "PostgreSQL",
    "SQL & NoSWL",
    "Prisma",
    "SQLAlchemy",
    "Sequelize",
    "Tailwind",
    "FastAPI",
    "Github",
    "Google Cloud",
    "MaterialUI",
    'Flask',

  ];
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="about-section"
      id="about"
    >
      <div className="about-container">
        <div className="about-image">
          <img src={profilePic} alt="Kristen Struening-Ryan" />
        </div>
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            I am a Junior Full-Stack Developer with a passion for building
            clean, functional, and user-centered applications. With a background
            in JavaScript, Python, and React, I love tackling complex problems
            and turning them into seamless digital experiences.
          </p>
          <p>
            When I'm not coding, you can find me spending time with my family,
            corralling my dogs, or exploring the beautiful PNW.
          </p>
          <h3 className="skills-title">Technical Stack</h3>
          <div className="skills-container">
            {skills.map((skill) => (
              <span key={skill} className="skill-badge" title={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
