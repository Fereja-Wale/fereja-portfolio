
import React from "react";
import { motion } from "framer-motion";
import hero5 from "../images/hero-5.png";
import Resume from "../images/resume.pdf";

const reveal = {
    hidden: { opacity: 0, y: 22 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const contentContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.13,
            delayChildren: 0.12,
        },
    },
};

export const Hero = () => {
    return (
        <section className="hero-premium-v3">
            <style>{`
                .hero-premium-v3 {
                    --cyan: #38c5ed;
                    --white: #f8fafc;
                    --muted: #b8c9dc;

                    position: relative;
                    isolation: isolate;
                    display: grid;
                    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
                    align-items: center;
                    gap: clamp(35px, 5vw, 75px);
                    width: 100%;
                    min-height: 660px;
                    padding: 80px max(6%, calc((100% - 1400px) / 2));
                    box-sizing: border-box;
                    overflow: hidden;

                    background:
                        radial-gradient(
                            ellipse at 78% 48%,
                            rgba(29, 132, 220, 0.23),
                            transparent 40%
                        ),
                        radial-gradient(
                            ellipse at 10% 95%,
                            rgba(19, 111, 175, 0.16),
                            transparent 38%
                        ),
                        linear-gradient(
                            115deg,
                            #06152e 0%,
                            #0a2852 48%,
                            #164b91 100%
                        );
                }

                .hero-premium-v3 *,
                .hero-premium-v3 *::before,
                .hero-premium-v3 *::after {
                    box-sizing: border-box;
                }

                .hero-premium-v3::before {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    width: 650px;
                    height: 650px;
                    top: 0;
                    right: -10%;
                    border-radius: 50%;
                    background: rgba(39, 174, 226, 0.12);
                    filter: blur(120px);
                    animation: heroGlow 10s ease-in-out infinite alternate;
                    pointer-events: none;
                }

                .hero-premium-v3::after {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    inset: 0;
                    opacity: 0.11;
                    pointer-events: none;
                    background-image: radial-gradient(
                        rgba(255,255,255,0.4) 0.6px,
                        transparent 0.6px
                    );
                    background-size: 32px 32px;
                }

                /* LEFT CONTENT */

                .hero-premium-v3 .hero-copy {
                    position: relative;
                    z-index: 2;
                    width: 100%;
                    max-width: 740px;
                    min-width: 0;
                }

                .hero-premium-v3 .hero-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 27px;
                    padding: 10px 16px;
                    border: 1px solid rgba(125, 211, 252, 0.24);
                    border-radius: 50px;
                    background: rgba(5, 24, 49, 0.48);
                    color: #d8eafa;
                    font-size: 11px;
                    font-weight: 700;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                }

                .hero-premium-v3 .hero-eyebrow-dot {
                    width: 8px;
                    height: 8px;
                    flex-shrink: 0;
                    border-radius: 50%;
                    background: #45d6a1;
                    box-shadow: 0 0 13px rgba(69, 214, 161, 0.8);
                    animation: availabilityPulse 2s ease-in-out infinite;
                }

                .hero-premium-v3 .hero-greeting {
                    margin: 0 0 15px;
                    color: #d7e5f4;
                    font-size: clamp(27px, 2.8vw, 39px);
                    font-weight: 400;
                    line-height: 1.25;
                    letter-spacing: -1.2px;
                }

                .hero-premium-v3 .hero-greeting strong {
                    color: #f5bd43;
                    font-weight: 800;
                }

                .hero-premium-v3 .hero-main-title {
                    max-width: 740px;
                    margin: 0;
                    color: var(--white);
                    font-size: clamp(35px, 3.35vw, 49px);
                    font-weight: 800;
                    line-height: 1.15;
                    letter-spacing: -2px;
                }

                .hero-premium-v3 .hero-main-title span {
                    display: block;
                    color: var(--cyan);
                }

                .hero-premium-v3 .hero-summary {
                    max-width: 610px;
                    margin: 23px 0 0;
                    color: var(--muted);
                    font-size: 15px;
                    line-height: 1.9;
                    letter-spacing: 0.08px;
                }

                /* EXPERIENCE */

                .hero-premium-v3 .hero-proof {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 22px;
                    margin-top: 28px;
                }

                .hero-premium-v3 .hero-proof-item {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }

                .hero-premium-v3 .hero-proof-number {
                    color: #fff;
                    font-size: 20px;
                    font-weight: 800;
                    letter-spacing: -0.5px;
                }

                .hero-premium-v3 .hero-proof-label {
                    color: #a9bfd6;
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: 0.75px;
                    text-transform: uppercase;
                }

                .hero-premium-v3 .hero-proof-divider {
                    width: 1px;
                    height: 37px;
                    background: rgba(255,255,255,0.2);
                }

                /* RESUME BUTTON */

                .hero-premium-v3 .hero-cta-row {
                    display: flex;
                    align-items: center;
                    margin-top: 34px;
                }

                .hero-premium-v3 .hero-resume-link {
                    display: inline-flex;
                    justify-content: center;
                    align-items: center;
                    gap: 16px;
                    min-width: 195px;
                    min-height: 54px;
                    padding: 0 24px;
                    border: 1px solid rgba(125, 224, 255, 0.65);
                    border-radius: 8px;
                    background: linear-gradient(
                        110deg,
                        #12a8d7,
                        #1689cf
                    );
                    color: #fff;
                    font-size: 14px;
                    font-weight: 700;
                    text-decoration: none;
                    white-space: nowrap;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                    transition: all 0.3s ease;
                }

                .hero-premium-v3 .hero-resume-link:hover {
                    background: linear-gradient(
                        110deg,
                        #24bce7,
                        #209de0
                    );
                    box-shadow: 0 12px 32px rgba(28, 175, 226, 0.28);
                }

                .hero-premium-v3 .hero-cta-arrow {
                    font-size: 19px;
                    transition: transform 0.3s ease;
                }

                .hero-premium-v3 .hero-resume-link:hover .hero-cta-arrow {
                    transform: translateX(5px);
                }

                /* RIGHT VISUAL */

                .hero-premium-v3 .hero-visual {
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    min-width: 0;
                    padding: 13px;
                    aspect-ratio: 1.12 / 1;
                    border: 1px solid rgba(147, 211, 255, 0.19);
                    border-radius: 25px;
                    background: linear-gradient(
                        145deg,
                        rgba(255,255,255,0.075),
                        rgba(255,255,255,0.015)
                    );
                    box-shadow:
                        0 30px 80px rgba(0,0,0,0.19),
                        inset 0 1px 0 rgba(255,255,255,0.08);
                }

                .hero-premium-v3 .hero-visual-glow {
                    position: absolute;
                    z-index: -1;
                    width: 80%;
                    height: 80%;
                    border-radius: 50%;
                    background: rgba(42, 198, 236, 0.22);
                    filter: blur(80px);
                    pointer-events: none;
                }

                .hero-premium-v3 .hero-visual img {
                    position: relative;
                    z-index: 1;
                    display: block;
                    width: 100%;
                    height: 100%;
                    max-height: 430px;
                    object-fit: contain;
                    border-radius: 16px;
                    filter: drop-shadow(0 20px 30px rgba(0,0,0,0.22));
                    animation: imageFloat 7s ease-in-out infinite;
                }

                .hero-premium-v3 .visual-corner {
                    position: absolute;
                    z-index: 2;
                    width: 14px;
                    height: 14px;
                    border-color: rgba(83, 209, 243, 0.8);
                    border-style: solid;
                    pointer-events: none;
                }

                .hero-premium-v3 .visual-corner.top-left {
                    top: 15px;
                    left: 15px;
                    border-width: 1px 0 0 1px;
                }

                .hero-premium-v3 .visual-corner.bottom-right {
                    right: 15px;
                    bottom: 15px;
                    border-width: 0 1px 1px 0;
                }

                /* ANIMATIONS */

                @keyframes imageFloat {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-9px);
                    }
                }

                @keyframes heroGlow {
                    from {
                        opacity: 0.55;
                        transform: scale(0.94);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1.08);
                    }
                }

                @keyframes availabilityPulse {
                    0%, 100% {
                        opacity: 1;
                        box-shadow: 0 0 13px rgba(69, 214, 161, 0.8);
                    }
                    50% {
                        opacity: 0.55;
                        box-shadow: 0 0 5px rgba(69, 214, 161, 0.4);
                    }
                }

                /* TABLET */

                @media (max-width: 1050px) {
                    .hero-premium-v3 {
                        grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
                        gap: 28px;
                        padding: 65px 5%;
                        min-height: 600px;
                    }

                    .hero-premium-v3 .hero-main-title {
                        font-size: clamp(34px, 3.6vw, 43px);
                    }

                    .hero-premium-v3 .hero-proof {
                        gap: 15px;
                    }

                    .hero-premium-v3 .hero-visual {
                        border-radius: 21px;
                    }
                }

                /* MOBILE */

                @media (max-width: 760px) {
                    .hero-premium-v3 {
                        grid-template-columns: minmax(0, 1fr);
                        gap: 38px;
                        min-height: auto;
                        padding: 58px 7% 52px;
                        text-align: center;
                    }

                    .hero-premium-v3 .hero-copy {
                        margin: 0 auto;
                    }

                    .hero-premium-v3 .hero-eyebrow {
                        margin-bottom: 22px;
                        font-size: 10px;
                        letter-spacing: 0.65px;
                    }

                    .hero-premium-v3 .hero-greeting {
                        font-size: clamp(27px, 6vw, 36px);
                    }

                    .hero-premium-v3 .hero-main-title {
                        font-size: clamp(33px, 7vw, 46px);
                        letter-spacing: -1.5px;
                    }

                    .hero-premium-v3 .hero-summary {
                        margin: 20px auto 0;
                        font-size: 15px;
                    }

                    .hero-premium-v3 .hero-proof {
                        justify-content: center;
                        gap: 15px;
                    }

                    .hero-premium-v3 .hero-cta-row {
                        justify-content: center;
                        margin-top: 28px;
                    }

                    .hero-premium-v3 .hero-visual {
                        width: min(100%, 500px);
                        margin: 0 auto;
                        aspect-ratio: 1.12 / 1;
                    }
                }

                @media (max-width: 430px) {
                    .hero-premium-v3 {
                        padding: 45px 6% 40px;
                    }

                    .hero-premium-v3 .hero-eyebrow {
                        padding: 9px 11px;
                        font-size: 9px;
                    }

                    .hero-premium-v3 .hero-main-title {
                        font-size: 32px;
                        letter-spacing: -1.2px;
                    }

                    .hero-premium-v3 .hero-summary {
                        font-size: 14px;
                        line-height: 1.8;
                    }

                    .hero-premium-v3 .hero-proof {
                        gap: 10px;
                    }

                    .hero-premium-v3 .hero-proof-number {
                        font-size: 16px;
                    }

                    .hero-premium-v3 .hero-proof-label {
                        font-size: 8px;
                        letter-spacing: 0.4px;
                    }

                    .hero-premium-v3 .hero-proof-divider {
                        height: 29px;
                    }

                    .hero-premium-v3 .hero-visual {
                        padding: 9px;
                        border-radius: 17px;
                    }

                    .hero-premium-v3 .hero-resume-link {
                        min-height: 51px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .hero-premium-v3 *,
                    .hero-premium-v3 *::before,
                    .hero-premium-v3 *::after {
                        animation: none !important;
                        transition: none !important;
                    }
                }
            `}</style>

            {/* LEFT CONTENT */}

            <motion.div
                className="hero-copy"
                variants={contentContainer}
                initial="hidden"
                animate="visible"
            >
                <motion.div
                    className="hero-eyebrow"
                    variants={reveal}
                >
                    <span className="hero-eyebrow-dot" />
                    OPEN TO REMOTE &amp; CONTRACT OPPORTUNITIES
                </motion.div>

                <motion.h1
                    className="hero-greeting"
                    variants={reveal}
                >
                    Hello, I'm <strong>Fereja Wale</strong>
                </motion.h1>

                <motion.h2
                    className="hero-main-title"
                    variants={reveal}
                >
                    DevOps, Systems &
                    <span>Full-Stack Software Engineer</span>
                </motion.h2>

                <motion.p
                    className="hero-summary"
                    variants={reveal}
                >
                    I build scalable software applications and reliable IT
                    infrastructure, combining software engineering, systems
                    administration, and automation to solve real-world
                    technical challenges.
                </motion.p>

                <motion.div
                    className="hero-proof"
                    variants={reveal}
                >
                    <div className="hero-proof-item">
                        <span className="hero-proof-number">7+</span>
                        <span className="hero-proof-label">
                            Years experience
                        </span>
                    </div>

                    <span className="hero-proof-divider" />

                    <div className="hero-proof-item">
                        <span className="hero-proof-number">Full-Stack</span>
                        <span className="hero-proof-label">
                            Development
                        </span>
                    </div>

                    <span className="hero-proof-divider" />

                    <div className="hero-proof-item">
                        <span className="hero-proof-number">IT &amp; DevOps</span>
                        <span className="hero-proof-label">
                            Infrastructure
                        </span>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-cta-row"
                    variants={reveal}
                >
                    <motion.a
                        className="hero-resume-link"
                        href={Resume}
                        download="Fereja_Wale_Nega_Resume.pdf"
                        whileHover={{ y: -3, scale: 1.025 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        Get My Resume
                        <span className="hero-cta-arrow">→</span>
                    </motion.a>
                </motion.div>
            </motion.div>

            {/* RIGHT ENGINEERING VISUAL */}

            <motion.div
                className="hero-visual"
                initial={{ opacity: 0, scale: 0.95, x: 25 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{
                    duration: 0.9,
                    delay: 0.25,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                <div className="hero-visual-glow" />

                <span className="visual-corner top-left" />
                <span className="visual-corner bottom-right" />

                <img
                    src={hero5}
                    alt="DevOps, cloud infrastructure, server monitoring and software engineering"
                />
            </motion.div>
        </section>
    );
};
