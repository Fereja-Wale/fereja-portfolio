
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import hero5 from '../images/hero-5.png';
import Resume from '../images/resume.pdf';

export const Hero = ({ setResumeModal }) => {
    const words = ['DevOps,', 'Systems', '& Full-Stack'];

    const rotatingRoles = [
        'Software Engineering & Infrastructure',
        'Full-Stack Development',
        'Systems & Server Administration',
        'Cloud & Automation',
    ];

    const [activeRole, setActiveRole] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveRole((previous) => (previous + 1) % rotatingRoles.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const container = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.18,
                delayChildren: 0.5,
            },
        },
    };

    const wordAnimation = {
        hidden: {
            opacity: 0,
            y: 90,
            rotateX: -85,
            rotateY: 25,
            scale: 0.8,
            filter: 'blur(12px)',
        },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            filter: 'blur(0px)',
            transition: {
                duration: 1.1,
                ease: [0.16, 1, 0.3, 1],
            },
        },
    };

    return (
        <section className="hero-premium">

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Allura&family=DM+Sans:wght@400;500;600;700;800;900&family=Manrope:wght@400;500;600;700;800;900&display=swap');

                .hero-premium {
                    --ink: #14234a;
                    --blue: #315eea;
                    --purple: #8754ed;
                    --cyan: #16b9d8;

                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    min-height: 790px;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    padding: 105px 7% 90px;
                    background:
                        radial-gradient(ellipse at 78% 45%, rgba(107, 139, 255, .25), transparent 35%),
                        radial-gradient(ellipse at 8% 12%, rgba(255, 170, 215, .35), transparent 35%),
                        radial-gradient(ellipse at 48% 100%, rgba(75, 211, 235, .19), transparent 35%),
                        linear-gradient(125deg, #ffffff 0%, #f1f2ff 45%, #eaf7ff 100%);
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
                    opacity: .24;
                    background-image: radial-gradient(#7185c9 0.8px, transparent 0.8px);
                    background-size: 25px 25px;
                    mask-image: linear-gradient(to bottom, black, transparent 95%);
                    pointer-events: none;
                }

                .hero-premium::after {
                    content: '';
                    position: absolute;
                    z-index: -2;
                    inset: 0;
                    background:
                        linear-gradient(115deg, transparent 35%, rgba(255,255,255,.4) 50%, transparent 65%);
                    background-size: 220% 100%;
                    animation: heroLightSweep 12s ease-in-out infinite;
                    pointer-events: none;
                }

                @keyframes heroLightSweep {
                    0%, 100% { background-position: 150% 0; }
                    50% { background-position: -50% 0; }
                }

                .hero-glow {
                    position: absolute;
                    z-index: -1;
                    width: 430px;
                    height: 430px;
                    border-radius: 50%;
                    filter: blur(95px);
                    pointer-events: none;
                    animation: heroGlow 11s ease-in-out infinite alternate;
                }

                .hero-glow-one {
                    top: 1%;
                    right: 10%;
                    background: rgba(103, 111, 255, .25);
                }

                .hero-glow-two {
                    bottom: -15%;
                    left: 18%;
                    width: 380px;
                    height: 380px;
                    background: rgba(38, 198, 225, .19);
                    animation-delay: -4s;
                }

                .hero-glow-three {
                    top: 38%;
                    left: 40%;
                    width: 260px;
                    height: 260px;
                    background: rgba(229, 105, 198, .13);
                    animation-delay: -7s;
                }

                @keyframes heroGlow {
                    from {
                        transform: translate3d(-25px, -20px, 0) scale(.9);
                    }
                    to {
                        transform: translate3d(40px, 30px, 0) scale(1.18);
                    }
                }

                .hero-grain {
                    position: absolute;
                    inset: 0;
                    z-index: -1;
                    opacity: .025;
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
                    color: #586b9d;
                    font-size: 11px;
                    font-weight: 900;
                    letter-spacing: 3px;
                    text-transform: uppercase;
                }

                .hero-index-line {
                    width: 43px;
                    height: 3px;
                    border-radius: 10px;
                    background: linear-gradient(90deg, #315eea, #9b58ed, #18bfd7);
                }

                .hero-hello {
                    margin: 0 0 -12px 4px;
                    color: #56658a;
                    font-size: clamp(17px, 2vw, 22px);
                    font-weight: 700;
                    letter-spacing: -.5px;
                }

                .hero-signature {
                    display: block;
                    width: fit-content;
                    position: relative;
                    z-index: 2;
                    margin: 0 0 1px -5px;
                    color: #4165e9;
                    background: linear-gradient(110deg, #345ce5, #9355e9, #16aaca, #345ce5);
                    background-size: 250% auto;
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    font-family: 'Allura', cursive;
                    font-size: clamp(76px, 9vw, 125px);
                    font-weight: 400;
                    line-height: 1.08;
                    letter-spacing: -2px;
                    filter: drop-shadow(0 8px 15px rgba(78, 103, 204, .12));
                    animation: signatureColor 7s ease infinite;
                }

                @keyframes signatureColor {
                    0%, 100% { background-position: 0% center; }
                    50% { background-position: 100% center; }
                }

                .hero-signature::after {
                    content: '';
                    position: absolute;
                    left: 7%;
                    bottom: 5px;
                    width: 87%;
                    height: 3px;
                    border-radius: 50%;
                    background: linear-gradient(90deg, #8b58eb, #25b9dc, transparent);
                    transform: rotate(-3deg) scaleX(0);
                    transform-origin: left;
                    animation: signatureLine 1.4s 1.4s ease forwards;
                }

                @keyframes signatureLine {
                    to { transform: rotate(-3deg) scaleX(1); }
                }

                .hero-title-wrap {
                    overflow: visible;
                    perspective: 1000px;
                }

                .hero-main-title {
                    margin: 13px 0 0;
                    color: var(--ink);
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(43px, 5.25vw, 76px);
                    font-weight: 900;
                    letter-spacing: -4.2px;
                    line-height: 1.07;
                    transform-style: preserve-3d;
                }

                .hero-title-line {
                    display: block;
                    white-space: nowrap;
                    overflow: visible;
                    transform-style: preserve-3d;
                }

                .hero-title-line:last-child {
                    color: transparent;
                    background: linear-gradient(100deg, #315eea 0%, #8754ed 48%, #11aeca 100%);
                    background-size: 200% auto;
                    background-clip: text;
                    -webkit-background-clip: text;
                    animation: titleGradient 5s ease infinite;
                    filter: drop-shadow(0 7px 16px rgba(94, 88, 216, .12));
                }

                .hero-title-line:nth-child(2) {
                    color: #273b70;
                }

                @keyframes titleGradient {
                    0%, 100% { background-position: 0% center; }
                    50% { background-position: 100% center; }
                }

                /* ROTATING PROFESSIONAL ROLE */

                .hero-role {
                    display: flex;
                    align-items: center;
                    min-height: 48px;
                    margin-top: 15px;
                    perspective: 700px;
                }

                .hero-role-label {
                    display: inline-flex;
                    align-items: center;
                    gap: 9px;
                    max-width: 100%;
                    padding: 10px 15px;
                    overflow: hidden;
                    border: 1px solid rgba(91, 112, 195, .17);
                    border-radius: 10px;
                    background: rgba(255, 255, 255, .62);
                    box-shadow: 0 7px 22px rgba(62, 88, 160, .07);
                    backdrop-filter: blur(12px);
                }

                .hero-role-indicator {
                    width: 8px;
                    height: 8px;
                    flex: 0 0 8px;
                    border-radius: 50%;
                    background: #16b9d8;
                    box-shadow: 0 0 12px rgba(22, 185, 216, .7);
                    animation: roleIndicatorPulse 1.8s ease-in-out infinite;
                }

                .hero-role-text {
                    display: inline-block;
                    color: transparent;
                    background: linear-gradient(90deg, #315eea, #8754ed, #16aaca);
                    background-clip: text;
                    -webkit-background-clip: text;
                    font-size: clamp(11px, 1.1vw, 14px);
                    font-weight: 900;
                    letter-spacing: 1.5px;
                    text-transform: uppercase;
                    white-space: nowrap;
                    transform-origin: center;
                }

                .hero-role-text::after {
                    content: '';
                    display: block;
                    width: 100%;
                    height: 2px;
                    margin-top: 3px;
                    border-radius: 5px;
                    background: linear-gradient(90deg, #315eea, #8754ed, #16b9d8);
                    transform: scaleX(0);
                    transform-origin: left;
                    animation: roleUnderline .65s .2s ease forwards;
                }

                @keyframes roleUnderline {
                    to { transform: scaleX(1); }
                }

                @keyframes roleIndicatorPulse {
                    0%, 100% {
                        transform: scale(1);
                        opacity: 1;
                    }
                    50% {
                        transform: scale(.7);
                        opacity: .55;
                    }
                }

                .hero-description {
                    max-width: 535px;
                    margin: 26px 0 0;
                    color: #65738f;
                    font-size: 15px;
                    font-weight: 500;
                    line-height: 1.95;
                }

                .hero-description strong {
                    color: #253d76;
                    font-weight: 900;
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
                    min-height: 59px;
                    padding: 0 27px;
                    overflow: hidden;
                    border: 1px solid rgba(255,255,255,.4);
                    border-radius: 14px;
                    color: white;
                    background: linear-gradient(110deg, #315eea, #7651e8 55%, #9b54dc);
                    background-size: 200% auto;
                    box-shadow:
                        0 13px 28px rgba(76, 99, 211, .25),
                        inset 0 1px 0 rgba(255,255,255,.3);
                    font-family: 'DM Sans', sans-serif;
                    font-size: 14px;
                    font-weight: 900;
                    cursor: pointer;
                    transition: transform .35s ease, box-shadow .35s ease, background-position .5s ease;
                }

                .hero-resume-button::before {
                    content: '';
                    position: absolute;
                    top: -100%;
                    left: -55%;
                    width: 35%;
                    height: 300%;
                    background: rgba(255,255,255,.35);
                    transform: rotate(25deg);
                    transition: left .7s ease;
                }

                .hero-resume-button:hover {
                    transform: translateY(-6px) scale(1.025);
                    background-position: 100% center;
                    box-shadow: 0 20px 38px rgba(76, 99, 211, .34);
                }

                .hero-resume-button:hover::before {
                    left: 130%;
                }

                .hero-resume-button span,
                .hero-resume-button svg {
                    position: relative;
                    z-index: 1;
                }

                .hero-resume-button svg {
                    transition: transform .3s ease;
                }

                .hero-resume-button:hover svg {
                    transform: translateY(4px);
                }

                .hero-contact-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 14px 5px;
                    color: #354b7c;
                    text-decoration: none;
                    font-size: 14px;
                    font-weight: 900;
                    transition: color .3s ease, gap .3s ease;
                }

                .hero-contact-link:hover {
                    gap: 17px;
                    color: #8155e7;
                }

                .hero-contact-link span {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 29px;
                    height: 29px;
                    border: 1px solid rgba(91, 111, 179, .3);
                    border-radius: 50%;
                    font-size: 17px;
                    transition: transform .3s ease, background .3s ease, color .3s ease;
                }

                .hero-contact-link:hover span {
                    transform: rotate(45deg);
                    color: white;
                    background: #7857e6;
                }

                .hero-proof {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 0;
                    margin-top: 47px;
                    padding-top: 23px;
                    border-top: 1px solid rgba(91, 108, 150, .19);
                }

                .hero-proof-item {
                    min-width: 125px;
                    padding: 0 25px;
                    border-right: 1px solid rgba(91, 108, 150, .19);
                }

                .hero-proof-item:first-child {
                    padding-left: 0;
                }

                .hero-proof-item:last-child {
                    border-right: 0;
                }

                .hero-proof-number {
                    display: block;
                    color: #263d77;
                    font-family: 'Manrope', sans-serif;
                    font-size: 25px;
                    font-weight: 900;
                    letter-spacing: -1px;
                }

                .hero-proof-label {
                    display: block;
                    margin-top: 4px;
                    color: #8591aa;
                    font-size: 10px;
                    font-weight: 900;
                    letter-spacing: 1.2px;
                    text-transform: uppercase;
                }

                /* RIGHT VISUAL */

                .hero-visual {
                    position: relative;
                    min-height: 590px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    perspective: 1000px;
                }

                .hero-image-halo {
                    position: absolute;
                    width: min(88%, 510px);
                    aspect-ratio: 1;
                    border: 1px solid rgba(83, 113, 224, .27);
                    border-radius: 50%;
                    animation: haloRotate 32s linear infinite;
                }

                .hero-image-halo::before,
                .hero-image-halo::after {
                    content: '';
                    position: absolute;
                    border: 1px solid rgba(104, 126, 211, .18);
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
                    background: linear-gradient(145deg, #dce6ff, #f3e2ff 52%, #d2f3ff);
                    box-shadow:
                        22px 25px 65px rgba(63, 83, 157, .18),
                        0 0 0 9px rgba(255,255,255,.55),
                        inset 0 0 0 1px rgba(255,255,255,.9);
                    transform: rotate(2deg);
                }

                .hero-image-frame::before {
                    content: '';
                    position: absolute;
                    z-index: 2;
                    inset: 0;
                    border: 1px solid rgba(255,255,255,.8);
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
                    transform: scale(1.055);
                }

                .hero-floating-note {
                    position: absolute;
                    z-index: 4;
                    right: -1%;
                    bottom: 16%;
                    padding: 17px 21px;
                    border: 1px solid rgba(255,255,255,.9);
                    border-radius: 16px;
                    background: rgba(255,255,255,.78);
                    box-shadow: 0 15px 40px rgba(59, 75, 130, .14);
                    backdrop-filter: blur(18px);
                    animation: noteFloat 5s ease-in-out infinite;
                }

                .hero-floating-note small {
                    display: block;
                    margin-bottom: 5px;
                    color: #8390b1;
                    font-size: 9px;
                    font-weight: 900;
                    letter-spacing: 1.8px;
                }

                .hero-floating-note strong {
                    color: #293e78;
                    font-size: 14px;
                    font-weight: 900;
                }

                @keyframes noteFloat {
                    0%, 100% { transform: translateY(0) rotate(2deg); }
                    50% { transform: translateY(-13px) rotate(-1deg); }
                }

                .hero-side-label {
                    position: absolute;
                    top: 18%;
                    right: -2%;
                    color: #8491b8;
                    font-size: 10px;
                    font-weight: 900;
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
                    background: #8959ed;
                    box-shadow:
                        0 0 0 8px rgba(139,114,230,.13),
                        0 0 28px rgba(139,114,230,.55);
                    animation: dotPulse 3s ease-in-out infinite;
                }

                @keyframes dotPulse {
                    0%, 100% {
                        transform: scale(.85);
                        box-shadow: 0 0 0 7px rgba(139,114,230,.12);
                    }
                    50% {
                        transform: scale(1.1);
                        box-shadow: 0 0 0 14px rgba(139,114,230,.06);
                    }
                }

                .hero-bottom-mark {
                    position: absolute;
                    right: 7%;
                    bottom: 30px;
                    color: rgba(66, 87, 145, .48);
                    font-size: 10px;
                    font-weight: 900;
                    letter-spacing: 3px;
                }

                .hero-scroll-indicator {
                    position: absolute;
                    bottom: 27px;
                    left: 7%;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    color: #8390ad;
                    font-size: 9px;
                    font-weight: 900;
                    letter-spacing: 2px;
                }

                .hero-scroll-indicator i {
                    display: block;
                    width: 35px;
                    height: 2px;
                    border-radius: 5px;
                    background: linear-gradient(90deg, #315eea, #9b58ed);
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
                        min-height: 44px;
                    }

                    .hero-role-label {
                        padding: 9px 11px;
                        gap: 7px;
                    }

                    .hero-role-text {
                        font-size: 9px;
                        letter-spacing: .7px;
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
                        font-size: 19px;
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
            <div className="hero-glow hero-glow-three" />
            <div className="hero-grain" />

            <div className="hero-layout">

                {/* LEFT: ANIMATED TYPOGRAPHY */}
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
                                        style={{
                                            display: 'inline-block',
                                            transformOrigin: 'center bottom',
                                        }}
                                    >
                                        {word}
                                    </motion.span>
                                </span>
                            ))}

                            <span className="hero-title-line">
                                <motion.span
                                    variants={wordAnimation}
                                    style={{
                                        display: 'inline-block',
                                        transformOrigin: 'center bottom',
                                    }}
                                >
                                    Engineer.
                                </motion.span>
                            </span>
                        </h1>
                    </motion.div>

                    {/* CONTINUOUS 3D ROTATING ROLE */}
                    <motion.div
                        className="hero-role"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.6 }}
                    >
                        <div className="hero-role-label">
                            <span className="hero-role-indicator" />

                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={activeRole}
                                    className="hero-role-text"
                                    initial={{
                                        opacity: 0,
                                        rotateX: 90,
                                        y: 18,
                                        filter: 'blur(5px)',
                                    }}
                                    animate={{
                                        opacity: 1,
                                        rotateX: 0,
                                        y: 0,
                                        filter: 'blur(0px)',
                                    }}
                                    exit={{
                                        opacity: 0,
                                        rotateX: -90,
                                        y: -18,
                                        filter: 'blur(5px)',
                                    }}
                                    transition={{
                                        duration: 0.55,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    {rotatingRoles[activeRole]}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </motion.div>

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

                {/* RIGHT: PORTRAIT AND ANIMATED ORBITS */}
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
                        animate={{
                            y: [0, -12, 0],
                            rotate: [2, 1, 2],
                        }}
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
    );
};
