
import React from "react";
import { motion } from "framer-motion";
import { FaUpwork } from "react-icons/fa6";
import { SiFiverr } from "react-icons/si";

const principles = [
    {
        number: "01",
        title: "Web Application Development",
        description:
            "I develop responsive web applications using React, JavaScript, and modern frontend tools. I focus on clear interfaces, useful features, and applications that work well across devices.",
        accent: "#e9785e",
        symbol: "</>",
    },
    {
        number: "02",
        title: "Firebase & Backend Integration",
        description:
            "I connect applications to backend services and APIs, including Firebase Authentication, Cloud Firestore, Realtime Database, Hosting, and Cloud Functions.",
        accent: "#168f91",
        symbol: "{ }",
    },
    {
        number: "03",
        title: "Systems & Database Administration",
        description:
            "I work with Windows and Linux systems, relational databases, server administration, networking, troubleshooting, and application deployment.",
        accent: "#d89a48",
        symbol: "01",
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const stagger = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.13,
        },
    },
};

export const About = () => {
    return (
        <section className="about-editorial">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                .about-editorial {
                    --about-ink: #202b3c;
                    --about-text: #526174;
                    --about-muted: #778397;
                    --about-coral: #ed765d;
                    --about-teal: #168f91;

                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    padding: 115px 7% 120px;
                    overflow: hidden;
                    background:
                        radial-gradient(
                            ellipse at 4% 18%,
                            rgba(242, 154, 98, .17),
                            transparent 34%
                        ),
                        radial-gradient(
                            ellipse at 96% 75%,
                            rgba(22, 143, 145, .13),
                            transparent 35%
                        ),
                        linear-gradient(
                            135deg,
                            #fff9f0 0%,
                            #fff1e6 48%,
                            #f3f8f3 100%
                        );
                    font-family: 'DM Sans', sans-serif;
                    color: var(--about-ink);
                }

                .about-editorial *,
                .about-editorial *::before,
                .about-editorial *::after {
                    box-sizing: border-box;
                }

                .about-editorial .about-shell {
                    width: 100%;
                    max-width: 1380px;
                    margin: 0 auto;
                }

                /* MAIN INTRO */

                .about-editorial .about-intro-grid {
                    display: grid;
                    grid-template-columns: 1.15fr .85fr;
                    gap: 75px;
                    align-items: center;
                }

                .about-editorial .about-main {
                    position: relative;
                    z-index: 1;
                }

                .about-editorial .about-pretitle {
                    margin: 0 0 15px;
                    color: var(--about-muted);
                    font-size: 17px;
                    font-weight: 500;
                }

                .about-editorial .about-script {
                    display: block;
                    margin: 0 0 10px;
                    color: var(--about-coral);
                    font-family: Georgia, serif;
                    font-size: clamp(54px, 6vw, 78px);
                    font-style: italic;
                    line-height: 1.1;
                }

                .about-editorial .about-title {
                    max-width: 750px;
                    margin: 0;
                    color: var(--about-ink);
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(42px, 5.2vw, 72px);
                    font-weight: 800;
                    line-height: 1.1;
                    letter-spacing: -3.5px;
                }

                .about-editorial .about-title span {
                    color: var(--about-teal);
                }

                .about-editorial .about-title-decoration {
                    display: block;
                    width: 90px;
                    height: 4px;
                    margin-top: 25px;
                    border-radius: 10px;
                    background: linear-gradient(
                        90deg,
                        var(--about-coral),
                        var(--about-teal)
                    );
                }

                .about-editorial .about-description {
                    max-width: 650px;
                    margin-top: 27px;
                    color: var(--about-text);
                    font-size: 15px;
                    line-height: 1.95;
                }

                .about-editorial .about-description p {
                    margin: 0 0 17px;
                }

                .about-editorial .about-description strong {
                    color: var(--about-ink);
                    font-weight: 800;
                }

                /* EXPERIENCE AREA - NO CARD FRAME */

                .about-editorial .about-profile {
                    position: relative;
                    padding: 15px 0 15px 38px;
                    border-left: 2px solid rgba(22, 143, 145, .3);
                }

                .about-editorial .profile-big-number {
                    display: block;
                    color: var(--about-ink);
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(100px, 12vw, 155px);
                    font-weight: 800;
                    letter-spacing: -12px;
                    line-height: .95;
                }

                .about-editorial .profile-big-number span {
                    color: var(--about-coral);
                }

                .about-editorial .profile-experience-caption {
                    display: block;
                    margin-top: 13px;
                    color: var(--about-text);
                    font-size: 19px;
                    font-weight: 700;
                }

                .about-editorial .profile-divider {
                    width: 100%;
                    height: 1px;
                    margin: 28px 0;
                    background: rgba(32, 43, 60, .14);
                }

                .about-editorial .profile-quote {
                    max-width: 410px;
                    margin: 0;
                    color: var(--about-text);
                    font-size: 15px;
                    line-height: 1.9;
                }

                .about-editorial .profile-links {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 13px;
                    margin-top: 28px;
                }

                .about-editorial .profile-links a {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    min-height: 48px;
                    padding: 0 20px;
                    border: 1px solid rgba(32, 43, 60, .13);
                    border-radius: 12px;
                    background: rgba(255, 255, 255, .58);
                    color: var(--about-ink);
                    font-size: 13px;
                    font-weight: 800;
                    text-decoration: none;
                    transition:
                        transform .3s ease,
                        box-shadow .3s ease,
                        background .3s ease;
                }

                .about-editorial .profile-links a:hover {
                    transform: translateY(-4px);
                    background: #fff;
                    box-shadow: 0 12px 25px rgba(32, 43, 60, .10);
                }

                .about-editorial .profile-links .upwork-icon {
                    color: #14a800;
                    font-size: 21px;
                }

                .about-editorial .profile-links .fiverr-icon {
                    color: #1dbf73;
                    font-size: 20px;
                }

                /* QUALIFICATIONS */

                .about-editorial .about-credentials {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    margin-top: 75px;
                    border-top: 1px solid rgba(32, 43, 60, .15);
                    border-bottom: 1px solid rgba(32, 43, 60, .15);
                }

                .about-editorial .credential {
                    display: flex;
                    align-items: center;
                    gap: 17px;
                    min-width: 0;
                    padding: 27px 22px;
                }

                .about-editorial .credential + .credential {
                    border-left: 1px solid rgba(32, 43, 60, .13);
                }

                .about-editorial .credential-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    width: 48px;
                    height: 48px;
                    border-radius: 14px;
                    color: #fff;
                    background: var(--about-teal);
                    font-family: 'Manrope', sans-serif;
                    font-size: 14px;
                    font-weight: 800;
                }

                .about-editorial .credential:nth-child(2) .credential-icon {
                    background: var(--about-coral);
                }

                .about-editorial .credential:nth-child(3) .credential-icon {
                    background: #d89a48;
                }

                .about-editorial .credential-content {
                    min-width: 0;
                }

                .about-editorial .credential-title {
                    display: block;
                    color: var(--about-ink);
                    font-family: 'Manrope', sans-serif;
                    font-size: 13px;
                    font-weight: 800;
                    line-height: 1.5;
                }

                .about-editorial .credential-subtitle {
                    display: block;
                    margin-top: 4px;
                    color: var(--about-muted);
                    font-size: 12px;
                    line-height: 1.5;
                }

                /* WHAT I DO */

                .about-editorial .principles-section {
                    margin-top: 115px;
                }

                .about-editorial .principles-heading-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: end;
                    gap: 25px;
                    margin-bottom: 42px;
                }

                .about-editorial .principles-heading {
                    margin: 0;
                    color: var(--about-ink);
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(36px, 4.3vw, 55px);
                    font-weight: 800;
                    letter-spacing: -2.5px;
                    line-height: 1.15;
                }

                .about-editorial .principles-heading span {
                    color: var(--about-teal);
                }

                .about-editorial .principles-intro {
                    max-width: 380px;
                    margin: 0 0 5px;
                    color: var(--about-text);
                    font-size: 14px;
                    line-height: 1.9;
                }

                /* OPEN COLUMNS, NOT BOXED CARDS */

                .about-editorial .principles-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    border-top: 1px solid rgba(32, 43, 60, .16);
                    border-bottom: 1px solid rgba(32, 43, 60, .16);
                }

                .about-editorial .principle-card {
                    --card-accent: var(--about-teal);
                    position: relative;
                    min-width: 0;
                    padding: 34px 30px 38px;
                    transition: background .35s ease;
                }

                .about-editorial .principle-card:first-child {
                    padding-left: 0;
                }

                .about-editorial .principle-card:last-child {
                    padding-right: 0;
                }

                .about-editorial .principle-card + .principle-card {
                    border-left: 1px solid rgba(32, 43, 60, .13);
                }

                .about-editorial .principle-card:hover {
                    background: rgba(255, 255, 255, .30);
                }

                .about-editorial .principle-top {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 32px;
                }

                .about-editorial .principle-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 58px;
                    height: 58px;
                    border-radius: 17px;
                    color: #fff;
                    background: var(--card-accent);
                    font-family: 'Manrope', sans-serif;
                    font-size: 21px;
                    font-weight: 800;
                    transition: transform .35s ease;
                }

                .about-editorial .principle-card:hover .principle-icon {
                    transform: translateY(-5px) rotate(-5deg);
                }

                .about-editorial .principle-number {
                    color: rgba(32, 43, 60, .35);
                    font-family: 'Manrope', sans-serif;
                    font-size: 17px;
                    font-weight: 800;
                }

                .about-editorial .principle-title {
                    margin: 0 0 14px;
                    color: var(--about-ink);
                    font-family: 'Manrope', sans-serif;
                    font-size: 20px;
                    font-weight: 800;
                    line-height: 1.4;
                    letter-spacing: -.5px;
                }

                .about-editorial .principle-description {
                    margin: 0;
                    color: var(--about-text);
                    font-size: 14px;
                    line-height: 1.9;
                }

                /* RESPONSIVE */

                @media (max-width: 1050px) {
                    .about-editorial {
                        padding-left: 5%;
                        padding-right: 5%;
                    }

                    .about-editorial .about-intro-grid {
                        gap: 45px;
                    }

                    .about-editorial .principle-card {
                        padding: 30px 20px;
                    }
                }

                @media (max-width: 760px) {
                    .about-editorial {
                        padding: 85px 6% 90px;
                    }

                    .about-editorial .about-intro-grid {
                        grid-template-columns: 1fr;
                        gap: 45px;
                    }

                    .about-editorial .about-profile {
                        padding-left: 25px;
                    }

                    .about-editorial .about-credentials {
                        margin-top: 50px;
                    }

                    .about-editorial .credential {
                        flex-direction: column;
                        align-items: flex-start;
                    }

                    .about-editorial .principles-section {
                        margin-top: 85px;
                    }

                    .about-editorial .principles-grid {
                        grid-template-columns: 1fr;
                    }

                    .about-editorial .principle-card,
                    .about-editorial .principle-card:first-child,
                    .about-editorial .principle-card:last-child {
                        padding: 28px 0;
                    }

                    .about-editorial .principle-card + .principle-card {
                        border-left: 0;
                        border-top: 1px solid rgba(32, 43, 60, .13);
                    }
                }

                @media (max-width: 520px) {
                    .about-editorial {
                        padding: 75px 6% 80px;
                    }

                    .about-editorial .about-title {
                        font-size: clamp(38px, 10vw, 49px);
                        letter-spacing: -2px;
                    }

                    .about-editorial .about-script {
                        font-size: 62px;
                    }

                    .about-editorial .about-description {
                        font-size: 14px;
                    }

                    .about-editorial .profile-big-number {
                        font-size: 105px;
                    }

                    .about-editorial .about-credentials {
                        grid-template-columns: 1fr;
                    }

                    .about-editorial .credential {
                        flex-direction: row;
                        align-items: center;
                        padding: 19px 5px;
                    }

                    .about-editorial .credential + .credential {
                        border-left: 0;
                        border-top: 1px solid rgba(32, 43, 60, .13);
                    }

                    .about-editorial .principles-heading-row {
                        display: block;
                    }

                    .about-editorial .principles-heading {
                        font-size: 37px;
                        letter-spacing: -1.8px;
                    }

                    .about-editorial .principles-intro {
                        margin-top: 15px;
                    }

                    .about-editorial .profile-links a {
                        padding: 0 16px;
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
                <div className="about-intro-grid">

                    <motion.div
                        className="about-main"
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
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
                                database management, I build web applications and support
                                the IT systems behind them. My work includes frontend and
                                full-stack development, backend and API integration,
                                databases, and infrastructure.
                            </p>

                            <p>
                                I have hands-on experience with{" "}
                                <strong>
                                    Firebase Authentication, Cloud Firestore,
                                    Realtime Database, Firebase Hosting, and Cloud Functions
                                </strong>
                                . I hold a <strong>BSc in Software Engineering</strong>{" "}
                                and <strong>Microsoft MCSA: Windows Server</strong>{" "}
                                certification.
                            </p>
                        </motion.div>
                    </motion.div>

                    <motion.aside
                        className="about-profile"
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.85,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <span className="profile-big-number">
                            7<span>+</span>
                        </span>

                        <span className="profile-experience-caption">
                            Years of Experience
                        </span>

                        <div className="profile-divider" />

                        <p className="profile-quote">
                            I connect application development, cloud services,
                            databases, and IT infrastructure to solve practical
                            business and technical problems.
                        </p>

                        <div className="profile-links">
                            <a
                                href="https://www.upwork.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit Upwork"
                            >
                                <FaUpwork className="upwork-icon" />
                                Upwork
                            </a>

                            <a
                                href="https://www.fiverr.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit Fiverr"
                            >
                                <SiFiverr className="fiverr-icon" />
                                Fiverr
                            </a>
                        </div>
                    </motion.aside>
                </div>

                <motion.div
                    className="about-credentials"
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <motion.div className="credential" variants={fadeUp}>
                        <span className="credential-icon">7+</span>
                        <div className="credential-content">
                            <span className="credential-title">
                                Years of Experience
                            </span>
                            <span className="credential-subtitle">
                                Software &amp; IT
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

                <div className="principles-section">
                    <motion.div
                        className="principles-heading-row"
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        <motion.h2
                            className="principles-heading"
                            variants={fadeUp}
                        >
                            What I <span>do.</span>
                        </motion.h2>

                        <motion.p
                            className="principles-intro"
                            variants={fadeUp}
                        >
                            My work brings together application development,
                            backend integration, and IT infrastructure.
                        </motion.p>
                    </motion.div>

                    <motion.div
                        className="principles-grid"
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.12 }}
                    >
                        {principles.map((item) => (
                            <motion.article
                                className="principle-card"
                                key={item.number}
                                style={{ "--card-accent": item.accent }}
                                variants={fadeUp}
                            >
                                <div className="principle-top">
                                    <span className="principle-icon">
                                        {item.symbol}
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
                            </motion.article>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
