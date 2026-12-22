
import React from "react";
import { motion } from "framer-motion";
import hero5 from "../images/hero-5.png";
import Resume from "../images/resume.pdf";

const reveal = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const contentContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1,
        },
    },
};

export const Hero = () => {
    return (
        <section className="hero-premium-final">
            <style>{`
                .hero-premium-final {
                    --cyan: #38c5ed;
                    --white: #f8fafc;
                    --muted: #b8c9dc;

                    position: relative;
                    isolation: isolate;
                    display: grid;
                    grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr);
                    align-items: center;
                    gap: clamp(24px, 4vw, 60px);

                    width: 100%;
                    min-width: 0;
                    min-height: min(760px, calc(100svh - 75px));
                    padding: clamp(55px, 7vw, 90px) clamp(24px, 7vw, 100px);
                    margin: 0;

                    overflow: hidden;
                    box-sizing: border-box;

                    background:
                        radial-gradient(
                            circle at 80% 45%,
                            rgba(29, 132, 220, .23),
                            transparent 38%
                        ),
                        linear-gradient(
                            115deg,
                            #06152e 0%,
                            #0a2852 52%,
                            #164b91 100%
                        );
                }

                .hero-premium-final *,
                .hero-premium-final *::before,
                .hero-premium-final *::after {
                    box-sizing: border-box;
                }

                .hero-premium-final .hero-copy {
                    position: relative;
                    z-index: 2;
                    width: 100%;
                    max-width: 720px;
                    min-width: 0;
                }

                .hero-premium-final .hero-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    max-width: 100%;
                    margin-bottom: 25px;
                    padding: 10px 15px;
                    border: 1px solid rgba(125, 211, 252, .25);
                    border-radius: 50px;
                    background: rgba(5, 24, 49, .5);
                    color: #d8eafa;
                    font-size: 11px;
                    font-weight: 700;
                    letter-spacing: .8px;
                }

                .hero-premium-final .hero-eyebrow-dot {
                    width: 8px;
                    height: 8px;
                    flex-shrink: 0;
                    border-radius: 50%;
                    background: #45d6a1;
                    box-shadow: 0 0 12px rgba(69, 214, 161, .8);
                }

                .hero-premium-final .hero-greeting {
                    margin: 0 0 14px;
                    color: #d7e5f4;
                    font-size: clamp(27px, 3vw, 39px);
                    font-weight: 400;
                    line-height: 1.25;
                    letter-spacing: -1px;
                }

                .hero-premium-final .hero-greeting strong {
                    color: #f5bd43;
                    font-weight: 800;
                }

                .hero-premium-final .hero-main-title {
                    max-width: 740px;
                    margin: 0;
                    color: var(--white);
                    font-size: clamp(35px, 3.7vw, 52px);
                    font-weight: 800;
                    line-height: 1.15;
                    letter-spacing: -1.8px;
                    overflow-wrap: break-word;
                }

                .hero-premium-final .hero-main-title span {
                    display: block;
                    color: var(--cyan);
                }

                .hero-premium-final .hero-summary {
                    max-width: 610px;
                    margin: 22px 0 0;
                    color: var(--muted);
                    font-size: 15px;
                    line-height: 1.9;
                }

                .hero-premium-final .hero-proof {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 18px;
                    margin-top: 27px;
                }

                .hero-premium-final .hero-proof-item {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }

                .hero-premium-final .hero-proof-number {
                    color: #fff;
                    font-size: 19px;
                    font-weight: 800;
                }

                .hero-premium-final .hero-proof-label {
                    color: #a9bfd6;
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: .6px;
                    text-transform: uppercase;
                }

                .hero-premium-final .hero-proof-divider {
                    width: 1px;
                    height: 35px;
                    background: rgba(255,255,255,.2);
                }

                .hero-premium-final .hero-cta-row {
                    display: flex;
                    margin-top: 33px;
                }

                .hero-premium-final .hero-resume-link {
                    display: inline-flex;
                    justify-content: center;
                    align-items: center;
                    gap: 15px;
                    min-width: 195px;
                    min-height: 54px;
                    padding: 0 24px;
                    border: 1px solid rgba(125,224,255,.65);
                    border-radius: 8px;
                    background: linear-gradient(110deg,#12a8d7,#1689cf);
                    color: #fff;
                    font-size: 14px;
                    font-weight: 700;
                    text-decoration: none;
                    white-space: nowrap;
                    box-shadow: 0 10px 30px rgba(0,0,0,.2);
                    transition: .3s ease;
                }

                .hero-premium-final .hero-resume-link:hover {
                    background: linear-gradient(110deg,#24bce7,#209de0);
                    transform: translateY(-3px);
                    box-shadow: 0 12px 32px rgba(28,175,226,.28);
                }

                .hero-premium-final .hero-cta-arrow {
                    font-size: 19px;
                }

                /* VISUAL */

                .hero-premium-final .hero-visual {
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 100%;
                    min-width: 0;
                    aspect-ratio: 1.25 / 1;
                }

                .hero-premium-final .hero-visual-glow {
                    position: absolute;
                    width: 80%;
                    height: 80%;
                    border-radius: 50%;
                    background: rgba(38,174,255,.2);
                    filter: blur(85px);
                    pointer-events: none;
                }

                .hero-premium-final .hero-visual img {
                    position: relative;
                    display: block;
                    width: 100%;
                    height: 100%;
                    max-height: 480px;
                    object-fit: contain;
                    border: 0;
                    border-radius: 12px;
                    mix-blend-mode: lighten;
                    filter: drop-shadow(0 20px 35px rgba(0,0,0,.25));
                    animation: heroImageFloat 7s ease-in-out infinite;
                }

                @keyframes heroImageFloat {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                }

                /* TABLET */

                @media (max-width: 1000px) {
                    .hero-premium-final {
                        gap: 20px;
                        padding: 60px 4%;
                        min-height: 600px;
                    }

                    .hero-premium-final .hero-main-title {
                        font-size: clamp(32px, 4vw, 42px);
                    }

                    .hero-premium-final .hero-proof {
                        gap: 12px;
                    }
                }

                /* MOBILE */

                @media (max-width: 760px) {
                    .hero-premium-final {
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        align-items: center;
                        gap: 22px;
                        width: 100%;
                        min-height: auto;
                        padding: 48px 22px 35px;
                        text-align: center;
                    }

                    .hero-premium-final .hero-copy {
                        width: 100%;
                        max-width: 620px;
                    }

                    .hero-premium-final .hero-eyebrow {
                        margin-bottom: 22px;
                        font-size: 10px;
                        letter-spacing: .5px;
                    }

                    .hero-premium-final .hero-greeting {
                        font-size: clamp(25px, 5.5vw, 35px);
                    }

                    .hero-premium-final .hero-main-title {
                        font-size: clamp(30px, 6vw, 43px);
                        line-height: 1.16;
                        letter-spacing: -1.3px;
                    }

                    .hero-premium-final .hero-main-title span {
                        display: block;
                    }

                    .hero-premium-final .hero-summary {
                        max-width: 540px;
                        margin: 18px auto 0;
                        font-size: 14px;
                        line-height: 1.8;
                    }

                    .hero-premium-final .hero-proof {
                        justify-content: center;
                        gap: 13px;
                    }

                    .hero-premium-final .hero-cta-row {
                        justify-content: center;
                        margin-top: 26px;
                    }

                    .hero-premium-final .hero-visual {
                        width: min(100%, 470px);
                        aspect-ratio: 1.25 / 1;
                        margin: 0 auto;
                    }

                    .hero-premium-final .hero-visual img {
                        max-height: 350px;
                    }
                }

                /* SMALL MOBILE */

                @media (max-width: 480px) {
                    .hero-premium-final {
                        padding: 40px 17px 28px;
                        gap: 16px;
                    }

                    .hero-premium-final .hero-eyebrow {
                        gap: 7px;
                        padding: 9px 10px;
                        font-size: 8px;
                        letter-spacing: .35px;
                    }

                    .hero-premium-final .hero-greeting {
                        font-size: clamp(24px, 6.5vw, 30px);
                        letter-spacing: -.7px;
                    }

                    .hero-premium-final .hero-main-title {
                        font-size: clamp(27px, 7.2vw, 34px);
                        letter-spacing: -1px;
                    }

                    .hero-premium-final .hero-summary {
                        font-size: 13px;
                        line-height: 1.75;
                    }

                    .hero-premium-final .hero-proof {
                        gap: 9px;
                        margin-top: 23px;
                    }

                    .hero-premium-final .hero-proof-number {
                        font-size: 15px;
                    }

                    .hero-premium-final .hero-proof-label {
                        font-size: 8px;
                        letter-spacing: .2px;
                    }

                    .hero-premium-final .hero-proof-divider {
                        height: 29px;
                    }

                    .hero-premium-final .hero-resume-link {
                        min-width: 185px;
                        min-height: 50px;
                    }

                    .hero-premium-final .hero-visual {
                        width: 100%;
                        max-width: 370px;
                    }

                    .hero-premium-final .hero-visual img {
                        max-height: 290px;
                    }
                }

                @media (max-width: 350px) {
                    .hero-premium-final {
                        padding-left: 12px;
                        padding-right: 12px;
                    }

                    .hero-premium-final .hero-main-title {
                        font-size: 26px;
                    }

                    .hero-premium-final .hero-proof {
                        gap: 7px;
                    }

                    .hero-premium-final .hero-proof-label {
                        font-size: 7px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .hero-premium-final *,
                    .hero-premium-final *::before,
                    .hero-premium-final *::after {
                        animation: none !important;
                        transition: none !important;
                    }
                }
            `}</style>

            <motion.div
                className="hero-copy"
                variants={contentContainer}
                initial="hidden"
                animate="visible"
            >
                <motion.div className="hero-eyebrow" variants={reveal}>
                    <span className="hero-eyebrow-dot" />
                    OPEN TO REMOTE &amp; CONTRACT OPPORTUNITIES
                </motion.div>

                <motion.h1 className="hero-greeting" variants={reveal}>
                    Hello, I'm <strong>Fereja Wale</strong>
                </motion.h1>

                <motion.h2 className="hero-main-title" variants={reveal}>
                    DevOps, Systems &
                    <span>Full-Stack Software Engineer</span>
                </motion.h2>

                <motion.p className="hero-summary" variants={reveal}>
                    I build scalable software applications and reliable IT
                    infrastructure, combining software engineering, systems
                    administration, and automation to solve real-world
                    technical challenges.
                </motion.p>

                <motion.div className="hero-proof" variants={reveal}>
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

                <motion.div className="hero-cta-row" variants={reveal}>
                    <motion.a
                        className="hero-resume-link"
                        href={Resume}
                        download="Fereja_Wale_Nega_Resume.pdf"
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        Get My Resume
                        <span className="hero-cta-arrow">→</span>
                    </motion.a>
                </motion.div>
            </motion.div>

            <motion.div
                className="hero-visual"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    duration: 0.9,
                    delay: 0.2,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                <div className="hero-visual-glow" />
                <img
                    src={hero5}
                    alt="DevOps, cloud infrastructure, server monitoring and software engineering"
                />
            </motion.div>
        </section>
    );
};
