
import React from 'react';
import { motion } from 'framer-motion';

import hero5 from '../images/hero-5.png';
import Resume from '../images/resume.pdf';

export const Hero = ({ setResumeModal }) => {
    const handleResumeModal = () => {
        if (setResumeModal) setResumeModal(true);
    };

    const words = ['DevOps,', 'Systems', '& Full-Stack'];

    const container = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.16,
                delayChildren: 0.65,
            },
        },
    };

    const wordAnimation = {
        hidden: {
            y: 100,
            opacity: 0,
            rotateX: -65,
        },
        visible: {
            y: 0,
            opacity: 1,
            rotateX: 0,
            transition: {
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    return (
        <>
            <section className="hero-premium">

                <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Allura&family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                    .hero-premium {
                        --ink: #17233d;
                        --blue: #4169e8;
                        --purple: #8b65df;
                        position: relative;
                        isolation: isolate;
                        width: 100%;
                        min-height: 790px;
                        overflow: hidden;
                        display: flex;
                        align-items: center;
                        padding: 105px 7% 90px;
                        background:
                            radial-gradient(ellipse at 76% 45%, rgba(180, 195, 255, .32), transparent 34%),
                            radial-gradient(ellipse at 10% 12%, rgba(255, 219, 235, .52), transparent 32%),
                            linear-gradient(125deg, #fffdfb 0%, #f5f7ff 48%, #edf3ff 100%);
                        font-family: 'DM Sans', sans-serif;
                    }

                    .hero-premium * {
                        box-sizing: border-box;
                    }

                    .hero-premium::before {
                        content: '';
                        position: absolute;
                        inset: 0;
                        z-index: -2;
                        opacity: .22;
                        background-image: radial-gradient(#8293c4 0.7px, transparent 0.7px);
                        background-size: 25px 25px;
                        mask-image: linear-gradient(to bottom, black, transparent 90%);
                    }

                    .hero-glow {
                        position: absolute;
                        z-index: -1;
                        width: 430px;
                        height: 430px;
                        border-radius: 50%;
                        filter: blur(95px);
                        pointer-events: none;
                        animation: heroGlow 10s ease-in-out infinite alternate;
                    }

                    .hero-glow-one {
                        top: 3%;
                        right: 15%;
                        background: rgba(123, 148, 255, .22);
                    }

                    .hero-glow-two {
                        bottom: -12%;
                        left: 20%;
                        width: 330px;
                        height: 330px;
                        background: rgba(235, 161, 207, .19);
                        animation-delay: -4s;
                    }

                    @keyframes heroGlow {
                        from { transform: translate3d(-20px, -15px, 0) scale(.9); }
                        to { transform: translate3d(35px, 25px, 0) scale(1.15); }
                    }

                    .hero-grain {
                        position: absolute;
                        inset: 0;
                        z-index: -1;
                        opacity: .035;
                        pointer-events: none;
                        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E");
                    }

                    .hero-layout {
                        width: 100%;
                        max-width: 1450px;
                        margin: 0 auto;
                        display: grid;
                        grid-template-columns: 1.08fr .92fr;
                        align-items: center;
                        gap: 35px;
                    }

                    .hero-copy {
                        position: relative;
                        z-index: 4;
                        padding: 20px 0 20px 2%;
                    }

                    .hero-index {
                        display: flex;
                        align-items: center;
                        gap: 13px;
                        margin-bottom: 24px;
                        color: #68738d;
                        font-size: 11px;
                        font-weight: 800;
                        letter-spacing: 3px;
                        text-transform: uppercase;
                    }

                    .hero-index-line {
                        width: 42px;
                        height: 2px;
                        background: linear-gradient(90deg, #5577ed, #a17be9);
                    }

                    .hero-hello {
                        margin: 0 0 -12px 4px;
                        color: #66718b;
                        font-size: clamp(17px, 2vw, 22px);
                        font-weight: 500;
                        letter-spacing: -.5px;
                    }

                    .hero-signature {
                        display: block;
                        width: fit-content;
                        position: relative;
                        z-index: 2;
                        margin: 0 0 1px -5px;
                        color: #5574dc;
                        font-family: 'Allura', cursive;
                        font-size: clamp(76px, 9vw, 125px);
                        font-weight: 400;
                        line-height: 1.08;
                        letter-spacing: -2px;
                        transform: rotate(-4deg);
                        text-shadow: 0 8px 28px rgba(78, 103, 204, .12);
                    }

                    .hero-signature::after {
                        content: '';
                        position: absolute;
                        left: 7%;
                        bottom: 5px;
                        width: 87%;
                        height: 3px;
                        border-radius: 50%;
                        background: linear-gradient(90deg, #8a69e8, #78b8f2, transparent);
                        transform: rotate(-3deg) scaleX(0);
                        transform-origin: left;
                        animation: signatureLine 1.3s 1.5s ease forwards;
                    }

                    @keyframes signatureLine {
                        to { transform: rotate(-3deg) scaleX(1); }
                    }

                    .hero-title-wrap {
                        overflow: hidden;
                        perspective: 700px;
                    }

                    .hero-main-title {
                        margin: 13px 0 0;
                        color: var(--ink);
                        font-family: 'Manrope', sans-serif;
                        font-size: clamp(43px, 5.25vw, 76px);
                        font-weight: 800;
                        letter-spacing: -4.2px;
                        line-height: 1.07;
                    }

                    .hero-title-line {
                        display: block;
                        white-space: nowrap;
                        overflow: hidden;
                    }

                    .hero-title-line:last-child {
                        color: transparent;
                        background: linear-gradient(100deg, #4169e8 5%, #8062dc 52%, #4d9bd8 100%);
                        background-clip: text;
                        -webkit-background-clip: text;
                    }

                    .hero-role {
                        display: block;
                        margin-top: 8px;
                        color: #5a6680;
                        font-size: clamp(14px, 1.3vw, 17px);
                        font-weight: 700;
                        letter-spacing: 2px;
                        text-transform: uppercase;
                    }

                    .hero-description {
                        max-width: 535px;
                        margin: 26px 0 0;
                        color: #68748d;
                        font-size: 15px;
                        font-weight: 500;
                        line-height: 1.95;
                    }

                    .hero-description strong {
                        color: #263858;
                        font-weight: 800;
                    }

                    .hero-actions {
                        display: flex;
                        align-items: center;
                        flex-wrap: wrap;
                        gap: 16px;
                        margin-top: 32px;
                    }

                    .hero-resume-link {
                        text-decoration: none;
                    }

                    .hero-resume-button {
                        position: relative;
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        gap: 13px;
                        min-height: 58px;
                        padding: 0 25px;
                        overflow: hidden;
                        border: 0;
                        border-radius: 12px;
                        color: white;
                        background: linear-gradient(110deg, #4269e8, #795edb);
                        box-shadow: 0 13px 28px rgba(76, 99, 211, .24);
                        font-family: 'DM Sans', sans-serif;
                        font-size: 14px;
                        font-weight: 800;
                        cursor: pointer;
                        transition: transform .35s ease, box-shadow .35s ease;
                    }

                    .hero-resume-button::before {
                        content: '';
                        position: absolute;
                        top: -100%;
                        left: -45%;
                        width: 35%;
                        height: 300%;
                        background: rgba(255,255,255,.23);
                        transform: rotate(25deg);
                        transition: left .6s ease;
                    }

                    .hero-resume-button:hover {
                        transform: translateY(-5px);
                        box-shadow: 0 19px 35px rgba(76, 99, 211, .32);
                    }

                    .hero-resume-button:hover::before {
                        left: 120%;
                    }

                    .hero-resume-button span,
                    .hero-resume-button svg {
                        position: relative;
                        z-index: 1;
                    }

                    .hero-contact-link {
                        display: inline-flex;
                        align-items: center;
                        gap: 10px;
                        padding: 14px 5px;
                        color: #34415e;
                        text-decoration: none;
                        font-size: 14px;
                        font-weight: 800;
                        transition: color .3s ease, gap .3s ease;
                    }

                    .hero-contact-link:hover {
                        gap: 16px;
                        color: #5574dc;
                    }

                    .hero-contact-link span {
                        font-size: 19px;
                    }

                    .hero-proof {
                        display: flex;
                        align-items: center;
                        flex-wrap: wrap;
                        gap: 0;
                        margin-top: 47px;
                        padding-top: 23px;
                        border-top: 1px solid rgba(91, 108, 150, .16);
                    }

                    .hero-proof-item {
                        min-width: 125px;
                        padding: 0 25px;
                        border-right: 1px solid rgba(91, 108, 150, .17);
                    }

                    .hero-proof-item:first-child {
                        padding-left: 0;
                    }

                    .hero-proof-item:last-child {
                        border-right: 0;
                    }

                    .hero-proof-number {
                        display: block;
                        color: #26385f;
                        font-family: 'Manrope', sans-serif;
                        font-size: 25px;
                        font-weight: 800;
                        letter-spacing: -1px;
                    }

                    .hero-proof-label {
                        display: block;
                        margin-top: 4px;
                        color: #8590a6;
                        font-size: 10px;
                        font-weight: 800;
                        letter-spacing: 1.2px;
                        text-transform: uppercase;
                    }

                    .hero-visual {
                        position: relative;
                        min-height: 590px;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                    }

                    .hero-image-halo {
                        position: absolute;
                        width: min(88%, 510px);
                        aspect-ratio: 1;
                        border: 1px solid rgba(104, 126, 211, .2);
                        border-radius: 50%;
                        animation: haloRotate 32s linear infinite;
                    }

                    .hero-image-halo::before,
                    .hero-image-halo::after {
                        content: '';
                        position: absolute;
                        border: 1px solid rgba(104, 126, 211, .13);
                        border-radius: 50%;
                    }

                    .hero-image-halo::before {
                        inset: 22px;
                    }

                    .hero-image-halo::after {
                        inset: 46px;
                        border-style: dashed;
                        animation: haloRotate 45s linear infinite reverse;
                    }

                    @keyframes haloRotate {
                        to { transform: rotate(360deg); }
                    }

                    .hero-image-frame {
                        position: relative;
                        z-index: 2;
                        width: min(78%, 410px);
                        height: 500px;
                        overflow: hidden;
                        border-radius: 48% 48% 25px 25px;
                        background: linear-gradient(145deg, #dfe8ff, #f5e9fa 52%, #d8e9ff);
                        box-shadow:
                            22px 25px 65px rgba(63, 83, 157, .15),
                            inset 0 0 0 1px rgba(255,255,255,.8);
                        transform: rotate(2deg);
                    }

                    .hero-image-frame::before {
                        content: '';
                        position: absolute;
                        z-index: 2;
                        inset: 0;
                        border: 1px solid rgba(255,255,255,.65);
                        border-radius: inherit;
                        pointer-events: none;
                    }

                    .hero-image-frame img {
                        width: 100%;
                        height: 100%;
                        display: block;
                        object-fit: cover;
                        object-position: center top;
                        transition: transform 1s cubic-bezier(.2,.7,.2,1);
                    }

                    .hero-image-frame:hover img {
                        transform: scale(1.045);
                    }

                    .hero-floating-note {
                        position: absolute;
                        z-index: 4;
                        right: -1%;
                        bottom: 16%;
                        padding: 17px 21px;
                        border: 1px solid rgba(255,255,255,.85);
                        border-radius: 15px;
                        background: rgba(255,255,255,.77);
                        box-shadow: 0 15px 40px rgba(59, 75, 130, .12);
                        backdrop-filter: blur(15px);
                        animation: noteFloat 5s ease-in-out infinite;
                    }

                    .hero-floating-note small {
                        display: block;
                        margin-bottom: 5px;
                        color: #8a94aa;
                        font-size: 9px;
                        font-weight: 800;
                        letter-spacing: 1.8px;
                    }

                    .hero-floating-note strong {
                        color: #29395d;
                        font-size: 14px;
                        font-weight: 800;
                    }

                    @keyframes noteFloat {
                        0%, 100% { transform: translateY(0) rotate(2deg); }
                        50% { transform: translateY(-13px) rotate(-1deg); }
                    }

                    .hero-side-label {
                        position: absolute;
                        top: 18%;
                        right: -2%;
                        color: #8894b3;
                        font-size: 10px;
                        font-weight: 800;
                        letter-spacing: 3px;
                        writing-mode: vertical-rl;
                    }

                    .hero-orbit-dot {
                        position: absolute;
                        z-index: 3;
                        top: 19%;
                        left: 12%;
                        width: 13px;
                        height: 13px;
                        border-radius: 50%;
                        background: #8b72e6;
                        box-shadow: 0 0 0 8px rgba(139,114,230,.12), 0 0 28px rgba(139,114,230,.5);
                        animation: dotPulse 3s ease-in-out infinite;
                    }

                    @keyframes dotPulse {
                        0%, 100% { transform: scale(.85); box-shadow: 0 0 0 7px rgba(139,114,230,.12); }
                        50% { transform: scale(1.1); box-shadow: 0 0 0 13px rgba(139,114,230,.06); }
                    }

                    .hero-bottom-mark {
                        position: absolute;
                        right: 7%;
                        bottom: 30px;
                        color: rgba(66, 87, 145, .4);
                        font-size: 10px;
                        font-weight: 800;
                        letter-spacing: 3px;
                    }

                    .hero-scroll-indicator {
                        position: absolute;
                        bottom: 27px;
                        left: 7%;
                        display: flex;
                        align-items: center;
                        gap: 12px;
                        color: #8a94aa;
                        font-size: 9px;
                        font-weight: 800;
                        letter-spacing: 2px;
                    }

                    .hero-scroll-indicator i {
                        display: block;
                        width: 35px;
                        height: 1px;
                        background: #8998c2;
                        transform-origin: left;
                        animation: scrollLine 2s ease-in-out infinite;
                    }

                    @keyframes scrollLine {
                        0%, 100% { transform: scaleX(.35); opacity: .45; }
                        50% { transform: scaleX(1); opacity: 1; }
                    }

                    @media (max-width: 1050px) {
                        .hero-premium {
                            padding-left: 5%;
                            padding-right: 5%;
                        }

                        .hero-layout {
                            grid-template-columns: 1fr .85fr;
                            gap: 5px;
                        }

                        .hero-main-title {
                            letter-spacing: -2.8px;
                        }

                        .hero-image-frame {
                            height: 430px;
                        }

                        .hero-visual {
                            min-height: 510px;
                        }

                        .hero-proof-item {
                            min-width: 105px;
                            padding: 0 15px;
                        }
                    }

                    @media (max-width: 760px) {
                        .hero-premium {
                            min-height: auto;
                            padding: 95px 7% 85px;
                        }

                        .hero-layout {
                            grid-template-columns: 1fr;
                            gap: 10px;
                        }

                        .hero-copy {
                            padding: 0;
                        }

                        .hero-index {
                            margin-bottom: 20px;
                        }

                        .hero-signature {
                            font-size: clamp(76px, 17vw, 112px);
                        }

                        .hero-main-title {
                            font-size: clamp(43px, 10vw, 66px);
                            letter-spacing: -2.8px;
                        }

                        .hero-description {
                            max-width: 580px;
                            font-size: 14px;
                        }

                        .hero-visual {
                            min-height: 490px;
                            margin-top: 12px;
                        }

                        .hero-image-frame {
                            width: min(75%, 360px);
                            height: 430px;
                        }

                        .hero-image-halo {
                            width: min(90%, 430px);
                        }

                        .hero-floating-note {
                            right: 0;
                            bottom: 13%;
                        }

                        .hero-side-label {
                            right: 1%;
                        }

                        .hero-bottom-mark {
                            display: none;
                        }
                    }

                    @media (max-width: 450px) {
                        .hero-premium {
                            padding: 82px 6% 75px;
                        }

                        .hero-hello {
                            font-size: 17px;
                        }

                        .hero-signature {
                            font-size: 76px;
                        }

                        .hero-main-title {
                            font-size: clamp(38px, 10.2vw, 46px);
                            letter-spacing: -2px;
                        }

                        .hero-role {
                            font-size: 11px;
                            letter-spacing: 1.5px;
                        }

                        .hero-description {
                            font-size: 13px;
                            line-height: 1.85;
                        }

                        .hero-actions {
                            gap: 10px;
                        }

                        .hero-resume-button {
                            min-height: 53px;
                            padding: 0 18px;
                            font-size: 13px;
                        }

                        .hero-contact-link {
                            font-size: 13px;
                        }

                        .hero-proof {
                            margin-top: 35px;
                        }

                        .hero-proof-item {
                            min-width: 0;
                            flex: 1;
                            padding: 0 9px;
                        }

                        .hero-proof-number {
                            font-size: 21px;
                        }

                        .hero-proof-label {
                            font-size: 8px;
                            letter-spacing: .7px;
                        }

                        .hero-visual {
                            min-height: 400px;
                        }

                        .hero-image-frame {
                            width: 78%;
                            height: 365px;
                        }

                        .hero-floating-note {
                            right: -3px;
                            padding: 13px 15px;
                        }
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .hero-premium *,
                        .hero-premium *::before,
                        .hero-premium *::after {
                            animation-duration: .01ms !important;
                            animation-iteration-count: 1 !important;
                            scroll-behavior: auto !important;
                            transition-duration: .01ms !important;
                        }
                    }
                `}</style>

                <div className="hero-glow hero-glow-one" />
                <div className="hero-glow hero-glow-two" />
                <div className="hero-grain" />

                <div className="hero-layout">

                    {/* LEFT: EDITORIAL TYPOGRAPHY */}
                    <div className="hero-copy">

                        <motion.div
                            className="hero-index"
                            initial={{ opacity: 0, x: -25 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="hero-index-line" />
                            <span>SOFTWARE · SYSTEMS · ENGINEERING</span>
                        </motion.div>

                        <motion.p
                            className="hero-hello"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.25 }}
                        >
                            Hello, I'm
                        </motion.p>

                        <motion.span
                            className="hero-signature"
                            initial={{ opacity: 0, y: 35, rotate: -9 }}
                            animate={{ opacity: 1, y: 0, rotate: -4 }}
                            transition={{
                                duration: 1.2,
                                delay: 0.4,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            Fereja Wale
                        </motion.span>

                        <motion.div
                            className="hero-title-wrap"
                            variants={container}
                            initial="hidden"
                            animate="visible"
                        >
                            <h1 className="hero-main-title">
                                {words.map((word, index) => (
                                    <span className="hero-title-line" key={index}>
                                        <motion.span
                                            variants={wordAnimation}
                                            style={{ display: 'inline-block' }}
                                        >
                                            {word}
                                        </motion.span>
                                    </span>
                                ))}
                                <span className="hero-title-line">
                                    <motion.span
                                        variants={wordAnimation}
                                        style={{ display: 'inline-block' }}
                                    >
                                        Engineer.
                                    </motion.span>
                                </span>
                            </h1>
                        </motion.div>

                        <motion.span
                            className="hero-role"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 1.6 }}
                        >
                            Software Engineering & Infrastructure
                        </motion.span>

                        <motion.p
                            className="hero-description"
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1.8 }}
                        >
                            I build <strong>scalable software applications</strong> and
                            reliable IT infrastructure, combining software engineering,
                            systems administration, and automation to solve real-world
                            technical challenges.
                        </motion.p>

                        <motion.div
                            className="hero-actions"
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 2 }}
                        >
                            <a
                                className="hero-resume-link"
                                href={Resume}
                                download="Fereja_Wale_Nega_Resume.pdf"
                            >
                                <button className="hero-resume-button">
                                    <span>Get My Resume</span>
                                    <svg
                                        width="17"
                                        height="17"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M12 3v12" />
                                        <path d="m7 10 5 5 5-5" />
                                        <path d="M5 21h14" />
                                    </svg>
                                </button>
                            </a>

                            <a className="hero-contact-link" href="#contact">
                                Let's Talk <span>↗</span>
                            </a>
                        </motion.div>

                        <motion.div
                            className="hero-proof"
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 2.2 }}
                        >
                            <div className="hero-proof-item">
                                <span className="hero-proof-number">7+</span>
                                <span className="hero-proof-label">Years Experience</span>
                            </div>

                            <div className="hero-proof-item">
                                <span className="hero-proof-number">Full-Stack</span>
                                <span className="hero-proof-label">Development</span>
                            </div>

                            <div className="hero-proof-item">
                                <span className="hero-proof-number">IT & DevOps</span>
                                <span className="hero-proof-label">Infrastructure</span>
                            </div>
                        </motion.div>

                    </div>

                    {/* RIGHT: PORTRAIT AND MOTION */}
                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, scale: 0.88, x: 55 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{
                            duration: 1.3,
                            delay: 0.5,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <div className="hero-image-halo" />
                        <div className="hero-orbit-dot" />

                        <motion.div
                            className="hero-image-frame"
                            animate={{ y: [0, -12, 0], rotate: [2, 1, 2] }}
                            transition={{
                                duration: 7,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            <img
                                src={hero5}
                                alt="Fereja Wale - DevOps, Systems and Full-Stack Software Engineer"
                            />
                        </motion.div>

                        <div className="hero-floating-note">
                            <small>MY APPROACH</small>
                            <strong>Build. Automate. Innovate.</strong>
                        </div>

                        <span className="hero-side-label">
                            ENGINEERING THE DIGITAL WORLD
                        </span>
                    </motion.div>

                </div>

                <div className="hero-scroll-indicator">
                    <i />
                    SCROLL TO EXPLORE
                </div>

                <div className="hero-bottom-mark">
                    PORTFOLIO · 2026
                </div>

            </section>
        </>
    );
};
