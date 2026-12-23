
import React from "react";
import { motion } from "framer-motion";
import hero5 from "../images/hero-5.png";
import Resume from "../images/resume.pdf";

const technologies = [
    "React.js",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Python",
    "Docker",
    "Linux",
    "Windows Server",
    "DevOps",
    "PostgreSQL"
];

const letterVariants = {
    hidden: {
        opacity: 0,
        y: 65,
        rotateX: -70
    },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
        }
    }
};

const AnimatedText = ({ text, delay = 0, className = "" }) => (
    <span className={className} aria-label={text}>
        <span aria-hidden="true">
            {Array.from(text).map((letter, index) => (
                <motion.span
                    key={`${letter}-${index}`}
                    className="hero-letter"
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{
                        delay: delay + index * 0.035
                    }}
                >
                    {letter === " " ? "\u00A0" : letter}
                </motion.span>
            ))}
        </span>
    </span>
);

export const Hero = () => {
    return (
        <>
            <section className="hero-motion" id="home">

                {/* BACKGROUND */}
                <div className="hero-grid-pattern" />
                <div className="hero-light hero-light-one" />
                <div className="hero-light hero-light-two" />
                <div className="hero-light hero-light-three" />

                <div className="hero-top-line">
                    <span>PORTFOLIO / 2026</span>
                    <span>SOFTWARE · SYSTEMS · ENGINEERING</span>
                </div>

                <div className="hero-main">

                    {/* LEFT CONTENT */}
                    <div className="hero-content">

                        <motion.div
                            className="hero-status"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            <span className="status-pulse" />
                            OPEN TO REMOTE &amp; CONTRACT OPPORTUNITIES
                        </motion.div>

                        <motion.p
                            className="hero-greeting"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            Hello, I'm <strong>Fereja Wale</strong>
                        </motion.p>

                        <h1 className="hero-title">
                            <span className="hero-title-first">
                                <AnimatedText
                                    text="DevOps, Systems &"
                                    delay={0.35}
                                />
                            </span>

                            <span className="hero-title-gradient">
                                <AnimatedText
                                    text="Full-Stack"
                                    delay={0.85}
                                />
                            </span>

                            <span className="hero-title-gradient hero-title-last">
                                <AnimatedText
                                    text="Software Engineer"
                                    delay={1.2}
                                />
                            </span>
                        </h1>

                        <motion.p
                            className="hero-description"
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1.5 }}
                        >
                            I build scalable software applications and reliable
                            IT infrastructure, combining software engineering,
                            systems administration, and automation to solve
                            real-world technical challenges.
                        </motion.p>

                        {/* EXPERIENCE */}
                        <motion.div
                            className="hero-stats"
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1.7 }}
                        >
                            <div className="hero-stat">
                                <strong>7+</strong>
                                <span>Years experience</span>
                            </div>

                            <div className="hero-stat-divider" />

                            <div className="hero-stat">
                                <strong>Full-Stack</strong>
                                <span>Development</span>
                            </div>

                            <div className="hero-stat-divider" />

                            <div className="hero-stat">
                                <strong>IT &amp; DevOps</strong>
                                <span>Infrastructure</span>
                            </div>
                        </motion.div>

                        {/* RESUME */}
                        <motion.div
                            className="hero-actions"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1.9 }}
                        >
                            <motion.a
                                href={Resume}
                                download="Fereja_Wale_Nega_Resume.pdf"
                                className="hero-resume"
                                whileHover={{
                                    y: -5,
                                    scale: 1.025
                                }}
                                whileTap={{ scale: 0.96 }}
                            >
                                Get My Resume
                                <span>↗</span>
                            </motion.a>

                            <a href="#projects" className="hero-work-link">
                                Explore my work
                                <span>↓</span>
                            </a>
                        </motion.div>
                    </div>

                    {/* RIGHT VISUAL */}
                    <motion.div
                        className="hero-art"
                        initial={{
                            opacity: 0,
                            scale: 0.85,
                            x: 70
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            x: 0
                        }}
                        transition={{
                            duration: 1.2,
                            delay: 0.4,
                            ease: [0.22, 1, 0.36, 1]
                        }}
                    >
                        <div className="hero-art-glow" />

                        <div className="hero-orbit hero-orbit-one" />
                        <div className="hero-orbit hero-orbit-two" />

                        <div className="hero-art-frame">
                            <img
                                src={hero5}
                                alt="Software engineering and IT infrastructure"
                            />
                        </div>

                        {/* FLOATING TECH LABELS */}
                        <motion.div
                            className="hero-float-card hero-float-top"
                            animate={{
                                y: [0, -13, 0],
                                rotate: [0, 2, 0]
                            }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            <span className="float-symbol">✦</span>
                            <span>Software Engineering</span>
                        </motion.div>

                        <motion.div
                            className="hero-float-card hero-float-bottom"
                            animate={{
                                y: [0, 12, 0],
                                rotate: [0, -2, 0]
                            }}
                            transition={{
                                duration: 5.5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            <span className="float-symbol">✓</span>
                            <span>Systems &amp; DevOps</span>
                        </motion.div>

                        <motion.div
                            className="hero-floating-code code-one"
                            animate={{
                                y: [0, -15, 0],
                                rotate: [0, 8, 0]
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity
                            }}
                        >
                            {"</>"}
                        </motion.div>

                        <motion.div
                            className="hero-floating-code code-two"
                            animate={{
                                y: [0, 12, 0],
                                rotate: [0, -8, 0]
                            }}
                            transition={{
                                duration: 5,
                                repeat: Infinity
                            }}
                        >
                            {"{ }"}
                        </motion.div>
                    </motion.div>
                </div>

                {/* TECHNOLOGY MARQUEE */}
                <div className="hero-marquee">
                    <div className="hero-marquee-heading">
                        TECHNOLOGIES &amp; EXPERTISE
                    </div>

                    <div className="hero-marquee-window">
                        <div className="hero-marquee-track">
                            {[...technologies, ...technologies].map(
                                (technology, index) => (
                                    <span
                                        className="hero-marquee-item"
                                        key={`${technology}-${index}`}
                                    >
                                        {technology}
                                        <i>✳</i>
                                    </span>
                                )
                            )}
                        </div>
                    </div>
                </div>

                {/* SCROLL INDICATOR */}
                <motion.a
                    href="#about"
                    className="hero-scroll"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.2 }}
                >
                    <span className="scroll-line">
                        <span />
                    </span>
                    SCROLL TO EXPLORE
                </motion.a>
            </section>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                .hero-motion {
                    --hero-ink: #172440;
                    --hero-muted: #68758d;
                    --hero-blue: #496ce2;
                    --hero-purple: #9160df;

                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    min-height: 760px;
                    padding: 30px clamp(25px, 7vw, 110px) 35px;
                    overflow: hidden;
                    box-sizing: border-box;
                    background:
                        radial-gradient(ellipse at 12% 20%, rgba(125, 163, 255, .22), transparent 35%),
                        radial-gradient(ellipse at 90% 10%, rgba(193, 158, 255, .22), transparent 36%),
                        linear-gradient(125deg, #fbfcff 0%, #f0f4ff 50%, #fcf8ff 100%);
                    color: var(--hero-ink);
                    font-family: 'DM Sans', sans-serif;
                }

                .hero-motion *,
                .hero-motion *::before,
                .hero-motion *::after {
                    box-sizing: border-box;
                }

                .hero-grid-pattern {
                    position: absolute;
                    inset: 0;
                    z-index: -1;
                    pointer-events: none;
                    opacity: .23;
                    background-image:
                        linear-gradient(rgba(104, 126, 196, .09) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(104, 126, 196, .09) 1px, transparent 1px);
                    background-size: 65px 65px;
                    mask-image: linear-gradient(to bottom, black, transparent 90%);
                    animation: heroGridMove 28s linear infinite;
                }

                @keyframes heroGridMove {
                    from { background-position: 0 0; }
                    to { background-position: 65px 65px; }
                }

                .hero-light {
                    position: absolute;
                    z-index: -1;
                    border-radius: 50%;
                    filter: blur(65px);
                    pointer-events: none;
                    animation: heroLightDrift 13s ease-in-out infinite alternate;
                }

                .hero-light-one {
                    width: 320px;
                    height: 320px;
                    top: 5%;
                    left: 30%;
                    background: rgba(109, 139, 255, .13);
                }

                .hero-light-two {
                    width: 280px;
                    height: 280px;
                    right: -90px;
                    bottom: 4%;
                    background: rgba(174, 122, 255, .16);
                    animation-delay: -5s;
                }

                .hero-light-three {
                    width: 200px;
                    height: 200px;
                    left: -100px;
                    bottom: 5%;
                    background: rgba(67, 190, 238, .13);
                    animation-delay: -8s;
                }

                @keyframes heroLightDrift {
                    from { transform: translate(0, 0) scale(.9); }
                    to { transform: translate(35px, -35px) scale(1.2); }
                }

                .hero-top-line {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 20px;
                    max-width: 1500px;
                    margin: 0 auto;
                    padding-bottom: 18px;
                    border-bottom: 1px solid rgba(105, 123, 171, .15);
                    color: #8994aa;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 2px;
                }

                .hero-main {
                    display: grid;
                    grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr);
                    align-items: center;
                    gap: clamp(35px, 5vw, 80px);
                    max-width: 1500px;
                    min-height: 590px;
                    margin: 0 auto;
                    padding: 65px 0 50px;
                }

                .hero-content {
                    position: relative;
                    z-index: 3;
                    min-width: 0;
                }

                .hero-status {
                    display: inline-flex;
                    align-items: center;
                    gap: 11px;
                    margin-bottom: 30px;
                    padding: 12px 17px;
                    border: 1px solid rgba(84, 111, 216, .17);
                    border-radius: 50px;
                    background: rgba(255, 255, 255, .78);
                    box-shadow: 0 8px 25px rgba(64, 84, 150, .07);
                    color: #4e63b7;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 1.1px;
                }

                .status-pulse {
                    position: relative;
                    width: 8px;
                    height: 8px;
                    flex-shrink: 0;
                    border-radius: 50%;
                    background: #20c997;
                    box-shadow: 0 0 0 5px rgba(32, 201, 151, .13);
                }

                .status-pulse::after {
                    position: absolute;
                    content: '';
                    inset: -5px;
                    border: 1px solid #20c997;
                    border-radius: 50%;
                    animation: statusPulse 2s infinite;
                }

                @keyframes statusPulse {
                    to { transform: scale(2); opacity: 0; }
                }

                .hero-greeting {
                    margin: 0 0 13px;
                    color: #586681;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(25px, 3vw, 36px);
                    font-weight: 600;
                    letter-spacing: -1.5px;
                }

                .hero-greeting strong {
                    color: #536ce0;
                    font-weight: 800;
                }

                .hero-title {
                    margin: 0;
                    color: var(--hero-ink);
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(42px, 5.1vw, 72px);
                    font-weight: 800;
                    letter-spacing: -3.8px;
                    line-height: 1.12;
                    perspective: 700px;
                }

                .hero-title-first,
                .hero-title-gradient {
                    display: block;
                    overflow: hidden;
                    padding-bottom: 3px;
                }

                .hero-title-gradient {
                    width: fit-content;
                    max-width: 100%;
                    background: linear-gradient(
                        105deg,
                        #4269df,
                        #8b5fdf,
                        #389fda,
                        #4269df
                    );
                    background-size: 300% 100%;
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    animation: heroTextFlow 7s linear infinite;
                }

                .hero-letter {
                    display: inline-block;
                    transform-origin: 50% 100%;
                }

                @keyframes heroTextFlow {
                    from { background-position: 0% center; }
                    to { background-position: 300% center; }
                }

                .hero-description {
                    max-width: 620px;
                    margin: 25px 0 0;
                    color: var(--hero-muted);
                    font-size: 15px;
                    font-weight: 400;
                    line-height: 1.95;
                }

                .hero-stats {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 22px;
                    margin-top: 32px;
                }

                .hero-stat {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                }

                .hero-stat strong {
                    color: #263653;
                    font-family: 'Manrope', sans-serif;
                    font-size: 18px;
                    font-weight: 800;
                }

                .hero-stat span {
                    color: #8490a6;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: .8px;
                    text-transform: uppercase;
                }

                .hero-stat-divider {
                    width: 1px;
                    height: 37px;
                    background: #d4dcef;
                }

                .hero-actions {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 25px;
                    margin-top: 36px;
                }

                .hero-resume {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 22px;
                    min-height: 56px;
                    padding: 0 23px;
                    border-radius: 12px;
                    background: linear-gradient(110deg, #456de4, #8b60e2);
                    box-shadow: 0 12px 28px rgba(83, 104, 220, .24);
                    color: white;
                    font-size: 13px;
                    font-weight: 800;
                    text-decoration: none;
                    transition: box-shadow .3s ease;
                }

                .hero-resume span {
                    display: grid;
                    place-items: center;
                    width: 26px;
                    height: 26px;
                    border-radius: 50%;
                    background: rgba(255,255,255,.2);
                    font-size: 17px;
                }

                .hero-resume:hover {
                    color: white;
                    box-shadow: 0 17px 35px rgba(83, 104, 220, .35);
                }

                .hero-work-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    color: #5367bb;
                    font-size: 12px;
                    font-weight: 800;
                    text-decoration: none;
                    transition: gap .3s ease;
                }

                .hero-work-link:hover {
                    gap: 16px;
                }

                .hero-art {
                    position: relative;
                    display: grid;
                    place-items: center;
                    min-width: 0;
                    width: 100%;
                    aspect-ratio: 1 / 1;
                    perspective: 1000px;
                }

                .hero-art-glow {
                    position: absolute;
                    width: 85%;
                    height: 85%;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(104, 132, 255, .27), rgba(164, 128, 255, .12) 50%, transparent 72%);
                    filter: blur(35px);
                    animation: artGlow 5s ease-in-out infinite alternate;
                }

                @keyframes artGlow {
                    from { transform: scale(.85); opacity: .65; }
                    to { transform: scale(1.15); opacity: 1; }
                }

                .hero-art-frame {
                    position: relative;
                    z-index: 1;
                    display: grid;
                    place-items: center;
                    width: 91%;
                    height: 83%;
                    overflow: hidden;
                    border: 1px solid rgba(255,255,255,.9);
                    border-radius: 30px;
                    background: rgba(255,255,255,.58);
                    box-shadow: 0 30px 75px rgba(66, 82, 145, .15);
                    backdrop-filter: blur(12px);
                    animation: artFloat 7s ease-in-out infinite;
                }

                .hero-art-frame img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    filter: drop-shadow(0 15px 25px rgba(48, 70, 140, .12));
                }

                @keyframes artFloat {
                    0%, 100% { transform: translateY(0) rotate(-1deg); }
                    50% { transform: translateY(-12px) rotate(1deg); }
                }

                .hero-orbit {
                    position: absolute;
                    z-index: 0;
                    width: 105%;
                    height: 105%;
                    border: 1px solid rgba(108, 130, 221, .18);
                    border-radius: 50%;
                    pointer-events: none;
                }

                .hero-orbit-one {
                    transform: rotate(-22deg) scaleY(.55);
                    animation: orbitSpin 25s linear infinite;
                }

                .hero-orbit-two {
                    width: 115%;
                    height: 115%;
                    transform: rotate(35deg) scaleY(.6);
                    border-style: dashed;
                    opacity: .6;
                    animation: orbitSpin 40s linear infinite reverse;
                }

                @keyframes orbitSpin {
                    from { rotate: 0deg; }
                    to { rotate: 360deg; }
                }

                .hero-float-card {
                    position: absolute;
                    z-index: 4;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 12px 16px;
                    border: 1px solid rgba(255,255,255,.9);
                    border-radius: 13px;
                    background: rgba(255,255,255,.94);
                    box-shadow: 0 12px 30px rgba(47, 64, 120, .13);
                    color: #435474;
                    font-size: 11px;
                    font-weight: 800;
                    white-space: nowrap;
                }

                .hero-float-top {
                    top: 15%;
                    left: -4%;
                }

                .hero-float-bottom {
                    right: -3%;
                    bottom: 14%;
                }

                .float-symbol {
                    display: grid;
                    place-items: center;
                    width: 26px;
                    height: 26px;
                    border-radius: 8px;
                    background: linear-gradient(135deg, #526fe3, #9865df);
                    color: white;
                }

                .hero-floating-code {
                    position: absolute;
                    z-index: 3;
                    display: grid;
                    place-items: center;
                    width: 57px;
                    height: 57px;
                    border: 1px solid rgba(255,255,255,.9);
                    border-radius: 16px;
                    background: rgba(255,255,255,.85);
                    box-shadow: 0 10px 25px rgba(65, 80, 145, .1);
                    color: #6474d9;
                    font-family: monospace;
                    font-size: 22px;
                    font-weight: 800;
                }

                .code-one {
                    top: 4%;
                    right: 16%;
                }

                .code-two {
                    bottom: 3%;
                    left: 13%;
                }

                .hero-marquee {
                    position: relative;
                    max-width: 1500px;
                    margin: 5px auto 0;
                    padding: 21px 0 16px;
                    overflow: hidden;
                    border-top: 1px solid rgba(105, 123, 171, .16);
                    border-bottom: 1px solid rgba(105, 123, 171, .16);
                }

                .hero-marquee-heading {
                    margin-bottom: 17px;
                    color: #8b96ac;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 2px;
                }

                .hero-marquee-window {
                    overflow: hidden;
                    width: 100%;
                    mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
                }

                .hero-marquee-track {
                    display: flex;
                    align-items: center;
                    width: max-content;
                    animation: marqueeMove 35s linear infinite;
                }

                .hero-marquee-window:hover .hero-marquee-track {
                    animation-play-state: paused;
                }

                .hero-marquee-item {
                    display: inline-flex;
                    align-items: center;
                    gap: 34px;
                    padding-right: 34px;
                    color: #52617f;
                    font-family: 'Manrope', sans-serif;
                    font-size: 14px;
                    font-weight: 800;
                    white-space: nowrap;
                }

                .hero-marquee-item i {
                    color: #8b6be0;
                    font-size: 14px;
                    font-style: normal;
                }

                @keyframes marqueeMove {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                }

                .hero-scroll {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 11px;
                    width: fit-content;
                    margin: 23px auto 0;
                    color: #8490a6;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 1.8px;
                    text-decoration: none;
                }

                .scroll-line {
                    position: relative;
                    width: 18px;
                    height: 29px;
                    overflow: hidden;
                    border: 1px solid #aeb9d5;
                    border-radius: 20px;
                }

                .scroll-line span {
                    position: absolute;
                    top: 5px;
                    left: 7px;
                    width: 3px;
                    height: 6px;
                    border-radius: 5px;
                    background: #6876df;
                    animation: scrollDown 1.5s ease-in-out infinite;
                }

                @keyframes scrollDown {
                    0% { transform: translateY(0); opacity: 0; }
                    30% { opacity: 1; }
                    100% { transform: translateY(12px); opacity: 0; }
                }

                @media (max-width: 1050px) {
                    .hero-motion {
                        padding-right: 4%;
                        padding-left: 4%;
                    }

                    .hero-main {
                        gap: 25px;
                    }

                    .hero-title {
                        font-size: clamp(38px, 5vw, 57px);
                    }

                    .hero-float-top { left: -1%; }
                    .hero-float-bottom { right: -1%; }
                }

                @media (max-width: 760px) {
                    .hero-motion {
                        min-height: auto;
                        padding: 23px 20px 30px;
                    }

                    .hero-top-line {
                        font-size: 8px;
                        letter-spacing: 1px;
                    }

                    .hero-main {
                        grid-template-columns: 1fr;
                        gap: 45px;
                        padding: 65px 0 35px;
                    }

                    .hero-content {
                        text-align: center;
                    }

                    .hero-status {
                        margin-bottom: 23px;
                        font-size: 9px;
                    }

                    .hero-greeting {
                        font-size: 29px;
                    }

                    .hero-title {
                        font-size: clamp(37px, 7.5vw, 54px);
                        letter-spacing: -2px;
                    }

                    .hero-title-gradient {
                        width: 100%;
                    }

                    .hero-description {
                        margin-right: auto;
                        margin-left: auto;
                        font-size: 14px;
                    }

                    .hero-stats {
                        justify-content: center;
                        gap: 15px;
                    }

                    .hero-actions {
                        justify-content: center;
                    }

                    .hero-art {
                        width: min(100%, 480px);
                        margin: 0 auto;
                    }

                    .hero-marquee {
                        margin-top: 5px;
                    }
                }

                @media (max-width: 480px) {
                    .hero-motion {
                        padding-right: 15px;
                        padding-left: 15px;
                    }

                    .hero-top-line {
                        gap: 8px;
                        font-size: 7px;
                        letter-spacing: .6px;
                    }

                    .hero-main {
                        padding-top: 48px;
                    }

                    .hero-status {
                        max-width: 100%;
                        padding: 10px 12px;
                        font-size: 8px;
                        letter-spacing: .4px;
                    }

                    .hero-greeting {
                        font-size: 25px;
                    }

                    .hero-title {
                        font-size: clamp(30px, 8vw, 39px);
                        letter-spacing: -1.6px;
                    }

                    .hero-description {
                        font-size: 13px;
                        line-height: 1.8;
                    }

                    .hero-stats {
                        gap: 10px;
                    }

                    .hero-stat strong {
                        font-size: 13px;
                    }

                    .hero-stat span {
                        font-size: 7px;
                        letter-spacing: .3px;
                    }

                    .hero-stat-divider {
                        height: 29px;
                    }

                    .hero-actions {
                        gap: 17px;
                        margin-top: 28px;
                    }

                    .hero-resume {
                        min-height: 50px;
                        padding: 0 17px;
                        font-size: 12px;
                    }

                    .hero-work-link {
                        font-size: 11px;
                    }

                    .hero-art {
                        width: 100%;
                    }

                    .hero-float-card {
                        gap: 7px;
                        padding: 9px 11px;
                        font-size: 9px;
                    }

                    .hero-float-top { top: 9%; }
                    .hero-float-bottom { bottom: 8%; }

                    .hero-floating-code {
                        width: 42px;
                        height: 42px;
                        font-size: 17px;
                    }

                    .hero-marquee-item {
                        font-size: 12px;
                        gap: 20px;
                        padding-right: 20px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .hero-motion *,
                    .hero-motion *::before,
                    .hero-motion *::after {
                        animation-duration: .01ms !important;
                        animation-iteration-count: 1 !important;
                        scroll-behavior: auto !important;
                        transition-duration: .01ms !important;
                    }
                }
            `}</style>
        </>
    );
};

export default Hero;
