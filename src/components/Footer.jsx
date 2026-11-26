import React from "react";
import { FaLinkedin, FaGithub, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/yvrjbhatiya/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="https://github.com/yvrjbhatiya" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
        </div>
        <p>&copy; {currentYear} Yuvraj. All rights reserved.</p>
        <a href="#home" className="to-top" aria-label="Back to top">
          <FaArrowUp />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
