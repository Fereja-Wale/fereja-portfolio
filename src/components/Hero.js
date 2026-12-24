
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import hero5 from '../images/hero-5.png';
import Resume from '../images/resume.pdf';

const roles = [
    'DevOps & Deployment Practices',
    'Full-Stack Development',
    'Systems & Server Administration',
    'Backend & API Integration',
    'Software Engineering & Infrastructure'
];

export const Hero = ({ setResumeModal }) => {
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
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="hero-eyebrow-line" />
                        SOFTWARE · SYSTEMS · ENGINEERING
                    </motion.div>

                    <motion.p
                        className="hero-greeting"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                    >
                        Hello, I'm
                    </motion.p>

                    {/* NAME */}
                    <motion.h1
                        className="hero-name"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        FEREJA <span>WALE.</span>
                    </motion.h1>

                    {/* 3D GOLDEN GLOWING TITLE */}
                    <motion.div
                        className="hero-title-block"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.35 }}
                    >
                        <div className="hero-3d-scene">
                            <div className="hero-3d-text">

                                <span
                                    className="hero-3d-line"
                                    data-text="DevOps,"
                                >
                                    DevOps,
                                </span>

                                <span
                                    className="hero-3d-line"
                                    data-text="Systems &"
                                >
                                    Systems &
                                </span>

                                <span
                                    className="hero-3d-line hero-3d-highlight"
                                    data-text="Full-Stack Engineer."
                                >
                                    Full-Stack Engineer.
                                </span>

                            </div>
                        </div>

                        <p className="hero-specialization">
                            Software Development
                            <span className="specialization-dot">✦</span>
                            DevOps & Infrastructure
                        </p>
                    </motion.div>

                    {/* ROTATING EXPERTISE */}
                    <div className="hero-role-wrapper">
                        <span className="hero-role-indicator" />

                        <AnimatePresence mode="wait">
                            <motion.p
                                key={roleIndex}
                                className="hero-rotating-role"
                                initial={{
                                    opacity: 0,
                                    y: 8
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}
                                exit={{
                                    opacity: 0,
                                    y: -8
                                }}
                                transition={{ duration: 0.35 }}
                            >
                                {roles[roleIndex]}
                            </motion.p>
                        </AnimatePresence>
                    </div>

                    {/* DESCRIPTION */}
                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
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
                        transition={{ duration: 0.8, delay: 0.65 }}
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
                        transition={{ duration: 0.8, delay: 0.8 }}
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
                    initial={{ opacity: 0, x: 35 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.35 }}
                >
                    <div className="hero-image-accent" />

                    <img
                        src={hero5}
                        alt="DevOps, software engineering, systems and infrastructure"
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
                    box-sizing: border-box;

                    background: linear-gradient(
                        112deg,
                        #06152f 0%,
                        #0a2857 42%,
                        #164b91 76%,
                        #2365b8 100%
                    );

                    border: none;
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

                .hero-eyebrow {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 27px;

                    color: #c1d9f1;
                    font-size: .68rem;
                    font-weight: 800;
                    letter-spacing: 2.2px;
                }

                .hero-eyebrow-line {
                    width: 38px;
                    height: 3px;
                    flex-shrink: 0;

                    background: linear-gradient(
                        90deg,
                        #f0a36e,
                        #00e5ed
                    );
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
                    margin: 0 0 20px;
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
                   3D GLOWING TEXT
                ===================================== */

                .hero-title-block {
                    width: 100%;
                }

                .hero-3d-scene {
                    display: inline-block;
                    max-width: 100%;

                    perspective: 900px;
                    perspective-origin: 50% 50%;
                }

                .hero-3d-text {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 2px;

                    transform-style: preserve-3d;
                    transform-origin: center center;

                    animation: heroWobble 6s ease-in-out infinite;
                }

                .hero-3d-line {
                    position: relative;
                    display: block;

                    color: #080808;
                    -webkit-text-fill-color: #080808;

                    font-family: 'Raleway', sans-serif;
                    font-size: clamp(2rem, 3.5vw, 3.3rem);
                    font-weight: 950;
                    line-height: 1.16;
                    letter-spacing: -1.8px;

                    transform-style: preserve-3d;
                    transform: translateZ(18px);

                    text-shadow:
                        1px 1px 0 #26200b,
                        2px 2px 0 #1c1708,
                        3px 3px 0 #100d04,
                        4px 4px 0 #080703,
                        0 0 5px #ffd900,
                        0 0 12px #ffdf00,
                        0 0 25px #ffd000,
                        0 0 45px rgba(255, 204, 0, .9);

                    animation: heroGlow 3s ease-in-out infinite alternate;
                }

                .hero-3d-line:nth-child(2) {
                    animation-delay: .5s;
                }

                .hero-3d-line:nth-child(3) {
                    animation-delay: 1s;
                }

                .hero-3d-highlight {
                    color: #080808;
                    -webkit-text-fill-color: #080808;

                    text-shadow:
                        1px 1px 0 #302607,
                        2px 2px 0 #211a06,
                        3px 3px 0 #130f03,
                        4px 4px 0 #080703,
                        0 0 8px #ffe600,
                        0 0 18px #ffdc00,
                        0 0 35px #ffcc00,
                        0 0 55px rgba(255, 204, 0, 1);
                }

                /* 3D ROTATION */

                @keyframes heroWobble {
                    0%, 100% {
                        transform:
                            rotate3d(1, -1, 0, 0deg)
                            rotateX(0deg)
                            rotateY(0deg);
                    }

                    25% {
                        transform:
                            rotate3d(1, -1, 0, 5deg)
                            rotateX(2deg)
                            rotateY(-3deg);
                    }

                    50% {
                        transform:
                            rotate3d(-1, 1, 0, 0deg)
                            rotateX(-2deg)
                            rotateY(3deg);
                    }

                    75% {
                        transform:
                            rotate3d(-1, -1, 0, -4deg)
                            rotateX(2deg)
                            rotateY(-2deg);
                    }
                }

                /* GOLDEN GLOW TRANSITION */

                @keyframes heroGlow {
                    0% {
                        text-shadow:
                            1px 1px 0 #26200b,
                            2px 2px 0 #1c1708,
                            3px 3px 0 #100d04,
                            4px 4px 0 #080703,
                            0 0 4px #d9a900,
                            0 0 10px #d9a900,
                            0 0 20px rgba(255, 204, 0, .65),
                            0 0 35px rgba(255, 204, 0, .4);
                    }

                    100% {
                        text-shadow:
                            1px 1px 0 #302607,
                            2px 2px 0 #211a06,
                            3px 3px 0 #130f03,
                            4px 4px 0 #080703,
                            0 0 8px #fff000,
                            0 0 18px #ffe000,
                            0 0 35px #ffcc00,
                            0 0 60px rgba(255, 204, 0, 1);
                    }
                }

                .hero-specialization {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 10px;
                    margin: 13px 0 0;

                    color: #d1e9ff;
                    font-size: .86rem;
                    font-weight: 650;
                    line-height: 1.7;
                }

                .specialization-dot {
                    color: #00e5ed;
                    font-size: .75rem;
                }

                /* =====================================
                   ROTATING EXPERTISE
                ===================================== */

                .hero-role-wrapper {
                    min-height: 32px;

                    display: flex;
                    align-items: center;
                    gap: 11px;

                    margin-top: 21px;
                }

                .hero-role-indicator {
                    width: 7px;
                    height: 7px;
                    flex-shrink: 0;
                    border-radius: 50%;

                    background: #00e5ed;
                    box-shadow: 0 0 12px rgba(0, 229, 237, .9);
                }

                .hero-rotating-role {
                    margin: 0;
                    color: #62e8e7;
                    font-size: .9rem;
                    font-weight: 750;
                    letter-spacing: .2px;
                }

                /* =====================================
                   DESCRIPTION
                ===================================== */

                .hero-description {
                    max-width: 560px;
                    margin: 16px 0 24px;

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

                    .hero-3d-line {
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

                    .hero-eyebrow {
                        margin-bottom: 25px;
                        font-size: .62rem;
                        letter-spacing: 1.5px;
                    }

                    .hero-greeting {
                        font-size: 1.05rem;
                    }

                    .hero-name {
                        font-size: clamp(2.8rem, 10vw, 4rem);
                        letter-spacing: -1.8px;
                    }

                    .hero-3d-line {
                        font-size: clamp(1.9rem, 7.2vw, 2.8rem);
                        letter-spacing: -1px;
                    }

                    .hero-specialization {
                        font-size: .8rem;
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

                    .hero-3d-line {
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

                /* =====================================
                   REDUCED MOTION
                ===================================== */

                @media (prefers-reduced-motion: reduce) {
                    .hero-3d-text,
                    .hero-3d-line {
                        animation: none !important;
                    }
                }

            `}</style>

        </section>
    );
};

export default Hero;
