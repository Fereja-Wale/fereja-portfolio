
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
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=Manrope:wght@400;500;600;700;800&family=Allura&display=swap');

                .hero-premium {
                    --hero-ink: #202b3c;
                    --hero-text: #526174;
                    --hero-muted: #778397;
                    --hero-coral: #ed765d;
                    --hero-orange: #f29a62;
                    --hero-teal: #168f91;
                    --hero-blue: #4268c9;

                    position: relative;
                    isolation: isolate;
                    display: flex;
                    align-items: center;
                    width: 100%;
                    min-height: 760px;
                    padding: 95px 7% 85px;
                    overflow: hidden;
                    background:
                        radial-gradient(ellipse at 83% 20%, rgba(255, 190, 153, .42), transparent 34%),
                        radial-gradient(ellipse at 8% 80%, rgba(126, 205, 194, .25), transparent 35%),
                        linear-gradient(120deg, #fff9f0 0%, #fff1e6 48%, #f3f8f3 100%);
                    font-family: 'DM Sans', sans-serif;
                }

                .hero-premium *,
                .hero-premium *::before,
                .hero-premium *::after {
                    box-sizing: border-box;
                }

                .hero-premium::before {
                    content: '';
                    position: absolute;
                    z-index: -1;
                    width: 480px;
                    height: 480px;
                    top: -220px;
                    right: 20%;
                    border-radius: 50%;
                    background: rgba(255, 180, 139, .22);
                    filter: blur(70px);
                    animation: heroGlow 12s ease-in-out infinite alternate;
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
                    background: rgba(76, 173, 157, .18);
                    filter: blur(75px);
                    animation: heroGlow 15s ease-in-out infinite alternate-reverse;
                }

                @keyframes heroGlow {
                    from { transform: translate3d(0, 0, 0) scale(1); }
                    to { transform: translate3d(-35px, 35px, 0) scale(1.15); }
                }

                .hero-layout {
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

                .hero-index {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 27px;
                    color: #687568;
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 2.4px;
                }

                .hero-index-line {
                    width: 37px;
                    height: 3px;
                    border-radius: 5px;
                    background: linear-gradient(90deg, var(--hero-coral), var(--hero-orange));
                }

                .hero-hello {
                    margin: 0 0 -10px 3px;
                    color: #5c6877;
                    font-size: clamp(17px, 2vw, 22px);
                    font-weight: 600;
                }

                .hero-signature {
                    display: block;
                    width: fit-content;
                    margin: 0 0 2px -4px;
                    color: var(--hero-coral);
                    background: linear-gradient(100deg, #e56f58, #ed9560 65%, #168f91);
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    font-family: 'Allura', cursive;
                    font-size: clamp(76px, 9vw, 122px);
                    font-weight: 400;
                    line-height: 1.12;
                    letter-spacing: -1px;
                    filter: drop-shadow(0 7px 12px rgba(193, 105, 77, .10));
                }

                .hero-title-wrap {
                    overflow: visible;
                    perspective: 900px;
                }

                .hero-main-title {
                    margin: 13px 0 0;
                    color: var(--hero-ink);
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

                .hero-title-line:last-child {
                    color: transparent;
                    background: linear-gradient(100deg, #e66f58 0%, #ed9560 48%, #168f91 100%);
                    background-clip: text;
                    -webkit-background-clip: text;
                }

                .hero-title-line:nth-child(2) {
                    color: #35465a;
                }

                /* ROTATING ROLE */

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
                    gap: 10px;
                    max-width: 100%;
                    padding: 9px 0;
                    overflow: hidden;
                }

                .hero-role-indicator {
                    width: 9px;
                    height: 9px;
                    flex: 0 0 9px;
                    border-radius: 50%;
                    background: var(--hero-teal);
                    box-shadow: 0 0 0 5px rgba(22, 143, 145, .12);
                }

                .hero-role-text {
                    display: inline-block;
                    color: #16817f;
                    font-size: clamp(11px, 1.1vw, 14px);
                    font-weight: 900;
                    letter-spacing: 1.2px;
                    text-transform: uppercase;
                    white-space: nowrap;
                }

                .hero-description {
                    max-width: 540px;
                    margin: 22px 0 0;
                    color: var(--hero-text);
                    font-size: 15px;
                    font-weight: 500;
                    line-height: 1.9;
                }

                .hero-description strong {
                    color: #293c4d;
                    font-weight: 800;
                }

                /* BUTTONS */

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
                    border: 0;
                    border-radius: 12px;
                    color: #fff;
                    background: linear-gradient(110deg, #e76f58, #ed895f);
                    box-shadow: 0 10px 24px rgba(218, 112, 83, .24);
                    font-family: 'DM Sans', sans-serif;
                    font-size: 14px;
                    font-weight: 800;
                    cursor: pointer;
                    transition: transform .3s ease, box-shadow .3s ease;
                }

                .hero-resume-button:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 15px 30px rgba(218, 112, 83, .32);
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
                    color: #344b5b;
                    text-decoration: none;
                    font-size: 14px;
                    font-weight: 800;
                    transition: color .3s ease, gap .3s ease;
                }

                .hero-contact-link:hover {
                    gap: 16px;
                    color: var(--hero-teal);
                }

                .hero-contact-link span {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 30px;
                    height: 30px;
                    border: 1px solid rgba(22, 143, 145, .35);
                    border-radius: 50%;
                    font-size: 17px;
                    transition: transform .3s ease, background .3s ease, color .3s ease;
                }

                .hero-contact-link:hover span {
                    transform: rotate(45deg);
                    color: #fff;
                    background: var(--hero-teal);
                }

                /* EXPERIENCE */

                .hero-proof {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 0;
                    margin-top: 43px;
                    padding-top: 22px;
                    border-top: 1px solid rgba(68, 86, 91, .17);
                }

                .hero-proof-item {
                    min-width: 125px;
                    padding: 0 22px;
                    border-right: 1px solid rgba(68, 86, 91, .17);
                }

                .hero-proof-item:first-child {
                    padding-left: 0;
                }

                .hero-proof-item:last-child {
                    border-right: 0;
                }

                .hero-proof-number {
                    display: block;
                    color: #293e4c;
                    font-family: 'Manrope', sans-serif;
                    font-size: 24px;
                    font-weight: 900;
                    letter-spacing: -.8px;
                }

                .hero-proof-label {
                    display: block;
                    margin-top: 5px;
                    color: #687b7b;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                }

                /* IMAGE - CLEAN PRESENTATION, NO DECORATIVE FRAME */

                .hero-visual {
                    position: relative;
                    min-height: 570px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }

                .hero-image-frame {
                    position: relative;
                    width: min(88%, 480px);
                    height: 500px;
                    overflow: hidden;
                    border-radius: 28px;
                    background: #f0e6dc;
                    box-shadow: 0 25px 55px rgba(85, 75, 62, .16);
                    transform: rotate(1.5deg);
                    transition: transform .5s ease, box-shadow .5s ease;
                }

                .hero-image-frame:hover {
                    transform: rotate(0deg) translateY(-5px);
                    box-shadow: 0 32px 65px rgba(85, 75, 62, .20);
                }

                .hero-image-frame img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center;
                }

                .hero-scroll-indicator {
                    position: absolute;
                    bottom: 27px;
                    left: 7%;
                    display: flex;
                    align-items: center;
                    gap: 11px;
                    color: #718078;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 1.8px;
                }

                .hero-scroll-indicator i {
                    display: block;
                    width: 32px;
                    height: 2px;
                    border-radius: 5px;
                    background: linear-gradient(90deg, #e76f58, #168f91);
                }

                /* TABLET */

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
                        height: 430px;
                    }

                    .hero-visual {
                        min-height: 490px;
                    }

                    .hero-proof-item {
                        min-width: 105px;
                        padding: 0 13px;
                    }
                }

                /* MOBILE */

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
                        font-size: clamp(76px, 17vw, 112px);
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
                        width: min(88%, 400px);
                        height: 420px;
                    }

                    .hero-scroll-indicator {
                        bottom: 20px;
                    }
                }

                @media (max-width: 450px) {
                    .hero-premium {
                        padding: 75px 6% 70px;
                    }

                    .hero-hello {
                        font-size: 17px;
                    }

                    .hero-signature {
                        font-size: 76px;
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
                        border-radius: 21px;
                    }

                    .hero-scroll-indicator {
                        font-size: 8px;
                    }
                }

                @media (max-width: 360px) {
                    .hero-main-title {
                        font-size: 34px;
                    }

                    .hero-proof-number {
                        font-size: 16px;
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

                    <motion.span
                        className="hero-signature"
                        initial={{ opacity: 0, y: 25, rotate: -5 }}
                        animate={{ opacity: 1, y: 0, rotate: -2 }}
                        transition={{
                            duration: 1,
                            delay: 0.35,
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
                                    initial={{ opacity: 0, y: 12, filter: 'blur(3px)' }}
                                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                    exit={{ opacity: 0, y: -12, filter: 'blur(3px)' }}
                                    transition={{ duration: 0.4, ease: 'easeOut' }}
                                >
                                    {rotatingRoles[activeRole]}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </motion.div>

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

                    {/* EXPERIENCE STATS */}

                    <motion.div
                        className="hero-proof"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.9 }}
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

                {/* RIGHT SIDE IMAGE */}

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

            <div className="hero-scroll-indicator">
                <i />
                SCROLL TO EXPLORE
            </div>

        </section>
    );
};
