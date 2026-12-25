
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
                <motion.div
                    className="hero-reference-content"
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                >
                    <p className="hero-eyebrow">
                        SOFTWARE ENGINEER & IT SPECIALIST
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

                        <a
                            href={Resume}
                            download="Fereja-Wale-Resume.pdf"
                            className="hero-secondary-button"
                        >
                            Download Resume
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-reference-image"
                    initial={{ opacity: 0, scale: 0.92, x: 30 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <img src={hero5} alt="Fereja Wale" />
                </motion.div>
            </div>

            <style>{`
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

                .hero-reference-inner {
                    position: relative;
                    z-index: 1;
                    width: 100%;
                    max-width: 1250px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: 1.15fr 0.85fr;
                    align-items: center;
                    gap: 65px;
                }

                .hero-reference-content {
                    max-width: 700px;
                }

                .hero-eyebrow {
                    margin-bottom: 22px;
                    color: #8da4ff;
                    font-size: 13px;
                    font-weight: 700;
                    letter-spacing: 3px;
                }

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

                /* KINETIC TITLE */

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

                .hero-reference-description {
                    max-width: 620px;
                    margin: 0;
                    color: #aab5ce;
                    font-size: 16px;
                    line-height: 1.9;
                }

                .hero-reference-actions {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 16px;
                    margin-top: 35px;
                }

                .hero-primary-button,
                .hero-secondary-button {
                    min-height: 50px;
                    padding: 0 25px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 7px;
                    font-size: 14px;
                    font-weight: 700;
                    text-decoration: none;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .hero-primary-button {
                    border: 1px solid #667eff;
                    background: linear-gradient(120deg, #5368e8, #725de8);
                    color: #ffffff;
                    box-shadow: 0 8px 25px rgba(83, 104, 232, 0.25);
                }

                .hero-primary-button:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 12px 30px rgba(83, 104, 232, 0.4);
                }

                .hero-secondary-button {
                    border: 1px solid rgba(151, 169, 215, 0.35);
                    background: rgba(255, 255, 255, 0.04);
                    color: #ffffff;
                }

                .hero-secondary-button:hover {
                    border-color: #8298ff;
                    background: rgba(130, 152, 255, 0.12);
                    transform: translateY(-3px);
                }

                .hero-reference-image {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .hero-reference-image img {
                    display: block;
                    width: 100%;
                    max-width: 440px;
                    height: auto;
                    object-fit: contain;
                    filter: drop-shadow(0 25px 50px rgba(0, 0, 0, 0.35));
                    animation: heroImageFloat 6s ease-in-out infinite;
                }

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

                @keyframes heroImageFloat {
                    0%, 100% {
                        transform: translateY(0);
                    }

                    50% {
                        transform: translateY(-12px);
                    }
                }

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

                    .hero-reference-image img {
                        max-width: 340px;
                    }
                }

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
                    }

                    .hero-primary-button,
                    .hero-secondary-button {
                        width: 100%;
                    }

                    .hero-reference-image img {
                        max-width: 280px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .hero-glow,
                    .hero-particle,
                    .hero-reference-image img {
                        animation: none;
                    }

                    .hero-reference .fx-kinetic b {
                        animation: none !important;
                        opacity: 1;
                        transform: none;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;
