
import React from 'react';
import { motion } from 'framer-motion';

import hero5 from '../images/hero-5.png';
import Resume from '../images/resume.pdf';

export const Hero = ({ setResumeModal }) => {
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

                    <motion.p
                        className="hero-greeting"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        Hello, I'm
                    </motion.p>

                    {/* NAME */}
                    <motion.h1
                        className="hero-name"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        FEREJA <span>WALE.</span>
                    </motion.h1>

                    {/* STATIC GLOWING 3D PROFESSIONAL TITLE */}
                    <motion.div
                        className="hero-title-block"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                    >
                        <div className="hero-title">
                            <span className="hero-title-line hero-3d-devops">
                                DevOps,
                            </span>

                            <span className="hero-title-line hero-3d-systems">
                                Systems &
                            </span>

                            <span className="hero-title-line hero-3d-fullstack">
                                Full-Stack Engineer.
                            </span>
                        </div>
                    </motion.div>

                    {/* DESCRIPTION */}
                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        I build web applications, integrate backend services,
                        manage databases, and administer IT systems. I combine
                        software development and infrastructure experience to
                        deliver practical technical solutions.
                    </motion.p>

                    {/* BUTTONS */}
                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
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

                    {/* EXPERIENCE STATISTICS */}
                    <motion.div
                        className="hero-stats"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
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
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <div className="hero-image-accent" />

                    <img
                        src={hero5}
                        alt="Software engineering, DevOps and IT infrastructure"
                        className="hero-reference-image"
                    />

                    <div className="hero-image-caption">
                        <span className="hero-caption-dot" />
                        SOFTWARE · INFRASTRUCTURE · DELIVERY
                    </div>
                </motion.div>

            </div>

            <style>{`

                /* =====================================
                   HERO BACKGROUND
                ===================================== */

                .hero-reference {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    min-height: 720px;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    background: linear-gradient(
                        112deg,
                        #06152f 0%,
                        #0a2857 42%,
                        #164b91 76%,
                        #2365b8 100%
                    );
                    border: none;
                    box-sizing: border-box;
                }

                .hero-reference-background {
                    position: absolute;
                    inset: 0;
                    z-index: -1;
                    pointer-events: none;
                    background:
                        radial-gradient(
                            ellipse at 76% 48%,
                            rgba(0, 190, 255, .20),
                            transparent 45%
                        ),
                        radial-gradient(
                            ellipse at 8% 85%,
                            rgba(0, 229, 237, .10),
                            transparent 38%
                        );
                }

                .hero-reference-inner {
                    width: 100%;
                    max-width: 1500px;
                    min-height: 720px;
                    margin: 0 auto;
                    padding: 75px 6%;
                    box-sizing: border-box;
                    display: grid;
                    grid-template-columns:
                        minmax(0, 1.05fr)
                        minmax(0, .95fr);
                    align-items: center;
                    gap: 35px;
                }

                /* =====================================
                   LEFT CONTENT
                ===================================== */

                .hero-reference-content {
                    position: relative;
                    z-index: 2;
                    width: 100%;
                    max-width: 680px;
                    min-width: 0;
                }

                .hero-greeting {
                    margin: 0 0 10px;
                    color: #dce9f8;
                    font-size: 1.15rem;
                    font-weight: 500;
                }

                /* =====================================
                   NAME
                ===================================== */

                .hero-name {
                    margin: 0 0 30px;
                    color: #f8fbff;
                    font-size: clamp(2.8rem, 5.1vw, 4.8rem);
                    font-weight: 950;
                    line-height: 1.05;
                    letter-spacing: -2.5px;
                }

                .hero-name span {
                    display: inline-block;
                    background: linear-gradient(
                        105deg,
                        #ffad79 5%,
                        #f4c18e 45%,
                        #54e6d2 100%
                    );
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                }

                /* =====================================
                   STATIC GLOWING 3D TITLE
                   NO WOBBLE / NO SHAKE / NO ROTATION
                ===================================== */

                .hero-title {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 2px;
                    font-size: clamp(2rem, 3.5vw, 3.3rem);
                    font-weight: 950;
                    line-height: 1.16;
                    letter-spacing: -1.8px;
                }

                .hero-title-line {
                    display: block;
                    position: relative;
                    transform: none !important;
                    animation: none !important;
                    will-change: auto;
                }

                .hero-3d-devops {
                    color: #050505;
                    text-shadow:
                        1px 1px 0 #514400,
                        2px 2px 0 #332b00,
                        3px 3px 0 #171300,
                        0 0 5px #ffe600,
                        0 0 12px #ffe600,
                        0 0 24px rgba(255, 230, 0, .95),
                        0 0 40px rgba(255, 220, 0, .75);
                }

                .hero-3d-systems {
                    color: #050505;
                    text-shadow:
                        1px 1px 0 #514400,
                        2px 2px 0 #332b00,
                        3px 3px 0 #171300,
                        0 0 5px #ffe600,
                        0 0 12px #ffe600,
                        0 0 24px rgba(255, 230, 0, .95),
                        0 0 40px rgba(255, 220, 0, .75);
                }

                .hero-3d-fullstack {
                    color: #050505;
                    text-shadow:
                        1px 1px 0 #514400,
                        2px 2px 0 #332b00,
                        3px 3px 0 #171300,
                        0 0 5px #ffe600,
                        0 0 12px #ffe600,
                        0 0 24px rgba(255, 230, 0, .95),
                        0 0 40px rgba(255, 220, 0, .75);
                }

                /* =====================================
                   DESCRIPTION
                ===================================== */

                .hero-description {
                    max-width: 560px;
                    margin: 28px 0 25px;
                    color: #bdcce0;
                    font-size: .9rem;
                    line-height: 1.85;
                    font-weight: 400;
                }

                /* =====================================
                   BUTTONS
                ===================================== */

                .hero-actions {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 14px;
                }

                .hero-resume-button,
                .hero-contact-button {
                    min-height: 48px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 13px;
                    padding: 0 22px;
                    border-radius: 5px;
                    font-family: inherit;
                    font-size: .88rem;
                    font-weight: 750;
                    text-decoration: none;
                    cursor: pointer;
                    transition:
                        transform .25s ease,
                        background .25s ease,
                        border-color .25s ease,
                        box-shadow .25s ease;
                }

                .hero-resume-button {
                    border: 1px solid #00d9ec;
                    background: linear-gradient(
                        110deg,
                        #08a9d3,
                        #2468cb
                    );
                    color: white;
                    box-shadow: 0 5px 22px rgba(0, 190, 230, .2);
                }

                .hero-resume-button:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 9px 28px rgba(0, 220, 240, .3);
                }

                .hero-contact-button {
                    color: #f5f8fc;
                    border: 1px solid rgba(255,255,255,.4);
                    background: rgba(255,255,255,.035);
                }

                .hero-contact-button:hover {
                    transform: translateY(-3px);
                    border-color: #00e5ed;
                    background: rgba(0, 229, 237, .09);
                }

                .hero-resume-button span,
                .hero-contact-button span {
                    font-size: 1.05rem;
                }

                /* =====================================
                   STATISTICS
                ===================================== */

                .hero-stats {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 20px;
                    margin-top: 38px;
                }

                .hero-stat {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }

                .hero-stat strong {
                    color: #ffffff;
                    font-size: .94rem;
                    font-weight: 850;
                }

                .hero-stat span {
                    color: #b6c9df;
                    font-size: .72rem;
                }

                .hero-stat-divider {
                    width: 1px;
                    height: 31px;
                    background: rgba(255,255,255,.23);
                }

                /* =====================================
                   RIGHT IMAGE
                ===================================== */

                .hero-reference-visual {
                    position: relative;
                    width: 100%;
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    overflow: visible;
                }

                .hero-image-accent {
                    position: absolute;
                    width: 90%;
                    height: 80%;
                    background: rgba(0, 190, 255, .23);
                    filter: blur(85px);
                    border-radius: 50%;
                    pointer-events: none;
                }

                .hero-reference-image {
                    position: relative;
                    z-index: 1;
                    display: block;
                    width: 115%;
                    max-width: 720px;
                    height: auto;
                    object-fit: contain;
                    border: none;
                    outline: none;
                    border-radius: 0;
                    box-shadow: none;
                    transform: none;
                    mix-blend-mode: screen;
                }

                .hero-image-caption {
                    position: relative;
                    z-index: 2;
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    margin-top: 18px;
                    color: #c1ddf3;
                    font-size: .62rem;
                    font-weight: 800;
                    letter-spacing: 1.7px;
                }

                .hero-caption-dot {
                    width: 7px;
                    height: 7px;
                    border-radius: 50%;
                    background: #00e5ed;
                    box-shadow: 0 0 10px rgba(0, 229, 237, .8);
                }

                /* =====================================
                   TABLET
                ===================================== */

                @media (max-width: 1050px) {
                    .hero-reference,
                    .hero-reference-inner {
                        min-height: 680px;
                    }

                    .hero-reference-inner {
                        padding: 70px 5%;
                        gap: 25px;
                    }

                    .hero-name {
                        font-size: clamp(2.7rem, 5.8vw, 4.2rem);
                    }

                    .hero-title {
                        font-size: clamp(1.8rem, 3.5vw, 2.8rem);
                    }

                    .hero-reference-image {
                        width: 110%;
                    }

                    .hero-stats {
                        gap: 13px;
                    }
                }

                /* =====================================
                   MOBILE
                ===================================== */

                @media (max-width: 760px) {
                    .hero-reference,
                    .hero-reference-inner {
                        min-height: auto;
                    }

                    .hero-reference-inner {
                        grid-template-columns: minmax(0, 1fr);
                        gap: 42px;
                        padding: 65px 7% 55px;
                    }

                    .hero-reference-content {
                        max-width: 100%;
                    }

                    .hero-greeting {
                        font-size: 1.05rem;
                    }

                    .hero-name {
                        font-size: clamp(2.8rem, 10vw, 4rem);
                        letter-spacing: -1.8px;
                    }

                    .hero-title {
                        font-size: clamp(1.9rem, 7.2vw, 2.8rem);
                        letter-spacing: -1px;
                    }

                    .hero-description {
                        font-size: .88rem;
                    }

                    .hero-reference-visual {
                        max-width: 600px;
                        margin: 0 auto;
                    }

                    .hero-reference-image {
                        width: 100%;
                        max-width: 600px;
                    }

                    .hero-stats {
                        margin-top: 35px;
                        gap: 15px;
                    }
                }

                @media (max-width: 430px) {
                    .hero-reference-inner {
                        padding: 55px 6% 48px;
                    }

                    .hero-name {
                        font-size: 2.65rem;
                    }

                    .hero-title {
                        font-size: 1.85rem;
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
                        font-size: .53rem;
                        letter-spacing: 1px;
                    }
                }

            `}</style>
        </section>
    );
};

export default Hero;
