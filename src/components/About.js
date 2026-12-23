
import React from "react";
import { Icon } from "react-icons-kit";
import { ic_speed } from "react-icons-kit/md/ic_speed";
import { ic_devices_other } from "react-icons-kit/md/ic_devices_other";
import { ic_emoji_objects_outline } from "react-icons-kit/md/ic_emoji_objects_outline";
import { motion } from "framer-motion";

const principles = [
    {
        number: "01",
        title: "Business-Focused Software",
        description:
            "Turning business requirements into useful web applications, clear user journeys, connected data, and workflows that make everyday work easier.",
        icon: ic_speed,
        accent: "#5275e8",
        tag: "PRODUCT DEVELOPMENT",
    },
    {
        number: "02",
        title: "Cloud & Backend Solutions",
        description:
            "Building connected application experiences with Firebase Authentication, Firestore, Realtime Database, Hosting, Cloud Functions, APIs, and backend services.",
        icon: ic_devices_other,
        accent: "#9870df",
        tag: "CLOUD ENGINEERING",
    },
    {
        number: "03",
        title: "Reliable Systems & Delivery",
        description:
            "Bringing software, databases, servers, networking, and deployment practices together to support maintainable applications and dependable IT operations.",
        icon: ic_emoji_objects_outline,
        accent: "#35a9b7",
        tag: "SYSTEMS & DELIVERY",
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const stagger = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.14,
        },
    },
};

export const About = () => {
    return (
        <section className="about-editorial">

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Allura&family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                .about-editorial {
                    --about-ink: #192542;
                    --about-muted: #72809a;
                    --about-blue: #536fe5;
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    padding: 125px 7% 120px;
                    overflow: hidden;
                    background:
                        radial-gradient(ellipse at 3% 25%, rgba(179, 197, 255, .25), transparent 32%),
                        radial-gradient(ellipse at 96% 75%, rgba(222, 190, 255, .22), transparent 32%),
                        linear-gradient(140deg, #fbfcff 0%, #f2f5ff 55%, #fcf9ff 100%);
                    font-family: 'DM Sans', sans-serif;
                }

                .about-editorial *,
                .about-editorial *::before,
                .about-editorial *::after {
                    box-sizing: border-box;
                }

                .about-editorial::before {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    top: 10%;
                    right: -190px;
                    width: 450px;
                    height: 450px;
                    border: 1px solid rgba(101, 126, 220, .13);
                    border-radius: 50%;
                    box-shadow:
                        0 0 0 35px rgba(101, 126, 220, .025),
                        0 0 0 75px rgba(101, 126, 220, .025);
                    animation: aboutOrbit 35s linear infinite;
                    pointer-events: none;
                }

                .about-editorial::after {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    left: -180px;
                    bottom: 5%;
                    width: 390px;
                    height: 390px;
                    border-radius: 50%;
                    background: rgba(126, 151, 255, .13);
                    filter: blur(100px);
                    animation: aboutFloat 12s ease-in-out infinite alternate;
                    pointer-events: none;
                }

                @keyframes aboutOrbit {
                    to { transform: rotate(360deg); }
                }

                @keyframes aboutFloat {
                    from { transform: translate(0, 0); }
                    to { transform: translate(50px, -35px); }
                }

                .about-editorial .about-shell {
                    width: 100%;
                    max-width: 1380px;
                    margin: 0 auto;
                }

                /* SECTION INTRO */

                .about-editorial .about-topline {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    margin-bottom: 45px;
                }

                .about-editorial .about-topline-line {
                    width: 42px;
                    height: 2px;
                    background: linear-gradient(90deg, #536fe5, #a17ce9);
                }

                .about-editorial .about-topline-text {
                    color: #667596;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 3px;
                }

                /* EDITORIAL GRID */

                .about-editorial .about-intro-grid {
                    display: grid;
                    grid-template-columns: 1.15fr .85fr;
                    gap: 75px;
                    align-items: start;
                }

                .about-editorial .about-main {
                    position: relative;
                    z-index: 2;
                }

                .about-editorial .about-pretitle {
                    margin: 0 0 4px;
                    color: #73809a;
                    font-size: 16px;
                    font-weight: 500;
                }

                .about-editorial .about-script {
                    display: block;
                    margin: -7px 0 5px -4px;
                    color: #5977e2;
                    font-family: 'Allura', cursive;
                    font-size: clamp(65px, 7vw, 100px);
                    line-height: 1.1;
                    transform: rotate(-3deg);
                    text-shadow: 0 8px 25px rgba(83, 111, 229, .12);
                }

                .about-editorial .about-title {
                    max-width: 750px;
                    margin: 15px 0 0;
                    color: var(--about-ink);
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(42px, 5.5vw, 75px);
                    font-weight: 800;
                    line-height: 1.08;
                    letter-spacing: -4px;
                }

                .about-editorial .about-title span {
                    display: inline;
                    color: transparent;
                    background: linear-gradient(100deg, #5274e6, #9067df, #4b9ed8);
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-size: 100% auto;
                    animation: none;
                }

                @keyframes aboutGradient {
                    to { background-position: 200% center; }
                }

                .about-editorial .about-title-decoration {
                    display: block;
                    width: 105px;
                    height: 4px;
                    margin-top: 27px;
                    border-radius: 10px;
                    background: linear-gradient(90deg, #5274e6, #a17ce9, transparent);
                }

                .about-editorial .about-description {
                    max-width: 610px;
                    margin-top: 28px;
                    color: #6b7891;
                    font-size: 15px;
                    line-height: 2;
                }

                .about-editorial .about-description p {
                    margin: 0 0 15px;
                }

                .about-editorial .about-description strong {
                    color: #354d91;
                    font-weight: 800;
                }

                /* RIGHT PROFILE PANEL */

                .about-editorial .about-profile {
                    position: relative;
                    margin-top: 40px;
                    padding: 32px 30px;
                    overflow: hidden;
                    border: 1px solid rgba(102, 124, 205, .17);
                    border-radius: 24px;
                    background: rgba(255, 255, 255, .64);
                    box-shadow: 0 18px 50px rgba(61, 78, 145, .075);
                    backdrop-filter: blur(14px);
                }

                .about-editorial .about-profile::before {
                    content: "";
                    position: absolute;
                    top: -65px;
                    right: -65px;
                    width: 180px;
                    height: 180px;
                    border-radius: 50%;
                    background: rgba(111, 139, 244, .12);
                    filter: blur(10px);
                }

                .about-editorial .profile-label {
                    position: relative;
                    color: #7c89a3;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 2px;
                }

                .about-editorial .profile-big-number {
                    position: relative;
                    display: block;
                    margin-top: 14px;
                    color: #26385e;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(76px, 9vw, 115px);
                    font-weight: 800;
                    letter-spacing: -9px;
                    line-height: 1;
                }

                .about-editorial .profile-big-number span {
                    color: #607ce7;
                }

                .about-editorial .profile-experience-caption {
                    position: relative;
                    display: block;
                    margin-top: 10px;
                    color: #697791;
                    font-size: 14px;
                    font-weight: 700;
                }

                .about-editorial .profile-divider {
                    position: relative;
                    height: 1px;
                    margin: 25px 0;
                    background: rgba(104, 122, 173, .17);
                }

                .about-editorial .profile-quote {
                    position: relative;
                    margin: 0;
                    color: #53617d;
                    font-size: 15px;
                    font-weight: 600;
                    line-height: 1.8;
                }

                .about-editorial .profile-quote-mark {
                    display: block;
                    margin-bottom: 7px;
                    color: #7488e5;
                    font-family: Georgia, serif;
                    font-size: 47px;
                    line-height: .7;
                }

                .about-editorial .profile-links {
                    position: relative;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 11px;
                    margin-top: 27px;
                }

                .about-editorial .profile-links a {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    min-height: 46px;
                    padding: 0 18px;
                    border: 1px solid rgba(83, 111, 229, .2);
                    border-radius: 11px;
                    color: #fff;
                    background: linear-gradient(110deg, #536fe5, #8164db);
                    box-shadow: 0 8px 20px rgba(83, 104, 232, .16);
                    font-size: 12px;
                    font-weight: 800;
                    text-decoration: none;
                    transition: transform .3s ease, box-shadow .3s ease;
                }

                .about-editorial .profile-links a:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 13px 25px rgba(83, 104, 232, .25);
                }

                .about-editorial .profile-links a.fiverr {
                    color: #18865f;
                    background: rgba(39, 190, 129, .08);
                    border-color: rgba(39, 190, 129, .3);
                    box-shadow: none;
                }

                .about-editorial .profile-links a.fiverr:hover {
                    color: #fff;
                    background: #20aa79;
                    border-color: #20aa79;
                }

                /* CREDENTIAL STRIP */

                .about-editorial .about-credentials {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    margin-top: 75px;
                    border-top: 1px solid rgba(101, 120, 172, .19);
                    border-bottom: 1px solid rgba(101, 120, 172, .19);
                }

                .about-editorial .credential {
                    position: relative;
                    display: flex;
                    align-items: center;
                    gap: 17px;
                    min-width: 0;
                    padding: 27px 22px;
                }

                .about-editorial .credential + .credential {
                    border-left: 1px solid rgba(101, 120, 172, .19);
                }

                .about-editorial .credential-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    width: 49px;
                    height: 49px;
                    border-radius: 15px;
                    color: #fff;
                    background: linear-gradient(135deg, #5575e8, #9270e1);
                    box-shadow: 0 8px 18px rgba(83, 104, 232, .2);
                    font-family: 'Manrope', sans-serif;
                    font-size: 14px;
                    font-weight: 800;
                }

                .about-editorial .credential-content {
                    min-width: 0;
                }

                .about-editorial .credential-title {
                    display: block;
                    color: #2c3b5b;
                    font-family: 'Manrope', sans-serif;
                    font-size: 13px;
                    font-weight: 800;
                    line-height: 1.5;
                }

                .about-editorial .credential-subtitle {
                    display: block;
                    margin-top: 4px;
                    color: #8792a8;
                    font-size: 11px;
                    line-height: 1.5;
                }

                /* PRINCIPLES INTRO */

                .about-editorial .principles-section {
                    margin-top: 120px;
                }

                .about-editorial .principles-heading-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: end;
                    gap: 25px;
                    margin-bottom: 42px;
                }

                .about-editorial .principles-eyebrow {
                    display: block;
                    margin-bottom: 15px;
                    color: #667be0;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 2.7px;
                }

                .about-editorial .principles-heading {
                    margin: 0;
                    color: #1d2a48;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(34px, 4.2vw, 51px);
                    font-weight: 800;
                    letter-spacing: -2.5px;
                    line-height: 1.15;
                }

                .about-editorial .principles-heading span {
                    color: #6d7fe0;
                }

                .about-editorial .principles-intro {
                    max-width: 350px;
                    margin: 0 0 5px;
                    color: #77839b;
                    font-size: 13px;
                    line-height: 1.9;
                }

                /* PRINCIPLE PANELS */

                .about-editorial .principles-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 20px;
                }

                .about-editorial .principle-card {
                    --card-accent: #5275e8;
                    position: relative;
                    min-height: 310px;
                    padding: 29px 27px;
                    overflow: hidden;
                    border: 1px solid rgba(99, 120, 197, .16);
                    border-radius: 21px;
                    background: rgba(255, 255, 255, .78);
                    box-shadow: 0 14px 35px rgba(60, 78, 143, .065);
                    transition: border-color .4s ease, box-shadow .4s ease;
                }

                .about-editorial .principle-card::before {
                    content: "";
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 0;
                    height: 3px;
                    background: var(--card-accent);
                    transition: width .5s ease;
                }

                .about-editorial .principle-card::after {
                    content: "";
                    position: absolute;
                    right: -85px;
                    bottom: -100px;
                    width: 220px;
                    height: 220px;
                    border-radius: 50%;
                    background: var(--card-accent);
                    opacity: .055;
                    transition: transform .5s ease, opacity .5s ease;
                    pointer-events: none;
                }

                .about-editorial .principle-card:hover {
                    border-color: color-mix(in srgb, var(--card-accent) 45%, white);
                    box-shadow: 0 23px 48px rgba(60, 78, 143, .13);
                }

                .about-editorial .principle-card:hover::before {
                    width: 100%;
                }

                .about-editorial .principle-card:hover::after {
                    transform: scale(1.4);
                    opacity: .11;
                }

                .about-editorial .principle-top {
                    position: relative;
                    z-index: 1;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 39px;
                }

                .about-editorial .principle-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 59px;
                    height: 59px;
                    border-radius: 17px;
                    color: #fff;
                    background: var(--card-accent);
                    box-shadow: 0 9px 22px color-mix(in srgb, var(--card-accent) 25%, transparent);
                    transition: transform .4s ease;
                }

                .about-editorial .principle-card:hover .principle-icon {
                    transform: rotate(-8deg) scale(1.08);
                }

                .about-editorial .principle-number {
                    color: #a4afc4;
                    font-family: 'Manrope', sans-serif;
                    font-size: 17px;
                    font-weight: 800;
                }

                .about-editorial .principle-tag {
                    position: relative;
                    z-index: 1;
                    display: inline-block;
                    margin-bottom: 12px;
                    color: var(--card-accent);
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 2px;
                }

                .about-editorial .principle-title {
                    position: relative;
                    z-index: 1;
                    margin: 0 0 12px;
                    color: #263552;
                    font-family: 'Manrope', sans-serif;
                    font-size: 19px;
                    font-weight: 800;
                    line-height: 1.4;
                    letter-spacing: -.5px;
                }

                .about-editorial .principle-description {
                    position: relative;
                    z-index: 1;
                    margin: 0;
                    color: #75829a;
                    font-size: 13px;
                    line-height: 1.9;
                }

                .about-editorial .principle-arrow {
                    position: absolute;
                    z-index: 1;
                    right: 26px;
                    bottom: 24px;
                    color: var(--card-accent);
                    font-size: 22px;
                    opacity: .65;
                    transition: transform .35s ease, opacity .35s ease;
                }

                .about-editorial .principle-card:hover .principle-arrow {
                    opacity: 1;
                    transform: translate(4px, -4px);
                }

                /* RESPONSIVE */

                @media (max-width: 1050px) {
                    .about-editorial {
                        padding-left: 5%;
                        padding-right: 5%;
                    }

                    .about-editorial .about-intro-grid {
                        gap: 40px;
                    }

                    .about-editorial .about-title {
                        letter-spacing: -3px;
                    }

                    .about-editorial .credential {
                        padding: 23px 14px;
                        gap: 11px;
                    }

                    .about-editorial .principle-card {
                        padding: 25px 22px;
                    }
                }

                @media (max-width: 760px) {
                    .about-editorial {
                        padding: 90px 6% 95px;
                    }

                    .about-editorial .about-intro-grid {
                        grid-template-columns: 1fr;
                        gap: 35px;
                    }

                    .about-editorial .about-profile {
                        max-width: 520px;
                        margin-top: 0;
                    }

                    .about-editorial .about-credentials {
                        margin-top: 50px;
                    }

                    .about-editorial .credential {
                        flex-direction: column;
                        align-items: flex-start;
                    }

                    .about-editorial .principles-section {
                        margin-top: 90px;
                    }

                    .about-editorial .principles-grid {
                        grid-template-columns: 1fr;
                        gap: 15px;
                    }

                    .about-editorial .principle-card {
                        min-height: 260px;
                    }
                }

                @media (max-width: 520px) {
                    .about-editorial {
                        padding: 75px 6% 80px;
                    }

                    .about-editorial .about-topline {
                        margin-bottom: 35px;
                    }

                    .about-editorial .about-topline-text {
                        font-size: 9px;
                        letter-spacing: 2px;
                    }

                    .about-editorial .about-script {
                        font-size: 77px;
                    }

                    .about-editorial .about-title {
                        font-size: clamp(38px, 10vw, 49px);
                        letter-spacing: -2.2px;
                    }

                    .about-editorial .about-description {
                        font-size: 14px;
                        line-height: 1.9;
                    }

                    .about-editorial .about-profile {
                        padding: 25px 22px;
                    }

                    .about-editorial .profile-big-number {
                        font-size: 85px;
                    }

                    .about-editorial .about-credentials {
                        grid-template-columns: 1fr;
                    }

                    .about-editorial .credential {
                        flex-direction: row;
                        align-items: center;
                        padding: 19px 10px;
                    }

                    .about-editorial .credential + .credential {
                        border-left: 0;
                        border-top: 1px solid rgba(101, 120, 172, .19);
                    }

                    .about-editorial .principles-heading-row {
                        display: block;
                    }

                    .about-editorial .principles-heading {
                        font-size: 36px;
                        letter-spacing: -1.8px;
                    }

                    .about-editorial .principles-intro {
                        margin-top: 15px;
                    }

                    .about-editorial .principle-card {
                        min-height: 270px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .about-editorial *,
                    .about-editorial *::before,
                    .about-editorial *::after {
                        animation: none !important;
                        transition: none !important;
                    }
                }
            `}</style>

            <div className="about-shell">

                {/* INTRODUCTION */}

                <motion.div
                    className="about-topline"
                    initial={{ opacity: 0, x: -25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .8 }}
                >
                    <span className="about-topline-line" />
                    <span className="about-topline-text">
                        A LITTLE ABOUT ME
                    </span>
                </motion.div>

                <div className="about-intro-grid">

                    <motion.div
                        className="about-main"
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: .2 }}
                    >
                        <motion.p
                            className="about-pretitle"
                            variants={fadeUp}
                        >
                            Beyond the code, there is a vision.
                        </motion.p>

                        <motion.span
                            className="about-script"
                            variants={fadeUp}
                        >
                            My story
                        </motion.span>

                        <motion.h2
                            className="about-title"
                            variants={fadeUp}
                        >
                            Software, Systems
                            <br />
                            &amp; <span>Infrastructure.</span>
                        </motion.h2>

                        <motion.span
                            className="about-title-decoration"
                            variants={fadeUp}
                        />

                        <motion.div
                            className="about-description"
                            variants={fadeUp}
                        >
                            <p>
                                With <strong>7+ years of professional experience</strong>{" "}
                                across software development, systems administration, and
                                database management, I help turn technical requirements
                                into <strong>working software and dependable IT solutions</strong>.
                                My work spans frontend and full-stack development, backend
                                and API integration, cloud-connected applications, databases,
                                and infrastructure.
                            </p>

                            <p>
                                I have hands-on experience with <strong>Firebase Authentication,
                                Cloud Firestore, Realtime Database, Firebase Hosting, and
                                Cloud Functions</strong>—alongside practical experience
                                administering systems and supporting application delivery.
                                I hold a <strong>BSc in Software Engineering</strong> and
                                <strong> Microsoft MCSA: Windows Server</strong> certification.
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* EXPERIENCE PANEL */}

                    <motion.aside
                        className="about-profile"
                        initial={{ opacity: 0, y: 45, rotate: 2 }}
                        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                        viewport={{ once: true, amount: .2 }}
                        transition={{
                            duration: .9,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        whileHover={{ y: -6 }}
                    >
                        <span className="profile-label">
                            PROFESSIONAL JOURNEY
                        </span>

                        <span className="profile-big-number">
                            7<span>+</span>
                        </span>

                        <span className="profile-experience-caption">
                            Years of Experience
                        </span>

                        <div className="profile-divider" />

                        <p className="profile-quote">
                            <span className="profile-quote-mark">“</span>
                            I connect application development, cloud services,
                            databases, and IT infrastructure to deliver solutions
                            that solve practical business and technical problems.
                        </p>

                        <div className="profile-links">
                            <a
                                href="https://www.upwork.com"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Upwork <span>↗</span>
                            </a>

                            <a
                                className="fiverr"
                                href="https://www.fiverr.com"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Fiverr <span>↗</span>
                            </a>
                        </div>
                    </motion.aside>

                </div>

                {/* CREDENTIALS */}

                <motion.div
                    className="about-credentials"
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: .2 }}
                >
                    <motion.div className="credential" variants={fadeUp}>
                        <span className="credential-icon">7+</span>
                        <div className="credential-content">
                            <span className="credential-title">
                                Years of Experience
                            </span>
                            <span className="credential-subtitle">
                                Professional IT &amp; Software
                            </span>
                        </div>
                    </motion.div>

                    <motion.div className="credential" variants={fadeUp}>
                        <span className="credential-icon">BSc</span>
                        <div className="credential-content">
                            <span className="credential-title">
                                Software Engineering
                            </span>
                            <span className="credential-subtitle">
                                Bachelor's Degree
                            </span>
                        </div>
                    </motion.div>

                    <motion.div className="credential" variants={fadeUp}>
                        <span className="credential-icon">IT</span>
                        <div className="credential-content">
                            <span className="credential-title">
                                Microsoft MCSA
                            </span>
                            <span className="credential-subtitle">
                                Windows Server Certification
                            </span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* ENGINEERING PRINCIPLES */}

                <div className="principles-section">

                    <motion.div
                        className="principles-heading-row"
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: .2 }}
                    >
                        <div>
                            <motion.span
                                className="principles-eyebrow"
                                variants={fadeUp}
                            >
                                HOW I APPROACH ENGINEERING
                            </motion.span>

                            <motion.h2
                                className="principles-heading"
                                variants={fadeUp}
                            >
                                What drives <span>my work.</span>
                            </motion.h2>
                        </div>

                        <motion.p
                            className="principles-intro"
                            variants={fadeUp}
                        >
                            The principles behind how I develop software,
                            manage infrastructure, and approach technical challenges.
                        </motion.p>
                    </motion.div>

                    <motion.div
                        className="principles-grid"
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: .12 }}
                    >
                        {principles.map((item) => (
                            <motion.article
                                className="principle-card"
                                key={item.number}
                                style={{ "--card-accent": item.accent }}
                                variants={fadeUp}
                                whileHover={{ y: -9 }}
                            >
                                <div className="principle-top">
                                    <span className="principle-icon">
                                        <Icon icon={item.icon} size={30} />
                                    </span>

                                    <span className="principle-number">
                                        {item.number}
                                    </span>
                                </div>

                                <span className="principle-tag">
                                    {item.tag}
                                </span>

                                <h3 className="principle-title">
                                    {item.title}
                                </h3>

                                <p className="principle-description">
                                    {item.description}
                                </p>

                                <span className="principle-arrow">↗</span>
                            </motion.article>
                        ))}
                    </motion.div>

                </div>

            </div>
        </section>
    );
};
