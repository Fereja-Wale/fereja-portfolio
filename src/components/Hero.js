
import React from "react";
import { motion } from "framer-motion";
import hero5 from "../images/hero-5.png";
import Resume from "../images/resume.pdf";

const container = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.13,
            delayChildren: 0.2,
        },
    },
};

const reveal = {
    hidden: { opacity: 0, y: 35, filter: "blur(8px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const titleWord = {
    hidden: {
        opacity: 0,
        y: 65,
        rotateX: -35,
        filter: "blur(12px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.95,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

export const Hero = () => {
    const firstLine = ["DevOps,", "Systems", "&"];
    const secondLine = ["Full-Stack", "Software", "Engineer"];

    return (
        <section className="hero-cinematic">

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

                .hero-cinematic {
                    --hero-ink: #172442;
                    --hero-muted: #687795;
                    --hero-blue: #4169e8;
                    --hero-purple: #8854e9;
                    --hero-cyan: #18a9d6;

                    position: relative;
                    isolation: isolate;
                    display: grid;
                    grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr);
                    align-items: center;
                    gap: clamp(35px, 5vw, 75px);

                    width: 100%;
                    min-height: min(800px, calc(100svh - 75px));
                    padding: clamp(70px, 8vw, 110px) clamp(25px, 7vw, 110px);
                    overflow: hidden;
                    box-sizing: border-box;

                    background:
                        radial-gradient(ellipse at 12% 18%, rgba(91, 139, 255, .20), transparent 34%),
                        radial-gradient(ellipse at 88% 18%, rgba(180, 117, 255, .20), transparent 34%),
                        radial-gradient(ellipse at 55% 100%, rgba(62, 194, 230, .15), transparent 43%),
                        linear-gradient(125deg, #f7f9ff 0%, #edf2ff 47%, #faf5ff 100%);

                    font-family: 'DM Sans', sans-serif;
                }

                .hero-cinematic *,
                .hero-cinematic *::before,
                .hero-cinematic *::after {
                    box-sizing: border-box;
                }

                /* ANIMATED BACKGROUND */

                .hero-cinematic .hero-background {
                    position: absolute;
                    inset: 0;
                    z-index: -1;
                    overflow: hidden;
                    pointer-events: none;
                }

                .hero-cinematic .hero-light {
                    position: absolute;
                    width: 440px;
                    height: 440px;
                    border-radius: 50%;
                    filter: blur(85px);
                    opacity: .45;
                    will-change: transform;
                }

                .hero-cinematic .hero-light-one {
                    top: -190px;
                    left: 18%;
                    background: rgba(99, 133, 255, .36);
                    animation: cinematicLightOne 14s ease-in-out infinite alternate;
                }

                .hero-cinematic .hero-light-two {
                    right: -180px;
                    top: 18%;
                    background: rgba(172, 111, 255, .30);
                    animation: cinematicLightTwo 17s ease-in-out infinite alternate;
                }

                .hero-cinematic .hero-light-three {
                    bottom: -240px;
                    left: 38%;
                    background: rgba(47, 190, 226, .26);
                    animation: cinematicLightThree 15s ease-in-out infinite alternate;
                }

                @keyframes cinematicLightOne {
                    0% { transform: translate(0, 0) scale(1); }
                    100% { transform: translate(150px, 100px) scale(1.3); }
                }

                @keyframes cinematicLightTwo {
                    0% { transform: translate(0, 0) scale(1); }
                    100% { transform: translate(-130px, 100px) scale(1.2); }
                }

                @keyframes cinematicLightThree {
                    0% { transform: translate(0, 0) scale(1); }
                    100% { transform: translate(100px, -100px) scale(1.25); }
                }

                .hero-cinematic .hero-grid-pattern {
                    position: absolute;
                    inset: 0;
                    opacity: .22;
                    background-image:
                        linear-gradient(rgba(100, 120, 190, .08) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(100, 120, 190, .08) 1px, transparent 1px);
                    background-size: 65px 65px;
                    mask-image: linear-gradient(to bottom, black, transparent 85%);
                }

                .hero-cinematic .hero-background-ring {
                    position: absolute;
                    width: 430px;
                    height: 430px;
                    right: 9%;
                    top: 12%;
                    border: 1px solid rgba(101, 125, 225, .10);
                    border-radius: 50%;
                    animation: heroRing 35s linear infinite;
                }

                .hero-cinematic .hero-background-ring::before,
                .hero-cinematic .hero-background-ring::after {
                    content: "";
                    position: absolute;
                    inset: 35px;
                    border: 1px solid rgba(130, 105, 235, .10);
                    border-radius: 50%;
                }

                .hero-cinematic .hero-background-ring::after {
                    inset: 75px;
                    border-color: rgba(52, 177, 219, .12);
                }

                @keyframes heroRing {
                    to { transform: rotate(360deg); }
                }

                /* FLOATING PARTICLES */

                .hero-cinematic .hero-particle {
                    position: absolute;
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background: #7b8ff5;
                    box-shadow: 0 0 15px rgba(99, 117, 255, .55);
                    animation: particleFloat 7s ease-in-out infinite;
                }

                .hero-cinematic .particle-one {
                    top: 22%;
                    left: 7%;
                }

                .hero-cinematic .particle-two {
                    top: 72%;
                    left: 46%;
                    width: 8px;
                    height: 8px;
                    background: #b47cf4;
                    animation-delay: -2s;
                }

                .hero-cinematic .particle-three {
                    top: 18%;
                    right: 12%;
                    width: 5px;
                    height: 5px;
                    background: #32b9dc;
                    animation-delay: -4s;
                }

                .hero-cinematic .particle-four {
                    bottom: 14%;
                    right: 38%;
                    animation-delay: -1s;
                }

                @keyframes particleFloat {
                    0%, 100% {
                        transform: translate3d(0, 0, 0);
                        opacity: .5;
                    }
                    50% {
                        transform: translate3d(15px, -25px, 0);
                        opacity: 1;
                    }
                }

                /* MAIN CONTENT */

                .hero-cinematic .hero-copy {
                    position: relative;
                    z-index: 3;
                    width: 100%;
                    max-width: 760px;
                    min-width: 0;
                }

                /* AVAILABILITY */

                .hero-cinematic .hero-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 11px;
                    margin-bottom: 29px;
                    padding: 12px 18px;

                    color: #425bb4;
                    background: rgba(255,255,255,.78);
                    border: 1px solid rgba(89, 112, 221, .16);
                    border-radius: 50px;

                    box-shadow: 0 9px 28px rgba(68, 91, 170, .09);
                    backdrop-filter: blur(12px);

                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 1.2px;
                }

                .hero-cinematic .hero-status-dot {
                    position: relative;
                    width: 9px;
                    height: 9px;
                    flex-shrink: 0;
                    border-radius: 50%;
                    background: #16c795;
                    box-shadow: 0 0 12px rgba(22, 199, 149, .55);
                }

                .hero-cinematic .hero-status-dot::after {
                    content: "";
                    position: absolute;
                    inset: -5px;
                    border: 1px solid rgba(22, 199, 149, .5);
                    border-radius: 50%;
                    animation: statusPulse 2s ease-out infinite;
                }

                @keyframes statusPulse {
                    0% { transform: scale(.7); opacity: 1; }
                    100% { transform: scale(2); opacity: 0; }
                }

                /* GREETING */

                .hero-cinematic .hero-greeting {
                    margin: 0 0 15px;
                    color: #52617f;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: clamp(25px, 3vw, 37px);
                    font-weight: 600;
                    line-height: 1.35;
                    letter-spacing: -1.4px;
                }

                .hero-cinematic .hero-greeting strong {
                    display: inline-block;
                    color: #526be0;
                    font-weight: 800;
                    background: linear-gradient(100deg, #426be7, #9860e8, #27a8d6);
                    background-size: 200% auto;
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    animation: nameGradient 5s linear infinite;
                }

                @keyframes nameGradient {
                    to { background-position: 200% center; }
                }

                /* CINEMATIC TITLE */

                .hero-cinematic .hero-main-title {
                    margin: 0;
                    color: var(--hero-ink);
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: clamp(40px, 5vw, 70px);
                    font-weight: 800;
                    line-height: 1.12;
                    letter-spacing: -3.5px;
                    perspective: 900px;
                    overflow-wrap: break-word;
                }

                .hero-cinematic .hero-title-line {
                    display: flex;
                    flex-wrap: wrap;
                    column-gap: .22em;
                    row-gap: .05em;
                    overflow: hidden;
                    padding: 5px 0 9px;
                }

                .hero-cinematic .hero-title-word {
                    display: inline-block;
                    transform-origin: 50% 100%;
                    will-change: transform, opacity;
                }

                .hero-cinematic .hero-title-highlight {
                    display: flex;
                    flex-wrap: wrap;
                    column-gap: .22em;
                    row-gap: .05em;
                    padding: 3px 0 10px;
                    color: transparent;
                    background: linear-gradient(
                        100deg,
                        #4266e6 0%,
                        #7458e9 28%,
                        #a052db 50%,
                        #268fd8 75%,
                        #4266e6 100%
                    );
                    background-size: 300% auto;
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    animation: titleGradientFlow 7s linear infinite;
                    filter: drop-shadow(0 8px 17px rgba(94, 91, 215, .10));
                }

                @keyframes titleGradientFlow {
                    0% { background-position: 0% center; }
                    100% { background-position: 300% center; }
                }

                /* SUMMARY */

                .hero-cinematic .hero-summary {
                    max-width: 610px;
                    margin: 25px 0 0;
                    color: var(--hero-muted);
                    font-size: 15px;
                    font-weight: 500;
                    line-height: 1.95;
                }

                /* EXPERIENCE HIGHLIGHTS */

                .hero-cinematic .hero-proof {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 23px;
                    margin-top: 33px;
                }

                .hero-cinematic .hero-proof-item {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                    transition: transform .35s ease;
                }

                .hero-cinematic .hero-proof-item:hover {
                    transform: translateY(-5px);
                }

                .hero-cinematic .hero-proof-number {
                    color: #263758;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: 18px;
                    font-weight: 800;
                    letter-spacing: -.6px;
                }

                .hero-cinematic .hero-proof-label {
                    color: #8491aa;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: .8px;
                    text-transform: uppercase;
                }

                .hero-cinematic .hero-proof-divider {
                    width: 1px;
                    height: 38px;
                    background: linear-gradient(transparent, #bdc9e7, transparent);
                }

                /* RESUME BUTTON */

                .hero-cinematic .hero-cta-row {
                    display: flex;
                    margin-top: 37px;
                }

                .hero-cinematic .hero-resume-link {
                    position: relative;
                    isolation: isolate;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 19px;
                    min-width: 215px;
                    min-height: 59px;
                    padding: 0 25px;
                    overflow: hidden;

                    color: white;
                    background: linear-gradient(110deg, #4267e8, #7958e7 55%, #279ed9);
                    background-size: 200% auto;
                    border: 1px solid rgba(255,255,255,.3);
                    border-radius: 15px;

                    box-shadow:
                        0 13px 30px rgba(80, 94, 213, .27),
                        inset 0 1px 0 rgba(255,255,255,.3);

                    font-size: 14px;
                    font-weight: 800;
                    text-decoration: none;
                    transition: transform .35s ease, box-shadow .35s ease, background-position .5s ease;
                }

                .hero-cinematic .hero-resume-link::before {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    top: -100%;
                    left: -60%;
                    width: 35%;
                    height: 300%;
                    background: rgba(255,255,255,.25);
                    transform: rotate(25deg);
                    transition: left .7s ease;
                }

                .hero-cinematic .hero-resume-link:hover::before {
                    left: 130%;
                }

                .hero-cinematic .hero-resume-link:hover {
                    color: white;
                    background-position: right center;
                    transform: translateY(-5px);
                    box-shadow: 0 19px 38px rgba(80, 94, 213, .35);
                }

                .hero-cinematic .hero-cta-arrow {
                    display: grid;
                    place-items: center;
                    width: 29px;
                    height: 29px;
                    border-radius: 50%;
                    background: rgba(255,255,255,.2);
                    font-size: 18px;
                    transition: transform .3s ease;
                }

                .hero-cinematic .hero-resume-link:hover .hero-cta-arrow {
                    transform: translateX(5px);
                }

                /* IMAGE SCENE */

                .hero-cinematic .hero-visual {
                    position: relative;
                    z-index: 2;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    min-width: 0;
                    aspect-ratio: 1.08 / 1;
                }

                .hero-cinematic .hero-visual-glow {
                    position: absolute;
                    width: 95%;
                    height: 95%;
                    border-radius: 50%;
                    background: conic-gradient(
                        from 0deg,
                        rgba(69, 122, 255, .20),
                        rgba(174, 106, 246, .18),
                        rgba(47, 190, 225, .18),
                        rgba(69, 122, 255, .20)
                    );
                    filter: blur(55px);
                    animation: visualGlow 12s linear infinite;
                }

                @keyframes visualGlow {
                    to { transform: rotate(360deg) scale(1.1); }
                }

                .hero-cinematic .hero-image-frame {
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    max-width: 570px;
                    aspect-ratio: 1 / .9;
                    padding: 12px;
                    overflow: hidden;

                    border: 1px solid rgba(255,255,255,.85);
                    border-radius: 34px;
                    background: linear-gradient(145deg, rgba(255,255,255,.82), rgba(255,255,255,.35));
                    box-shadow:
                        0 35px 90px rgba(73, 91, 160, .17),
                        inset 0 1px 0 white;

                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);

                    animation: imageFrameFloat 7s ease-in-out infinite;
                }

                @keyframes imageFrameFloat {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    50% { transform: translateY(-13px) rotate(.5deg); }
                }

                .hero-cinematic .hero-image-frame::before {
                    content: "";
                    position: absolute;
                    inset: 0;
                    border-radius: inherit;
                    padding: 1px;
                    background: linear-gradient(135deg, rgba(94, 122, 255, .4), transparent 40%, rgba(171, 111, 238, .4));
                    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    pointer-events: none;
                }

                .hero-cinematic .hero-visual img {
                    position: relative;
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    border-radius: 24px;
                    filter: drop-shadow(0 18px 25px rgba(50, 72, 135, .13));
                }

                /* FLOATING LABELS */

                .hero-cinematic .hero-floating-label {
                    position: absolute;
                    z-index: 4;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 12px 16px;

                    color: #40527c;
                    background: rgba(255,255,255,.94);
                    border: 1px solid rgba(91, 112, 215, .13);
                    border-radius: 14px;
                    box-shadow: 0 15px 35px rgba(62, 78, 145, .14);

                    font-size: 11px;
                    font-weight: 800;
                    white-space: nowrap;
                    backdrop-filter: blur(12px);
                }

                .hero-cinematic .hero-floating-label-one {
                    top: 15%;
                    left: -5%;
                }

                .hero-cinematic .hero-floating-label-two {
                    right: -5%;
                    bottom: 14%;
                }

                .hero-cinematic .hero-label-icon {
                    display: grid;
                    place-items: center;
                    width: 27px;
                    height: 27px;
                    color: white;
                    background: linear-gradient(135deg, #536de5, #a05ee8);
                    border-radius: 9px;
                    font-size: 14px;
                }

                /* RESPONSIVE */

                @media (max-width: 1050px) {
                    .hero-cinematic {
                        gap: 28px;
                        padding-left: 4%;
                        padding-right: 4%;
                    }

                    .hero-cinematic .hero-main-title {
                        font-size: clamp(38px, 5vw, 55px);
                        letter-spacing: -2.5px;
                    }

                    .hero-cinematic .hero-floating-label-one {
                        left: -2%;
                    }

                    .hero-cinematic .hero-floating-label-two {
                        right: -2%;
                    }
                }

                @media (max-width: 760px) {
                    .hero-cinematic {
                        display: flex;
                        flex-direction: column;
                        gap: 42px;
                        min-height: auto;
                        padding: 65px 22px 55px;
                        text-align: center;
                    }

                    .hero-cinematic .hero-copy {
                        max-width: 650px;
                    }

                    .hero-cinematic .hero-title-line,
                    .hero-cinematic .hero-title-highlight {
                        justify-content: center;
                    }

                    .hero-cinematic .hero-main-title {
                        font-size: clamp(36px, 7vw, 52px);
                    }

                    .hero-cinematic .hero-summary {
                        margin-left: auto;
                        margin-right: auto;
                    }

                    .hero-cinematic .hero-proof,
                    .hero-cinematic .hero-cta-row {
                        justify-content: center;
                    }

                    .hero-cinematic .hero-visual {
                        width: min(100%, 510px);
                        margin: auto;
                    }

                    .hero-cinematic .hero-floating-label-one {
                        left: 0;
                    }

                    .hero-cinematic .hero-floating-label-two {
                        right: 0;
                    }

                    .hero-cinematic .hero-background-ring {
                        right: 15%;
                    }
                }

                @media (max-width: 480px) {
                    .hero-cinematic {
                        padding: 48px 16px 42px;
                        gap: 30px;
                    }

                    .hero-cinematic .hero-eyebrow {
                        padding: 10px 12px;
                        gap: 8px;
                        font-size: 8px;
                        letter-spacing: .45px;
                    }

                    .hero-cinematic .hero-greeting {
                        font-size: 25px;
                    }

                    .hero-cinematic .hero-main-title {
                        font-size: clamp(29px, 8vw, 38px);
                        letter-spacing: -1.5px;
                    }

                    .hero-cinematic .hero-summary {
                        font-size: 13px;
                        line-height: 1.85;
                    }

                    .hero-cinematic .hero-proof {
                        gap: 10px;
                        margin-top: 25px;
                    }

                    .hero-cinematic .hero-proof-number {
                        font-size: 14px;
                    }

                    .hero-cinematic .hero-proof-label {
                        font-size: 7px;
                        letter-spacing: .3px;
                    }

                    .hero-cinematic .hero-proof-divider {
                        height: 28px;
                    }

                    .hero-cinematic .hero-resume-link {
                        min-width: 190px;
                        min-height: 53px;
                        font-size: 13px;
                    }

                    .hero-cinematic .hero-visual {
                        max-width: 390px;
                    }

                    .hero-cinematic .hero-image-frame {
                        padding: 7px;
                        border-radius: 23px;
                    }

                    .hero-cinematic .hero-floating-label {
                        gap: 6px;
                        padding: 8px 10px;
                        font-size: 8px;
                    }

                    .hero-cinematic .hero-label-icon {
                        width: 22px;
                        height: 22px;
                    }

                    .hero-cinematic .hero-floating-label-one {
                        top: 7%;
                    }

                    .hero-cinematic .hero-floating-label-two {
                        bottom: 7%;
                    }
                }

                @media (max-width: 350px) {
                    .hero-cinematic .hero-main-title {
                        font-size: 27px;
                    }

                    .hero-cinematic .hero-floating-label {
                        font-size: 7px;
                        padding: 7px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .hero-cinematic *,
                    .hero-cinematic *::before,
                    .hero-cinematic *::after {
                        animation-duration: .01ms !important;
                        animation-iteration-count: 1 !important;
                        transition-duration: .01ms !important;
                    }
                }
            `}</style>

            {/* ANIMATED BACKGROUND */}
            <div className="hero-background">
                <div className="hero-light hero-light-one" />
                <div className="hero-light hero-light-two" />
                <div className="hero-light hero-light-three" />
                <div className="hero-grid-pattern" />
                <div className="hero-background-ring" />

                <span className="hero-particle particle-one" />
                <span className="hero-particle particle-two" />
                <span className="hero-particle particle-three" />
                <span className="hero-particle particle-four" />
            </div>

            {/* ANIMATED INTRODUCTION */}
            <motion.div
                className="hero-copy"
                variants={container}
                initial="hidden"
                animate="visible"
            >
                <motion.div className="hero-eyebrow" variants={reveal}>
                    <span className="hero-status-dot" />
                    OPEN TO REMOTE &amp; CONTRACT OPPORTUNITIES
                </motion.div>

                <motion.h1 className="hero-greeting" variants={reveal}>
                    Hello, I'm <strong>Fereja Wale</strong>
                </motion.h1>

                {/* CINEMATIC TITLE REVEAL */}
                <h2 className="hero-main-title">
                    <span className="hero-title-line">
                        {firstLine.map((word, index) => (
                            <motion.span
                                className="hero-title-word"
                                key={word}
                                variants={titleWord}
                                initial="hidden"
                                animate="visible"
                                transition={{
                                    delay: 0.65 + index * 0.12,
                                    duration: 0.9,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </span>

                    <span className="hero-title-highlight">
                        {secondLine.map((word, index) => (
                            <motion.span
                                className="hero-title-word"
                                key={word}
                                variants={titleWord}
                                initial="hidden"
                                animate="visible"
                                transition={{
                                    delay: 1.05 + index * 0.13,
                                    duration: 1,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </span>
                </h2>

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

                {/* RESUME BUTTON */}
                <motion.div className="hero-cta-row" variants={reveal}>
                    <motion.a
                        className="hero-resume-link"
                        href={Resume}
                        download="Fereja_Wale_Nega_Resume.pdf"
                        whileHover={{ y: -5, scale: 1.025 }}
                        whileTap={{ scale: 0.96 }}
                    >
                        Get My Resume
                        <span className="hero-cta-arrow">→</span>
                    </motion.a>
                </motion.div>
            </motion.div>

            {/* ANIMATED HERO IMAGE */}
            <motion.div
                className="hero-visual"
                initial={{
                    opacity: 0,
                    x: 90,
                    scale: 0.82,
                    filter: "blur(12px)",
                }}
                animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    filter: "blur(0px)",
                }}
                transition={{
                    duration: 1.4,
                    delay: 0.45,
                    ease: [0.16, 1, 0.3, 1],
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
                    animate={{
                        y: [0, -12, 0],
                        rotate: [0, 1, 0],
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <span className="hero-label-icon">✦</span>
                    Software Engineering
                </motion.div>

                <motion.div
                    className="hero-floating-label hero-floating-label-two"
                    animate={{
                        y: [0, 12, 0],
                        rotate: [0, -1, 0],
                    }}
                    transition={{
                        duration: 5.5,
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
