
import React from "react";
import { Icon } from "react-icons-kit";
import { ic_speed } from "react-icons-kit/md/ic_speed";
import { ic_devices_other } from "react-icons-kit/md/ic_devices_other";
import { ic_emoji_objects_outline } from "react-icons-kit/md/ic_emoji_objects_outline";
import { motion } from "framer-motion";

const principles = [
    {
        number: "01",
        title: "Performance & Reliability",
        description:
            "Developing efficient applications and maintaining reliable, high-performing systems.",
        icon: ic_speed,
    },
    {
        number: "02",
        title: "Systems & Infrastructure",
        description:
            "Managing server environments, databases, networks, and IT infrastructure.",
        icon: ic_devices_other,
    },
    {
        number: "03",
        title: "Automation & Integration",
        description:
            "Connecting services, automating workflows, and simplifying software delivery.",
        icon: ic_emoji_objects_outline,
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export const About = () => {
    return (
        <section className="about-premium">
            <style>{`
                .about-premium {
                    --about-cyan: #38c5ed;
                    --about-white: #f8fafc;
                    --about-muted: #aebfd3;

                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    padding: 100px 6% 105px;
                    overflow: hidden;
                    box-sizing: border-box;
                    text-align: center;

                    background:
                        radial-gradient(
                            ellipse at 50% 0%,
                            rgba(21, 111, 184, 0.13),
                            transparent 55%
                        ),
                        linear-gradient(
                            145deg,
                            #041630 0%,
                            #061b39 55%,
                            #071b35 100%
                        );
                }

                .about-premium *,
                .about-premium *::before,
                .about-premium *::after {
                    box-sizing: border-box;
                }

                .about-premium::before {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    width: 450px;
                    height: 450px;
                    top: 12%;
                    left: -250px;
                    border-radius: 50%;
                    background: rgba(20, 151, 220, 0.09);
                    filter: blur(100px);
                    pointer-events: none;
                }

                .about-premium::after {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    width: 450px;
                    height: 450px;
                    right: -250px;
                    bottom: 0;
                    border-radius: 50%;
                    background: rgba(20, 151, 220, 0.08);
                    filter: blur(100px);
                    pointer-events: none;
                }

                .about-premium .about-container {
                    width: 100%;
                    max-width: 1200px;
                    margin: 0 auto;
                }

                /* SECTION INTRO */

                .about-premium .about-kicker {
                    display: inline-flex;
                    align-items: center;
                    gap: 9px;
                    margin-bottom: 18px;
                    color: var(--about-cyan);
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 2px;
                    text-transform: uppercase;
                }

                .about-premium .about-kicker::before,
                .about-premium .about-kicker::after {
                    content: "";
                    width: 22px;
                    height: 1px;
                    background: var(--about-cyan);
                    opacity: 0.65;
                }

                .about-premium .about-heading {
                    margin: 0;
                    color: var(--about-white);
                    font-size: clamp(32px, 4vw, 46px);
                    font-weight: 800;
                    line-height: 1.2;
                    letter-spacing: -1.5px;
                }

                .about-premium .about-heading span {
                    color: var(--about-cyan);
                }

                .about-premium .about-heading-line {
                    width: 55px;
                    height: 3px;
                    margin: 23px auto 0;
                    border-radius: 10px;
                    background: linear-gradient(
                        90deg,
                        #168dca,
                        #48d4ee
                    );
                }

                /* INTRODUCTION */

                .about-premium .about-description {
                    max-width: 850px;
                    margin: 27px auto 0;
                }

                .about-premium .about-description p {
                    margin: 0 0 15px;
                    color: var(--about-muted);
                    font-size: 15px;
                    font-weight: 400;
                    line-height: 1.9;
                    letter-spacing: 0.1px;
                }

                .about-premium .about-description strong {
                    color: #e8f5ff;
                    font-weight: 700;
                }

                /* CREDENTIALS */

                .about-premium .about-credentials {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 16px;
                    max-width: 950px;
                    margin: 38px auto 0;
                }

                .about-premium .credential-item {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 13px;
                    min-width: 0;
                    padding: 20px 14px;
                    border: 1px solid rgba(116, 194, 232, 0.17);
                    border-radius: 12px;
                    background: rgba(255, 255, 255, 0.035);
                    text-align: left;
                    transition: all 0.3s ease;
                }

                .about-premium .credential-item:hover {
                    transform: translateY(-4px);
                    border-color: rgba(56, 197, 237, 0.5);
                    background: rgba(35, 137, 188, 0.09);
                }

                .about-premium .credential-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    width: 43px;
                    height: 43px;
                    border-radius: 10px;
                    background: rgba(56, 197, 237, 0.11);
                    color: var(--about-cyan);
                    font-size: 20px;
                    font-weight: 800;
                }

                .about-premium .credential-content {
                    min-width: 0;
                }

                .about-premium .credential-title {
                    display: block;
                    margin-bottom: 5px;
                    color: #f3f8ff;
                    font-size: 14px;
                    font-weight: 750;
                }

                .about-premium .credential-subtitle {
                    display: block;
                    color: #91a9c2;
                    font-size: 11px;
                    line-height: 1.5;
                }

                /* PROFILE LINKS */

                .about-premium .about-profile-links {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 14px;
                    flex-wrap: wrap;
                    margin-top: 30px;
                }

                .about-premium .about-profile-links a {
                    display: inline-flex;
                    justify-content: center;
                    align-items: center;
                    min-width: 155px;
                    min-height: 47px;
                    padding: 0 23px;
                    border: 1px solid rgba(56, 197, 237, 0.55);
                    border-radius: 7px;
                    background: rgba(56, 197, 237, 0.07);
                    color: #eaf8ff;
                    font-size: 13px;
                    font-weight: 700;
                    text-decoration: none;
                    transition: all 0.3s ease;
                }

                .about-premium .about-profile-links a:hover {
                    transform: translateY(-3px);
                    background: rgba(56, 197, 237, 0.17);
                    border-color: var(--about-cyan);
                    box-shadow: 0 8px 24px rgba(12, 160, 216, 0.12);
                }

                .about-premium .about-profile-links .fiverr-link {
                    border-color: rgba(45, 190, 129, 0.6);
                    background: rgba(45, 190, 129, 0.1);
                }

                .about-premium .about-profile-links .fiverr-link:hover {
                    border-color: #2fce91;
                    background: rgba(45, 190, 129, 0.2);
                }

                /* ENGINEERING PRINCIPLES */

                .about-premium .about-principles {
                    margin-top: 100px;
                }

                .about-premium .principles-header {
                    margin-bottom: 35px;
                }

                .about-premium .principles-eyebrow {
                    display: block;
                    margin-bottom: 12px;
                    color: var(--about-cyan);
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 2px;
                    text-transform: uppercase;
                }

                .about-premium .principles-heading {
                    margin: 0;
                    color: var(--about-white);
                    font-size: clamp(25px, 3vw, 34px);
                    font-weight: 800;
                    letter-spacing: -0.9px;
                }

                .about-premium .principles-subtitle {
                    max-width: 550px;
                    margin: 12px auto 0;
                    color: #94a9c1;
                    font-size: 14px;
                    line-height: 1.7;
                }

                .about-premium .principles-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 22px;
                    text-align: left;
                }

                .about-premium .principle-card {
                    position: relative;
                    min-width: 0;
                    min-height: 245px;
                    padding: 30px 27px;
                    overflow: hidden;
                    border: 1px solid rgba(112, 183, 221, 0.17);
                    border-radius: 15px;
                    background: linear-gradient(
                        145deg,
                        rgba(17, 47, 78, 0.82),
                        rgba(6, 25, 49, 0.96)
                    );
                    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.13);
                    transition:
                        border-color 0.35s ease,
                        background 0.35s ease,
                        box-shadow 0.35s ease;
                }

                .about-premium .principle-card::before {
                    content: "";
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: linear-gradient(
                        90deg,
                        #168dca,
                        #4de0f2
                    );
                    transition: width 0.35s ease;
                }

                .about-premium .principle-card:hover {
                    border-color: rgba(56, 197, 237, 0.5);
                    background: linear-gradient(
                        145deg,
                        rgba(20, 57, 91, 0.95),
                        rgba(7, 29, 54, 0.98)
                    );
                    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.23);
                }

                .about-premium .principle-card:hover::before {
                    width: 100%;
                }

                .about-premium .principle-card-top {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 26px;
                }

                .about-premium .principle-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 54px;
                    height: 54px;
                    border: 1px solid rgba(56, 197, 237, 0.22);
                    border-radius: 13px;
                    background: rgba(56, 197, 237, 0.09);
                    color: var(--about-cyan);
                }

                .about-premium .principle-number {
                    color: rgba(141, 183, 215, 0.42);
                    font-size: 14px;
                    font-weight: 800;
                    letter-spacing: 1px;
                }

                .about-premium .principle-title {
                    margin: 0 0 12px;
                    color: #f4f8ff;
                    font-size: 18px;
                    font-weight: 750;
                    line-height: 1.4;
                }

                .about-premium .principle-description {
                    margin: 0;
                    color: #9eb2c8;
                    font-size: 13px;
                    line-height: 1.8;
                }

                /* TABLET */

                @media (max-width: 900px) {
                    .about-premium {
                        padding: 80px 5%;
                    }

                    .about-premium .about-credentials {
                        gap: 11px;
                    }

                    .about-premium .credential-item {
                        padding: 17px 10px;
                        gap: 9px;
                    }

                    .about-premium .principles-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                }

                /* MOBILE */

                @media (max-width: 600px) {
                    .about-premium {
                        padding: 65px 6% 70px;
                    }

                    .about-premium .about-heading {
                        font-size: 32px;
                    }

                    .about-premium .about-description {
                        margin-top: 22px;
                    }

                    .about-premium .about-description p {
                        font-size: 14px;
                        line-height: 1.85;
                    }

                    .about-premium .about-credentials {
                        grid-template-columns: 1fr;
                        max-width: 390px;
                        gap: 10px;
                        margin-top: 28px;
                    }

                    .about-premium .credential-item {
                        justify-content: flex-start;
                        padding: 15px 17px;
                    }

                    .about-premium .about-profile-links {
                        margin-top: 25px;
                    }

                    .about-premium .about-profile-links a {
                        min-width: 135px;
                    }

                    .about-premium .about-principles {
                        margin-top: 75px;
                    }

                    .about-premium .principles-grid {
                        grid-template-columns: 1fr;
                        gap: 15px;
                    }

                    .about-premium .principle-card {
                        min-height: 0;
                        padding: 25px 23px;
                    }

                    .about-premium .principle-card-top {
                        margin-bottom: 20px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .about-premium *,
                    .about-premium *::before,
                    .about-premium *::after {
                        animation: none !important;
                        transition: none !important;
                    }
                }
            `}</style>

            <div className="about-container">

                {/* INTRODUCTION */}

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: { staggerChildren: 0.12 },
                        },
                    }}
                >
                    <motion.span
                        className="about-kicker"
                        variants={fadeUp}
                    >
                        GET TO KNOW ME
                    </motion.span>

                    <motion.h2
                        className="about-heading"
                        variants={fadeUp}
                    >
                        Software, Systems &amp;
                        <span> Infrastructure</span>
                    </motion.h2>

                    <motion.div
                        className="about-heading-line"
                        variants={fadeUp}
                    />

                    <motion.div
                        className="about-description"
                        variants={fadeUp}
                    >
                        <p>
                            With <strong>7 years of professional experience</strong>{" "}
                            across software development, systems administration,
                            and database management, I build dependable applications,
                            manage IT infrastructure, and solve complex technical
                            challenges.
                        </p>

                        <p>
                            I hold a <strong>BSc in Software Engineering</strong>{" "}
                            and a <strong>Microsoft MCSA: Windows Server certification</strong>,
                            combining software engineering knowledge with practical
                            infrastructure expertise.
                        </p>
                    </motion.div>

                    {/* PROFESSIONAL CREDENTIALS */}

                    <motion.div
                        className="about-credentials"
                        variants={fadeUp}
                    >
                        <div className="credential-item">
                            <span className="credential-icon">7+</span>
                            <div className="credential-content">
                                <span className="credential-title">
                                    Years of Experience
                                </span>
                                <span className="credential-subtitle">
                                    Professional IT &amp; Software
                                </span>
                            </div>
                        </div>

                        <div className="credential-item">
                            <span className="credential-icon">BSc</span>
                            <div className="credential-content">
                                <span className="credential-title">
                                    Software Engineering
                                </span>
                                <span className="credential-subtitle">
                                    Bachelor's Degree
                                </span>
                            </div>
                        </div>

                        <div className="credential-item">
                            <span className="credential-icon">IT</span>
                            <div className="credential-content">
                                <span className="credential-title">
                                    Microsoft MCSA
                                </span>
                                <span className="credential-subtitle">
                                    Windows Server Certification
                                </span>
                            </div>
                        </div>
                    </motion.div>

                    {/* PROFESSIONAL PROFILES */}

                    <motion.div
                        className="about-profile-links"
                        variants={fadeUp}
                    >
                        <motion.a
                            href="https://www.upwork.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            Upwork ↗
                        </motion.a>

                        <motion.a
                            className="fiverr-link"
                            href="https://www.fiverr.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            Fiverr ↗
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* ENGINEERING PRINCIPLES */}

                <div className="about-principles">

                    <motion.div
                        className="principles-header"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: { staggerChildren: 0.12 },
                            },
                        }}
                    >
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
                            Core Engineering Principles
                        </motion.h2>

                        <motion.p
                            className="principles-subtitle"
                            variants={fadeUp}
                        >
                            The principles that guide how I build software,
                            manage infrastructure, and solve technical problems.
                        </motion.p>
                    </motion.div>

                    <div className="principles-grid">
                        {principles.map((item, index) => (
                            <motion.div
                                className="principle-card"
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.55,
                                    delay: index * 0.12,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                whileHover={{ y: -7 }}
                            >
                                <div className="principle-card-top">
                                    <span className="principle-icon">
                                        <Icon
                                            icon={item.icon}
                                            size={30}
                                        />
                                    </span>

                                    <span className="principle-number">
                                        {item.number}
                                    </span>
                                </div>

                                <h3 className="principle-title">
                                    {item.title}
                                </h3>

                                <p className="principle-description">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
