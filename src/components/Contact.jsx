import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="contact-section"
      id="contact"
    >
      <h2 className="section-title">Get In Touch</h2>
      <p>
        I'm currently looking for new opportunities. Whether you have a question
        or just want to say hi, my inbox is always open!
      </p>
      <div className="contact-links">
        <a
          href="mailto:kristen.struening.ryan@gmail.com"
          className="contact-item"
        >
          <FaEnvelope /> <span>Email</span>
        </a>
        <a
          href="https://www.linkedin.com/in/kristen-struening-ryan-2794a33b2/"
          target="_blank"
          rel="noreferrer"
          className="contact-item"
        >
          <FaLinkedin /> <span>LinkedIn</span>
        </a>
        <a
          href="https://github.com/kristenstruening-ryan"
          target="_blank"
          rel="noreferrer"
          className="contact-item"
        >
          <FaGithub /> <span>Github</span>
        </a>
      </div>
      <footer className="footer-note">
        <p>© 2026 Kristen Struening-Ryan. Built with React.</p>
      </footer>
    </motion.section>
  );
};

export default Contact;
