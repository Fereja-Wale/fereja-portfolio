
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
                staggerChildren: 0.18,
                delayChildren: 0.5,
            },
        },
    };

    const wordAnimation = {
        hidden: {
            opacity: 0,
            y: 60,
            rotateX: -45,
            scale: 0.92,
            filter: 'blur(8px)',
        },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            filter: 'blur(0px)',
            transition: {
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
            },
        },
    };

    return (
        <section className="hero-premium">

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Allura&family=DM+Sans:wght@400;500;600;700;800;900&family=Manrope:wght@400;500;600;700;800;900&display=swap');

                .hero-premium {
                    --ink: #14234a;
                    --blue: #315eea;
                    --purple: #8754ed;
                    --cyan: #16b9d8;

                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    min-height: 790px;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    padding: 105px 7% 90px;
                    background:
                        radial-gradient(ellipse at 78% 45%, rgba(107,139,255,.16), transparent 38%),
                        radial-gradient(ellipse at 8% 12%, rgba(255,170,215,.23), transparent 35%),
                        linear-gradient(125deg, #ffffff 0%, #f1f2ff 48%, #eaf7ff 100%);
                    font-family: 'DM Sans', sans-serif;
                }

                .hero-premium * {
                    box-sizing: border-box;
                }

                .hero-premium::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    z-index: -1;
                    opacity: .18;
                    background-image: radial-gradient(#7185c9 .7px, transparent .7px);
                    background-size: 25px 25px;
                    pointer-events: none;
                }

                .hero-layout {
                    width: 100%;
                    max-width: 1450px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: 1.08fr .92fr;
                    align-items: center;
                    gap: 35px;
                }

                .hero-copy {
                    position: relative;
                    z-index: 4;
                    padding: 20px 0 20px 2%;
                }

                .hero-index {
                    display: flex;
                    align-items: center;
                    gap: 13px;
                    margin-bottom: 24px;
                    color: #586b9d;
                    font-size: 11px;
                    font-weight: 900;
                    letter-spacing: 3px;
                    text-transform: uppercase;
                }

                .hero-index-line {
                    width: 43px;
                    height: 3px;
                    border-radius: 10px;
                    background: linear-gradient(90deg, #315eea, #9b58ed, #18bfd7);
                }

                .hero-hello {
                    margin: 0 0 -12px 4px;
                    color: #56658a;
                    font-size: clamp(17px, 2vw, 22px);
                    font-weight: 700;
                    letter-spacing: -.5px;
                }

                .hero-signature {
                    display: block;
                    width: fit-content;
                    position: relative;
                    z-index: 2;
                    margin: 0 0 1px -5px;
                    color: #4165e9;
                    background: linear-gradient(110deg, #345ce5, #9355e9, #16aaca);
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    font-family: 'Allura', cursive;
                    font-size: clamp(76px, 9vw, 125px);
                    font-weight: 400;
                    line-height: 1.08;
                    letter-spacing: -2px;
                    filter: drop-shadow(0 8px 15px rgba(78,103,204,.12));
                }

                .hero-title-wrap {
                    overflow: visible;
                    perspective: 1000px;
                }

                .hero-main-title {
                    margin: 13px 0 0;
                    color: var(--ink);
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(43px, 5.25vw, 76px);
                    font-weight: 900;
                    letter-spacing: -4.2px;
                    line-height: 1.07;
                    transform-style: preserve-3d;
                }

                .hero-title-line {
                    display: block;
                    white-space: nowrap;
                    overflow: visible;
                    transform-style: preserve-3d;
                }

                .hero-title-line:last-child {
                    color: transparent;
                    background: linear-gradient(100deg, #315eea 0%, #8754ed 48%, #11aeca 100%);
                    background-clip: text;
                    -webkit-background-clip: text;
                    filter: drop-shadow(0 7px 16px rgba(94,88,216,.12));
                }

                .hero-title-line:nth-child(2) {
                    color: #273b70;
                }

                /* ROTATING PROFESSIONAL ROLE */

                .hero-role {
                    display: flex;
                    align-items: center;
                    min-height: 48px;
                    margin-top: 15px;
                    perspective: 700px;
                }

                .hero-role-label {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    max-width: 100%;
                    padding: 10px 15px;
                    overflow: hidden;
                    border: 1px solid rgba(91,112,195,.17);
                    border-radius: 10px;
                    background: rgba(255,255,255,.72);
                    box-shadow: 0 7px 22px rgba(62,88,160,.07);
                    backdrop-filter: blur(12px);
                }

                .hero-role-indicator {
                    width: 8px;
                    height: 8px;
                    flex: 0 0 8px;
                    background: #16b9d8;
                    box-shadow: 0 0 10px rgba(22,185,216,.5);
                }

                .hero-role-text {
                    display: inline-block;
                    color: transparent;
                    background: linear-gradient(90deg, #315eea, #8754ed, #16aaca);
                    background-clip: text;
                    -webkit-background-clip: text;
                    font-size: clamp(11px, 1.1vw, 14px);
                    font-weight: 900;
                    letter-spacing: 1.5px;
                    text-transform: uppercase;
                    white-space: nowrap;
                }

                .hero-description {
                    max-width: 535px;
                    margin: 26px 0 0;
                    color: #65738f;
                    font-size: 15px;
                    font-weight: 500;
                    line-height: 1.95;
                }

                .hero-description strong {
                    color: #253d76;
                    font-weight: 900;
                }

                /* BUTTONS */

                .hero-actions {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 16px;
                    margin-top: 32px;
                }

                .hero-resume-link {
                    text-decoration: none;
                }

                .hero-resume-button {
                    position: relative;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 13px;
                    min-height: 59px;
                    padding: 0 27px;
                    overflow: hidden;
                    border: 1px solid rgba(255,255,255,.4);
                    border-radius: 14px;
                    color: white;
                    background: linear-gradient(110deg, #315eea, #7651e8 55%, #9b54dc);
                    box-shadow:
                        0 13px 28px rgba(76,99,211,.25),
                        inset 0 1px 0 rgba(255,255,255,.3);
                    font-family: 'DM Sans', sans-serif;
                    font-size: 14px;
                    font-weight: 900;
                    cursor: pointer;
                    transition: transform .3s ease, box-shadow .3s ease;
                }

                .hero-resume-button:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 18px 35px rgba(76,99,211,.32);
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
                    padding: 14px 5px;
                    color: #354b7c;
                    text-decoration: none;
                    font-size: 14px;
                    font-weight: 900;
                    transition: color .3s ease, gap .3s ease;
                }

                .hero-contact-link:hover {
                    gap: 17px;
                    color: #8155e7;
                }

                .hero-contact-link span {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 29px;
                    height: 29px;
                    border: 1px solid rgba(91,111,179,.3);
                    border-radius: 50%;
                    font-size: 17px;
                    transition: transform .3s ease, background .3s ease, color .3s ease;
                }

                .hero-contact-link:hover span {
                    transform: rotate(45deg);
                    color: white;
                    background: #7857e6;
                }

                /* EXPERIENCE STATS */

                .hero-proof {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 0;
                    margin-top: 47px;
                    padding-top: 23px;
                    border-top: 1px solid rgba(91,108,150,.19);
                }

                .hero-proof-item {
                    min-width: 125px;
                    padding: 0 25px;
                    border-right: 1px solid rgba(91,108,150,.19);
                }

                .hero-proof-item:first-child {
                    padding-left: 0;
                }

                .hero-proof-item:last-child {
                    border-right: 0;
                }

                .hero-proof-number {
                    display: block;
                    color: #263d77;
                    font-family: 'Manrope', sans-serif;
                    font-size: 25px;
                    font-weight: 900;
                    letter-spacing: -1px;
                }

                .hero-proof-label {
                    display: block;
                    margin-top: 4px;
                    color: #8591aa;
                    font-size: 10px;
                    font-weight: 900;
                    letter-spacing: 1.2px;
                    text-transform: uppercase;
                }

                /* STATIC RECTANGULAR IMAGE */

                .hero-visual {
                    position: relative;
                    min-height: 590px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }

                .hero-image-frame {
                    position: relative;
                    z-index: 2;
                    width: min(88%, 490px);
                    height: 490px;
                    overflow: hidden;
                    border-radius: 24px;
                    background: #e8edff;
                    border: 1px solid rgba(255,255,255,.95);
                    box-shadow:
                        0 25px 65px rgba(63,83,157,.17),
                        0 0 0 7px rgba(255,255,255,.48);
                }

                .hero-image-frame img {
                    width: 100%;
                    height: 100%;
                    display: block;
                    object-fit: cover;
                    object-position: center;
                }

                /* STATIC APPROACH CARD */

                .hero-floating-note {
                    position: absolute;
                    z-index: 4;
                    right: -1%;
                    bottom: 12%;
                    padding: 17px 21px;
                    border: 1px solid rgba(255,255,255,.95);
                    border-radius: 14px;
                    background: rgba(255,255,255,.94);
                    box-shadow: 0 15px 40px rgba(59,75,130,.13);
                }

                .hero-floating-note small {
                    display: block;
                    margin-bottom: 5px;
                    color: #8390b1;
                    font-size: 9px;
                    font-weight: 900;
                    letter-spacing: 1.8px;
                }

                .hero-floating-note strong {
                    color: #293e78;
                    font-size: 14px;
                    font-weight: 900;
                }

                .hero-side-label {
                    position: absolute;
                    top: 18%;
                    right: -2%;
                    color: #8491b8;
                    font-size: 10px;
                    font-weight: 900;
                    letter-spacing: 3px;
                    writing-mode: vertical-rl;
                }

                .hero-scroll-indicator {
                    position: absolute;
                    bottom: 27px;
                    left: 7%;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    color: #8390ad;
                    font-size: 9px;
                    font-weight: 900;
                    letter-spacing: 2px;
                }

                .hero-scroll-indicator i {
                    display: block;
                    width: 35px;
                    height: 2px;
                    border-radius: 5px;
                    background: linear-gradient(90deg, #315eea, #9b58ed);
                }

                .hero-bottom-mark {
                    position: absolute;
                    right: 7%;
                    bottom: 30px;
                    color: rgba(66,87,145,.48);
                    font-size: 10px;
                    font-weight: 900;
                    letter-spacing: 3px;
                }

                /* TABLET */

                @media (max-width: 1050px) {
                    .hero-premium {
                        padding-left: 5%;
                        padding-right: 5%;
                    }

                    .hero-layout {
                        grid-template-columns: 1fr .85fr;
                        gap: 5px;
                    }

                    .hero-main-title {
                        letter-spacing: -2.8px;
                    }

                    .hero-image-frame {
                        height: 430px;
                    }

                    .hero-visual {
                        min-height: 510px;
                    }

                    .hero-proof-item {
                        min-width: 105px;
                        padding: 0 15px;
                    }
                }

                /* MOBILE */

                @media (max-width: 760px) {
                    .hero-premium {
                        min-height: auto;
                        padding: 95px 7% 85px;
                    }

                    .hero-layout {
                        grid-template-columns: 1fr;
                        gap: 10px;
                    }

                    .hero-copy {
                        padding: 0;
                    }

                    .hero-index {
                        margin-bottom: 20px;
                    }

                    .hero-signature {
                        font-size: clamp(76px, 17vw, 112px);
                    }

                    .hero-main-title {
                        font-size: clamp(43px, 10vw, 66px);
                        letter-spacing: -2.8px;
                    }

                    .hero-description {
                        max-width: 580px;
                        font-size: 14px;
                    }

                    .hero-visual {
                        min-height: 490px;
                        margin-top: 12px;
                    }

                    .hero-image-frame {
                        width: min(88%, 400px);
                        height: 430px;
                    }

                    .hero-floating-note {
                        right: 0;
                        bottom: 7%;
                    }

                    .hero-side-label {
                        right: 1%;
                    }

                    .hero-bottom-mark {
                        display: none;
                    }
                }

                @media (max-width: 450px) {
                    .hero-premium {
                        padding: 82px 6% 75px;
                    }

                    .hero-hello {
                        font-size: 17px;
                    }

                    .hero-signature {
                        font-size: 76px;
                    }

                    .hero-main-title {
                        font-size: clamp(38px, 10.2vw, 46px);
                        letter-spacing: -2px;
                    }

                    .hero-role {
                        min-height: 44px;
                    }

                    .hero-role-label {
                        padding: 9px 11px;
                        gap: 7px;
                    }

                    .hero-role-text {
                        font-size: 9px;
                        letter-spacing: .7px;
                    }

                    .hero-description {
                        font-size: 13px;
                        line-height: 1.85;
                    }

                    .hero-actions {
                        gap: 10px;
                    }

                    .hero-resume-button {
                        min-height: 53px;
                        padding: 0 18px;
                        font-size: 13px;
                    }

                    .hero-contact-link {
                        font-size: 13px;
                    }

                    .hero-proof {
                        margin-top: 35px;
                    }

                    .hero-proof-item {
                        min-width: 0;
                        flex: 1;
                        padding: 0 9px;
                    }

                    .hero-proof-number {
                        font-size: 19px;
                    }

                    .hero-proof-label {
                        font-size: 8px;
                        letter-spacing: .7px;
                    }

                    .hero-visual {
                        min-height: 390px;
                    }

                    .hero-image-frame {
                        width: 90%;
                        height: 350px;
                        border-radius: 18px;
                    }

                    .hero-floating-note {
                        right: -3px;
                        bottom: 2%;
                        padding: 13px 15px;
                    }

                    .hero-floating-note strong {
                        font-size: 12px;
                    }

                    .hero-side-label {
                        display: none;
                    }
                }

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

                {/* LEFT: TYPOGRAPHY */}

                <div className="hero-copy">

                    <motion.div
                        className="hero-index"
                        initial={{ opacity: 0, x: -25 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="hero-index-line" />
                        <span>SOFTWARE · SYSTEMS · ENGINEERING</span>
                    </motion.div>

                    <motion.p
                        className="hero-hello"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.25 }}
                    >
                        Hello, I'm
                    </motion.p>

                    <motion.span
                        className="hero-signature"
                        initial={{ opacity: 0, y: 35, rotate: -9 }}
                        animate={{ opacity: 1, y: 0, rotate: -4 }}
                        transition={{
                            duration: 1.2,
                            delay: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        Fereja Wale
                    </motion.span>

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
                                        style={{
                                            display: 'inline-block',
                                            transformOrigin: 'center bottom',
                                        }}
                                    >
                                        {word}
                                    </motion.span>
                                </span>
                            ))}

                            <span className="hero-title-line">
                                <motion.span
                                    variants={wordAnimation}
                                    style={{
                                        display: 'inline-block',
                                        transformOrigin: 'center bottom',
                                    }}
                                >
                                    Engineer.
                                </motion.span>
                            </span>
                        </h1>
                    </motion.div>

                    {/* ROTATING ROLE */}

                    <motion.div
                        className="hero-role"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.6 }}
                    >
                        <div className="hero-role-label">
                            <span className="hero-role-indicator" />

                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={activeRole}
                                    className="hero-role-text"
                                    initial={{
                                        opacity: 0,
                                        rotateX: 90,
                                        y: 18,
                                        filter: 'blur(5px)',
                                    }}
                                    animate={{
                                        opacity: 1,
                                        rotateX: 0,
                                        y: 0,
                                        filter: 'blur(0px)',
                                    }}
                                    exit={{
                                        opacity: 0,
                                        rotateX: -90,
                                        y: -18,
                                        filter: 'blur(5px)',
                                    }}
                                    transition={{
                                        duration: 0.55,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    {rotatingRoles[activeRole]}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </motion.div>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.8 }}
                    >
                        I build <strong>scalable software applications</strong> and
                        reliable IT infrastructure, combining software engineering,
                        systems administration, and automation to solve real-world
                        technical challenges.
                    </motion.p>

                    {/* ACTION BUTTONS */}

                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 2 }}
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

                    {/* EXPERIENCE STATS */}

                    <motion.div
                        className="hero-proof"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 2.2 }}
                    >
                        <div className="hero-proof-item">
                            <span className="hero-proof-number">7+</span>
                            <span className="hero-proof-label">Years Experience</span>
                        </div>

                        <div className="hero-proof-item">
                            <span className="hero-proof-number">Full-Stack</span>
                            <span className="hero-proof-label">Development</span>
                        </div>

                        <div className="hero-proof-item">
                            <span className="hero-proof-number">IT & DevOps</span>
                            <span className="hero-proof-label">Infrastructure</span>
                        </div>
                    </motion.div>

                </div>

                {/* RIGHT: STATIC RECTANGULAR IMAGE */}

                <div className="hero-visual">

                    <div className="hero-image-frame">
                        <img
                            src={hero5}
                            alt="Fereja Wale - DevOps, Systems and Full-Stack Software Engineer"
                        />
                    </div>

                    <div className="hero-floating-note">
                        <small>MY APPROACH</small>
                        <strong>Build. Automate. Innovate.</strong>
                    </div>

                    <span className="hero-side-label">
                        ENGINEERING THE DIGITAL WORLD
                    </span>

                </div>

            </div>

            <div className="hero-scroll-indicator">
                <i />
                SCROLL TO EXPLORE
            </div>

            <div className="hero-bottom-mark">
                PORTFOLIO · 2026
            </div>

        </section>
    );
};
