
import React from 'react';
import { motion } from 'framer-motion';

import hero5 from '../images/hero-5.png';
import Resume from '../images/resume.pdf';

export const Hero = ({ setResumeModal }) => {

    const handleResume = () => {
        if (setResumeModal) {
            setResumeModal(true);
        } else {
            window.open(Resume, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <section className="hero-reference" id="home">

            <div className="hero-reference-background" />

            <div className="hero-reference-inner">

                {/* LEFT CONTENT */}
                <div className="hero-reference-content">

                    <motion.div
                        className="hero-eyebrow"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="hero-eyebrow-line" />
                        SOFTWARE · SYSTEMS · ENGINEERING
                    </motion.div>

                    <motion.p
                        className="hero-greeting"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        Hello, I'm
                    </motion.p>

                    {/* NAME WITH MIRROR REFLECTION */}
                    <motion.h1
                        className="hero-name"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        FEREJA <span>WALE.</span>
                    </motion.h1>

                    {/* TITLE WITH MIRROR REFLECTION */}
                    <motion.div
                        className="hero-title-block"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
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
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.9, delay: 0.6 }}
                    >
                        I build web applications, integrate backend services,
                        manage databases, and administer IT systems. I combine
                        software development and infrastructure experience to
                        deliver practical technical solutions.
                    </motion.p>

                    {/* BUTTONS */}
                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.9, delay: 0.8 }}
                    >
                        <button
                            className="hero-resume-button"
                            onClick={handleResume}
                        >
                            Get My Resume
                            <span>↗</span>
                        </button>

                        <a
                            href="#contact"
                            className="hero-contact-button"
                        >
                            Let's Talk
                            <span>→</span>
                        </a>
                    </motion.div>

                    {/* EXPERIENCE STATISTICS */}
                    <motion.div
                        className="hero-stats"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.9, delay: 1 }}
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
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.5 }}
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
                   HERO BACKGROUND
                ===================================== */

                .hero-reference {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    min-height: 720px;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    box-sizing: border-box;

                    background: linear-gradient(
                        120deg,
                        #06152f,
                        #0a2857,
                        #123e73,
                        #07516c,
                        #0a2857,
                        #06152f
                    );

                    background-size: 300% 300%;
                    animation: heroBackgroundFlow 18s ease-in-out infinite;
                }

                @keyframes heroBackgroundFlow {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }

                .hero-reference-background {
                    position: absolute;
                    inset: 0;
                    z-index: -1;
                    pointer-events: none;

                    background:
                        radial-gradient(
                            ellipse at 78% 45%,
                            rgba(0, 190, 255, .19),
                            transparent 45%
                        ),
                        radial-gradient(
                            ellipse at 8% 85%,
                            rgba(0, 229, 237, .09),
                            transparent 38%
                        );
                }

                .hero-reference-inner {
                    width: 100%;
                    max-width: 1500px;
                    min-height: 720px;
                    margin: 0 auto;
                    padding: 75px 6%;
                    box-sizing: border-box;

                    display: grid;
                    grid-template-columns:
                        minmax(0, 1.05fr)
                        minmax(0, .95fr);

                    align-items: center;
                    gap: 35px;
                }

                /* =====================================
                   LEFT CONTENT
                ===================================== */

                .hero-reference-content {
                    position: relative;
                    z-index: 2;
                    width: 100%;
                    max-width: 680px;
                    min-width: 0;
                    overflow: visible;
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
                    background: linear-gradient(
                        90deg,
                        #f0a36e,
                        #00e5ed
                    );
                }

                .hero-greeting {
                    margin: 0 0 10px;
                    color: #dce9f8;
                    font-size: 1.15rem;
                    font-weight: 500;
                }

                /* =====================================
                   NAME — MIRROR REFLECTION
                ===================================== */

                .hero-name {
                    display: inline-block;
                    width: fit-content;
                    max-width: 100%;

                    margin: 0 0 43px;
                    color: #f8fbff;

                    font-size: clamp(2.8rem, 5.1vw, 4.8rem);
                    font-weight: 950;
                    line-height: 1.05;
                    letter-spacing: -2.5px;

                    -webkit-box-reflect: below 3px
                        linear-gradient(
                            transparent 35%,
                            rgba(255, 255, 255, .22)
                        );

                    animation: mirrorFloat 3s ease-in-out infinite;
                    will-change: transform;
                }

                .hero-name span {
                    background: linear-gradient(
                        110deg,
                        #ffad79,
                        #f4c18e,
                        #8de2c4,
                        #35dce9
                    );

                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent;
                }

                /* =====================================
                   TITLE — MIRROR REFLECTION
                ===================================== */

                .hero-title-block {
                    display: block;
                    width: fit-content;
                    max-width: 100%;
                    overflow: visible;
                    padding-bottom: 42px;
                }

                .hero-title {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 1px;

                    width: fit-content;
                    max-width: 100%;

                    font-size: clamp(2rem, 3.5vw, 3.3rem);
                    font-weight: 950;
                    line-height: 1.16;
                    letter-spacing: -1.8px;

                    -webkit-box-reflect: below 3px
                        linear-gradient(
                            transparent 35%,
                            rgba(255, 255, 255, .22)
                        );

                    animation: mirrorFloat 3s ease-in-out infinite;
                    animation-delay: -1.5s;
                    will-change: transform;
                }

                .hero-title-line {
                    display: block;
                    position: relative;
                }

                .hero-title-white {
                    color: #f8fbff;

                    text-shadow:
                        2px 2px 0 #8ca9c7,
                        4px 4px 0 #34577d,
                        6px 6px 0 #173b61;
                }

                .hero-title-cyan {
                    color: #35dce9;

                    text-shadow:
                        2px 2px 0 #0c9eaf,
                        4px 4px 0 #08718a,
                        6px 6px 0 #06465f,
                        0 0 12px rgba(0, 229, 237, .65),
                        0 0 25px rgba(0, 229, 237, .4);
                }

                /* The same gentle floating movement as the mirror example */
                @keyframes mirrorFloat {
                    0%, 100% {
                        transform: translateY(0);
                    }

                    50% {
                        transform: translateY(-6px);
                    }
                }

                /* =====================================
                   DESCRIPTION
                ===================================== */

                .hero-description {
                    max-width: 560px;
                    margin: 12px 0 24px;

                    color: #bdcce0;
                    font-size: .9rem;
                    line-height: 1.85;
                    font-weight: 400;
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
                    border-radius: 5px;

                    font-family: inherit;
                    font-size: .88rem;
                    font-weight: 750;
                    text-decoration: none;
                    cursor: pointer;

                    transition:
                        background .25s ease,
                        border-color .25s ease,
                        box-shadow .25s ease;
                }

                .hero-resume-button {
                    border: 1px solid #00d9ec;
                    background: linear-gradient(
                        110deg,
                        #08a9d3,
                        #2468cb
                    );
                    color: white;
                    box-shadow: 0 5px 22px rgba(0, 190, 230, .2);
                }

                .hero-resume-button:hover {
                    box-shadow: 0 9px 28px rgba(0, 220, 240, .3);
                }

                .hero-contact-button {
                    color: #f5f8fc;
                    border: 1px solid rgba(255,255,255,.4);
                    background: rgba(255,255,255,.035);
                }

                .hero-contact-button:hover {
                    border-color: #00e5ed;
                    background: rgba(0, 229, 237, .09);
                }

                .hero-resume-button span,
                .hero-contact-button span {
                    font-size: 1.05rem;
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
                    color: #ffffff;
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
                   RIGHT IMAGE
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
                    background: rgba(0, 190, 255, .23);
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
                    background: #00e5ed;
                    box-shadow: 0 0 10px rgba(0, 229, 237, .8);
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
                        margin-bottom: 40px;
                    }

                    .hero-title-block {
                        padding-bottom: 38px;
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
                    .hero-name,
                    .hero-title {
                        animation: none !important;
                    }

                    .hero-reference {
                        animation: none !important;
                    }
                }

            `}</style>

        </section>
    );
};

export default Hero;
