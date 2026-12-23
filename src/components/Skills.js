
import React from 'react';
import { motion } from 'framer-motion';

import { Icon } from 'react-icons-kit';
import { ic_code } from 'react-icons-kit/md/ic_code';
import { ic_storage } from 'react-icons-kit/md/ic_storage';
import { ic_dns } from 'react-icons-kit/md/ic_dns';
import { ic_settings } from 'react-icons-kit/md/ic_settings';

const skillCategories = [
    {
        title: 'Front-End Development',
        description: 'Building responsive, modern user interfaces.',
        icon: ic_code,
        number: '01',
        accent: '#5275e8',
        label: 'INTERFACES & EXPERIENCE',
        skills: [
            'React', 'TypeScript', 'Next.js', 'JavaScript',
            'HTML5', 'CSS3', 'Tailwind CSS',
        ],
    },
    {
        title: 'Backend & Databases',
        description: 'Developing APIs and managing data systems.',
        icon: ic_storage,
        number: '02',
        accent: '#936bdc',
        label: 'LOGIC & DATA',
        skills: [
            'Node.js', 'Python', 'Java', 'REST APIs',
            'Firebase', 'PostgreSQL', 'MySQL', 'SQL Server',
            'Database Administration', 'API Integration',
        ],
    },
    {
        title: 'Systems & Infrastructure',
        description: 'Managing reliable systems and IT infrastructure.',
        icon: ic_dns,
        number: '03',
        accent: '#299eaa',
        label: 'SYSTEMS & NETWORKS',
        skills: [
            'Windows Server', 'Linux', 'Networking',
            'Server Administration',
        ],
    },
    {
        title: 'DevOps & Engineering Tools',
        description: 'Supporting delivery, automation and deployment.',
        icon: ic_settings,
        number: '04',
        accent: '#d18a48',
        label: 'DELIVERY & AUTOMATION',
        skills: [
            'Docker', 'CI/CD', 'Git', 'GitHub',
            'Application Deployment', 'AI Integration',
        ],
    },
];

const allSkills = [
    'React', 'JavaScript', 'TypeScript', 'Next.js',
    'Node.js', 'Python', 'Java', 'PostgreSQL',
    'MySQL', 'Firebase', 'Docker', 'Linux',
    'Windows Server', 'Git', 'CI/CD',
];

const reveal = {
    hidden: {
        opacity: 0,
        y: 45,
        filter: 'blur(8px)',
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const stagger = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

export const Skills = () => {
    return (
        <section className="skills-cinema">

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                .skills-cinema {
                    --skills-ink: #192542;
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    padding: 115px 7% 120px;
                    overflow: hidden;
                    background:
                        radial-gradient(ellipse at 5% 12%, rgba(170, 191, 255, .28), transparent 33%),
                        radial-gradient(ellipse at 95% 80%, rgba(216, 184, 255, .24), transparent 34%),
                        linear-gradient(135deg, #fbfcff, #f0f4ff 55%, #fcfaff);
                    font-family: 'DM Sans', sans-serif;
                }

                .skills-cinema *,
                .skills-cinema *::before,
                .skills-cinema *::after {
                    box-sizing: border-box;
                }

                /* MOVING BACKGROUND */

                .skills-cinema::before {
                    content: '';
                    position: absolute;
                    z-index: -1;
                    inset: 0;
                    opacity: .27;
                    pointer-events: none;
                    background-image:
                        linear-gradient(rgba(95, 119, 194, .08) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(95, 119, 194, .08) 1px, transparent 1px);
                    background-size: 62px 62px;
                    mask-image: linear-gradient(to bottom, black, transparent 90%);
                    animation: skillsGridMove 25s linear infinite;
                }

                @keyframes skillsGridMove {
                    from { background-position: 0 0; }
                    to { background-position: 62px 62px; }
                }

                .skills-cinema .skills-light {
                    position: absolute;
                    z-index: -1;
                    width: 360px;
                    height: 360px;
                    border-radius: 50%;
                    filter: blur(95px);
                    pointer-events: none;
                    animation: skillsLightMove 12s ease-in-out infinite alternate;
                }

                .skills-cinema .skills-light-one {
                    top: 15%;
                    right: -150px;
                    background: rgba(119, 145, 255, .22);
                }

                .skills-cinema .skills-light-two {
                    bottom: 8%;
                    left: -180px;
                    background: rgba(187, 142, 255, .18);
                    animation-delay: -5s;
                }

                @keyframes skillsLightMove {
                    from { transform: translate(0, 0) scale(.9); }
                    to { transform: translate(-45px, 55px) scale(1.2); }
                }

                .skills-cinema .skills-shell {
                    position: relative;
                    z-index: 1;
                    width: 100%;
                    max-width: 1380px;
                    margin: 0 auto;
                }

                /* INTRO */

                .skills-cinema .skills-intro {
                    display: grid;
                    grid-template-columns: 1fr .7fr;
                    align-items: end;
                    gap: 35px;
                    margin-bottom: 60px;
                }

                .skills-cinema .skills-kicker {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 22px;
                    color: #6176d7;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 3px;
                }

                .skills-cinema .skills-kicker::before {
                    content: '';
                    width: 38px;
                    height: 2px;
                    background: linear-gradient(90deg, #536fe5, #a17ce9);
                }

                .skills-cinema .skills-title {
                    margin: 0;
                    color: var(--skills-ink);
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(55px, 7.2vw, 94px);
                    font-weight: 800;
                    line-height: .98;
                    letter-spacing: -6px;
                }

                .skills-cinema .skills-title span {
                    display: block;
                    color: transparent;
                    background: linear-gradient(100deg, #5275e8, #936bdc, #43a3d6);
                    background-size: 200% auto;
                    background-clip: text;
                    -webkit-background-clip: text;
                    animation: skillsGradient 7s linear infinite;
                }

                @keyframes skillsGradient {
                    to { background-position: 200% center; }
                }

                .skills-cinema .skills-intro-description {
                    max-width: 390px;
                    justify-self: end;
                    margin: 0 0 7px;
                    color: #74819a;
                    font-size: 14px;
                    line-height: 1.95;
                }

                .skills-cinema .skills-intro-description strong {
                    color: #40558d;
                    font-weight: 800;
                }

                /* MOVING SKILLS TICKER */

                .skills-cinema .skills-ticker {
                    position: relative;
                    display: flex;
                    width: calc(100% + 14%);
                    margin-left: -7%;
                    margin-bottom: 65px;
                    padding: 17px 0;
                    overflow: hidden;
                    border-top: 1px solid rgba(94, 115, 181, .17);
                    border-bottom: 1px solid rgba(94, 115, 181, .17);
                    background: rgba(255, 255, 255, .48);
                    transform: rotate(-1.1deg);
                }

                .skills-cinema .skills-ticker-track {
                    display: flex;
                    align-items: center;
                    width: max-content;
                    flex-shrink: 0;
                    animation: skillsTicker 38s linear infinite;
                }

                .skills-cinema .skills-ticker:hover .skills-ticker-track {
                    animation-play-state: paused;
                }

                @keyframes skillsTicker {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                }

                .skills-cinema .ticker-item {
                    display: inline-flex;
                    align-items: center;
                    gap: 22px;
                    padding: 0 22px;
                    color: #566584;
                    font-family: 'Manrope', sans-serif;
                    font-size: 13px;
                    font-weight: 800;
                    letter-spacing: 1px;
                    white-space: nowrap;
                    text-transform: uppercase;
                }

                .skills-cinema .ticker-star {
                    color: #7d79df;
                    font-size: 18px;
                }

                /* CATEGORY GRID */

                .skills-cinema .skills-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 23px;
                }

                /* CATEGORY PANEL */

                .skills-cinema .skill-panel {
                    --skill-accent: #5275e8;
                    position: relative;
                    min-width: 0;
                    min-height: 315px;
                    padding: 31px;
                    overflow: hidden;
                    border: 1px solid rgba(102, 122, 194, .17);
                    border-radius: 22px;
                    background: rgba(255, 255, 255, .78);
                    box-shadow:
                        0 13px 38px rgba(59, 76, 142, .065),
                        inset 0 1px 0 rgba(255, 255, 255, .95);
                    backdrop-filter: blur(12px);
                    transition: border-color .4s ease, box-shadow .4s ease;
                }

                .skills-cinema .skill-panel::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 0;
                    height: 3px;
                    background: var(--skill-accent);
                    transition: width .55s cubic-bezier(.22, 1, .36, 1);
                }

                .skills-cinema .skill-panel::after {
                    content: '';
                    position: absolute;
                    right: -100px;
                    bottom: -120px;
                    width: 260px;
                    height: 260px;
                    border: 1px solid color-mix(in srgb, var(--skill-accent) 18%, transparent);
                    border-radius: 50%;
                    box-shadow: 0 0 0 25px color-mix(in srgb, var(--skill-accent) 4%, transparent);
                    transition: transform .6s ease;
                    pointer-events: none;
                }

                .skills-cinema .skill-panel:hover {
                    border-color: color-mix(in srgb, var(--skill-accent) 45%, white);
                    box-shadow: 0 23px 50px rgba(59, 76, 142, .12);
                }

                .skills-cinema .skill-panel:hover::before {
                    width: 100%;
                }

                .skills-cinema .skill-panel:hover::after {
                    transform: scale(1.22);
                }

                .skills-cinema .skill-panel-top {
                    position: relative;
                    z-index: 1;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 30px;
                }

                .skills-cinema .skill-icon-box {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 57px;
                    height: 57px;
                    border-radius: 17px;
                    color: white;
                    background: var(--skill-accent);
                    box-shadow: 0 9px 22px color-mix(in srgb, var(--skill-accent) 24%, transparent);
                    transition: transform .4s ease;
                }

                .skills-cinema .skill-panel:hover .skill-icon-box {
                    transform: rotate(-8deg) scale(1.08);
                }

                .skills-cinema .skill-index {
                    color: #a4aec3;
                    font-family: 'Manrope', sans-serif;
                    font-size: 18px;
                    font-weight: 800;
                }

                .skills-cinema .skill-label {
                    position: relative;
                    z-index: 1;
                    display: block;
                    margin-bottom: 10px;
                    color: var(--skill-accent);
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 2px;
                }

                .skills-cinema .skill-panel h3 {
                    position: relative;
                    z-index: 1;
                    margin: 0;
                    color: #243451;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(19px, 2vw, 24px);
                    font-weight: 800;
                    line-height: 1.4;
                    letter-spacing: -.7px;
                }

                .skills-cinema .skill-description {
                    position: relative;
                    z-index: 1;
                    margin: 9px 0 22px;
                    color: #78859d;
                    font-size: 13px;
                    line-height: 1.8;
                }

                /* ANIMATED SKILL TAGS */

                .skills-cinema .skill-tags {
                    position: relative;
                    z-index: 1;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 9px;
                }

                .skills-cinema .skill-pill {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    min-height: 35px;
                    padding: 8px 13px;
                    border: 1px solid rgba(101, 121, 191, .15);
                    border-radius: 9px;
                    color: #4b5d7e;
                    background: #f2f5ff;
                    font-size: 11px;
                    font-weight: 700;
                    line-height: 1.4;
                    transition:
                        color .25s ease,
                        background .25s ease,
                        transform .25s ease,
                        box-shadow .25s ease;
                    cursor: default;
                }

                .skills-cinema .skill-pill:hover {
                    color: white;
                    background: var(--skill-accent);
                    border-color: var(--skill-accent);
                    box-shadow: 0 7px 16px color-mix(in srgb, var(--skill-accent) 25%, transparent);
                    transform: translateY(-4px) scale(1.03);
                }

                /* BOTTOM STATEMENT */

                .skills-cinema .skills-bottom {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 25px;
                    margin-top: 65px;
                    padding: 28px 0 0;
                    border-top: 1px solid rgba(94, 115, 181, .17);
                }

                .skills-cinema .skills-bottom-text {
                    color: #72809a;
                    font-size: 12px;
                    font-weight: 600;
                    line-height: 1.8;
                }

                .skills-cinema .skills-bottom-text strong {
                    color: #344b85;
                    font-weight: 800;
                }

                .skills-cinema .skills-bottom-mark {
                    color: #7785a4;
                    font-family: 'Manrope', sans-serif;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 2px;
                    white-space: nowrap;
                }

                /* TABLET */

                @media (max-width: 900px) {
                    .skills-cinema {
                        padding-left: 5%;
                        padding-right: 5%;
                    }

                    .skills-cinema .skills-intro {
                        grid-template-columns: 1fr .8fr;
                        gap: 20px;
                    }

                    .skills-cinema .skills-title {
                        font-size: clamp(55px, 8vw, 75px);
                        letter-spacing: -4px;
                    }

                    .skills-cinema .skill-panel {
                        padding: 25px;
                    }
                }

                /* MOBILE */

                @media (max-width: 650px) {
                    .skills-cinema {
                        padding: 80px 6% 85px;
                    }

                    .skills-cinema .skills-intro {
                        grid-template-columns: 1fr;
                        gap: 20px;
                        margin-bottom: 40px;
                    }

                    .skills-cinema .skills-title {
                        font-size: clamp(56px, 12vw, 75px);
                        letter-spacing: -4px;
                    }

                    .skills-cinema .skills-intro-description {
                        justify-self: start;
                        font-size: 13px;
                    }

                    .skills-cinema .skills-ticker {
                        width: calc(100% + 12%);
                        margin-left: -6%;
                        margin-bottom: 45px;
                    }

                    .skills-cinema .skills-grid {
                        grid-template-columns: 1fr;
                        gap: 17px;
                    }

                    .skills-cinema .skill-panel {
                        min-height: auto;
                        padding: 26px;
                    }

                    .skills-cinema .skills-bottom {
                        align-items: flex-start;
                        flex-direction: column;
                        gap: 12px;
                        margin-top: 45px;
                    }
                }

                @media (max-width: 380px) {
                    .skills-cinema {
                        padding-left: 15px;
                        padding-right: 15px;
                    }

                    .skills-cinema .skills-title {
                        font-size: 52px;
                        letter-spacing: -3px;
                    }

                    .skills-cinema .skill-panel {
                        padding: 22px;
                    }

                    .skills-cinema .skill-pill {
                        font-size: 10px;
                        padding: 7px 10px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .skills-cinema *,
                    .skills-cinema *::before,
                    .skills-cinema *::after {
                        animation: none !important;
                        transition: none !important;
                    }
                }
            `}</style>

            <div className="skills-light skills-light-one" />
            <div className="skills-light skills-light-two" />

            <div className="skills-shell">

                {/* CINEMATIC HEADING */}

                <motion.div
                    className="skills-intro"
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: .2 }}
                >
                    <div>
                        <motion.span
                            className="skills-kicker"
                            variants={reveal}
                        >
                            MY TECHNICAL UNIVERSE
                        </motion.span>

                        <motion.h2
                            className="skills-title"
                            variants={reveal}
                        >
                            Skills &
                            <span>Expertise.</span>
                        </motion.h2>
                    </div>

                    <motion.p
                        className="skills-intro-description"
                        variants={reveal}
                    >
                        Technology is more than a collection of tools.
                        It's how I turn ideas into <strong>working,
                        scalable solutions</strong> across software,
                        infrastructure, and engineering.
                    </motion.p>
                </motion.div>

                {/* CONTINUOUS MOVING TECHNOLOGY STRIP */}

                <div
                    className="skills-ticker"
                    aria-label="Technologies including React, JavaScript, TypeScript, Node.js, Python, Docker and Linux"
                >
                    <div className="skills-ticker-track">
                        {[...allSkills, ...allSkills].map((skill, index) => (
                            <span className="ticker-item" key={`${skill}-${index}`}>
                                {skill}
                                <span className="ticker-star">✳</span>
                            </span>
                        ))}
                    </div>
                </div>

                {/* SKILL CATEGORIES */}

                <motion.div
                    className="skills-grid"
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: .08 }}
                >
                    {skillCategories.map((category) => (
                        <motion.article
                            className="skill-panel"
                            key={category.number}
                            style={{ '--skill-accent': category.accent }}
                            variants={reveal}
                            whileHover={{ y: -8 }}
                        >
                            <div className="skill-panel-top">
                                <motion.div
                                    className="skill-icon-box"
                                    whileHover={{ rotate: -10, scale: 1.1 }}
                                >
                                    <Icon icon={category.icon} size={29} />
                                </motion.div>

                                <span className="skill-index">
                                    {category.number}
                                </span>
                            </div>

                            <span className="skill-label">
                                {category.label}
                            </span>

                            <h3>{category.title}</h3>

                            <p className="skill-description">
                                {category.description}
                            </p>

                            <motion.div
                                className="skill-tags"
                                variants={stagger}
                            >
                                {category.skills.map((skill, index) => (
                                    <motion.span
                                        className="skill-pill"
                                        key={skill}
                                        initial={{
                                            opacity: 0,
                                            y: 12,
                                            scale: .92,
                                        }}
                                        whileInView={{
                                            opacity: 1,
                                            y: 0,
                                            scale: 1,
                                        }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: .4,
                                            delay: index * .055,
                                            ease: 'easeOut',
                                        }}
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </motion.div>
                        </motion.article>
                    ))}
                </motion.div>

                {/* CLOSING STATEMENT */}

                <motion.div
                    className="skills-bottom"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .8 }}
                >
                    <p className="skills-bottom-text">
                        Combining <strong>development, systems, and automation</strong>
                        <br />
                        to build technology that works.
                    </p>

                    <span className="skills-bottom-mark">
                        CONTINUOUSLY LEARNING · ALWAYS BUILDING
                    </span>
                </motion.div>

            </div>
        </section>
    );
};
