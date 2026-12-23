
import React from 'react';
import { motion } from 'framer-motion';

import { Icon } from 'react-icons-kit';
import { ic_code } from 'react-icons-kit/md/ic_code';
import { ic_storage } from 'react-icons-kit/md/ic_storage';
import { ic_dns } from 'react-icons-kit/md/ic_dns';
import { ic_settings } from 'react-icons-kit/md/ic_settings';

const skillCategories = [
    {
        number: '01',
        label: 'BUSINESS & APPLICATION DEVELOPMENT',
        title: 'Full-Stack Software Solutions',
        description:
            'I build responsive, user-focused applications that translate real requirements into practical features, connected workflows, and maintainable software.',
        icon: ic_code,
        accent: 'blue',
        capabilities: [
            'Requirements-to-Feature Translation',
            'Business Application Development',
            'Responsive User Experiences',
            'Frontend & Backend Integration',
            'REST API Integration',
            'Data-Driven Features',
        ],
        technologies: [
            'React',
            'JavaScript',
            'TypeScript',
            'Next.js',
            'Node.js',
            'Python',
            'Java',
            'HTML5',
            'CSS3',
            'Tailwind CSS',
        ],
    },
    {
        number: '02',
        label: 'CLOUD & BACKEND ENGINEERING',
        title: 'Firebase & Cloud Applications',
        description:
            'I connect applications to cloud-backed services for secure user access, structured and real-time data, server-side functionality, and web hosting.',
        icon: ic_storage,
        accent: 'violet',
        capabilities: [
            'User Authentication',
            'Cloud Data Storage',
            'Real-Time Data Synchronization',
            'Server-Side Cloud Functions',
            'Cloud Hosting & Deployment',
            'Backend & API Integration',
        ],
        technologies: [
            'Firebase Authentication',
            'Cloud Firestore',
            'Realtime Database',
            'Firebase Hosting',
            'Cloud Functions',
            'REST APIs',
            'Node.js',
            'PostgreSQL',
            'MySQL',
            'SQL Server',
        ],
    },
    {
        number: '03',
        label: 'SYSTEMS, DATABASES & OPERATIONS',
        title: 'IT Systems & Infrastructure',
        description:
            'I administer and troubleshoot IT environments, servers, networks, and databases with a focus on availability, access, security, and reliable day-to-day operations.',
        icon: ic_dns,
        accent: 'cyan',
        capabilities: [
            'Windows Server Administration',
            'Linux System Administration',
            'Network Troubleshooting',
            'Database Administration',
            'Access & System Management',
            'IT Support & Maintenance',
        ],
        technologies: [
            'Windows Server',
            'Linux',
            'Networking',
            'Server Administration',
            'Database Administration',
            'Microsoft MCSA',
        ],
    },
    {
        number: '04',
        label: 'SOFTWARE DELIVERY & AUTOMATION',
        title: 'Development & Deployment Practices',
        description:
            'I use practical development and delivery workflows to organize code, prepare application environments, package services, and support dependable releases.',
        icon: ic_settings,
        accent: 'orange',
        capabilities: [
            'Git-Based Source Control',
            'Code Collaboration & Versioning',
            'Docker-Based Containerization',
            'Application Deployment',
            'Environment Configuration',
            'Release & Maintenance Workflows',
        ],
        technologies: [
            'Git',
            'GitHub',
            'Docker',
            'CI/CD',
            'Application Deployment',
            'AI Integration',
        ],
    },
];

const deliveryStages = [
    {
        number: '01',
        title: 'UNDERSTAND',
        description: 'Clarify requirements, users, and the problem to solve.',
    },
    {
        number: '02',
        title: 'BUILD',
        description: 'Develop the interface, application logic, and data layer.',
    },
    {
        number: '03',
        title: 'INTEGRATE',
        description: 'Connect APIs, authentication, databases, and cloud services.',
    },
    {
        number: '04',
        title: 'PREPARE & RELEASE',
        description: 'Manage code, configure environments, and prepare deployment.',
    },
    {
        number: '05',
        title: 'SUPPORT',
        description: 'Test, troubleshoot, maintain, and improve the solution.',
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 55,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export const Skills = () => {
    return (
        <section className="section-box skills-section">

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@1,500;1,600&display=swap');

                .skills-section {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    padding: 115px 24px 120px;
                    overflow: hidden;
                    background:
                        radial-gradient(ellipse at 8% 15%, rgba(116, 155, 255, .16), transparent 32%),
                        radial-gradient(ellipse at 95% 45%, rgba(173, 137, 255, .14), transparent 35%),
                        linear-gradient(135deg, #f9fbff 0%, #f0f4ff 48%, #fbfaff 100%);
                    font-family: 'DM Sans', sans-serif;
                }

                .skills-section *,
                .skills-section *::before,
                .skills-section *::after {
                    box-sizing: border-box;
                }

                .skills-section::before {
                    content: '';
                    position: absolute;
                    z-index: -1;
                    inset: 0;
                    opacity: .22;
                    pointer-events: none;
                    background-image:
                        linear-gradient(rgba(94, 115, 180, .08) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(94, 115, 180, .08) 1px, transparent 1px);
                    background-size: 65px 65px;
                    mask-image: linear-gradient(to bottom, black, transparent 90%);
                }

                .skills-ambient {
                    position: absolute;
                    z-index: -1;
                    width: 340px;
                    height: 340px;
                    border-radius: 50%;
                    filter: blur(95px);
                    pointer-events: none;
                    animation: skillsFloat 15s ease-in-out infinite alternate;
                }

                .skills-ambient-one {
                    top: 15%;
                    left: -210px;
                    background: rgba(98, 145, 255, .23);
                }

                .skills-ambient-two {
                    right: -210px;
                    bottom: 8%;
                    background: rgba(164, 116, 255, .19);
                    animation-delay: -6s;
                }

                @keyframes skillsFloat {
                    from {
                        transform: translate3d(0, 0, 0) scale(.95);
                    }
                    to {
                        transform: translate3d(65px, 45px, 0) scale(1.18);
                    }
                }

                /* INTRO */

                .skills-header {
                    position: relative;
                    z-index: 1;
                    max-width: 1100px;
                    margin: 0 auto 75px;
                    text-align: center;
                }

                .skills-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 11px;
                    margin-bottom: 23px;
                    color: #526bd5;
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 3.2px;
                }

                .skills-eyebrow::before,
                .skills-eyebrow::after {
                    content: '';
                    width: 27px;
                    height: 1px;
                    background: linear-gradient(90deg, transparent, #788ee9);
                }

                .skills-eyebrow::after {
                    transform: rotate(180deg);
                }

                .skills-main-title {
                    margin: 0;
                    color: #172442;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(42px, 7vw, 82px);
                    font-weight: 800;
                    line-height: 1.08;
                    letter-spacing: -5px;
                }

                .skills-main-title .title-highlight {
                    display: inline-block;
                    padding-right: 8px;
                    color: transparent;
                    background: linear-gradient(
                        100deg,
                        #536fe4 5%,
                        #9270e7 48%,
                        #43a5d6 95%
                    );
                    background-size: 100% auto;
                    background-clip: text;
                    -webkit-background-clip: text;
                    animation: none;
                }

                @keyframes skillsGradient {
                    from { background-position: 0% center; }
                    to { background-position: 100% center; }
                }

                .skills-script-line {
                    margin: 16px 0 0;
                    color: #8173c8;
                    font-family: 'Playfair Display', serif;
                    font-size: clamp(20px, 3vw, 29px);
                    font-style: italic;
                    font-weight: 500;
                }

                .skills-description {
                    max-width: 660px;
                    margin: 22px auto 0;
                    color: #687691;
                    font-size: 15px;
                    line-height: 1.95;
                }

                .skills-intro-line {
                    width: 75px;
                    height: 3px;
                    margin: 30px auto 0;
                    border-radius: 20px;
                    background: linear-gradient(90deg, #536fe4, #a47ce8, #58a9d5);
                }

                /* CAPABILITY INTRO */

                .skills-capability-intro {
                    max-width: 1080px;
                    margin: 0 auto 28px;
                    display: flex;
                    align-items: end;
                    justify-content: space-between;
                    gap: 20px;
                }

                .skills-capability-intro h3 {
                    margin: 0;
                    color: #1c2945;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(23px, 3vw, 34px);
                    font-weight: 800;
                    letter-spacing: -1.4px;
                }

                .skills-capability-intro p {
                    max-width: 360px;
                    margin: 0;
                    color: #79849b;
                    font-size: 12px;
                    line-height: 1.8;
                    text-align: right;
                }

                /* CATEGORY GRID */

                .skills-category-grid {
                    position: relative;
                    z-index: 1;
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 22px;
                    width: 100%;
                    max-width: 1080px;
                    margin: 0 auto;
                }

                .skills-category-card {
                    --accent: #536fe4;
                    --accent-light: rgba(83, 111, 228, .09);
                    position: relative;
                    min-width: 0;
                    padding: 32px;
                    overflow: hidden;
                    background: rgba(255, 255, 255, .82);
                    border: 1px solid rgba(111, 130, 194, .16);
                    border-radius: 22px;
                    box-shadow:
                        0 15px 45px rgba(45, 64, 120, .055),
                        inset 0 1px 0 white;
                    transition:
                        box-shadow .4s ease,
                        border-color .4s ease,
                        background .4s ease;
                }

                .skills-category-card.accent-violet {
                    --accent: #9168d8;
                    --accent-light: rgba(145, 104, 216, .10);
                }

                .skills-category-card.accent-cyan {
                    --accent: #2999b9;
                    --accent-light: rgba(41, 153, 185, .10);
                }

                .skills-category-card.accent-orange {
                    --accent: #d58a55;
                    --accent-light: rgba(213, 138, 85, .11);
                }

                .skills-category-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 3px;
                    background: linear-gradient(90deg, var(--accent), transparent 80%);
                    transform: scaleX(.25);
                    transform-origin: left;
                    transition: transform .5s ease;
                }

                .skills-category-card::after {
                    content: '';
                    position: absolute;
                    top: -90px;
                    right: -90px;
                    width: 180px;
                    height: 180px;
                    border-radius: 50%;
                    background: var(--accent-light);
                    filter: blur(2px);
                    pointer-events: none;
                    transition: transform .6s ease;
                }

                .skills-category-card:hover {
                    background: rgba(255, 255, 255, .97);
                    border-color: color-mix(in srgb, var(--accent) 40%, white);
                    box-shadow: 0 24px 55px rgba(49, 68, 132, .12);
                }

                .skills-category-card:hover::before {
                    transform: scaleX(1);
                }

                .skills-category-card:hover::after {
                    transform: scale(1.5);
                }

                .skills-card-top {
                    position: relative;
                    z-index: 1;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 27px;
                }

                .skills-category-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 51px;
                    height: 51px;
                    color: white;
                    background: linear-gradient(140deg, var(--accent), #a18be9);
                    border-radius: 16px;
                    box-shadow: 0 8px 20px var(--accent-light);
                    transition: transform .4s ease;
                }

                .skills-category-card:hover .skills-category-icon {
                    transform: translateY(-5px) rotate(-6deg);
                }

                .skills-category-number {
                    color: #b2bbce;
                    font-family: 'Manrope', sans-serif;
                    font-size: 36px;
                    font-weight: 800;
                    letter-spacing: -2px;
                }

                .skills-category-label {
                    display: block;
                    position: relative;
                    z-index: 1;
                    margin-bottom: 10px;
                    color: var(--accent);
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 2px;
                }

                .skills-category-card h3 {
                    position: relative;
                    z-index: 1;
                    margin: 0 0 12px;
                    color: #202d49;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(20px, 2.5vw, 25px);
                    font-weight: 800;
                    line-height: 1.3;
                    letter-spacing: -1px;
                }

                .skills-category-description {
                    position: relative;
                    z-index: 1;
                    min-height: 76px;
                    margin: 0 0 22px;
                    color: #71809a;
                    font-size: 13px;
                    line-height: 1.9;
                }

                /* CAPABILITIES */

                .skills-capabilities {
                    position: relative;
                    z-index: 1;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                    margin-bottom: 23px;
                }

                .skills-capability {
                    padding: 7px 10px;
                    color: #425779;
                    background: var(--accent-light);
                    border: 1px solid color-mix(in srgb, var(--accent) 15%, white);
                    border-radius: 7px;
                    font-size: 10px;
                    font-weight: 700;
                    line-height: 1.5;
                }

                /* TECHNOLOGY TAGS */

                .skills-tech-divider {
                    position: relative;
                    z-index: 1;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 13px;
                    color: #98a3b7;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 1.8px;
                }

                .skills-tech-divider::after {
                    content: '';
                    flex: 1;
                    height: 1px;
                    background: #e8ecf5;
                }

                .skills-tags {
                    position: relative;
                    z-index: 1;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .skill-tag {
                    display: inline-flex;
                    align-items: center;
                    min-height: 32px;
                    padding: 7px 11px;
                    color: #586985;
                    background: #f7f8fc;
                    border: 1px solid #e7ebf5;
                    border-radius: 8px;
                    font-size: 10px;
                    font-weight: 700;
                    transition: all .25s ease;
                }

                .skill-tag:hover {
                    color: white;
                    background: var(--accent);
                    border-color: var(--accent);
                    transform: translateY(-3px);
                    box-shadow: 0 6px 14px var(--accent-light);
                }

                /* DEVOPS WORKFLOW */

                .skills-workflow {
                    position: relative;
                    max-width: 1080px;
                    margin: 100px auto 0;
                    padding: 42px 38px;
                    overflow: hidden;
                    background: linear-gradient(115deg, #ffffff 0%, #f4f6ff 55%, #f9f6ff 100%);
                    border: 1px solid rgba(112, 129, 192, .17);
                    border-radius: 25px;
                    box-shadow: 0 20px 55px rgba(49, 68, 132, .07);
                }

                .skills-workflow::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 4px;
                    height: 100%;
                    background: linear-gradient(#536fe4, #9b75e7, #48a6cb);
                }

                .skills-workflow-heading {
                    display: flex;
                    justify-content: space-between;
                    align-items: end;
                    gap: 20px;
                    margin-bottom: 35px;
                }

                .skills-workflow-heading span {
                    display: block;
                    margin-bottom: 9px;
                    color: #7869ce;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 2px;
                }

                .skills-workflow-heading h3 {
                    margin: 0;
                    color: #1e2b47;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(22px, 3vw, 31px);
                    font-weight: 800;
                    letter-spacing: -1.2px;
                }

                .skills-workflow-heading p {
                    max-width: 340px;
                    margin: 0;
                    color: #79859d;
                    font-size: 12px;
                    line-height: 1.8;
                    text-align: right;
                }

                .skills-workflow-grid {
                    display: grid;
                    grid-template-columns: repeat(5, minmax(0, 1fr));
                    gap: 13px;
                }

                .skills-workflow-step {
                    position: relative;
                    min-width: 0;
                    padding: 19px 13px;
                    background: rgba(255, 255, 255, .85);
                    border: 1px solid #e8ebf5;
                    border-radius: 13px;
                    transition: transform .3s ease, box-shadow .3s ease;
                }

                .skills-workflow-step:hover {
                    transform: translateY(-6px);
                    box-shadow: 0 12px 25px rgba(67, 88, 158, .10);
                }

                .skills-workflow-step strong {
                    display: block;
                    margin-bottom: 12px;
                    color: #9b8bd9;
                    font-size: 11px;
                    letter-spacing: 1px;
                }

                .skills-workflow-step h4 {
                    margin: 0 0 8px;
                    color: #283654;
                    font-family: 'Manrope', sans-serif;
                    font-size: 12px;
                    font-weight: 800;
                    letter-spacing: .5px;
                }

                .skills-workflow-step p {
                    margin: 0;
                    color: #8490a6;
                    font-size: 10px;
                    line-height: 1.7;
                }

                /* CLOSING */

                .skills-closing {
                    max-width: 760px;
                    margin: 75px auto 0;
                    text-align: center;
                }

                .skills-closing p {
                    margin: 0;
                    color: #65738e;
                    font-size: 14px;
                    line-height: 2;
                }

                .skills-closing strong {
                    color: #344d9c;
                    font-weight: 800;
                }

                .skills-closing .skills-closing-script {
                    display: block;
                    margin-top: 15px;
                    color: #8876cb;
                    font-family: 'Playfair Display', serif;
                    font-size: 23px;
                    font-style: italic;
                }

                /* RESPONSIVE */

                @media (max-width: 850px) {
                    .skills-section {
                        padding: 90px 20px;
                    }

                    .skills-category-card {
                        padding: 26px;
                    }

                    .skills-workflow {
                        padding: 32px 25px;
                    }

                    .skills-workflow-grid {
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                    }
                }

                @media (max-width: 650px) {
                    .skills-section {
                        padding: 75px 17px;
                    }

                    .skills-header {
                        margin-bottom: 55px;
                    }

                    .skills-main-title {
                        letter-spacing: -2.5px;
                    }

                    .skills-description {
                        font-size: 13px;
                    }

                    .skills-capability-intro {
                        align-items: flex-start;
                        flex-direction: column;
                        gap: 9px;
                    }

                    .skills-capability-intro p {
                        text-align: left;
                    }

                    .skills-category-grid {
                        grid-template-columns: 1fr;
                        max-width: 490px;
                        gap: 17px;
                    }

                    .skills-category-card {
                        padding: 26px;
                    }

                    .skills-category-description {
                        min-height: 0;
                    }

                    .skills-workflow {
                        margin-top: 70px;
                        padding: 28px 21px;
                    }

                    .skills-workflow-heading {
                        align-items: flex-start;
                        flex-direction: column;
                        gap: 10px;
                    }

                    .skills-workflow-heading p {
                        text-align: left;
                    }

                    .skills-workflow-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }

                    .skills-closing {
                        margin-top: 55px;
                    }
                }

                @media (max-width: 380px) {
                    .skills-section {
                        padding-left: 13px;
                        padding-right: 13px;
                    }

                    .skills-category-card {
                        padding: 22px;
                    }

                    .skills-workflow-grid {
                        grid-template-columns: 1fr;
                    }

                    .skills-category-number {
                        font-size: 29px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .skills-section *,
                    .skills-section *::before,
                    .skills-section *::after {
                        animation: none !important;
                        transition: none !important;
                        scroll-behavior: auto !important;
                    }
                }
            `}</style>

            <div className="skills-ambient skills-ambient-one" />
            <div className="skills-ambient skills-ambient-two" />

            {/* INTRODUCTION */}

            <motion.header
                className="skills-header"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
            >
                <span className="skills-eyebrow">
                    WHAT I BRING TO THE TABLE
                </span>

                <h2 className="skills-main-title">
                    Skills &amp;
                    <br />
                    <motion.span
                        className="title-highlight"
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25, duration: 0.8 }}
                    >
                        Expertise.
                    </motion.span>
                </h2>

                <p className="skills-script-line">
                    Technology with a purpose.
                </p>

                <p className="skills-description">
                    I bring together software engineering, cloud services,
                    database management and IT infrastructure to build
                    practical solutions and support dependable technology
                    environments.
                </p>

                <div className="skills-intro-line" />
            </motion.header>

            {/* CAPABILITY AREAS */}

            <div className="skills-capability-intro">
                <h3>What I can do</h3>
                <p>
                    A combination of technical knowledge and practical
                    capabilities across the software and IT lifecycle.
                </p>
            </div>

            <motion.div
                className="skills-category-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.08 }}
            >
                {skillCategories.map((category) => (
                    <motion.article
                        className={`skills-category-card accent-${category.accent}`}
                        key={category.number}
                        variants={cardVariants}
                        whileHover={{
                            y: -7,
                            transition: { duration: 0.3 },
                        }}
                    >
                        <div className="skills-card-top">
                            <div className="skills-category-icon">
                                <Icon icon={category.icon} size={27} />
                            </div>

                            <span className="skills-category-number">
                                {category.number}
                            </span>
                        </div>

                        <span className="skills-category-label">
                            {category.label}
                        </span>

                        <h3>{category.title}</h3>

                        <p className="skills-category-description">
                            {category.description}
                        </p>

                        <div className="skills-capabilities">
                            {category.capabilities.map((capability, index) => (
                                <motion.span
                                    className="skills-capability"
                                    key={capability}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: 0.08 * index,
                                        duration: 0.4,
                                    }}
                                >
                                    {capability}
                                </motion.span>
                            ))}
                        </div>

                        <div className="skills-tech-divider">
                            TECHNOLOGIES
                        </div>

                        <div className="skills-tags">
                            {category.technologies.map((skill, index) => (
                                <motion.span
                                    className="skill-tag"
                                    key={skill}
                                    initial={{ opacity: 0, y: 6 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: 0.04 * index,
                                        duration: 0.35,
                                    }}
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.article>
                ))}
            </motion.div>

            {/* DELIVERY WORKFLOW */}

            <motion.div
                className="skills-workflow"
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
            >
                <div className="skills-workflow-heading">
                    <div>
                        <span>BEYOND THE TOOLS</span>
                        <h3>From requirements to a supported release.</h3>
                    </div>

                    <p>
                        I approach delivery as a complete process: understand
                        the need, build the solution, connect the services,
                        prepare a release, and support the application.
                    </p>
                </div>

                <div className="skills-workflow-grid">
                    {deliveryStages.map((stage, index) => (
                        <motion.div
                            className="skills-workflow-step"
                            key={stage.number}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.12,
                                duration: 0.5,
                            }}
                        >
                            <strong>{stage.number}</strong>
                            <h4>{stage.title}</h4>
                            <p>{stage.description}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* CLOSING STATEMENT */}

            <motion.div
                className="skills-closing"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <p>
                    My focus is not simply on knowing technologies.
                    It is on combining them to deliver
                    <strong> useful applications, reliable systems
                    and practical technical solutions.</strong>
                </p>

                <span className="skills-closing-script">
                    Engineering that makes a difference.
                </span>
            </motion.div>

        </section>
    );
};
