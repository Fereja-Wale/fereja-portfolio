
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
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.13,
        },
    },
};

export const About = () => {
    return (
        <section className="about-premium">

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                .about-premium {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    padding: 105px 6% 110px;
                    overflow: hidden;
                    box-sizing: border-box;
                    text-align: center;

                    background:
                        radial-gradient(ellipse at 8% 15%, rgba(120, 153, 255, .16), transparent 36%),
                        radial-gradient(ellipse at 92% 20%, rgba(180, 143, 255, .15), transparent 35%),
                        radial-gradient(ellipse at 50% 100%, rgba(105, 193, 241, .12), transparent 40%),
                        linear-gradient(135deg, #fbfcff 0%, #f1f4ff 52%, #faf8ff 100%);

                    font-family: 'Inter', sans-serif;
                }

                .about-premium *,
                .about-premium *::before,
                .about-premium *::after {
                    box-sizing: border-box;
                }

                /* ANIMATED BACKGROUND */

                .about-premium::before,
                .about-premium::after {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    width: 390px;
                    height: 390px;
                    border-radius: 50%;
                    filter: blur(85px);
                    pointer-events: none;
                    animation: aboutAurora 13s ease-in-out infinite alternate;
                }

                .about-premium::before {
                    top: 10%;
                    left: -230px;
                    background: rgba(104, 146, 255, .18);
                }

                .about-premium::after {
                    right: -230px;
                    bottom: 5%;
                    background: rgba(173, 130, 255, .17);
                    animation-delay: -6s;
                }

                @keyframes aboutAurora {
                    from {
                        transform: translate(0, 0) scale(1);
                    }
                    to {
                        transform: translate(45px, 40px) scale(1.15);
                    }
                }

                .about-premium .about-container {
                    position: relative;
                    z-index: 1;
                    width: 100%;
                    max-width: 1180px;
                    margin: 0 auto;
                }

                /* INTRODUCTION */

                .about-premium .about-kicker {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 19px;
                    color: #586fe0;
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 2.5px;
                    text-transform: uppercase;
                }

                .about-premium .about-kicker::before,
                .about-premium .about-kicker::after {
                    content: "";
                    width: 24px;
                    height: 2px;
                    border-radius: 5px;
                    background: linear-gradient(90deg, #536de5, #a17ce9);
                }

                .about-premium .about-heading {
                    margin: 0;
                    color: #192542;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(34px, 4.3vw, 49px);
                    font-weight: 800;
                    line-height: 1.2;
                    letter-spacing: -1.9px;
                }

                .about-premium .about-heading span {
                    display: inline-block;
                    background: linear-gradient(100deg, #536de5, #9164e5, #429bdc);
                    background-size: 200% auto;
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    animation: aboutTextGradient 6s linear infinite;
                }

                @keyframes aboutTextGradient {
                    to {
                        background-position: 200% center;
                    }
                }

                .about-premium .about-heading-line {
                    width: 65px;
                    height: 4px;
                    margin: 23px auto 0;
                    border-radius: 10px;
                    background: linear-gradient(90deg, #536de5, #a17ce9);
                }

                /* DESCRIPTION */

                .about-premium .about-description {
                    max-width: 850px;
                    margin: 28px auto 0;
                }

                .about-premium .about-description p {
                    margin: 0 0 15px;
                    color: #63718a;
                    font-family: 'Inter', sans-serif;
                    font-size: 15px;
                    font-weight: 400;
                    line-height: 1.95;
                }

                .about-premium .about-description strong {
                    color: #354d9d;
                    font-weight: 800;
                }

                /* CREDENTIALS */

                .about-premium .about-credentials {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 17px;
                    max-width: 970px;
                    margin: 40px auto 0;
                }

                .about-premium .credential-item {
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: flex-start;
                    gap: 15px;
                    min-width: 0;
                    padding: 21px 18px;
                    overflow: hidden;

                    background: rgba(255, 255, 255, .78);
                    border: 1px solid rgba(91, 112, 210, .15);
                    border-radius: 17px;

                    box-shadow: 0 10px 28px rgba(62, 78, 145, .07);

                    text-align: left;
                    transition: all .35s ease;
                }

                .about-premium .credential-item::before {
                    content: "";
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 0;
                    height: 3px;
                    background: linear-gradient(90deg, #536de5, #a17ce9);
                    transition: width .35s ease;
                }

                .about-premium .credential-item:hover {
                    transform: translateY(-6px);
                    border-color: rgba(83, 104, 232, .32);
                    box-shadow: 0 17px 35px rgba(62, 78, 145, .12);
                }

                .about-premium .credential-item:hover::before {
                    width: 100%;
                }

                .about-premium .credential-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    width: 49px;
                    height: 49px;
                    border-radius: 14px;

                    background: linear-gradient(135deg, #536de5, #9470e8);
                    color: #fff;

                    font-family: 'Manrope', sans-serif;
                    font-size: 17px;
                    font-weight: 800;

                    box-shadow: 0 7px 16px rgba(83, 104, 232, .2);
                }

                .about-premium .credential-content {
                    min-width: 0;
                }

                .about-premium .credential-title {
                    display: block;
                    margin-bottom: 5px;
                    color: #253453;
                    font-family: 'Manrope', sans-serif;
                    font-size: 13px;
                    font-weight: 800;
                    line-height: 1.4;
                }

                .about-premium .credential-subtitle {
                    display: block;
                    color: #8290a8;
                    font-size: 11px;
                    font-weight: 500;
                    line-height: 1.5;
                }

                /* PROFILE LINKS */

                .about-premium .about-profile-links {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 14px;
                    flex-wrap: wrap;
                    margin-top: 31px;
                }

                .about-premium .about-profile-links a {
                    display: inline-flex;
                    justify-content: center;
                    align-items: center;
                    gap: 10px;
                    min-width: 155px;
                    min-height: 49px;
                    padding: 0 23px;

                    color: #fff;
                    background: linear-gradient(110deg, #536de5, #8464e3);
                    border: 1px solid transparent;
                    border-radius: 12px;

                    box-shadow: 0 8px 20px rgba(83, 104, 232, .19);

                    font-family: 'Inter', sans-serif;
                    font-size: 13px;
                    font-weight: 800;
                    text-decoration: none;

                    transition: all .3s ease;
                }

                .about-premium .about-profile-links a:hover {
                    color: #fff;
                    transform: translateY(-4px);
                    box-shadow: 0 13px 27px rgba(83, 104, 232, .27);
                }

                .about-premium .about-profile-links .fiverr-link {
                    color: #16845b;
                    background: rgba(37, 190, 128, .09);
                    border-color: rgba(37, 190, 128, .28);
                    box-shadow: none;
                }

                .about-premium .about-profile-links .fiverr-link:hover {
                    color: #fff;
                    background: linear-gradient(110deg, #1ca879, #27c58c);
                    border-color: transparent;
                    box-shadow: 0 12px 25px rgba(37, 190, 128, .2);
                }

                /* PRINCIPLES SECTION */

                .about-premium .about-principles {
                    margin-top: 105px;
                }

                .about-premium .principles-header {
                    margin-bottom: 39px;
                }

                .about-premium .principles-eyebrow {
                    display: block;
                    margin-bottom: 13px;
                    color: #6277dc;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 2.3px;
                    text-transform: uppercase;
                }

                .about-premium .principles-heading {
                    margin: 0;
                    color: #1c2946;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(27px, 3.4vw, 37px);
                    font-weight: 800;
                    letter-spacing: -1.2px;
                }

                .about-premium .principles-subtitle {
                    max-width: 570px;
                    margin: 13px auto 0;
                    color: #75829a;
                    font-size: 14px;
                    line-height: 1.85;
                }

                /* PRINCIPLE CARDS */

                .about-premium .principles-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 22px;
                    text-align: left;
                }

                .about-premium .principle-card {
                    position: relative;
                    min-width: 0;
                    min-height: 255px;
                    padding: 29px 27px;
                    overflow: hidden;

                    background:
                        linear-gradient(145deg, rgba(255,255,255,.96), rgba(246,248,255,.91));

                    border: 1px solid rgba(92, 112, 208, .15);
                    border-radius: 20px;

                    box-shadow:
                        0 12px 32px rgba(56, 72, 140, .07),
                        inset 0 1px 0 rgba(255,255,255,.95);

                    transition:
                        border-color .35s ease,
                        box-shadow .35s ease,
                        background .35s ease;
                }

                .about-premium .principle-card::before {
                    content: "";
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 0;
                    height: 3px;
                    background: linear-gradient(90deg, #536de5, #a17ce9);
                    transition: width .4s ease;
                }

                .about-premium .principle-card::after {
                    content: "";
                    position: absolute;
                    right: -55px;
                    bottom: -75px;
                    width: 160px;
                    height: 160px;
                    border-radius: 50%;
                    background: rgba(130, 151, 255, .07);
                    transition: transform .4s ease;
                    pointer-events: none;
                }

                .about-premium .principle-card:hover {
                    border-color: rgba(83, 104, 232, .32);
                    box-shadow: 0 21px 42px rgba(56, 72, 140, .13);
                }

                .about-premium .principle-card:hover::before {
                    width: 100%;
                }

                .about-premium .principle-card:hover::after {
                    transform: scale(1.5);
                }

                .about-premium .principle-card-top {
                    position: relative;
                    z-index: 1;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 27px;
                }

                .about-premium .principle-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 55px;
                    height: 55px;

                    color: #fff;
                    background: linear-gradient(135deg, #536de5, #9168e6);
                    border: 1px solid rgba(255,255,255,.6);
                    border-radius: 15px;

                    box-shadow: 0 8px 18px rgba(83, 104, 232, .22);
                    transition: transform .35s ease;
                }

                .about-premium .principle-card:hover .principle-icon {
                    transform: translateY(-4px) rotate(-5deg);
                }

                .about-premium .principle-number {
                    color: #a6b0c8;
                    font-family: 'Manrope', sans-serif;
                    font-size: 14px;
                    font-weight: 800;
                    letter-spacing: 1px;
                }

                .about-premium .principle-title {
                    position: relative;
                    z-index: 1;
                    margin: 0 0 12px;
                    color: #263553;
                    font-family: 'Manrope', sans-serif;
                    font-size: 18px;
                    font-weight: 800;
                    line-height: 1.45;
                    letter-spacing: -.5px;
                }

                .about-premium .principle-description {
                    position: relative;
                    z-index: 1;
                    margin: 0;
                    color: #71809a;
                    font-family: 'Inter', sans-serif;
                    font-size: 13px;
                    font-weight: 400;
                    line-height: 1.85;
                }

                /* TABLET */

                @media (max-width: 900px) {
                    .about-premium {
                        padding: 85px 5%;
                    }

                    .about-premium .about-credentials {
                        gap: 12px;
                    }

                    .about-premium .credential-item {
                        padding: 17px 12px;
                        gap: 10px;
                    }

                    .about-premium .principles-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                }

                /* MOBILE */

                @media (max-width: 600px) {
                    .about-premium {
                        padding: 70px 6% 75px;
                    }

                    .about-premium .about-heading {
                        font-size: 33px;
                        letter-spacing: -1.2px;
                    }

                    .about-premium .about-description {
                        margin-top: 23px;
                    }

                    .about-premium .about-description p {
                        font-size: 14px;
                        line-height: 1.85;
                    }

                    .about-premium .about-credentials {
                        grid-template-columns: 1fr;
                        max-width: 400px;
                        gap: 12px;
                        margin-top: 30px;
                    }

                    .about-premium .credential-item {
                        justify-content: flex-start;
                        padding: 17px;
                    }

                    .about-premium .about-profile-links {
                        margin-top: 26px;
                    }

                    .about-premium .about-profile-links a {
                        min-width: 135px;
                    }

                    .about-premium .about-principles {
                        margin-top: 78px;
                    }

                    .about-premium .principles-grid {
                        grid-template-columns: 1fr;
                        gap: 16px;
                    }

                    .about-premium .principle-card {
                        min-height: auto;
                        padding: 25px 23px;
                    }

                    .about-premium .principle-card-top {
                        margin-bottom: 21px;
                    }
                }

                @media (max-width: 380px) {
                    .about-premium {
                        padding-left: 15px;
                        padding-right: 15px;
                    }

                    .about-premium .about-heading {
                        font-size: 29px;
                    }

                    .about-premium .about-kicker {
                        font-size: 9px;
                        letter-spacing: 1.5px;
                    }

                    .about-premium .credential-title {
                        font-size: 12px;
                    }

                    .about-premium .principle-title {
                        font-size: 17px;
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
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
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

                    {/* PROFILE LINKS */}

                    <motion.div
                        className="about-profile-links"
                        variants={fadeUp}
                    >
                        <motion.a
                            href="https://www.upwork.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -4 }}
                            whileTap={{ scale: .97 }}
                        >
                            Upwork ↗
                        </motion.a>

                        <motion.a
                            className="fiverr-link"
                            href="https://www.fiverr.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -4 }}
                            whileTap={{ scale: .97 }}
                        >
                            Fiverr ↗
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* ENGINEERING PRINCIPLES */}

                <div className="about-principles">

                    <motion.div
                        className="principles-header"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: .2 }}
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

                    <motion.div
                        className="principles-grid"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: .1 }}
                    >
                        {principles.map((item) => (
                            <motion.article
                                className="principle-card"
                                key={item.title}
                                variants={fadeUp}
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
                            </motion.article>
                        ))}
                    </motion.div>
                </div>

            </div>
        </section>
    );
};
