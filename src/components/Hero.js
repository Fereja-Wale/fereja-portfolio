
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import hero5 from '../images/hero-5.png';
import Resume from '../images/resume.pdf';

export const Hero = ({ setResumeModal }) => {
    const words = ['DevOps,', 'Systems', '& Full-Stack'];

    const rotatingRoles = [
        'Software Engineering & Infrastructure',
        'Full-Stack Development',
        'Systems & Server Administration',
        'Cloud & Automation',
    ];

    const [activeRole, setActiveRole] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveRole((previous) => (previous + 1) % rotatingRoles.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const container = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.16,
                delayChildren: 0.35,
            },
        },
    };

    const wordAnimation = {
        hidden: {
            opacity: 0,
            y: 35,
            filter: 'blur(5px)',
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                duration: 0.85,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    return (
        <section className="hero-premium">

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=Manrope:wght@400;500;600;700;800;900&display=swap');

                /* =====================================
                   MAIN HERO
                ===================================== */

                .hero-premium {
                    --hero-ink: #f5f3ed;
                    --hero-text: #c1cbd2;
                    --hero-muted: #8999a5;
                    --hero-gold: #e8a76c;
                    --hero-champagne: #f2d19a;
                    --hero-teal: #62c6b6;

                    position: relative;
                    isolation: isolate;
                    display: flex;
                    align-items: center;
                    width: 100%;
                    min-height: 760px;
                    padding: 95px 7% 85px;
                    overflow: hidden;

                    background:
                        radial-gradient(
                            ellipse at 85% 18%,
                            rgba(183, 119, 76, .18),
                            transparent 35%
                        ),
                        radial-gradient(
                            ellipse at 12% 85%,
                            rgba(40, 153, 143, .16),
                            transparent 36%
                        ),
                        linear-gradient(
                            125deg,
                            #101820 0%,
                            #17232d 52%,
                            #101b24 100%
                        );

                    font-family: 'DM Sans', sans-serif;
                }

                .hero-premium *,
                .hero-premium *::before,
                .hero-premium *::after {
                    box-sizing: border-box;
                }

                /* Ambient background glow */

                .hero-premium::before {
                    content: '';
                    position: absolute;
                    z-index: -1;
                    width: 480px;
                    height: 480px;
                    top: -220px;
                    right: 20%;
                    border-radius: 50%;
                    background: rgba(210, 148, 96, .13);
                    filter: blur(85px);
                    animation: heroGlow 12s ease-in-out infinite alternate;
                    pointer-events: none;
                }

                .hero-premium::after {
                    content: '';
                    position: absolute;
                    z-index: -1;
                    width: 380px;
                    height: 380px;
                    bottom: -180px;
                    right: -80px;
                    border-radius: 50%;
                    background: rgba(45, 174, 157, .13);
                    filter: blur(85px);
                    animation: heroGlow 15s ease-in-out infinite alternate-reverse;
                    pointer-events: none;
                }

                @keyframes heroGlow {
                    from {
                        transform: translate3d(0, 0, 0) scale(1);
                    }

                    to {
                        transform: translate3d(-35px, 35px, 0) scale(1.15);
                    }
                }

                /* =====================================
                   HERO LAYOUT
                ===================================== */

                .hero-layout {
                    position: relative;
                    z-index: 1;
                    width: 100%;
                    max-width: 1450px;
                    margin: 0 auto;

                    display: grid;
                    grid-template-columns: 1.08fr .92fr;
                    align-items: center;
                    gap: 45px;
                }

                .hero-copy {
                    position: relative;
                    z-index: 2;
                    padding: 15px 0;
                }

                /* =====================================
                   INTRODUCTION
                ===================================== */

                .hero-index {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 27px;

                    color: #b3c0c8;
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 2.4px;
                }

                .hero-index-line {
                    width: 37px;
                    height: 3px;
                    border-radius: 5px;
                    background: linear-gradient(
                        90deg,
                        #e8a76c,
                        #62c6b6
                    );
                }

                .hero-hello {
                    margin: 0 0 5px 3px;
                    color: #c2ccd2;
                    font-size: clamp(17px, 2vw, 22px);
                    font-weight: 600;
                }

                /* =====================================
                   NEW NAME DESIGN
                ===================================== */

                .hero-signature {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: baseline;
                    gap: 18px;
                    width: fit-content;
                    margin: 8px 0 12px -4px;

                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(57px, 7.5vw, 100px);
                    font-weight: 900;
                    line-height: 1;
                    letter-spacing: -6px;
                    text-transform: uppercase;
                }

                .hero-signature-main {
                    color: #f5f3ed;
                }

                .hero-signature-accent {
                    color: transparent;
                    background: linear-gradient(
                        110deg,
                        #e8a76c,
                        #f2d19a 50%,
                        #62c6b6
                    );
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                /* =====================================
                   MAIN HEADLINE
                ===================================== */

                .hero-title-wrap {
                    overflow: visible;
                    perspective: 900px;
                }

                .hero-main-title {
                    margin: 13px 0 0;
                    color: #f5f3ed;

                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(42px, 5.1vw, 73px);
                    font-weight: 900;
                    letter-spacing: -3.8px;
                    line-height: 1.08;
                }

                .hero-title-line {
                    display: block;
                    white-space: nowrap;
                    transform-style: preserve-3d;
                }

                .hero-title-line:nth-child(2) {
                    color: #dce5e9;
                }

                .hero-title-line:last-child {
                    color: transparent;
                    background: linear-gradient(
                        100deg,
                        #e8a76c 0%,
                        #f2d19a 48%,
                        #62c6b6 100%
                    );
                    background-clip: text;
                    -webkit-background-clip: text;
                }

                /* =====================================
                   ROTATING PROFESSIONAL ROLE
                ===================================== */

                .hero-role {
                    display: flex;
                    align-items: center;
                    min-height: 45px;
                    margin-top: 20px;
                    perspective: 700px;
                }

                .hero-role-label {
                    display: inline-flex;
                    align-items: center;
                    gap: 12px;
                    max-width: 100%;
                    padding: 9px 0;
                    overflow: hidden;
                }

                .hero-role-indicator {
                    width: 9px;
                    height: 9px;
                    flex: 0 0 9px;
                    border-radius: 50%;
                    background: #62c6b6;
                    box-shadow: 0 0 0 5px rgba(98, 198, 182, .13);
                }

                .hero-role-text {
                    display: inline-block;
                    color: #72d5c4;
                    font-size: clamp(11px, 1.1vw, 14px);
                    font-weight: 900;
                    letter-spacing: 1.2px;
                    text-transform: uppercase;
                    white-space: nowrap;
                }

                /* =====================================
                   DESCRIPTION
                ===================================== */

                .hero-description {
                    max-width: 540px;
                    margin: 22px 0 0;

                    color: #b9c5cc;
                    font-size: 15px;
                    font-weight: 500;
                    line-height: 1.9;
                }

                .hero-description strong {
                    color: #f3eee5;
                    font-weight: 800;
                }

                /* =====================================
                   ACTION BUTTONS
                ===================================== */

                .hero-actions {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 17px;
                    margin-top: 31px;
                }

                .hero-resume-link {
                    text-decoration: none;
                }

                .hero-resume-button {
                    position: relative;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;

                    min-height: 57px;
                    padding: 0 26px;
                    overflow: hidden;

                    border: 1px solid rgba(255, 255, 255, .12);
                    border-radius: 12px;

                    color: #15212a;
                    background: linear-gradient(
                        110deg,
                        #e9ad75,
                        #f2d19a
                    );

                    box-shadow: 0 10px 28px rgba(232, 167, 108, .19);

                    font-family: 'DM Sans', sans-serif;
                    font-size: 14px;
                    font-weight: 800;

                    cursor: pointer;
                    transition: transform .3s ease, box-shadow .3s ease;
                }

                .hero-resume-button:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 15px 35px rgba(232, 167, 108, .28);
                }

                .hero-resume-button span,
                .hero-resume-button svg {
                    position: relative;
                    z-index: 1;
                }

                .hero-contact-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 13px 5px;

                    color: #e6ecef;
                    text-decoration: none;

                    font-size: 14px;
                    font-weight: 800;

                    transition: color .3s ease, gap .3s ease;
                }

                .hero-contact-link:hover {
                    gap: 16px;
                    color: #72d5c4;
                }

                .hero-contact-link span {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;

                    width: 30px;
                    height: 30px;

                    border: 1px solid rgba(98, 198, 182, .45);
                    border-radius: 50%;

                    color: #72d5c4;
                    font-size: 17px;

                    transition: transform .3s ease,
                        background .3s ease,
                        color .3s ease;
                }

                .hero-contact-link:hover span {
                    transform: rotate(45deg);
                    color: #101820;
                    background: #72d5c4;
                }

                /* =====================================
                   EXPERIENCE STATISTICS
                ===================================== */

                .hero-proof {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 0;

                    margin-top: 43px;
                    padding-top: 22px;

                    border-top: 1px solid rgba(220, 230, 235, .15);
                }

                .hero-proof-item {
                    min-width: 125px;
                    padding: 0 22px;

                    border-right: 1px solid rgba(220, 230, 235, .15);
                }

                .hero-proof-item:first-child {
                    padding-left: 0;
                }

                .hero-proof-item:last-child {
                    border-right: 0;
                }

                .hero-proof-number {
                    display: block;
                    color: #f3eee5;

                    font-family: 'Manrope', sans-serif;
                    font-size: 24px;
                    font-weight: 900;
                    letter-spacing: -.8px;
                }

                .hero-proof-label {
                    display: block;
                    margin-top: 5px;

                    color: #9eafb8;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                }

                /* =====================================
                   IMAGE - COMPLETELY FRAMELESS
                ===================================== */

                .hero-visual {
                    position: relative;
                    min-height: 570px;

                    display: flex;
                    justify-content: center;
                    align-items: center;
                }

                .hero-image-frame {
                    position: relative;

                    width: min(95%, 520px);
                    height: 530px;

                    overflow: visible;

                    border: none;
                    border-radius: 0;
                    background: transparent;
                    box-shadow: none;

                    transform: none;
                    transition: none;
                }

                .hero-image-frame:hover {
                    border: none;
                    border-radius: 0;
                    box-shadow: none;
                    transform: none;
                }

                .hero-image-frame img {
                    display: block;
                    width: 100%;
                    height: 100%;

                    object-fit: contain;
                    object-position: center;

                    border: none;
                    border-radius: 0;
                    box-shadow: none;
                }

                /* =====================================
                   SCROLL INDICATOR
                ===================================== */

                .hero-scroll-indicator {
                    position: absolute;
                    bottom: 27px;
                    left: 7%;

                    display: flex;
                    align-items: center;
                    gap: 11px;

                    color: #a7b5bd;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 1.8px;
                }

                .hero-scroll-indicator i {
                    display: block;
                    width: 32px;
                    height: 2px;
                    border-radius: 5px;

                    background: linear-gradient(
                        90deg,
                        #e8a76c,
                        #62c6b6
                    );
                }

                /* =====================================
                   TABLET
                ===================================== */

                @media (max-width: 1050px) {
                    .hero-premium {
                        padding-left: 5%;
                        padding-right: 5%;
                    }

                    .hero-layout {
                        grid-template-columns: 1fr .85fr;
                        gap: 15px;
                    }

                    .hero-main-title {
                        letter-spacing: -2.8px;
                    }

                    .hero-image-frame {
                        height: 460px;
                    }

                    .hero-visual {
                        min-height: 490px;
                    }

                    .hero-proof-item {
                        min-width: 105px;
                        padding: 0 13px;
                    }

                    .hero-signature {
                        gap: 12px;
                        letter-spacing: -4px;
                    }
                }

                /* =====================================
                   MOBILE
                ===================================== */

                @media (max-width: 760px) {
                    .hero-premium {
                        min-height: auto;
                        padding: 85px 7% 75px;
                    }

                    .hero-layout {
                        grid-template-columns: 1fr;
                        gap: 18px;
                    }

                    .hero-copy {
                        padding: 0;
                    }

                    .hero-index {
                        margin-bottom: 20px;
                    }

                    .hero-signature {
                        font-size: clamp(48px, 11vw, 76px);
                        gap: 12px;
                        letter-spacing: -3px;
                    }

                    .hero-main-title {
                        font-size: clamp(42px, 9.5vw, 65px);
                        letter-spacing: -2.5px;
                    }

                    .hero-description {
                        max-width: 580px;
                        font-size: 14px;
                    }

                    .hero-visual {
                        min-height: 450px;
                        margin-top: 5px;
                    }

                    .hero-image-frame {
                        width: 90%;
                        height: 420px;
                    }

                    .hero-scroll-indicator {
                        bottom: 20px;
                    }
                }

                /* =====================================
                   SMALL MOBILE
                ===================================== */

                @media (max-width: 450px) {
                    .hero-premium {
                        padding: 75px 6% 70px;
                    }

                    .hero-hello {
                        font-size: 17px;
                    }

                    .hero-signature {
                        font-size: 48px;
                        gap: 9px;
                        letter-spacing: -2.5px;
                    }

                    .hero-main-title {
                        font-size: clamp(36px, 9.7vw, 45px);
                        letter-spacing: -1.8px;
                    }

                    .hero-role {
                        min-height: 42px;
                    }

                    .hero-role-text {
                        font-size: 9px;
                        letter-spacing: .6px;
                    }

                    .hero-description {
                        font-size: 13px;
                        line-height: 1.85;
                    }

                    .hero-actions {
                        gap: 10px;
                    }

                    .hero-resume-button {
                        min-height: 52px;
                        padding: 0 17px;
                        font-size: 13px;
                    }

                    .hero-contact-link {
                        font-size: 13px;
                    }

                    .hero-proof {
                        margin-top: 32px;
                    }

                    .hero-proof-item {
                        min-width: 0;
                        flex: 1;
                        padding: 0 8px;
                    }

                    .hero-proof-number {
                        font-size: 18px;
                    }

                    .hero-proof-label {
                        font-size: 8px;
                        letter-spacing: .5px;
                    }

                    .hero-visual {
                        min-height: 365px;
                    }

                    .hero-image-frame {
                        width: 90%;
                        height: 345px;
                    }

                    .hero-scroll-indicator {
                        font-size: 8px;
                    }
                }

                @media (max-width: 360px) {
                    .hero-main-title {
                        font-size: 34px;
                    }

                    .hero-signature {
                        font-size: 43px;
                        gap: 7px;
                        letter-spacing: -2px;
                    }

                    .hero-proof-number {
                        font-size: 16px;
                    }
                }

                /* =====================================
                   REDUCED MOTION ACCESSIBILITY
                ===================================== */

                @media (prefers-reduced-motion: reduce) {
                    .hero-premium *,
                    .hero-premium *::before,
                    .hero-premium *::after {
                        animation: none !important;
                        transition: none !important;
                    }
                }
            `}</style>

            <div className="hero-layout">

                {/* LEFT SIDE */}

                <div className="hero-copy">

                    <motion.div
                        className="hero-index"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="hero-index-line" />
                        <span>SOFTWARE · SYSTEMS · ENGINEERING</span>
                    </motion.div>

                    <motion.p
                        className="hero-hello"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        Hello, I'm
                    </motion.p>

                    {/* REDESIGNED NAME */}

                    <motion.div
                        className="hero-signature"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 1,
                            delay: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <span className="hero-signature-main">
                            FEREJA
                        </span>

                        <span className="hero-signature-accent">
                            WALE.
                        </span>
                    </motion.div>

                    {/* MAIN HEADLINE */}

                    <motion.div
                        className="hero-title-wrap"
                        variants={container}
                        initial="hidden"
                        animate="visible"
                    >
                        <h1 className="hero-main-title">

                            {words.map((word, index) => (
                                <span className="hero-title-line" key={index}>
                                    <motion.span
                                        variants={wordAnimation}
                                        style={{ display: 'inline-block' }}
                                    >
                                        {word}
                                    </motion.span>
                                </span>
                            ))}

                            <span className="hero-title-line">
                                <motion.span
                                    variants={wordAnimation}
                                    style={{ display: 'inline-block' }}
                                >
                                    Engineer.
                                </motion.span>
                            </span>

                        </h1>
                    </motion.div>

                    {/* ROTATING ROLE */}

                    <motion.div
                        className="hero-role"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.3 }}
                    >
                        <div className="hero-role-label">

                            <span className="hero-role-indicator" />

                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={activeRole}
                                    className="hero-role-text"
                                    initial={{
                                        opacity: 0,
                                        y: 12,
                                        filter: 'blur(3px)',
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                        filter: 'blur(0px)',
                                    }}
                                    exit={{
                                        opacity: 0,
                                        y: -12,
                                        filter: 'blur(3px)',
                                    }}
                                    transition={{
                                        duration: 0.4,
                                        ease: 'easeOut',
                                    }}
                                >
                                    {rotatingRoles[activeRole]}
                                </motion.span>
                            </AnimatePresence>

                        </div>
                    </motion.div>

                    {/* DESCRIPTION */}

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.5 }}
                    >
                        I build <strong>scalable software applications</strong> and
                        reliable IT infrastructure, combining software engineering,
                        systems administration, and automation to solve real-world
                        technical challenges.
                    </motion.p>

                    {/* ACTION BUTTONS */}

                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.7 }}
                    >

                        <a
                            className="hero-resume-link"
                            href={Resume}
                            download="Fereja_Wale_Nega_Resume.pdf"
                        >
                            <button className="hero-resume-button">
                                <span>Get My Resume</span>

                                <svg
                                    width="17"
                                    height="17"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M12 3v12" />
                                    <path d="m7 10 5 5 5-5" />
                                    <path d="M5 21h14" />
                                </svg>
                            </button>
                        </a>

                        <a className="hero-contact-link" href="#contact">
                            Let's Talk <span>↗</span>
                        </a>

                    </motion.div>

                    {/* EXPERIENCE STATISTICS */}

                    <motion.div
                        className="hero-proof"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.9 }}
                    >

                        <div className="hero-proof-item">
                            <span className="hero-proof-number">7+</span>
                            <span className="hero-proof-label">
                                Years Experience
                            </span>
                        </div>

                        <div className="hero-proof-item">
                            <span className="hero-proof-number">Full-Stack</span>
                            <span className="hero-proof-label">
                                Development
                            </span>
                        </div>

                        <div className="hero-proof-item">
                            <span className="hero-proof-number">IT & DevOps</span>
                            <span className="hero-proof-label">
                                Infrastructure
                            </span>
                        </div>

                    </motion.div>

                </div>

                {/* RIGHT SIDE - FRAMELESS IMAGE */}

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, x: 35, scale: 0.97 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{
                        duration: 1,
                        delay: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                >
                    <div className="hero-image-frame">
                        <img
                            src={hero5}
                            alt="Fereja Wale - DevOps, Systems and Full-Stack Software Engineer"
                        />
                    </div>
                </motion.div>

            </div>

            {/* SCROLL INDICATOR */}

            <div className="hero-scroll-indicator">
                <i />
                SCROLL TO EXPLORE
            </div>

        </section>
    );
};
