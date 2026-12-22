
import React from "react";
import { motion } from "framer-motion";
import hero5 from "../images/hero-5.png";
import Resume from "../images/resume.pdf";

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.16,
            delayChildren: 0.2,
        },
    },
};

const textVariants = {
    hidden: {
        opacity: 0,
        y: 25,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: "easeOut",
        },
    },
};

export const Hero = () => {
    return (
        <section className="hero-box hero-premium">

            <style>{`
                .hero-premium {
                    position: relative;
                    isolation: isolate;
                    display: grid;
                    grid-template-columns: 1.08fr 0.92fr;
                    align-items: center;
                    gap: 35px;
                    width: 100%;
                    min-height: 620px;
                    box-sizing: border-box;
                    padding: 75px max(7%, calc((100% - 1250px) / 2));
                    overflow: hidden;
                    background:
                        radial-gradient(
                            ellipse at 82% 48%,
                            rgba(29, 174, 222, 0.13),
                            transparent 38%
                        ),
                        linear-gradient(
                            110deg,
                            #031a3b 0%,
                            #123d7c 55%,
                            #2059ad 100%
                        );
                }

                /* Subtle background lighting */

                .hero-premium::before {
                    content: "";
                    position: absolute;
                    width: 480px;
                    height: 480px;
                    top: 5%;
                    right: 5%;
                    border-radius: 50%;
                    background: rgba(29, 174, 222, 0.09);
                    filter: blur(100px);
                    z-index: -1;
                    pointer-events: none;
                }

                .hero-premium::after {
                    content: "";
                    position: absolute;
                    inset: 0;
                    background-image: radial-gradient(
                        rgba(255,255,255,0.12) 0.7px,
                        transparent 0.7px
                    );
                    background-size: 32px 32px;
                    opacity: 0.16;
                    z-index: -1;
                    pointer-events: none;
                }

                /* Left content */

                .hero-premium .content {
                    position: relative;
                    z-index: 2;
                    width: 100%;
                    max-width: 650px;
                }

                .hero-availability {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 9px 15px;
                    margin-bottom: 25px;
                    border: 1px solid rgba(56, 189, 248, 0.28);
                    border-radius: 30px;
                    background: rgba(8, 30, 60, 0.45);
                    color: #c9e9f7;
                    font-size: 12px;
                    font-weight: 500;
                    letter-spacing: 0.7px;
                }

                .hero-availability-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #35d69a;
                    box-shadow: 0 0 12px rgba(53, 214, 154, 0.8);
                    animation: heroPulse 2s ease-in-out infinite;
                }

                .hero-premium .hero-heading {
                    color: #f8fafc;
                    font-size: clamp(24px, 3vw, 37px);
                    font-weight: 600;
                    line-height: 1.25;
                    letter-spacing: -1px;
                    margin: 0 0 13px;
                }

                .hero-premium .hero-heading:first-of-type {
                    font-size: clamp(29px, 3.5vw, 43px);
                    font-weight: 500;
                }

                .hero-premium .name {
                    color: #fbbf24;
                    font-weight: 700;
                }

                .hero-description {
                    max-width: 560px;
                    margin: 22px 0 30px;
                    color: #cbd5e1;
                    font-size: 16px;
                    line-height: 1.85;
                    font-weight: 400;
                }

                .hero-actions {
                    display: flex;
                    align-items: center;
                    gap: 18px;
                    flex-wrap: wrap;
                }

                .hero-premium .view-resume-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    min-height: 52px;
                    padding: 0 27px;
                    border: 1px solid #38bdf8;
                    border-radius: 6px;
                    background: #19a9d5;
                    color: #fff;
                    font-size: 15px;
                    font-weight: 600;
                    text-decoration: none;
                    cursor: pointer;
                    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.16);
                    transition: background 0.25s ease,
                                box-shadow 0.25s ease;
                }

                .hero-premium .view-resume-btn:hover {
                    background: #078fbd;
                    box-shadow: 0 10px 30px rgba(29, 174, 222, 0.3);
                }

                .hero-resume-arrow {
                    font-size: 19px;
                    line-height: 1;
                    transition: transform 0.25s ease;
                }

                .hero-premium .view-resume-btn:hover .hero-resume-arrow {
                    transform: translateX(4px);
                }

                /* Right illustration */

                .hero-premium .hero-img {
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 100%;
                    min-width: 0;
                    z-index: 1;
                }

                .hero-premium .hero-img img {
                    position: relative;
                    z-index: 2;
                    display: block;
                    width: 100%;
                    max-width: 490px;
                    height: auto;
                    object-fit: contain;
                    filter: drop-shadow(0 25px 35px rgba(0,0,0,0.18));
                    animation: heroImageFloat 5s ease-in-out infinite;
                }

                .hero-image-glow {
                    position: absolute;
                    width: 65%;
                    aspect-ratio: 1;
                    border-radius: 50%;
                    background: rgba(45, 212, 240, 0.13);
                    filter: blur(65px);
                }

                /* Floating technology labels */

                .hero-tech-label {
                    position: absolute;
                    z-index: 3;
                    padding: 9px 14px;
                    border: 1px solid rgba(125, 211, 252, 0.3);
                    border-radius: 8px;
                    background: rgba(4, 26, 58, 0.8);
                    color: #d8f5ff;
                    font-size: 12px;
                    font-weight: 600;
                    letter-spacing: 0.5px;
                    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
                    backdrop-filter: blur(10px);
                    animation: heroLabelFloat 4s ease-in-out infinite;
                }

                .hero-tech-one {
                    top: 15%;
                    left: 2%;
                }

                .hero-tech-two {
                    top: 30%;
                    right: 0;
                    animation-delay: 1s;
                }

                .hero-tech-three {
                    bottom: 13%;
                    left: 7%;
                    animation-delay: 2s;
                }

                @keyframes heroImageFloat {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-12px);
                    }
                }

                @keyframes heroLabelFloat {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-9px);
                    }
                }

                @keyframes heroPulse {
                    0%, 100% {
                        opacity: 1;
                        box-shadow: 0 0 12px rgba(53, 214, 154, 0.8);
                    }
                    50% {
                        opacity: 0.5;
                        box-shadow: 0 0 4px rgba(53, 214, 154, 0.4);
                    }
                }

                /* Tablet */

                @media (max-width: 900px) {
                    .hero-premium {
                        grid-template-columns: 1fr 0.8fr;
                        gap: 15px;
                        padding: 65px 5%;
                        min-height: 550px;
                    }

                    .hero-premium .hero-img img {
                        max-width: 380px;
                    }

                    .hero-tech-label {
                        font-size: 10px;
                        padding: 7px 10px;
                    }

                    .hero-description {
                        font-size: 15px;
                    }
                }

                /* Mobile */

                @media (max-width: 650px) {
                    .hero-premium {
                        grid-template-columns: 1fr;
                        gap: 25px;
                        padding: 65px 7% 50px;
                        text-align: center;
                    }

                    .hero-premium .content {
                        margin: 0 auto;
                    }

                    .hero-availability {
                        margin-bottom: 20px;
                        font-size: 11px;
                    }

                    .hero-premium .hero-heading,
                    .hero-premium .hero-heading:first-of-type {
                        font-size: clamp(25px, 7vw, 34px);
                        line-height: 1.3;
                    }

                    .hero-description {
                        margin: 18px auto 25px;
                        font-size: 14px;
                        line-height: 1.8;
                    }

                    .hero-actions {
                        justify-content: center;
                    }

                    .hero-premium .hero-img {
                        max-width: 400px;
                        margin: 0 auto;
                    }

                    .hero-premium .hero-img img {
                        max-width: 330px;
                    }

                    .hero-tech-one {
                        left: 0;
                    }

                    .hero-tech-two {
                        right: 0;
                    }
                }

                @media (max-width: 380px) {
                    .hero-premium {
                        padding: 50px 5% 40px;
                    }

                    .hero-premium .hero-img img {
                        max-width: 270px;
                    }

                    .hero-tech-label {
                        font-size: 9px;
                        padding: 6px 8px;
                    }
                }

                /* Accessibility */

                @media (prefers-reduced-motion: reduce) {
                    .hero-premium *,
                    .hero-premium *::before,
                    .hero-premium *::after {
                        animation: none !important;
                        transition: none !important;
                    }
                }
            `}</style>

            {/* Hero content */}

            <motion.div
                className="content"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >

                <motion.div
                    className="hero-availability"
                    variants={textVariants}
                >
                    <span className="hero-availability-dot" />
                    OPEN TO REMOTE & CONTRACT OPPORTUNITIES
                </motion.div>

                <motion.h1
                    className="hero-heading"
                    variants={textVariants}
                >
                    Hello, I'm{" "}
                    <span className="name">Fereja Wale</span>
                </motion.h1>

                <motion.h2
                    className="hero-heading"
                    variants={textVariants}
                >
                    DevOps, Systems & Full-Stack Software Engineer
                </motion.h2>

                <motion.p
                    className="hero-description"
                    variants={textVariants}
                >
                    I build scalable software applications and reliable IT
                    infrastructure, combining software engineering, systems
                    administration, and automation to solve real-world
                    technical challenges.
                </motion.p>

                <motion.div
                    className="hero-actions"
                    variants={textVariants}
                >
                    <motion.a
                        className="view-resume-btn"
                        href={Resume}
                        download="Fereja_Wale_Nega_Resume.pdf"
                        whileHover={{ y: -3, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        Get My Resume
                        <span className="hero-resume-arrow">→</span>
                    </motion.a>
                </motion.div>

            </motion.div>

            {/* Hero illustration */}

            <motion.div
                className="hero-img"
                initial={{
                    opacity: 0,
                    x: 70,
                }}
                animate={{
                    opacity: 1,
                    x: 0,
                }}
                transition={{
                    duration: 1,
                    delay: 0.4,
                    ease: "easeOut",
                }}
            >
                <div className="hero-image-glow" />

                <span className="hero-tech-label hero-tech-one">
                    SOFTWARE
                </span>

                <span className="hero-tech-label hero-tech-two">
                    SYSTEMS
                </span>

                <span className="hero-tech-label hero-tech-three">
                    AUTOMATION
                </span>

                <img
                    src={hero5}
                    alt="Software engineer working on application development"
                />
            </motion.div>

        </section>
    );
};
