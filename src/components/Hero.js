
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import hero5 from '../images/hero-5.png';
import Resume from '../images/resume.pdf';

export const Hero = ({ setResumeModal }) => {
    const roles = [
        'Software Engineering & Infrastructure',
        'Full-Stack Development',
        'Systems & Server Administration',
        'Backend & API Integration'
    ];

    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const handleResume = () => {
        if (setResumeModal) {
            setResumeModal(true);
        } else {
            window.open(Resume, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <section className="hero-reference" id="home">
            <div className="hero-reference-background" />

            <div className="hero-reference-inner">

                {/* LEFT CONTENT */}
                <div className="hero-reference-content">

                    <motion.div
                        className="hero-eyebrow"
                        initial={{ opacity: 0, x: -25 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="hero-eyebrow-line" />
                        SOFTWARE · SYSTEMS · ENGINEERING
                    </motion.div>

                    <motion.p
                        className="hero-greeting"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                    >
                        Hello, I'm
                    </motion.p>

                    <motion.h1
                        className="hero-name"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.25 }}
                    >
                        FEREJA <span>WALE.</span>
                    </motion.h1>

                    <motion.div
                        className="hero-title"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        DevOps, Systems
                        <br />
                        <span>& Full-Stack Engineer.</span>
                    </motion.div>

                    <div className="hero-role-wrapper">
                        <span className="hero-role-indicator" />

                        <AnimatePresence mode="wait">
                            <motion.p
                                key={roleIndex}
                                className="hero-rotating-role"
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.35 }}
                            >
                                {roles[roleIndex]}
                            </motion.p>
                        </AnimatePresence>
                    </div>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.55 }}
                    >
                        I build scalable software applications and reliable
                        IT infrastructure, combining software engineering,
                        systems administration, and automation to solve
                        real-world technical challenges.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.7 }}
                    >
                        <button
                            className="hero-resume-button"
                            onClick={handleResume}
                        >
                            Get My Resume
                            <span>↗</span>
                        </button>

                        <a
                            href="#contact"
                            className="hero-contact-button"
                        >
                            Let's Talk
                            <span>→</span>
                        </a>
                    </motion.div>

                    <motion.div
                        className="hero-stats"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.85 }}
                    >
                        <div className="hero-stat">
                            <strong>7+</strong>
                            <span>Years Experience</span>
                        </div>

                        <div className="hero-stat-divider" />

                        <div className="hero-stat">
                            <strong>Full-Stack</strong>
                            <span>Development</span>
                        </div>

                        <div className="hero-stat-divider" />

                        <div className="hero-stat">
                            <strong>IT & Systems</strong>
                            <span>Infrastructure</span>
                        </div>
                    </motion.div>
                </div>

                {/* RIGHT IMAGE */}
                <motion.div
                    className="hero-reference-visual"
                    initial={{ opacity: 0, x: 45 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                >
                    <div className="hero-image-accent" />

                    <img
                        src={hero5}
                        alt="Fereja Wale - DevOps, Systems and Full-Stack Software Engineer"
                        className="hero-reference-image"
                    />

                    <div className="hero-image-caption">
                        <span className="hero-caption-dot" />
                        SOFTWARE · INFRASTRUCTURE · DELIVERY
                    </div>
                </motion.div>

            </div>

            <style>{`
                .hero-reference {
                    --hero-navy: #061a3c;
                    --hero-blue: #123f83;
                    --hero-bright-blue: #2365c5;
                    --hero-cyan: #20b7df;
                    --hero-white: #f7f8fc;
                    --hero-muted: #c2d0e1;
                    --hero-orange: #f0a36e;

                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    min-height: 790px;
                    overflow: hidden;
                    display: flex;
                    align-items: center;

                    background: linear-gradient(
                        110deg,
                        #061a3c 0%,
                        #0b2c61 43%,
                        #174b98 75%,
                        #2365b8 100%
                    );

                    border: 1px solid rgba(68, 157, 229, .3);
                    box-sizing: border-box;
                }

                .hero-reference-background {
                    position: absolute;
                    inset: 0;
                    z-index: -1;
                    pointer-events: none;

                    background:
                        radial-gradient(
                            ellipse at 75% 45%,
                            rgba(37, 132, 232, .24),
                            transparent 48%
                        ),
                        radial-gradient(
                            ellipse at 5% 90%,
                            rgba(22, 183, 223, .10),
                            transparent 35%
                        );
                }

                .hero-reference-inner {
                    width: 100%;
                    max-width: 1450px;
                    min-height: 790px;
                    margin: 0 auto;
                    padding: 85px 7%;
                    box-sizing: border-box;

                    display: grid;
                    grid-template-columns: 1.12fr .88fr;
                    align-items: center;
                    gap: 45px;
                }

                /* LEFT SIDE */

                .hero-reference-content {
                    position: relative;
                    z-index: 2;
                    max-width: 720px;
                }

                .hero-eyebrow {
                    display: flex;
                    align-items: center;
                    gap: 13px;
                    margin-bottom: 40px;

                    color: #b8d3eb;
                    font-size: .76rem;
                    font-weight: 850;
                    letter-spacing: 2.5px;
                }

                .hero-eyebrow-line {
                    width: 42px;
                    height: 3px;
                    flex-shrink: 0;
                    border-radius: 5px;
                    background: linear-gradient(
                        90deg,
                        #f0a36e,
                        #20c2d5
                    );
                }

                .hero-greeting {
                    margin: 0 0 17px;
                    color: #dce8f4;
                    font-size: clamp(1.35rem, 2.3vw, 2rem);
                    font-weight: 550;
                }

                .hero-name {
                    margin: 0 0 22px;
                    color: #f8f8f5;
                    font-size: clamp(3.5rem, 7.2vw, 6.5rem);
                    font-weight: 950;
                    line-height: .98;
                    letter-spacing: -4px;
                }

                .hero-name span {
                    background: linear-gradient(
                        105deg,
                        #f0a36e,
                        #f2c58e,
                        #68d0c2
                    );
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                }

                .hero-title {
                    color: #f5f7fb;
                    font-size: clamp(2.3rem, 5vw, 4.5rem);
                    font-weight: 800;
                    line-height: 1.13;
                    letter-spacing: -2.5px;
                }

                .hero-title span {
                    color: #dceaf8;
                }

                /* ROTATING ROLE */

                .hero-role-wrapper {
                    min-height: 40px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-top: 25px;
                }

                .hero-role-indicator {
                    width: 8px;
                    height: 8px;
                    flex-shrink: 0;
                    border-radius: 50%;
                    background: #43d8c3;
                    box-shadow: 0 0 13px rgba(67, 216, 195, .65);
                }

                .hero-rotating-role {
                    margin: 0;
                    color: #56d5d1;
                    font-size: 1.05rem;
                    font-weight: 750;
                    letter-spacing: .3px;
                }

                .hero-description {
                    max-width: 600px;
                    margin: 20px 0 30px;
                    color: var(--hero-muted);
                    font-size: 1rem;
                    line-height: 1.9;
                }

                /* BUTTONS */

                .hero-actions {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 17px;
                }

                .hero-resume-button,
                .hero-contact-button {
                    min-height: 54px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 15px;
                    padding: 0 25px;
                    border-radius: 5px;
                    font-family: inherit;
                    font-size: .96rem;
                    font-weight: 800;
                    text-decoration: none;
                    cursor: pointer;
                    transition: transform .25s ease,
                                background .25s ease,
                                border-color .25s ease,
                                box-shadow .25s ease;
                }

                .hero-resume-button {
                    border: 1px solid #27b8e3;
                    background: linear-gradient(
                        110deg,
                        #19a8d5,
                        #2468cb
                    );
                    color: white;
                    box-shadow: 0 8px 25px rgba(0, 151, 225, .2);
                }

                .hero-resume-button:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 13px 30px rgba(0, 151, 225, .35);
                }

                .hero-resume-button span,
                .hero-contact-button span {
                    font-size: 1.15rem;
                }

                .hero-contact-button {
                    color: #f5f8fc;
                    border: 1px solid rgba(255,255,255,.55);
                    background: rgba(255,255,255,.035);
                }

                .hero-contact-button:hover {
                    transform: translateY(-4px);
                    border-color: #36c8e6;
                    background: rgba(255,255,255,.1);
                }

                /* STATS */

                .hero-stats {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 22px;
                    margin-top: 55px;
                }

                .hero-stat {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                }

                .hero-stat strong {
                    color: #ffffff;
                    font-size: 1rem;
                    font-weight: 850;
                }

                .hero-stat span {
                    color: #aebfd4;
                    font-size: .78rem;
                }

                .hero-stat-divider {
                    width: 1px;
                    height: 35px;
                    background: rgba(255,255,255,.25);
                }

                /* RIGHT IMAGE */

                .hero-reference-visual {
                    position: relative;
                    width: 100%;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                }

                .hero-image-accent {
                    position: absolute;
                    width: 85%;
                    height: 75%;
                    background: rgba(17, 141, 226, .17);
                    filter: blur(75px);
                    border-radius: 50%;
                    pointer-events: none;
                }

                .hero-reference-image {
                    position: relative;
                    z-index: 1;
                    display: block;
                    width: 100%;
                    max-width: 610px;
                    height: auto;
                    object-fit: contain;

                    /* Keep the image clean and rectangular */
                    border: none;
                    border-radius: 0;
                    box-shadow: none;
                    transform: none;
                }

                .hero-image-caption {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-top: 25px;
                    color: #b8d5ec;
                    font-size: .68rem;
                    font-weight: 800;
                    letter-spacing: 2px;
                }

                .hero-caption-dot {
                    width: 7px;
                    height: 7px;
                    border-radius: 50%;
                    background: #4cddc4;
                }

                /* TABLET */

                @media (max-width: 1050px) {
                    .hero-reference,
                    .hero-reference-inner {
                        min-height: 700px;
                    }

                    .hero-reference-inner {
                        padding: 75px 5%;
                        gap: 25px;
                    }

                    .hero-name {
                        font-size: clamp(3.3rem, 7vw, 5.5rem);
                    }

                    .hero-title {
                        font-size: clamp(2.3rem, 4.7vw, 3.7rem);
                    }

                    .hero-stats {
                        gap: 14px;
                    }
                }

                /* MOBILE */

                @media (max-width: 760px) {
                    .hero-reference,
                    .hero-reference-inner {
                        min-height: auto;
                    }

                    .hero-reference-inner {
                        grid-template-columns: 1fr;
                        gap: 50px;
                        padding: 75px 7% 65px;
                    }

                    .hero-reference-content {
                        max-width: 100%;
                    }

                    .hero-eyebrow {
                        margin-bottom: 30px;
                        font-size: .66rem;
                        letter-spacing: 1.7px;
                    }

                    .hero-greeting {
                        font-size: 1.3rem;
                    }

                    .hero-name {
                        font-size: clamp(3rem, 11vw, 5rem);
                        letter-spacing: -2.5px;
                    }

                    .hero-title {
                        font-size: clamp(2.2rem, 8vw, 3.7rem);
                        letter-spacing: -1.5px;
                    }

                    .hero-description {
                        font-size: .95rem;
                    }

                    .hero-reference-visual {
                        max-width: 550px;
                        margin: 0 auto;
                    }

                    .hero-reference-image {
                        max-width: 100%;
                    }

                    .hero-stats {
                        margin-top: 40px;
                        gap: 15px;
                    }
                }

                @media (max-width: 430px) {
                    .hero-reference-inner {
                        padding: 60px 6% 55px;
                    }

                    .hero-name {
                        font-size: 2.9rem;
                    }

                    .hero-title {
                        font-size: 2.15rem;
                    }

                    .hero-actions {
                        align-items: stretch;
                        flex-direction: column;
                    }

                    .hero-resume-button,
                    .hero-contact-button {
                        width: 100%;
                        box-sizing: border-box;
                    }

                    .hero-stats {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                    }

                    .hero-stat-divider {
                        display: none;
                    }

                    .hero-image-caption {
                        font-size: .57rem;
                        letter-spacing: 1.2px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .hero-reference *,
                    .hero-reference *::before,
                    .hero-reference *::after {
                        animation-duration: .01ms !important;
                        transition-duration: .01ms !important;
                    }
                }
            `}</style>
        </section>
    );
};
