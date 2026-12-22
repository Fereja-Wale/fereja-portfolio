import React from "react";
import hero5 from "../images/hero-5.png";
import { motion } from "framer-motion";
import Resume from "../images/resume.pdf";

export const Hero = ({ setResumeModal }) => {
  const handleResumeModal = () => {
    setResumeModal(true);
  };

  // content variants leftside
  const contentVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        delay: 1,
        duration: 1,
      },
    },
  };

  // img variants rightside
  const imgVariants = {
    hidden: {
      x: "100vw",
    },
    visible: {
      x: 0,
      transition: {
        delay: 1,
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
        <h3 className="hero-heading">DevOps, Systems & Full-Stack Software Engineer</h3>
        <p
          style={{
            color: "#cbd5e1",
            fontSize: "1.05rem",
            lineHeight: "1.6",
            maxWidth: "540px",
            margin: "12px 0 24px 0",
            fontWeight: 400,
          }}
        >
          Building scalable web apps, APIs, and AI integrations with React, TypeScript,
          Node.js &amp; Python. Available immediately for remote &amp; contract roles.
        </p>
        <a href={Resume} download>
          <button className="view-resume-btn">Get My Resume</button>
        </a>
        {/* <button className="view-resume-btn" onClick={handleResumeModal}>
          Get My
          Resume
        </button> */}
      </motion.div>

      <motion.div
        className="hero-img"
        variants={imgVariants}
        initial="hidden"
        animate="visible"
      >
        <img src={hero5} alt="hero-5" />
      </motion.div>
    </div>
  );
};
