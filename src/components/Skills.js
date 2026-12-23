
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
        skills: [
            'React',
            'TypeScript',
            'Next.js',
            'JavaScript',
            'HTML5',
            'CSS3',
            'Tailwind CSS',
        ],
    },
    {
        title: 'Backend & Databases',
        description: 'Developing APIs and managing data systems.',
        icon: ic_storage,
        skills: [
            'Node.js',
            'Python',
            'Java',
            'REST APIs',
            'Firebase',
            'PostgreSQL',
            'MySQL',
            'SQL Server',
            'Database Administration',
            'API Integration',
        ],
    },
    {
        title: 'Systems & Infrastructure',
        description: 'Managing reliable systems and IT infrastructure.',
        icon: ic_dns,
        skills: [
            'Windows Server',
            'Linux',
            'Networking',
            'Server Administration',
        ],
    },
    {
        title: 'DevOps & Engineering Tools',
        description: 'Supporting delivery, automation and deployment.',
        icon: ic_settings,
        skills: [
            'Docker',
            'CI/CD',
            'Git',
            'GitHub',
            'Application Deployment',
            'AI Integration',
        ],
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.13,
        },
    },
};

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 35,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.65,
            ease: 'easeOut',
        },
    },
};

export const Skills = () => {
    return (
        <section className="section-box skills-section">

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                .skills-section {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    padding: 100px 24px 110px;
                    overflow: hidden;
                    background:
                        radial-gradient(circle at 12% 20%, rgba(105, 145, 255, 0.13), transparent 35%),
                        radial-gradient(circle at 90% 75%, rgba(170, 130, 255, 0.12), transparent 35%),
                        linear-gradient(135deg, #f8faff 0%, #f1f4ff 55%, #fbf9ff 100%);
                    font-family: 'Inter', sans-serif;
                }

                .skills-section *,
                .skills-section *::before,
                .skills-section *::after {
                    box-sizing: border-box;
                }

                .skills-section::before,
                .skills-section::after {
                    content: '';
                    position: absolute;
                    z-index: -1;
                    width: 350px;
                    height: 350px;
                    border-radius: 50%;
                    filter: blur(85px);
                    pointer-events: none;
                    animation: skillsAurora 13s ease-in-out infinite alternate;
                }

                .skills-section::before {
                    top: 8%;
                    left: -200px;
                    background: rgba(105, 145, 255, 0.22);
                }

                .skills-section::after {
                    right: -180px;
                    bottom: 5%;
                    background: rgba(173, 128, 255, 0.20);
                    animation-delay: -5s;
                }

                @keyframes skillsAurora {
                    from {
                        transform: translate(0, 0) scale(1);
                    }
                    to {
                        transform: translate(55px, 45px) scale(1.2);
                    }
                }

                /* HEADER */

                .skills-header {
                    position: relative;
                    z-index: 1;
                    max-width: 720px;
                    margin: 0 auto 55px;
                    text-align: center;
                }

                .skills-eyebrow {
                    display: inline-block;
                    margin-bottom: 15px;
                    color: #526de0;
                    font-family: 'Inter', sans-serif;
                    font-size: 12px;
                    font-weight: 800;
                    letter-spacing: 3px;
                }

                .skills-section .section-heading {
                    margin: 0 0 10px;
                    color: #17213b;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(36px, 5vw, 48px);
                    font-weight: 800;
                    line-height: 1.2;
                    letter-spacing: -2px;
                }

                .skills-section .tagline {
                    margin: 0 0 18px;
                    color: #5268df;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(21px, 3vw, 29px);
                    font-weight: 800;
                    letter-spacing: -0.8px;
                }

                .skills-section .tagline .color {
                    color: #8b62df;
                }

                .skills-description {
                    max-width: 610px;
                    margin: 0 auto;
                    color: #68758f;
                    font-family: 'Inter', sans-serif;
                    font-size: 14px;
                    font-weight: 400;
                    line-height: 1.9;
                }

                /* CATEGORY GRID */

                .skills-category-grid {
                    position: relative;
                    z-index: 1;
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 24px;
                    width: 100%;
                    max-width: 1050px;
                    margin: 0 auto;
                }

                /* CARDS */

                .skills-category-card {
                    position: relative;
                    min-width: 0;
                    padding: 30px;
                    overflow: hidden;
                    background: rgba(255, 255, 255, 0.82);
                    border: 1px solid rgba(92, 113, 210, 0.15);
                    border-radius: 20px;
                    box-shadow:
                        0 12px 35px rgba(52, 70, 130, 0.07),
                        inset 0 1px 0 rgba(255, 255, 255, 0.95);
                    transition:
                        border-color 0.35s ease,
                        box-shadow 0.35s ease,
                        background 0.35s ease;
                }

                .skills-category-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 30px;
                    width: 55px;
                    height: 3px;
                    background: linear-gradient(90deg, #536ee8, #9a72e9);
                    border-radius: 0 0 5px 5px;
                    transition: width 0.35s ease;
                }

                .skills-category-card:hover {
                    background: rgba(255, 255, 255, 0.97);
                    border-color: rgba(83, 104, 232, 0.35);
                    box-shadow: 0 22px 48px rgba(65, 82, 160, 0.14);
                }

                .skills-category-card:hover::before {
                    width: 100px;
                }

                /* CARD TOP */

                .skills-card-heading {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 25px;
                }

                .skills-category-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 48px;
                    height: 48px;
                    color: #ffffff;
                    background: linear-gradient(135deg, #536fe8, #8c68e8);
                    border: 1px solid rgba(255, 255, 255, 0.5);
                    border-radius: 14px;
                    box-shadow: 0 7px 18px rgba(83, 104, 232, 0.23);
                    transition: transform 0.35s ease, box-shadow 0.35s ease;
                }

                .skills-category-card:hover .skills-category-icon {
                    transform: translateY(-4px) rotate(-5deg);
                    box-shadow: 0 12px 24px rgba(83, 104, 232, 0.3);
                }

                .skills-category-number {
                    color: #a0a9bd;
                    font-family: 'Manrope', sans-serif;
                    font-size: 13px;
                    font-weight: 800;
                    letter-spacing: 1px;
                }

                /* CARD TEXT */

                .skills-category-card h3 {
                    margin: 0 0 10px;
                    color: #1c2945;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(18px, 2vw, 22px);
                    font-weight: 800;
                    line-height: 1.4;
                    letter-spacing: -0.65px;
                }

                .skills-category-description {
                    margin: 0 0 20px;
                    color: #71809a;
                    font-family: 'Inter', sans-serif;
                    font-size: 13px;
                    font-weight: 500;
                    line-height: 1.8;
                }

                /* SKILL TAGS */

                .skills-tags {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 9px;
                }

                .skill-tag {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    min-height: 34px;
                    padding: 8px 12px;
                    color: #465879;
                    background: #f1f4ff;
                    border: 1px solid #e0e6fb;
                    border-radius: 9px;
                    font-family: 'Inter', sans-serif;
                    font-size: 11px;
                    font-weight: 700;
                    letter-spacing: -0.1px;
                    transition: all 0.25s ease;
                }

                .skill-tag:hover {
                    color: #ffffff;
                    background: linear-gradient(135deg, #536ee8, #8967e5);
                    border-color: transparent;
                    box-shadow: 0 5px 13px rgba(83, 104, 232, 0.2);
                    transform: translateY(-3px);
                }

                /* TABLET */

                @media (max-width: 850px) {
                    .skills-section {
                        padding: 80px 22px;
                    }

                    .skills-category-grid {
                        gap: 18px;
                    }

                    .skills-category-card {
                        padding: 25px;
                    }
                }

                /* MOBILE */

                @media (max-width: 650px) {
                    .skills-section {
                        padding: 70px 18px;
                    }

                    .skills-header {
                        margin-bottom: 38px;
                    }

                    .skills-category-grid {
                        grid-template-columns: 1fr;
                        max-width: 480px;
                        gap: 18px;
                    }

                    .skills-category-card {
                        padding: 25px;
                    }

                    .skills-section .section-heading {
                        font-size: 36px;
                    }

                    .skills-section .tagline {
                        font-size: 22px;
                    }

                    .skills-description {
                        font-size: 13px;
                    }
                }

                @media (max-width: 380px) {
                    .skills-section {
                        padding-left: 14px;
                        padding-right: 14px;
                    }

                    .skills-category-card {
                        padding: 21px;
                    }

                    .skill-tag {
                        font-size: 10px;
                        padding: 7px 9px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .skills-section *,
                    .skills-section *::before,
                    .skills-section *::after {
                        animation: none !important;
                        transition: none !important;
                    }
                }
            `}</style>

            <div className="skills-header">
                <span className="skills-eyebrow">
                    TECHNICAL EXPERTISE
                </span>

                <h3 className="section-heading">
                    My Skills
                </h3>

                <h2 className="tagline">
                    Technologies I Work
                    <span className="color"> With</span>
                </h2>

                <p className="skills-description">
                    A practical combination of software development,
                    systems administration, database management,
                    infrastructure and deployment technologies.
                </p>
            </div>

            <motion.div
                className="skills-category-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                {skillCategories.map((category, index) => (
                    <motion.article
                        className="skills-category-card"
                        key={category.title}
                        variants={cardVariants}
                        whileHover={{
                            y: -6,
                            transition: { duration: 0.25 },
                        }}
                    >
                        <div className="skills-card-heading">
                            <div className="skills-category-icon">
                                <Icon icon={category.icon} size={27} />
                            </div>

                            <span className="skills-category-number">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                        </div>

                        <h3>{category.title}</h3>

                        <p className="skills-category-description">
                            {category.description}
                        </p>

                        <div className="skills-tags">
                            {category.skills.map((skill) => (
                                <span className="skill-tag" key={skill}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.article>
                ))}
            </motion.div>

        </section>
    );
};
