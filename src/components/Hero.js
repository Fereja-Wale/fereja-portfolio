
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

import hero5 from '../images/hero-5.png';
import Resume from '../images/resume.pdf';

export const Hero = () => {
    const particlesRef = useRef(null);

    useEffect(() => {
        const container = particlesRef.current;

        if (!container) {
            return undefined;
        }

        container.innerHTML = '';

        for (let i = 0; i < 35; i += 1) {
            const particle = document.createElement('span');

            particle.className = 'hero-particle';
            particle.style.left = String(Math.random() * 100) + '%';
            particle.style.top = String(Math.random() * 100) + '%';
            particle.style.animationDelay = String(Math.random() * 6) + 's';
            particle.style.animationDuration = String(5 + Math.random() * 7) + 's';

            container.appendChild(particle);
        }

        return () => {
            container.innerHTML = '';
        };
    }, []);

    const firstTitle = 'DevOps, Systems ';
    const secondTitle = '& Full-Stack Engineer.';

    return (
        <section className="hero-reference">

            <div className="hero-effects">
                <div className="hero-grid" />
                <div className="hero-glow hero-glow-one" />
                <div className="hero-glow hero-glow-two" />
                <div className="hero-noise" />
                <div className="hero-particles" ref={particlesRef} />
            </div>

            <div className="hero-reference-inner">

                {/* HERO CONTENT */}

                <motion.div
                    className="hero-reference-content"
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                >
                    <p className="hero-eyebrow">
                        SOFTWARE ENGINEER &amp; IT SPECIALIST
                    </p>

                    <h1 className="hero-reference-title">
                        Hi, I'm <span>Fereja Wale</span>
                    </h1>

                    {/* KINETIC TITLE */}

                    <h2
                        className="hero-reference-subtitle kinetic-heading"
                        aria-label="DevOps, Systems & Full-Stack Engineer."
                    >
                        <span
                            className="fx-kinetic kinetic-title-white"
                            aria-hidden="true"
                        >
                            {Array.from(firstTitle).map((char, index) => (
                                <b key={index} style={{ '--i': index }}>
                                    {char === ' ' ? '\u00A0' : char}
                                </b>
                            ))}
                        </span>

                        <span
                            className="fx-kinetic kinetic-title-cyan"
                            aria-hidden="true"
                        >
                            {Array.from(secondTitle).map((char, index) => (
                                <b
                                    key={index}
                                    style={{ '--i': index + firstTitle.length }}
                                >
                                    {char === ' ' ? '\u00A0' : char}
                                </b>
                            ))}
                        </span>
                    </h2>

                    <p className="hero-reference-description">
                        I build practical software solutions and manage
                        reliable IT systems, connecting application
                        development, databases, backend services, and
                        infrastructure to solve real-world problems.
                    </p>

                    {/* HERO ACTION BUTTONS */}

                    <div className="hero-reference-actions">
                        <a
                            href="https://wa.me/251912647374"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-primary-button"
                        >
                            Let's Work Together
                        </a>

                        <a
                            href={Resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-secondary-button"
                        >
                            View Resume
                        </a>
                    </div>
                </motion.div>

                {/* HERO IMAGE — ORIGINAL hero-5.png */}

                <motion.div
                    className="hero-reference-image"
                    initial={{ opacity: 0, scale: 0.94, x: 30 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <div className="hero-image-glow" />

                    <div className="hero-image-frame">
                        <img
                            src={hero5}
                            alt="Software development and IT infrastructure workspace"
                        />

                        <div className="hero-image-overlay" />
                    </div>

                    <div className="hero-image-accent" />
                </motion.div>

            </div>

            <style>{`

                /* =========================================
                   HERO SECTION
                ========================================= */

                .hero-reference {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    min-height: 100vh;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    padding: 100px 7%;
                    background: #050914;
                    color: #ffffff;
                }

                .hero-effects {
                    position: absolute;
                    inset: 0;
                    z-index: -1;
                    overflow: hidden;
                    pointer-events: none;
                }

                .hero-grid {
                    position: absolute;
                    inset: 0;
                    background-image:
                        linear-gradient(rgba(105, 145, 255, 0.045) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(105, 145, 255, 0.045) 1px, transparent 1px);
                    background-size: 55px 55px;
                    mask-image: linear-gradient(to bottom, black, transparent 90%);
                }

                .hero-glow {
                    position: absolute;
                    width: 480px;
                    height: 480px;
                    border-radius: 50%;
                    filter: blur(100px);
                    opacity: 0.22;
                    animation: heroGlow 12s ease-in-out infinite alternate;
                }

                .hero-glow-one {
                    top: -180px;
                    right: 5%;
                    background: #5368e8;
                }

                .hero-glow-two {
                    bottom: -230px;
                    left: 10%;
                    background: #16a6d8;
                    animation-delay: -5s;
                }

                .hero-noise {
                    position: absolute;
                    inset: 0;
                    opacity: 0.035;
                    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.35'/%3E%3C/svg%3E");
                }

                /* =========================================
                   PARTICLES
                ========================================= */

                .hero-particles {
                    position: absolute;
                    inset: 0;
                }

                .hero-particle {
                    position: absolute;
                    width: 3px;
                    height: 3px;
                    border-radius: 50%;
                    background: #8ca5ff;
                    opacity: 0;
                    animation: heroParticleFloat 7s ease-in-out infinite;
                }

                /* =========================================
                   HERO LAYOUT
                ========================================= */

                .hero-reference-inner {
                    position: relative;
                    z-index: 1;
                    width: 100%;
                    max-width: 1350px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
                    align-items: center;
                    gap: clamp(35px, 5vw, 75px);
                }

                .hero-reference-content {
                    position: relative;
                    z-index: 2;
                    max-width: 730px;
                    min-width: 0;
                }

                /* =========================================
                   EYEBROW
                ========================================= */

                .hero-eyebrow {
                    margin-bottom: 22px;
                    color: #8da4ff;
                    font-size: 13px;
                    font-weight: 700;
                    letter-spacing: 3px;
                }

                /* =========================================
                   MAIN HEADING
                ========================================= */

                .hero-reference-title {
                    margin: 0 0 18px;
                    color: #ffffff;
                    font-size: clamp(42px, 5.5vw, 72px);
                    line-height: 1.12;
                    font-weight: 800;
                    letter-spacing: -2px;
                }

                .hero-reference-title span {
                    color: #8298ff;
                    background: linear-gradient(90deg, #8298ff, #53c9ee);
                    -webkit-background-clip: text;
                    background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                /* =========================================
                   KINETIC TITLE
                ========================================= */

                .hero-reference .kinetic-heading {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 0 8px;
                    margin: 0 0 22px;
                    color: #e1e8ff;
                    font-size: clamp(21px, 2.5vw, 30px);
                    line-height: 1.5;
                    font-weight: 800;
                    overflow: visible;
                }

                .hero-reference .fx-kinetic {
                    display: inline-flex;
                    align-items: center;
                    white-space: pre;
                    perspective: 600px;
                }

                .hero-reference .fx-kinetic b {
                    display: inline-block;
                    font: inherit;
                    font-weight: 800;
                    transform-origin: center;
                    opacity: 0;
                    will-change: transform, opacity;

                    animation: kineticEnter 0.85s cubic-bezier(.2, .8, .2, 1) both !important;
                    animation-delay: calc(var(--i) * 0.055s) !important;
                    animation-iteration-count: 1 !important;
                }

                .hero-reference .kinetic-title-white b {
                    color: #f8fbff;
                    text-shadow: 0 0 12px rgba(255, 255, 255, 0.18);
                }

                .hero-reference .kinetic-title-cyan b {
                    color: #35dce9;
                    text-shadow:
                        0 0 12px rgba(0, 229, 237, 0.65),
                        0 0 24px rgba(0, 229, 237, 0.25);
                }

                @keyframes kineticEnter {
                    0% {
                        opacity: 0;
                        transform: translateY(35px) rotate(-12deg);
                    }

                    65% {
                        opacity: 1;
                        transform: translateY(-7px) rotate(4deg);
                    }

                    100% {
                        opacity: 1;
                        transform: translateY(0) rotate(0);
                    }
                }

                /* =========================================
                   DESCRIPTION
                ========================================= */

                .hero-reference-description {
                    max-width: 620px;
                    margin: 0;
                    color: #aab5ce;
                    font-size: 16px;
                    line-height: 1.9;
                }

                /* =========================================
                   HERO BUTTONS
                ========================================= */

                .hero-reference-actions {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 18px;
                    margin-top: 38px;
                }

                .hero-primary-button,
                .hero-secondary-button {
                    position: relative;
                    isolation: isolate;
                    min-height: 56px;
                    padding: 0 30px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    overflow: hidden;

                    border-radius: 12px;
                    font-family: 'Raleway', sans-serif;
                    font-size: 14px;
                    font-weight: 800;
                    letter-spacing: 0.2px;
                    text-decoration: none;
                    cursor: pointer;

                    transition:
                        transform 0.35s ease,
                        box-shadow 0.35s ease,
                        border-color 0.35s ease,
                        background 0.35s ease;
                }

                .hero-primary-button {
                    color: #ffffff;
                    border: 1px solid rgba(151, 164, 255, 0.8);

                    background: linear-gradient(
                        115deg,
                        #5368e8 0%,
                        #725de8 50%,
                        #a04fe8 100%
                    );

                    box-shadow:
                        0 8px 25px rgba(83, 104, 232, 0.30),
                        inset 0 1px 0 rgba(255, 255, 255, 0.25);
                }

                .hero-primary-button::before {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    top: 0;
                    left: -120%;
                    width: 80%;
                    height: 100%;

                    background: linear-gradient(
                        100deg,
                        transparent,
                        rgba(255, 255, 255, 0.28),
                        transparent
                    );

                    transform: skewX(-25deg);
                    transition: left 0.65s ease;
                }

                .hero-primary-button:hover {
                    transform: translateY(-5px);
                    box-shadow:
                        0 15px 35px rgba(83, 104, 232, 0.45),
                        0 0 25px rgba(114, 93, 232, 0.20);
                }

                .hero-primary-button:hover::before {
                    left: 140%;
                }

                .hero-primary-button:active {
                    transform: translateY(-1px) scale(0.98);
                }

                .hero-secondary-button {
                    color: #eaf0ff;
                    border: 1px solid rgba(130, 152, 255, 0.40);

                    background: linear-gradient(
                        135deg,
                        rgba(255, 255, 255, 0.09),
                        rgba(83, 104, 232, 0.08)
                    );

                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);

                    box-shadow:
                        0 8px 22px rgba(0, 0, 0, 0.16),
                        inset 0 1px 0 rgba(255, 255, 255, 0.08);
                }

                .hero-secondary-button::before {
                    content: "";
                    position: absolute;
                    inset: 0;
                    z-index: -1;
                    border-radius: inherit;

                    background: linear-gradient(
                        120deg,
                        rgba(83, 104, 232, 0.25),
                        rgba(53, 220, 233, 0.16)
                    );

                    opacity: 0;
                    transition: opacity 0.35s ease;
                }

                .hero-secondary-button:hover {
                    color: #ffffff;
                    border-color: #68d8ed;
                    transform: translateY(-5px);

                    box-shadow:
                        0 12px 30px rgba(0, 0, 0, 0.25),
                        0 0 20px rgba(53, 220, 233, 0.16);
                }

                .hero-secondary-button:hover::before {
                    opacity: 1;
                }

                .hero-secondary-button:active {
                    transform: translateY(-1px) scale(0.98);
                }

                .hero-primary-button:focus-visible,
                .hero-secondary-button:focus-visible {
                    outline: 3px solid #68d8ed;
                    outline-offset: 5px;
                }

                /* =========================================
                   IMAGE PRESENTATION
                ========================================= */

                .hero-reference-image {
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    min-width: 0;
                    isolation: isolate;
                }

                .hero-image-glow {
                    position: absolute;
                    z-index: -1;
                    width: 90%;
                    height: 75%;
                    top: 12%;
                    left: 5%;
                    border-radius: 50%;
                    background: rgba(0, 117, 255, 0.30);
                    filter: blur(85px);
                    pointer-events: none;
                }

                .hero-image-frame {
                    position: relative;
                    width: 100%;
                    max-width: 600px;
                    aspect-ratio: 3 / 2;
                    overflow: hidden;
                    border-radius: 16px;
                    background: #06152d;

                    box-shadow:
                        0 30px 80px rgba(0, 0, 0, 0.42),
                        0 0 45px rgba(0, 125, 255, 0.13);
                }

                .hero-image-frame img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center;
                    filter: saturate(1.08) contrast(1.04);
                    transition: transform 0.8s cubic-bezier(.2, .7, .2, 1);
                }

                .hero-reference-image:hover .hero-image-frame img {
                    transform: scale(1.035);
                }

                .hero-image-overlay {
                    position: absolute;
                    inset: 0;
                    pointer-events: none;

                    background:
                        linear-gradient(
                            90deg,
                            rgba(5, 9, 20, 0.16),
                            transparent 25%,
                            transparent 75%,
                            rgba(5, 9, 20, 0.14)
                        ),
                        linear-gradient(
                            0deg,
                            rgba(5, 9, 20, 0.22),
                            transparent 35%
                        );

                    box-shadow:
                        inset 0 0 55px rgba(5, 9, 20, 0.12);
                }

                .hero-image-accent {
                    position: absolute;
                    right: 3%;
                    bottom: -12px;
                    width: 34%;
                    height: 2px;
                    border-radius: 50%;
                    background: #20c8ed;
                    box-shadow: 0 0 18px #20c8ed;
                    opacity: 0.8;
                }

                /* =========================================
                   ANIMATIONS
                ========================================= */

                @keyframes heroGlow {
                    from {
                        transform: translate3d(0, 0, 0) scale(1);
                    }

                    to {
                        transform: translate3d(35px, 25px, 0) scale(1.12);
                    }
                }

                @keyframes heroParticleFloat {
                    0%, 100% {
                        opacity: 0;
                        transform: translateY(0);
                    }

                    50% {
                        opacity: 0.65;
                        transform: translateY(-35px);
                    }
                }

                /* =========================================
                   TABLET
                ========================================= */

                @media (max-width: 900px) {
                    .hero-reference {
                        padding: 120px 6% 75px;
                    }

                    .hero-reference-inner {
                        grid-template-columns: 1fr;
                        gap: 45px;
                        text-align: center;
                    }

                    .hero-reference-content {
                        margin: 0 auto;
                    }

                    .hero-reference-description {
                        margin: 0 auto;
                    }

                    .hero-reference-actions {
                        justify-content: center;
                    }

                    .hero-reference .kinetic-heading {
                        justify-content: center;
                    }

                    .hero-reference-image {
                        width: 100%;
                        max-width: 650px;
                        margin: 0 auto;
                    }

                    .hero-image-frame {
                        max-width: 100%;
                    }
                }

                /* =========================================
                   MOBILE
                ========================================= */

                @media (max-width: 520px) {
                    .hero-reference {
                        min-height: auto;
                        padding: 110px 22px 65px;
                    }

                    .hero-reference-title {
                        font-size: 42px;
                        letter-spacing: -1.5px;
                    }

                    .hero-reference .kinetic-heading {
                        font-size: 21px;
                        gap: 0 5px;
                    }

                    .hero-reference-description {
                        font-size: 14px;
                    }

                    .hero-reference-actions {
                        flex-direction: column;
                        gap: 13px;
                    }

                    .hero-primary-button,
                    .hero-secondary-button {
                        width: 100%;
                        min-height: 54px;
                    }

                    .hero-image-frame {
                        aspect-ratio: 3 / 2;
                        border-radius: 12px;
                    }
                }

                /* =========================================
                   REDUCED MOTION
                ========================================= */

                @media (prefers-reduced-motion: reduce) {
                    .hero-glow,
                    .hero-particle {
                        animation: none;
                    }

                    .hero-reference .fx-kinetic b {
                        animation: none !important;
                        opacity: 1;
                        transform: none;
                    }

                    .hero-primary-button,
                    .hero-secondary-button,
                    .hero-image-frame img {
                        transition: none;
                    }
                }

            `}</style>

        </section>
    );
};

export default Hero;
