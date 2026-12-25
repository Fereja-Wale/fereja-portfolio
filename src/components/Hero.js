
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

import hero5 from '../images/hero-5.png';
import Resume from '../images/resume.pdf';

export const Hero = ({ setResumeModal }) => {
    const particlesRef = useRef(null);

    const whatsappUrl = 'https://wa.me/251912647374';

    const handleResume = () => {
        if (setResumeModal) {
            setResumeModal(true);
        } else {
            window.open(Resume, '_blank', 'noopener,noreferrer');
        }
    };

    const handleDownloadResume = () => {
        const link = document.createElement('a');
        link.href = Resume;
        link.download = 'Fereja-Wale-Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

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

                    <h2 className="hero-reference-subtitle">
                        DevOps, Systems
                        <span> & Full-Stack Engineer.</span>
                    </h2>

                    <p className="hero-reference-description">
                        I build practical software solutions and manage
                        reliable IT systems, connecting application
                        development, databases, backend services, and
                        infrastructure to solve real-world problems.
                    </p>

                    <div className="hero-reference-actions">
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-primary-button"
                        >
                            Let's Work Together
                        </a>

                        <button
                            type="button"
                            className="hero-secondary-button"
                            onClick={handleResume}
                        >
                            View Resume
                        </button>

                        <button
                            type="button"
                            className="hero-download-button"
                            onClick={handleDownloadResume}
                        >
                            Download Resume
                        </button>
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

                /* =========================================
                   BACKGROUND EFFECTS
                ========================================= */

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

                /* =========================================
                   HERO LAYOUT
                ========================================= */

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

                /* =========================================
                   PREMIUM TYPOGRAPHY
                ========================================= */

                .hero-eyebrow {
                    margin-bottom: 22px;
                    color: #65dce9;
                    font-size: 12px;
                    font-weight: 850;
                    letter-spacing: 3.2px;
                    text-transform: uppercase;
                }

                .hero-reference-title {
                    margin: 0 0 22px;
                    color: #ffffff;
                    font-family: 'Raleway', sans-serif;
                    font-size: clamp(48px, 6vw, 82px);
                    line-height: 1.08;
                    font-weight: 900;
                    letter-spacing: -2.8px;
                    text-shadow: 0 4px 25px rgba(255, 255, 255, 0.06);
                }

                .hero-reference-title span {
                    display: inline-block;
                    background: linear-gradient(
                        100deg,
                        #8298ff 0%,
                        #619bff 38%,
                        #35c9ed 72%,
                        #58eee0 100%
                    );
                    -webkit-background-clip: text;
                    background-clip: text;
                    -webkit-text-fill-color: transparent;
                    filter: drop-shadow(0 5px 16px rgba(53, 201, 237, 0.16));
                }

                .hero-reference-subtitle {
                    margin: 0 0 23px;
                    color: #f4f7ff;
                    font-family: 'Raleway', sans-serif;
                    font-size: clamp(23px, 3vw, 34px);
                    line-height: 1.4;
                    font-weight: 850;
                    letter-spacing: -0.8px;
                }

                .hero-reference-subtitle span {
                    display: inline-block;
                    color: #42dce9;
                    background: linear-gradient(
                        100deg,
                        #43d9ed,
                        #65f0dd,
                        #55c9ff
                    );
                    -webkit-background-clip: text;
                    background-clip: text;
                    -webkit-text-fill-color: transparent;
                    filter: drop-shadow(0 0 12px rgba(53, 220, 233, 0.3));
                }

                .hero-reference-description {
                    max-width: 620px;
                    margin: 0;
                    color: #b9c7dc;
                    font-size: 16px;
                    font-weight: 450;
                    line-height: 1.9;
                    letter-spacing: 0.1px;
                }

                /* =========================================
                   HERO BUTTONS
                ========================================= */

                .hero-reference-actions {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 14px;
                    margin-top: 35px;
                }

                .hero-primary-button,
                .hero-secondary-button,
                .hero-download-button {
                    position: relative;
                    min-height: 52px;
                    padding: 0 25px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 9px;
                    font-family: 'Raleway', sans-serif;
                    font-size: 14px;
                    font-weight: 800;
                    text-decoration: none;
                    cursor: pointer;
                    transition: all .3s ease;
                }

                .hero-primary-button {
                    border: 1px solid #6b86ff;
                    background: linear-gradient(120deg, #5368e8, #725de8);
                    color: #ffffff;
                    box-shadow: 0 8px 28px rgba(83, 104, 232, .28);
                }

                .hero-primary-button:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 13px 35px rgba(83, 104, 232, .45);
                }

                .hero-secondary-button {
                    border: 1px solid rgba(105, 211, 238, .45);
                    background: rgba(53, 220, 233, .07);
                    color: #e9faff;
                }

                .hero-secondary-button:hover {
                    border-color: #42dce9;
                    background: rgba(53, 220, 233, .14);
                    color: #ffffff;
                    box-shadow: 0 8px 25px rgba(53, 220, 233, .12);
                    transform: translateY(-4px);
                }

                .hero-download-button {
                    border: 1px solid rgba(151, 169, 215, .35);
                    background: rgba(255, 255, 255, .04);
                    color: #c7d6e9;
                }

                .hero-download-button:hover {
                    border-color: #8298ff;
                    color: #ffffff;
                    background: rgba(130, 152, 255, .12);
                    transform: translateY(-4px);
                }

                /* =========================================
                   HERO IMAGE
                ========================================= */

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
                    filter: drop-shadow(0 25px 50px rgba(0, 0, 0, .35));
                    animation: heroImageFloat 6s ease-in-out infinite;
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
                        opacity: .65;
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

                    .hero-reference-image img {
                        max-width: 340px;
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
                        font-size: 43px;
                        letter-spacing: -1.8px;
                    }

                    .hero-reference-subtitle {
                        font-size: 22px;
                        letter-spacing: -.4px;
                    }

                    .hero-reference-description {
                        color: #c0cce0;
                        font-size: 14px;
                    }

                    .hero-reference-actions {
                        flex-direction: column;
                    }

                    .hero-primary-button,
                    .hero-secondary-button,
                    .hero-download-button {
                        width: 100%;
                    }

                    .hero-reference-image img {
                        max-width: 280px;
                    }
                }

                /* =========================================
                   REDUCED MOTION
                ========================================= */

                @media (prefers-reduced-motion: reduce) {
                    .hero-glow,
                    .hero-particle,
                    .hero-reference-image img {
                        animation: none;
                    }

                    .hero-reference *,
                    .hero-reference *::before,
                    .hero-reference *::after {
                        transition-duration: .01ms !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;
