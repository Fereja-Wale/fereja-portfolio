
import React from "react";
import hero5 from "../images/hero-5.png";
import { motion } from "framer-motion";
import Resume from "../images/resume.pdf";

export const Hero = ({ setResumeModal }) => {
  const handleResumeModal = () => {
    setResumeModal(true);
  };

  // Content animation - left side
  const contentVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        duration: 1,
      },
    },
  };

  // Image animation - right side
  const imgVariants = {
    hidden: {
      x: "100vw",
    },
    visible: {
      x: 0,
      transition: {
        delay: 0.5,
        type: "spring",
        stiffness: 60,
      },
    },
  };

  return (
    <div className="hero-box">
      <motion.div
        className="content"
        variants={contentVariants}
        initial="hidden"
        animate="visible"
      >
        <h3 className="hero-heading">
          Hello, I'm <span className="name">Fereja Wale</span>
        </h3>

        <h3 className="hero-heading">
          DevOps, Systems & Full-Stack Software Engineer
        </h3>

        <p
          style={{
            color: "#cbd5e1",
            fontSize: "1.05rem",
            lineHeight: "1.7",
            maxWidth: "560px",
            margin: "12px 0 24px 0",
            fontWeight: 400,
          }}
        >
          Software Engineer with 6+ years of experience building scalable
          web applications, managing Windows/Linux server infrastructure,
          optimizing SQL databases, and delivering reliable software
          solutions. Experienced in React, TypeScript, Node.js, Python,
          API integrations, and application deployment. Available for
          remote, contract, and international opportunities.
        </p>

        <a href={Resume} download="Fereja_Wale_Nega_Resume.pdf">
          <button className="view-resume-btn">
            Get My Resume
          </button>
        </a>

      </motion.div>

      <motion.div
        className="hero-img"
        variants={imgVariants}
        initial="hidden"
        animate="visible"
      >
        <img src={hero5} alt="Fereja Wale - Software Engineer" />
      </motion.div>
    </div>
  );
};
