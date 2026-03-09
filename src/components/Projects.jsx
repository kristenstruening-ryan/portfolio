import React from "react";
import { motion } from "framer-motion";
import "./Projects.css";
import placeholderImg from "../assets/placeholder.jpg";

const projects = [
  {
    id: 1,
    title: "Project One",
    description: "First project",
    stack: "tech stack here",
    link: "https://link.com",
    image: placeholderImg,
  },
  {
    id: 2,
    title: "Project Two",
    description: "Second project",
    stack: "tech stack here",
    link: "https://link.com",
    image: placeholderImg,
  },
  {
    id: 3,
    title: "Project Three",
    description: "Third project",
    stack: "tech stack here",
    link: "https://link.com",
    image: placeholderImg,
  },
  {
    id: 4,
    title: "Project Four",
    description: "Forth project",
    stack: "tech stack here",
    link: "https://link.com",
    image: placeholderImg,
  },
];

const Projects = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="projects-section"
      id="projects"
    >
      <h2 className="section-title">My Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            key={project.id}
            className="project-card"
          >
            <img
              src={project.image}
              alt={project.title}
              className="project.img"
            />
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span className="stack-text">Stack: {project.stack}</span>
            </div>
          </a>
        ))}
      </div>
    </motion.section>
  );
};

export default Projects;
