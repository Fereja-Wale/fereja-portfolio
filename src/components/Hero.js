
import React from "react";
import hero5 from "../images/hero-5.png";
import { motion } from "framer-motion";
import Resume from "../images/resume.pdf";

export const Hero = ({ setResumeModal }) => {

  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3,
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const imgVariants = {
    hidden: {
      opacity: 0,
      x: 80,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.5,
        duration: 0.9,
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
          className="hero-description"
          style={{
            color: "#cbd5e1",
            fontSize: "1.05rem",
            lineHeight: "1.8",
            maxWidth: "550px",
            margin: "16px 0 28px",
            fontWeight: 400,
          }}
        >
          I build scalable software applications and reliable IT
          infrastructure, combining software engineering, systems
          administration, and automation to solve real-world technical
          challenges.

        </p>

        <a
          href={Resume}
          download="Fereja_Wale_Nega_Resume.pdf"
        >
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
        <img
          src={hero5}
          alt="Fereja Wale - DevOps, Systems and Full-Stack Software Engineer"
        />
      </motion.div>

    </div>
  );
};
