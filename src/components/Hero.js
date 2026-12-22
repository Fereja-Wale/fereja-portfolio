
import React from "react";
import { motion } from "framer-motion";
import hero5 from "../images/hero-5.png";
import Resume from "../images/resume.pdf";

const reveal = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const contentContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.14,
            delayChildren: 0.15,
        },
    },
};

export const Hero = () => {
    return (
        <section className="hero-premium-v2">

            <style>{`
                .hero-premium-v2 {
                    --hero-cyan: #38c5ed;
                    --hero-white: #f8fafc;
                    --hero-muted: #b8c9dc;

                    position: relative;
                    isolation: isolate;
                    display: grid;
                    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
                    align-items: center;
                    gap: 50px;
                    width: 100%;
                    min-height: 650px;
                    box-sizing: border-box;
                    padding: 80px max(7%, calc((100% - 1320px) / 2));
                    overflow: hidden;

                    background:
                        radial-gradient(
                            ellipse at 78% 46%,
                            rgba(32, 130, 218, 0.24),
                            transparent 38%
                        ),
                        radial-gradient(
                            ellipse at 5% 100%,
                            rgba(17, 91, 156, 0.17),
                            transparent 38%
                        ),
                        linear-gradient(
                            115deg,
                            #03142f 0%,
                            #092a59 50%,
                            #174d98 100%
                        );
                }

                .hero-premium-v2::before {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    width: 550px;
                    height: 550px;
                    right: 7%;
                    top: 5%;
                    border-radius: 50%;
                    background: rgba(33, 175, 225, 0.10);
                    filter: blur(110px);
                    pointer-events: none;
                    animation: premiumGlow 9s ease-in-out infinite alternate;
                }

                .hero-premium-v2::after {
                    content: "";
                    position: absolute;
                    inset: 0;
                    z-index: -1;
                    opacity: 0.12;
                    pointer-events: none;
                    background-image: radial-gradient(
                        rgba(255,255,255,0.35) 0.6px,
                        transparent 0.6px
                    );
                    background-size: 34px 34px;
                    mask-image: linear-gradient(
                        to bottom,
                        black,
                        transparent 95%
                    );
                }

                /* Content */

                .hero-premium-v2 .hero-copy {
                    position: relative;
                    z-index: 2;
                    width: 100%;
                    max-width: 690px;
                    min-width: 0;
                }

                .hero-premium-v2 .hero-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 11px;
                    margin-bottom: 29px;
                    padding: 10px 16px;
                    border: 1px solid rgba(125, 211, 252, 0.23);
                    border-radius: 40px;
                    background: rgba(4, 24, 53, 0.45);
                    color: #d5eafa;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 1.1px;
                    text-transform: uppercase;
                }

                .hero-premium-v2 .hero-eyebrow-dot {
                    width: 8px;
                    height: 8px;
                    flex-shrink: 0;
                    border-radius: 50%;
                    background: #45d6a1;
                    box-shadow: 0 0 13px rgba(69, 214, 161, 0.8);
                    animation: availabilityPulse 2s ease-in-out infinite;
                }

                .hero-premium-v2 .hero-greeting {
                    margin: 0 0 17px;
                    color: #d7e5f4;
                    font-size: clamp(27px, 3vw, 39px);
                    font-weight: 400;
                    line-height: 1.25;
                    letter-spacing: -1.1px;
                }

                .hero-premium-v2 .hero-greeting strong {
                    color: #f5bd43;
                    font-weight: 700;
                }

                .hero-premium-v2 .hero-main-title {
                    max-width: 700px;
                    margin: 0;
                    color: var(--hero-white);
                    font-size: clamp(36px, 3.8vw, 53px);
                    font-weight: 700;
                    line-height: 1.16;
                    letter-spacing: -1.8px;
                }

                .hero-premium-v2 .hero-main-title span {
                    display: block;
                    color: var(--hero-cyan);
                }

                .hero-premium-v2 .hero-summary {
                    max-width: 570px;
                    margin: 26px 0 0;
                    color: var(--hero-muted);
                    font-size: 16px;
                    font-weight: 400;
                    line-height: 1.9;
                    letter-spacing: 0.1px;
                }

                /* Experience */

                .hero-premium-v2 .hero-proof {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 23px;
                    margin-top: 29px;
                }

                .hero-premium-v2 .hero-proof-item {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }

                .hero-premium-v2 .hero-proof-number {
                    color: #fff;
                    font-size: 21px;
                    font-weight: 700;
                    letter-spacing: -0.5px;
                }

                .hero-premium-v2 .hero-proof-label {
                    color: #a9bfd6;
                    font-size: 11px;
                    font-weight: 500;
                    letter-spacing: 0.65px;
                    text-transform: uppercase;
                }

                .hero-premium-v2 .hero-proof-divider {
                    width: 1px;
                    height: 37px;
                    background: rgba(255,255,255,0.2);
                }

                /* Resume button */

                .hero-premium-v2 .hero-cta-row {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 16px;
                    margin-top: 34px;
                }

                .hero-premium-v2 .hero-resume-link {
                    display: inline-flex;
                    justify-content: center;
                    align-items: center;
                    gap: 15px;
                    min-width: 195px;
                    min-height: 54px;
                    box-sizing: border-box;
                    padding: 0 24px;
                    border: 1px solid rgba(100, 220, 255, 0.8);
                    border-radius: 6px;
                    background: linear-gradient(
                        110deg,
                        #16a8d4,
                        #2089cf
                    );
                    color: #fff;
                    font-size: 14px;
                    font-weight: 700;
                    text-decoration: none;
                    white-space: nowrap;
                    box-shadow: 0 9px 30px rgba(0, 0, 0, 0.19);
                    transition: box-shadow 0.3s ease,
                                background 0.3s ease;
                }

                .hero-premium-v2 .hero-resume-link:hover {
                    background: linear-gradient(
                        110deg,
                        #20bce7,
                        #249be0
                    );
                    box-shadow: 0 12px 32px rgba(28, 175, 226, 0.25);
                }

                .hero-premium-v2 .hero-cta-arrow {
                    font-size: 19px;
                    line-height: 1;
                    transition: transform 0.3s ease;
                }

                .hero-premium-v2 .hero-resume-link:hover .hero-cta-arrow {
                    transform: translateX(5px);
                }

                /* Illustration panel */

                .hero-premium-v2 .hero-visual {
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 100%;
                    min-width: 0;
                    aspect-ratio: 1 / 0.95;
                    border: 1px solid rgba(158, 218, 255, 0.18);
                    border-radius: 30px;
                    background: linear-gradient(
                        145deg,
                        rgba(255,255,255,0.09),
                        rgba(255,255,255,0.025)
                    );
                    box-shadow:
                        0 30px 80px rgba(0, 0, 0, 0.16),
                        inset 0 1px 0 rgba(255,255,255,0.1);
                    backdrop-filter: blur(12px);
                }

                .hero-premium-v2 .hero-visual::before {
                    content: "";
                    position: absolute;
                    inset: 15px;
                    border: 1px solid rgba(255,255,255,0.055);
                    border-radius: 22px;
                    pointer-events: none;
                }

                .hero-premium-v2 .hero-visual-glow {
                    position: absolute;
                    width: 70%;
                    aspect-ratio: 1;
                    border-radius: 50%;
                    background: rgba(42, 198, 236, 0.16);
                    filter: blur(75px);
                }

                .hero-premium-v2 .hero-visual img {
                    position: relative;
                    z-index: 1;
                    display: block;
                    width: 88%;
                    max-width: 490px;
                    height: auto;
                    object-fit: contain;
                    filter: drop-shadow(0 25px 30px rgba(0,0,0,0.18));
                    animation: premiumFloat 6s ease-in-out infinite;
                }

                .hero-premium-v2 .visual-corner {
                    position: absolute;
                    width: 12px;
                    height: 12px;
                    border-color: rgba(83, 209, 243, 0.8);
                    border-style: solid;
                    z-index: 2;
                }

                .hero-premium-v2 .visual-corner.top-left {
                    top: 18px;
                    left: 18px;
                    border-width: 1px 0 0 1px;
                }

                .hero-premium-v2 .visual-corner.bottom-right {
                    right: 18px;
                    bottom: 18px;
                    border-width: 0 1px 1px 0;
                }

                @keyframes premiumFloat {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-11px);
                    }
                }

                @keyframes premiumGlow {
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

                /* Tablet */

                @media (max-width: 1050px) {
                    .hero-premium-v2 {
                        gap: 30px;
                        padding: 65px 5%;
                        min-height: 590px;
                    }

                    .hero-premium-v2 .hero-main-title {
                        font-size: clamp(33px, 3.8vw, 45px);
                    }

                    .hero-premium-v2 .hero-visual {
                        border-radius: 23px;
                    }

                    .hero-premium-v2 .hero-visual img {
                        width: 92%;
                    }
                }

                /* Mobile */

                @media (max-width: 760px) {
                    .hero-premium-v2 {
                        grid-template-columns: 1fr;
                        gap: 38px;
                        min-height: auto;
                        padding: 60px 7% 55px;
                        text-align: center;
                    }

                    .hero-premium-v2 .hero-copy {
                        margin: 0 auto;
                    }

                    .hero-premium-v2 .hero-eyebrow {
                        margin-bottom: 22px;
                        font-size: 10px;
                        letter-spacing: 0.7px;
                    }

                    .hero-premium-v2 .hero-greeting {
                        font-size: clamp(27px, 6vw, 36px);
                    }

                    .hero-premium-v2 .hero-main-title {
                        font-size: clamp(32px, 7vw, 46px);
                        letter-spacing: -1.2px;
                    }

                    .hero-premium-v2 .hero-summary {
                        margin: 21px auto 0;
                        font-size: 15px;
                    }

                    .hero-premium-v2 .hero-proof {
                        justify-content: center;
                        gap: 17px;
                    }

                    .hero-premium-v2 .hero-cta-row {
                        justify-content: center;
                        margin-top: 29px;
                    }

                    .hero-premium-v2 .hero-visual {
                        width: min(100%, 430px);
                        margin: 0 auto;
                    }
                }

                @media (max-width: 430px) {
                    .hero-premium-v2 {
                        padding: 48px 6% 42px;
                    }

                    .hero-premium-v2 .hero-main-title {
                        font-size: 32px;
                    }

                    .hero-premium-v2 .hero-summary {
                        font-size: 14px;
                        line-height: 1.8;
                    }

                    .hero-premium-v2 .hero-proof {
                        gap: 12px;
                    }

                    .hero-premium-v2 .hero-proof-number {
                        font-size: 17px;
                    }

                    .hero-premium-v2 .hero-proof-label {
                        font-size: 9px;
                    }

                    .hero-premium-v2 .hero-proof-divider {
                        height: 30px;
                    }

                    .hero-premium-v2 .hero-visual {
                        border-radius: 18px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .hero-premium-v2 *,
                    .hero-premium-v2 *::before,
                    .hero-premium-v2 *::after {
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
                        <span className="hero-proof-label">Years experience</span>
                    </div>

                    <span className="hero-proof-divider" />

                    <div className="hero-proof-item">
                        <span className="hero-proof-number">Full-Stack</span>
                        <span className="hero-proof-label">Development</span>
                    </div>

                    <span className="hero-proof-divider" />

                    <div className="hero-proof-item">
                        <span className="hero-proof-number">IT &amp; DevOps</span>
                        <span className="hero-proof-label">Infrastructure</span>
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

            {/* RIGHT ILLUSTRATION */}

            <motion.div
                className="hero-visual"
                initial={{ opacity: 0, scale: 0.94, x: 35 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{
                    duration: 0.9,
                    delay: 0.35,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                <div className="hero-visual-glow" />

                <span className="visual-corner top-left" />
                <span className="visual-corner bottom-right" />

                <img
                    src={hero5}
                    alt="Software engineer working on application development"
                />
            </motion.div>

        </section>
    );
};
