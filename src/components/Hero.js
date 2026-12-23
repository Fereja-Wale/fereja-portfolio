
import React from "react";
import { motion } from "framer-motion";
import hero5 from "../images/hero-5.png";
import Resume from "../images/resume.pdf";

const reveal = {
    hidden: { opacity: 0, y: 28 },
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
            staggerChildren: 0.15,
            delayChildren: 0.15,
        },
    },
};

export const Hero = () => {
    return (
        <section className="hero-premium-final">

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                .hero-premium-final {
                    position: relative;
                    isolation: isolate;
                    display: grid;
                    grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr);
                    align-items: center;
                    gap: clamp(25px, 4vw, 65px);

                    width: 100%;
                    min-width: 0;
                    min-height: min(760px, calc(100svh - 75px));

                    padding: clamp(65px, 8vw, 105px) clamp(25px, 7vw, 105px);
                    margin: 0;

                    overflow: hidden;
                    box-sizing: border-box;

                    background:
                        radial-gradient(
                            ellipse at 8% 10%,
                            rgba(126, 158, 255, .20),
                            transparent 38%
                        ),
                        radial-gradient(
                            ellipse at 90% 12%,
                            rgba(188, 150, 255, .20),
                            transparent 34%
                        ),
                        radial-gradient(
                            ellipse at 78% 95%,
                            rgba(91, 193, 245, .16),
                            transparent 40%
                        ),
                        linear-gradient(
                            125deg,
                            #fbfcff 0%,
                            #f1f4ff 48%,
                            #faf7ff 100%
                        );

                    font-family: 'Inter', sans-serif;
                }

                .hero-premium-final *,
                .hero-premium-final *::before,
                .hero-premium-final *::after {
                    box-sizing: border-box;
                }

                /* BACKGROUND LIGHT EFFECTS */

                .hero-premium-final .hero-orb {
                    position: absolute;
                    z-index: -1;
                    border-radius: 50%;
                    pointer-events: none;
                    filter: blur(3px);
                }

                .hero-premium-final .hero-orb-one {
                    width: 250px;
                    height: 250px;
                    top: 8%;
                    left: 35%;
                    background: rgba(117, 145, 255, .09);
                    animation: heroOrbFloat 10s ease-in-out infinite;
                }

                .hero-premium-final .hero-orb-two {
                    width: 190px;
                    height: 190px;
                    right: 5%;
                    bottom: 5%;
                    background: rgba(180, 135, 255, .12);
                    animation: heroOrbFloat 12s ease-in-out infinite reverse;
                }

                .hero-premium-final .hero-orb-three {
                    width: 130px;
                    height: 130px;
                    top: 65%;
                    left: 3%;
                    background: rgba(64, 193, 235, .10);
                    animation: heroOrbFloat 9s ease-in-out infinite;
                }

                @keyframes heroOrbFloat {
                    0%, 100% {
                        transform: translate(0, 0) scale(1);
                    }
                    50% {
                        transform: translate(25px, -30px) scale(1.12);
                    }
                }

                /* COPY */

                .hero-premium-final .hero-copy {
                    position: relative;
                    z-index: 2;
                    width: 100%;
                    max-width: 730px;
                    min-width: 0;
                }

                /* AVAILABILITY BADGE */

                .hero-premium-final .hero-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    max-width: 100%;
                    margin-bottom: 28px;
                    padding: 11px 17px;

                    color: #435dba;
                    background: rgba(255, 255, 255, .75);
                    border: 1px solid rgba(83, 104, 232, .19);
                    border-radius: 50px;

                    box-shadow: 0 6px 20px rgba(66, 88, 170, .07);

                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 1.2px;
                }

                .hero-premium-final .hero-eyebrow-dot {
                    position: relative;
                    width: 8px;
                    height: 8px;
                    flex-shrink: 0;
                    border-radius: 50%;
                    background: #20c997;
                    box-shadow: 0 0 12px rgba(32, 201, 151, .55);
                }

                .hero-premium-final .hero-eyebrow-dot::after {
                    content: '';
                    position: absolute;
                    inset: -4px;
                    border: 1px solid rgba(32, 201, 151, .5);
                    border-radius: 50%;
                    animation: heroPulse 2s infinite;
                }

                @keyframes heroPulse {
                    0% {
                        transform: scale(.8);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(1.9);
                        opacity: 0;
                    }
                }

                /* GREETING */

                .hero-premium-final .hero-greeting {
                    margin: 0 0 14px;
                    color: #465575;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(26px, 3vw, 37px);
                    font-weight: 600;
                    line-height: 1.3;
                    letter-spacing: -1.3px;
                }

                .hero-premium-final .hero-greeting strong {
                    color: #536be0;
                    font-weight: 800;
                }

                /* MAIN ANIMATED TITLE */

                .hero-premium-final .hero-main-title {
                    max-width: 750px;
                    margin: 0;

                    color: #182541;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(37px, 4.2vw, 59px);
                    font-weight: 800;
                    line-height: 1.16;
                    letter-spacing: -2.4px;

                    overflow-wrap: break-word;
                }

                .hero-premium-final .hero-title-line {
                    display: block;
                }

                .hero-premium-final .hero-title-highlight {
                    display: block;
                    width: fit-content;
                    max-width: 100%;

                    color: #536de5;
                    background: linear-gradient(
                        100deg,
                        #4965db 0%,
                        #8460e7 35%,
                        #389bdc 65%,
                        #4965db 100%
                    );

                    background-size: 250% auto;
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;

                    animation: heroGradientMove 6s linear infinite;
                }

                @keyframes heroGradientMove {
                    0% {
                        background-position: 0% center;
                    }
                    100% {
                        background-position: 250% center;
                    }
                }

                /* SUMMARY */

                .hero-premium-final .hero-summary {
                    max-width: 600px;
                    margin: 24px 0 0;

                    color: #63718b;
                    font-family: 'Inter', sans-serif;
                    font-size: 15px;
                    font-weight: 400;
                    line-height: 1.95;
                }

                /* PROOF POINTS */

                .hero-premium-final .hero-proof {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 20px;
                    margin-top: 32px;
                }

                .hero-premium-final .hero-proof-item {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                }

                .hero-premium-final .hero-proof-number {
                    color: #263657;
                    font-family: 'Manrope', sans-serif;
                    font-size: 18px;
                    font-weight: 800;
                    letter-spacing: -.5px;
                }

                .hero-premium-final .hero-proof-label {
                    color: #8490a8;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: .8px;
                    text-transform: uppercase;
                }

                .hero-premium-final .hero-proof-divider {
                    width: 1px;
                    height: 38px;
                    background: linear-gradient(
                        to bottom,
                        transparent,
                        #c8d1eb,
                        transparent
                    );
                }

                /* RESUME BUTTON */

                .hero-premium-final .hero-cta-row {
                    display: flex;
                    margin-top: 37px;
                }

                .hero-premium-final .hero-resume-link {
                    position: relative;
                    display: inline-flex;
                    justify-content: center;
                    align-items: center;
                    gap: 20px;

                    min-width: 205px;
                    min-height: 57px;
                    padding: 0 25px;

                    overflow: hidden;

                    color: #ffffff;
                    background: linear-gradient(
                        110deg,
                        #536de5,
                        #8460e6,
                        #429bdf
                    );

                    background-size: 200% auto;
                    border: 0;
                    border-radius: 13px;

                    font-family: 'Inter', sans-serif;
                    font-size: 14px;
                    font-weight: 800;
                    text-decoration: none;
                    white-space: nowrap;

                    box-shadow: 0 12px 28px rgba(83, 104, 232, .25);

                    transition:
                        background-position .5s ease,
                        box-shadow .3s ease,
                        transform .3s ease;
                }

                .hero-premium-final .hero-resume-link:hover {
                    background-position: right center;
                    color: #ffffff;
                    box-shadow: 0 17px 35px rgba(83, 104, 232, .35);
                    transform: translateY(-4px);
                }

                .hero-premium-final .hero-cta-arrow {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 27px;
                    height: 27px;
                    color: #ffffff;
                    background: rgba(255,255,255,.18);
                    border-radius: 50%;
                    font-size: 17px;
                    transition: transform .3s ease;
                }

                .hero-premium-final .hero-resume-link:hover .hero-cta-arrow {
                    transform: translateX(4px);
                }

                /* IMAGE AREA */

                .hero-premium-final .hero-visual {
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;

                    width: 100%;
                    min-width: 0;
                    aspect-ratio: 1.15 / 1;
                }

                .hero-premium-final .hero-visual-glow {
                    position: absolute;
                    width: 82%;
                    height: 82%;
                    border-radius: 50%;

                    background: radial-gradient(
                        circle,
                        rgba(112, 143, 255, .25),
                        rgba(167, 131, 255, .12) 45%,
                        transparent 72%
                    );

                    filter: blur(35px);
                    animation: heroImageGlow 6s ease-in-out infinite alternate;
                }

                @keyframes heroImageGlow {
                    from {
                        transform: scale(.9);
                        opacity: .65;
                    }
                    to {
                        transform: scale(1.12);
                        opacity: 1;
                    }
                }

                .hero-premium-final .hero-image-frame {
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;

                    width: 100%;
                    max-width: 550px;
                    aspect-ratio: 1 / .9;

                    border: 1px solid rgba(255,255,255,.85);
                    border-radius: 35px;

                    background: linear-gradient(
                        145deg,
                        rgba(255,255,255,.62),
                        rgba(255,255,255,.22)
                    );

                    box-shadow:
                        0 25px 65px rgba(70, 88, 160, .12),
                        inset 0 1px 0 rgba(255,255,255,.9);

                    backdrop-filter: blur(10px);
                    -webkit-backdrop-filter: blur(10px);
                }

                .hero-premium-final .hero-visual img {
                    position: relative;
                    display: block;

                    width: 100%;
                    height: 100%;
                    max-height: 480px;

                    object-fit: contain;
                    border: 0;
                    border-radius: 20px;

                    filter: drop-shadow(0 20px 25px rgba(63, 82, 140, .13));

                    animation: heroImageFloat 6s ease-in-out infinite;
                }

                @keyframes heroImageFloat {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-12px);
                    }
                }

                /* DECORATIVE IMAGE DETAILS */

                .hero-premium-final .hero-floating-label {
                    position: absolute;
                    z-index: 2;
                    display: flex;
                    align-items: center;
                    gap: 9px;

                    padding: 12px 16px;

                    color: #40527c;
                    background: rgba(255,255,255,.92);
                    border: 1px solid rgba(83,104,232,.12);
                    border-radius: 13px;

                    box-shadow: 0 12px 28px rgba(63, 82, 140, .12);

                    font-size: 11px;
                    font-weight: 800;
                    white-space: nowrap;

                    animation: heroLabelFloat 5s ease-in-out infinite;
                }

                .hero-premium-final .hero-floating-label-one {
                    top: 14%;
                    left: -5%;
                }

                .hero-premium-final .hero-floating-label-two {
                    right: -4%;
                    bottom: 15%;
                    animation-delay: -2.5s;
                }

                .hero-premium-final .hero-label-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 25px;
                    height: 25px;
                    color: #ffffff;
                    background: linear-gradient(135deg,#536de5,#956be7);
                    border-radius: 8px;
                    font-size: 13px;
                }

                @keyframes heroLabelFloat {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-9px);
                    }
                }

                /* TABLET */

                @media (max-width: 1000px) {
                    .hero-premium-final {
                        gap: 25px;
                        padding: 65px 4%;
                    }

                    .hero-premium-final .hero-main-title {
                        font-size: clamp(34px, 4.5vw, 47px);
                    }

                    .hero-premium-final .hero-proof {
                        gap: 12px;
                    }

                    .hero-premium-final .hero-floating-label-one {
                        left: -2%;
                    }

                    .hero-premium-final .hero-floating-label-two {
                        right: -2%;
                    }
                }

                /* MOBILE */

                @media (max-width: 760px) {
                    .hero-premium-final {
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        align-items: center;
                        gap: 35px;

                        min-height: auto;
                        padding: 65px 23px 50px;
                        text-align: center;
                    }

                    .hero-premium-final .hero-copy {
                        width: 100%;
                        max-width: 640px;
                    }

                    .hero-premium-final .hero-eyebrow {
                        margin-bottom: 23px;
                        font-size: 9px;
                        letter-spacing: .8px;
                    }

                    .hero-premium-final .hero-greeting {
                        font-size: clamp(25px, 5.5vw, 34px);
                    }

                    .hero-premium-final .hero-main-title {
                        font-size: clamp(32px, 6.5vw, 46px);
                        line-height: 1.2;
                        letter-spacing: -1.5px;
                    }

                    .hero-premium-final .hero-title-highlight {
                        width: 100%;
                    }

                    .hero-premium-final .hero-summary {
                        max-width: 550px;
                        margin: 20px auto 0;
                        font-size: 14px;
                    }

                    .hero-premium-final .hero-proof {
                        justify-content: center;
                        gap: 13px;
                    }

                    .hero-premium-final .hero-cta-row {
                        justify-content: center;
                        margin-top: 28px;
                    }

                    .hero-premium-final .hero-visual {
                        width: min(100%, 480px);
                        aspect-ratio: 1.1 / 1;
                        margin: 0 auto;
                    }

                    .hero-premium-final .hero-image-frame {
                        max-width: 440px;
                    }

                    .hero-premium-final .hero-visual img {
                        max-height: 370px;
                    }

                    .hero-premium-final .hero-floating-label-one {
                        left: 0;
                    }

                    .hero-premium-final .hero-floating-label-two {
                        right: 0;
                    }
                }

                /* SMALL MOBILE */

                @media (max-width: 480px) {
                    .hero-premium-final {
                        gap: 25px;
                        padding: 48px 16px 38px;
                    }

                    .hero-premium-final .hero-eyebrow {
                        gap: 7px;
                        padding: 10px 12px;
                        font-size: 8px;
                        letter-spacing: .4px;
                    }

                    .hero-premium-final .hero-greeting {
                        font-size: 25px;
                    }

                    .hero-premium-final .hero-main-title {
                        font-size: clamp(28px, 7vw, 35px);
                        letter-spacing: -1.1px;
                    }

                    .hero-premium-final .hero-summary {
                        font-size: 13px;
                        line-height: 1.8;
                    }

                    .hero-premium-final .hero-proof {
                        gap: 9px;
                        margin-top: 25px;
                    }

                    .hero-premium-final .hero-proof-number {
                        font-size: 14px;
                    }

                    .hero-premium-final .hero-proof-label {
                        font-size: 7px;
                        letter-spacing: .2px;
                    }

                    .hero-premium-final .hero-proof-divider {
                        height: 28px;
                    }

                    .hero-premium-final .hero-resume-link {
                        min-width: 190px;
                        min-height: 52px;
                        font-size: 13px;
                    }

                    .hero-premium-final .hero-visual {
                        max-width: 370px;
                    }

                    .hero-premium-final .hero-floating-label {
                        padding: 9px 11px;
                        font-size: 9px;
                    }

                    .hero-premium-final .hero-floating-label-one {
                        top: 8%;
                    }

                    .hero-premium-final .hero-floating-label-two {
                        bottom: 8%;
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

            {/* ANIMATED BACKGROUND ELEMENTS */}

            <div className="hero-orb hero-orb-one" />
            <div className="hero-orb hero-orb-two" />
            <div className="hero-orb hero-orb-three" />

            {/* HERO TEXT */}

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
                    <span className="hero-title-line">
                        DevOps, Systems &
                    </span>

                    <motion.span
                        className="hero-title-highlight"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                            duration: 1,
                            delay: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        Full-Stack Software Engineer
                    </motion.span>
                </motion.h2>

                <motion.p className="hero-summary" variants={reveal}>
                    I build scalable software applications and reliable IT
                    infrastructure, combining software engineering, systems
                    administration, and automation to solve real-world
                    technical challenges.
                </motion.p>

                {/* PROFESSIONAL HIGHLIGHTS */}

                <motion.div className="hero-proof" variants={reveal}>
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

                {/* RESUME BUTTON */}

                <motion.div className="hero-cta-row" variants={reveal}>
                    <motion.a
                        className="hero-resume-link"
                        href={Resume}
                        download="Fereja_Wale_Nega_Resume.pdf"
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.96 }}
                    >
                        Get My Resume
                        <span className="hero-cta-arrow">→</span>
                    </motion.a>
                </motion.div>
            </motion.div>

            {/* HERO IMAGE */}

            <motion.div
                className="hero-visual"
                initial={{ opacity: 0, scale: .92, x: 35 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{
                    duration: 1,
                    delay: .3,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                <div className="hero-visual-glow" />

                <div className="hero-image-frame">
                    <img
                        src={hero5}
                        alt="Software engineering and IT infrastructure"
                    />
                </div>

                <motion.div
                    className="hero-floating-label hero-floating-label-one"
                    animate={{ y: [0, -9, 0] }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <span className="hero-label-icon">✦</span>
                    Software Engineering
                </motion.div>

                <motion.div
                    className="hero-floating-label hero-floating-label-two"
                    animate={{ y: [0, 9, 0] }}
                    transition={{
                        duration: 4.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <span className="hero-label-icon">✓</span>
                    Systems &amp; DevOps
                </motion.div>
            </motion.div>

        </section>
    );
};
