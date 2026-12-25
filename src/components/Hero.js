```jsx
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

import hero5 from '../images/hero-5.png';
import Resume from '../images/resume.pdf';

export const Hero = ({ setResumeModal }) => {
    const particlesRef = useRef(null);

    const handleResume = () => {
        if (setResumeModal) {
            setResumeModal(true);
        } else {
            window.open(Resume, '_blank', 'noopener,noreferrer');
        }
    };

    useEffect(() => {
        const container = particlesRef.current;
        if (!container) return;

        const particleCount = 45;
        const timers = [];

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('span');
            particle.className = 'hero-particle';

            const size = Math.random() * 3 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;

            container.appendChild(particle);

            const duration = Math.random() * 12 + 12;
            const delay = Math.random() * 8;

            particle.style.setProperty('--particle-duration', `${duration}s`);
            particle.style.setProperty('--particle-delay', `${delay}s`);
            particle.style.setProperty(
                '--particle-drift',
                `${Math.random() * 50 - 25}px`
            );

            timers.push(particle);
        }

        return () => {
            timers.forEach((particle) => particle.remove());
        };
    }, []);

    return (
        <section className="hero-reference" id="home">

            {/* BACKGROUND EFFECTS */}
            <div className="gradient-background">
                <div className="gradient-sphere sphere-1" />
                <div className="gradient-sphere sphere-2" />
                <div className="gradient-sphere sphere-3" />
            </div>

            <div className="hero-grid-overlay" />
            <div className="hero-noise-overlay" />
            <div className="hero-center-glow" />

            <div
                className="hero-particles-container"
                ref={particlesRef}
                aria-hidden="true"
            />

            <div className="hero-reference-inner">

                {/* LEFT CONTENT */}
                <div className="hero-reference-content">

                    <motion.div
                        className="hero-eyebrow"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="hero-eyebrow-line" />
                        SOFTWARE · SYSTEMS · ENGINEERING
                    </motion.div>

                    <motion.p
                        className="hero-greeting"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                    >
                        Hello, I'm
                    </motion.p>

                    {/* NAME */}
                    <motion.h1
                        className="hero-name"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        FEREJA <span>WALE.</span>
                    </motion.h1>

                    {/* PROFESSIONAL TITLE */}
                    <motion.div
                        className="hero-title-block"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.35 }}
                    >
                        <div className="hero-title">
                            <span className="hero-title-line hero-title-white">
                                DevOps,
                            </span>

                            <span className="hero-title-line hero-title-white">
                                Systems &
                            </span>

                            <span className="hero-title-line hero-title-cyan">
                                Full-Stack Engineer.
                            </span>
                        </div>
                    </motion.div>

                    {/* DESCRIPTION */}
                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    >
                        I build web applications, integrate backend services,
                        manage databases, and administer IT systems. I combine
                        software development and infrastructure experience to
                        deliver practical technical solutions.
                    </motion.p>

                    {/* BUTTONS */}
                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.65 }}
                    >
                        <button
                            className="hero-resume-button"
                            onClick={handleResume}
                        >
                            Get My Resume <span>↗</span>
                        </button>

                        <a
                            href="#contact"
                            className="hero-contact-button"
                        >
                            Let's Talk <span>→</span>
                        </a>
                    </motion.div>

                    {/* STATISTICS */}
                    <motion.div
                        className="hero-stats"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <div className="hero-stat">
                            <strong>7+</strong>
                            <span>Years Experience</span>
                        </div>

                        <div className="hero-stat-divider" />

                        <div className="hero-stat">
                            <strong>Full-Stack</strong>
                            <span>Development</span>
                        </div>

                        <div className="hero-stat-divider" />

                        <div className="hero-stat">
                            <strong>IT & Systems</strong>
                            <span>Infrastructure</span>
                        </div>
                    </motion.div>

                </div>

                {/* RIGHT IMAGE */}
                <motion.div
                    className="hero-reference-visual"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                >
                    <div className="hero-image-accent" />

                    <img
                        src={hero5}
                        alt="Software engineering and IT infrastructure"
                        className="hero-reference-image"
                    />

                    <div className="hero-image-caption">
                        <span className="hero-caption-dot" />
                        SOFTWARE · INFRASTRUCTURE · DELIVERY
                    </div>
                </motion.div>

            </div>

            <style>{`

                /* =====================================
                   MAIN HERO
                ===================================== */

                .hero-reference {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    min-height: 720px;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    background: #050505;
                    color: #fff;
                }

                /* =====================================
                   GRADIENT BACKGROUND
                ===================================== */

                .gradient-background {
                    position: absolute;
                    inset: 0;
                    z-index: -3;
                    overflow: hidden;
                    background: #050505;
                }

                .gradient-sphere {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(75px);
                    pointer-events: none;
                }

                .sphere-1 {
                    width: 40vw;
                    height: 40vw;
                    top: -12%;
                    left: -10%;
                    background: linear-gradient(
                        40deg,
                        rgba(255, 0, 128, .65),
                        rgba(255, 102, 0, .25)
                    );
                    animation: heroFloatOne 22s ease-in-out infinite alternate;
                }

                .sphere-2 {
                    width: 45vw;
                    height: 45vw;
                    right: -12%;
                    bottom: -20%;
                    background: linear-gradient(
                        240deg,
                        rgba(72, 0, 255, .7),
                        rgba(0, 183, 255, .3)
                    );
                    animation: heroFloatTwo 26s ease-in-out infinite alternate;
                }

                .sphere-3 {
                    width: 30vw;
                    height: 30vw;
                    top: 55%;
                    left: 25%;
                    background: linear-gradient(
                        120deg,
                        rgba(133, 89, 255, .35),
                        rgba(98, 216, 249, .2)
                    );
                    animation: heroFloatThree 28s ease-in-out infinite alternate;
                }

                @keyframes heroFloatOne {
                    from { transform: translate(0, 0) scale(1); }
                    to { transform: translate(5%, 5%) scale(1.08); }
                }

                @keyframes heroFloatTwo {
                    from { transform: translate(0, 0) scale(1); }
                    to { transform: translate(-5%, -4%) scale(1.08); }
                }

                @keyframes heroFloatThree {
                    from { transform: translate(0, 0) scale(1); opacity: .3; }
                    to { transform: translate(-3%, 5%) scale(1.05); opacity: .5; }
                }

                /* =====================================
                   GRID OVERLAY
                ===================================== */

                .hero-grid-overlay {
                    position: absolute;
                    inset: 0;
                    z-index: -2;
                    pointer-events: none;
                    background-size: 42px 42px;
                    background-image:
                        linear-gradient(
                            to right,
                            rgba(255,255,255,.035) 1px,
                            transparent 1px
                        ),
                        linear-gradient(
                            to bottom,
                            rgba(255,255,255,.035) 1px,
                            transparent 1px
                        );
                }

                /* =====================================
                   NOISE TEXTURE
                ===================================== */

                .hero-noise-overlay {
                    position: absolute;
                    inset: 0;
                    z-index: -1;
                    pointer-events: none;
                    opacity: .045;
                    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
                }

                /* =====================================
                   CENTER GLOW
                ===================================== */

                .hero-center-glow {
                    position: absolute;
                    width: 45vw;
                    height: 45vw;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    z-index: -1;
                    pointer-events: none;
                    background: radial-gradient(
                        circle,
                        rgba(72, 0, 255, .16),
                        transparent 70%
                    );
                    filter: blur(40px);
                }

                /* =====================================
                   FLOATING PARTICLES
                ===================================== */

                .hero-particles-container {
                    position: absolute;
                    inset: 0;
                    z-index: 0;
                    overflow: hidden;
                    pointer-events: none;
                }

                .hero-particle {
                    position: absolute;
                    display: block;
                    border-radius: 50%;
                    background: #fff;
                    opacity: 0;
                    box-shadow: 0 0 8px rgba(255,255,255,.7);
                    animation: heroParticleFloat var(--particle-duration)
                        linear var(--particle-delay) infinite;
                }

                @keyframes heroParticleFloat {
                    0% {
                        opacity: 0;
                        transform: translate3d(0, 20px, 0);
                    }
                    15% { opacity: .35; }
                    80% { opacity: .2; }
                    100% {
                        opacity: 0;
                        transform: translate3d(var(--particle-drift), -110px, 0);
                    }
                }

                /* =====================================
                   CONTENT LAYOUT
                ===================================== */

                .hero-reference-inner {
                    position: relative;
                    z-index: 2;
                    width: 100%;
                    max-width: 1500px;
                    min-height: 720px;
                    margin: 0 auto;
                    padding: 75px 6%;
                    display: grid;
                    grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr);
                    align-items: center;
                    gap: 35px;
                }

                .hero-reference-content {
                    position: relative;
                    z-index: 2;
                    width: 100%;
                    max-width: 680px;
                    min-width: 0;
                }

                .hero-eyebrow {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 27px;
                    color: #c1d9f1;
                    font-size: .68rem;
                    font-weight: 800;
                    letter-spacing: 2.2px;
                }

                .hero-eyebrow-line {
                    width: 38px;
                    height: 3px;
                    flex-shrink: 0;
                    background: linear-gradient(90deg, #ff4f9a, #4ff8ff);
                }

                .hero-greeting {
                    margin: 0 0 10px;
                    color: #dce9f8;
                    font-size: 1.15rem;
                    font-weight: 500;
                }

                /* =====================================
                   NAME
                ===================================== */

                .hero-name {
                    margin: 0 0 25px;
                    color: #f8fbff;
                    font-size: clamp(2.8rem, 5.1vw, 4.8rem);
                    font-weight: 950;
                    line-height: 1.05;
                    letter-spacing: -2.5px;
                }

                .hero-name span {
                    background: linear-gradient(
                        110deg,
                        #fff,
                        #ff4fd8,
                        #4ff8ff,
                        #fff
                    );
                    background-size: 220% auto;
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent;
                    animation: heroNameShimmer 8s ease-in-out infinite;
                }

                @keyframes heroNameShimmer {
                    0%, 100% { background-position: 0% center; }
                    50% { background-position: 100% center; }
                }

                /* =====================================
                   PROFESSIONAL TITLE
                ===================================== */

                .hero-title {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 1px;
                    font-size: clamp(2rem, 3.5vw, 3.3rem);
                    font-weight: 950;
                    line-height: 1.16;
                    letter-spacing: -1.8px;
                }

                .hero-title-line {
                    display: block;
                }

                .hero-title-white {
                    color: #f8fbff;
                    text-shadow: 0 0 20px rgba(255,255,255,.15);
                }

                .hero-title-cyan {
                    color: #4ff8ff;
                    text-shadow:
                        0 0 8px rgba(79,248,255,.65),
                        0 0 20px rgba(79,248,255,.35);
                }

                /* =====================================
                   DESCRIPTION
                ===================================== */

                .hero-description {
                    max-width: 560px;
                    margin: 28px 0 24px;
                    color: rgba(255,255,255,.78);
                    font-size: .9rem;
                    line-height: 1.85;
                }

                /* =====================================
                   BUTTONS
                ===================================== */

                .hero-actions {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 14px;
                }

                .hero-resume-button,
                .hero-contact-button {
                    min-height: 48px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 13px;
                    padding: 0 22px;
                    border-radius: 50px;
                    font-family: inherit;
                    font-size: .88rem;
                    font-weight: 750;
                    text-decoration: none;
                    cursor: pointer;
                    transition: transform .25s ease, box-shadow .25s ease;
                }

                .hero-resume-button {
                    border: none;
                    background: linear-gradient(90deg, #ff3a82, #5233ff);
                    color: white;
                    box-shadow: 0 4px 20px rgba(255,58,130,.3);
                }

                .hero-resume-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 25px rgba(255,58,130,.4);
                }

                .hero-contact-button {
                    color: #fff;
                    border: 1px solid rgba(255,255,255,.4);
                    background: rgba(255,255,255,.05);
                }

                .hero-contact-button:hover {
                    transform: translateY(-2px);
                    border-color: #4ff8ff;
                }

                /* =====================================
                   STATISTICS
                ===================================== */

                .hero-stats {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 20px;
                    margin-top: 38px;
                }

                .hero-stat {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }

                .hero-stat strong {
                    color: #fff;
                    font-size: .94rem;
                    font-weight: 850;
                }

                .hero-stat span {
                    color: #b6c9df;
                    font-size: .72rem;
                }

                .hero-stat-divider {
                    width: 1px;
                    height: 31px;
                    background: rgba(255,255,255,.23);
                }

                /* =====================================
                   IMAGE
                ===================================== */

                .hero-reference-visual {
                    position: relative;
                    width: 100%;
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    overflow: visible;
                }

                .hero-image-accent {
                    position: absolute;
                    width: 90%;
                    height: 80%;
                    background: rgba(0,190,255,.2);
                    filter: blur(85px);
                    border-radius: 50%;
                    pointer-events: none;
                }

                .hero-reference-image {
                    position: relative;
                    z-index: 1;
                    display: block;
                    width: 115%;
                    max-width: 720px;
                    height: auto;
                    object-fit: contain;
                    border: none;
                    outline: none;
                    border-radius: 0;
                    box-shadow: none;
                    mix-blend-mode: screen;
                }

                .hero-image-caption {
                    position: relative;
                    z-index: 2;
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    margin-top: 18px;
                    color: #c1ddf3;
                    font-size: .62rem;
                    font-weight: 800;
                    letter-spacing: 1.7px;
                }

                .hero-caption-dot {
                    width: 7px;
                    height: 7px;
                    border-radius: 50%;
                    background: #4ff8ff;
                    box-shadow: 0 0 10px rgba(79,248,255,.8);
                }

                /* =====================================
                   TABLET
                ===================================== */

                @media (max-width: 1050px) {
                    .hero-reference,
                    .hero-reference-inner {
                        min-height: 680px;
                    }

                    .hero-reference-inner {
                        padding: 70px 5%;
                        gap: 25px;
                    }

                    .hero-name {
                        font-size: clamp(2.7rem, 5.8vw, 4.2rem);
                    }

                    .hero-title {
                        font-size: clamp(1.8rem, 3.5vw, 2.8rem);
                    }

                    .hero-reference-image {
                        width: 110%;
                    }

                    .hero-stats {
                        gap: 13px;
                    }
                }

                /* =====================================
                   MOBILE
                ===================================== */

                @media (max-width: 760px) {
                    .hero-reference,
                    .hero-reference-inner {
                        min-height: auto;
                    }

                    .hero-reference-inner {
                        grid-template-columns: minmax(0, 1fr);
                        gap: 42px;
                        padding: 65px 7% 55px;
                    }

                    .hero-reference-content {
                        max-width: 100%;
                    }

                    .hero-eyebrow {
                        margin-bottom: 25px;
                        font-size: .62rem;
                        letter-spacing: 1.5px;
                    }

                    .hero-greeting {
                        font-size: 1.05rem;
                    }

                    .hero-name {
                        font-size: clamp(2.8rem, 10vw, 4rem);
                        letter-spacing: -1.8px;
                    }

                    .hero-title {
                        font-size: clamp(1.9rem, 7.2vw, 2.8rem);
                        letter-spacing: -1px;
                    }

                    .hero-description {
                        font-size: .88rem;
                    }

                    .hero-reference-visual {
                        max-width: 600px;
                        margin: 0 auto;
                    }

                    .hero-reference-image {
                        width: 100%;
                        max-width: 600px;
                    }

                    .hero-stats {
                        margin-top: 35px;
                        gap: 15px;
                    }
                }

                @media (max-width: 430px) {
                    .hero-reference-inner {
                        padding: 55px 6% 48px;
                    }

                    .hero-name {
                        font-size: 2.65rem;
                    }

                    .hero-title {
                        font-size: 1.85rem;
                    }

                    .hero-actions {
                        align-items: stretch;
                        flex-direction: column;
                    }

                    .hero-resume-button,
                    .hero-contact-button {
                        width: 100%;
                        box-sizing: border-box;
                    }

                    .hero-stats {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                    }

                    .hero-stat-divider {
                        display: none;
                    }

                    .hero-image-caption {
                        font-size: .53rem;
                        letter-spacing: 1px;
                    }
                }

                /* =====================================
                   REDUCED MOTION
                ===================================== */

                @media (prefers-reduced-motion: reduce) {
                    .gradient-sphere,
                    .hero-particle,
                    .hero-name span {
                        animation: none !important;
                    }
                }

            `}</style>

        </section>
    );
};

export default Hero;
```
