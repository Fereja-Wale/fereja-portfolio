
import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
    {
        number: '01',
        title: 'Business & Application Development',
        subtitle: 'Full-Stack Software Solutions',
        description:
            'Developing responsive web applications, building features and workflows, and connecting frontend interfaces with backend services.',
        skills: [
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
            'Redux',
            'Responsive Web Design'
        ]
    },
    {
        number: '02',
        title: 'Cloud & Backend Engineering',
        subtitle: 'Firebase & API Integration',
        description:
            'Integrating APIs and Firebase services to support authentication, cloud databases, real-time data, hosting, and backend functionality.',
        skills: [
            'Firebase Authentication',
            'Cloud Firestore',
            'Realtime Database',
            'Firebase Hosting',
            'Cloud Functions',
            'REST APIs',
            'API Integration',
            'Node.js',
            'PostgreSQL',
            'MySQL',
            'SQL Server'
        ]
    },
    {
        number: '03',
        title: 'Systems, Databases & Operations',
        subtitle: 'IT Systems & Infrastructure',
        description:
            'Administering operating systems and relational databases, supporting networks, managing servers, and troubleshooting IT environments.',
        skills: [
            'Windows Server',
            'Linux',
            'Server Administration',
            'Database Administration',
            'SQL',
            'Networking',
            'Hardware Troubleshooting',
            'Software Troubleshooting',
            'Access Management',
            'Microsoft MCSA'
        ]
    },
    {
        number: '04',
        title: 'Software Delivery & Automation',
        subtitle: 'Development & Deployment Practices',
        description:
            'Managing source code, preparing application deployments, working with development environments, and using automation to improve workflows.',
        skills: [
            'Git',
            'GitHub',
            'Docker',
            'CI/CD',
            'Application Deployment',
            'Environment Configuration',
            'Version Control',
            'Release Management',
            'AI Integration'
        ]
    }
];

const workProcess = [
    {
        number: '01',
        title: 'Understand',
        description: 'Review requirements and identify the technical needs.'
    },
    {
        number: '02',
        title: 'Build',
        description: 'Develop the application and its core functionality.'
    },
    {
        number: '03',
        title: 'Integrate',
        description: 'Connect APIs, databases, and supporting services.'
    },
    {
        number: '04',
        title: 'Prepare & Release',
        description: 'Test, configure, and prepare applications for deployment.'
    },
    {
        number: '05',
        title: 'Support',
        description: 'Maintain systems and address technical issues.'
    }
];

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: 'easeOut' }
    }
};

const Skills = () => {
    return (
        <section className="skills-showcase" id="skills">
            <div className="skills-background-glow" />

            <div className="skills-container">

                {/* SECTION HEADING */}
                <motion.div
                    className="skills-heading"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeUp}
                >
                    <span className="skills-eyebrow">MY SKILLS</span>

                    <h2>
                        Stuff I do <span>best.</span>
                    </h2>

                    <p>
                        Technologies and practical skills I use across
                        software development, backend integration, and
                        IT infrastructure.
                    </p>
                </motion.div>

                {/* SKILL CATEGORY GRID */}
                <motion.div
                    className="skills-category-grid"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.08 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: { staggerChildren: 0.13 }
                        }
                    }}
                >
                    {skillCategories.map((category, index) => (
                        <motion.article
                            className="skill-category-card"
                            key={category.number}
                            variants={fadeUp}
                        >
                            <div className="skill-card-top">
                                <span className="skill-card-number">
                                    {category.number}
                                </span>

                                <span className="skill-card-line" />
                            </div>

                            <h3>{category.title}</h3>

                            <h4>{category.subtitle}</h4>

                            <p className="skill-category-description">
                                {category.description}
                            </p>

                            <div className="skill-tags">
                                {category.skills.map((skill) => (
                                    <span
                                        className="skill-tag"
                                        key={skill}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.article>
                    ))}
                </motion.div>

                {/* DEVELOPMENT PROCESS */}
                <div className="skills-process">
                    <motion.div
                        className="skills-process-heading"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={fadeUp}
                    >
                        <span className="skills-eyebrow">
                            HOW I WORK
                        </span>

                        <h2>
                            From requirements <span>to delivery.</span>
                        </h2>

                        <p>
                            A practical approach to developing applications
                            and supporting technical environments.
                        </p>
                    </motion.div>

                    <motion.div
                        className="skills-process-grid"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.15 }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: { staggerChildren: 0.12 }
                            }
                        }}
                    >
                        {workProcess.map((step) => (
                            <motion.div
                                className="process-step"
                                key={step.number}
                                variants={fadeUp}
                            >
                                <span className="process-number">
                                    {step.number}
                                </span>

                                <h3>{step.title}</h3>

                                <p>{step.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* CLOSING TEXT */}
                <motion.div
                    className="skills-closing"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeUp}
                >
                    <span className="skills-closing-line" />

                    <p>
                        My focus is not simply on knowing technologies.
                        It is on combining them to deliver useful applications,
                        reliable systems, and practical technical solutions.
                    </p>
                </motion.div>
            </div>

            <style>{`
                .skills-showcase {
                    --skills-bg: #031936;
                    --skills-cyan: #20b7df;
                    --skills-white: #f7f9fc;
                    --skills-muted: #b9c9d9;

                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    overflow: hidden;
                    padding: 95px 6% 105px;
                    box-sizing: border-box;
                    color: var(--skills-white);
                    background: var(--skills-bg);
                }

                .skills-background-glow {
                    position: absolute;
                    z-index: -1;
                    top: 8%;
                    left: 50%;
                    width: 700px;
                    height: 700px;
                    transform: translateX(-50%);
                    border-radius: 50%;
                    background: rgba(20, 105, 183, .12);
                    filter: blur(120px);
                    pointer-events: none;
                }

                .skills-container {
                    width: 100%;
                    max-width: 1200px;
                    margin: 0 auto;
                }

                /* MAIN HEADING */

                .skills-heading {
                    max-width: 700px;
                    margin: 0 auto 65px;
                    text-align: center;
                }

                .skills-eyebrow {
                    display: inline-block;
                    color: var(--skills-cyan);
                    font-size: .82rem;
                    font-weight: 850;
                    letter-spacing: 2.5px;
                    margin-bottom: 15px;
                }

                .skills-heading h2,
                .skills-process-heading h2 {
                    color: var(--skills-white);
                    font-size: clamp(2.1rem, 4.5vw, 3.1rem);
                    font-weight: 850;
                    letter-spacing: -1.5px;
                    line-height: 1.2;
                    margin: 0 0 16px;
                }

                .skills-heading h2 span,
                .skills-process-heading h2 span {
                    color: var(--skills-cyan);
                }

                .skills-heading > p,
                .skills-process-heading > p {
                    max-width: 650px;
                    margin: 0 auto;
                    color: var(--skills-muted);
                    font-size: .98rem;
                    line-height: 1.8;
                }

                /* CATEGORY GRID */

                .skills-category-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 25px;
                }

                .skill-category-card {
                    position: relative;
                    min-width: 0;
                    padding: 32px 31px;
                    overflow: hidden;
                    box-sizing: border-box;
                    background: #061f40;
                    border: 1px solid rgba(32, 183, 223, .28);
                    border-radius: 9px;
                    transition:
                        transform .3s ease,
                        border-color .3s ease,
                        background .3s ease,
                        box-shadow .3s ease;
                }

                .skill-category-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 0;
                    height: 3px;
                    background: var(--skills-cyan);
                    transition: width .35s ease;
                }

                .skill-category-card:hover {
                    transform: translateY(-6px);
                    background: #08274c;
                    border-color: var(--skills-cyan);
                    box-shadow: 0 16px 35px rgba(0, 0, 0, .2);
                }

                .skill-category-card:hover::before {
                    width: 100%;
                }

                .skill-card-top {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    margin-bottom: 23px;
                }

                .skill-card-number {
                    color: var(--skills-cyan);
                    font-size: .9rem;
                    font-weight: 900;
                    letter-spacing: 1px;
                }

                .skill-card-line {
                    width: 55px;
                    height: 1px;
                    background: rgba(32, 183, 223, .6);
                }

                .skill-category-card h3 {
                    color: #ffffff;
                    font-size: 1.35rem;
                    font-weight: 850;
                    line-height: 1.35;
                    margin: 0 0 7px;
                }

                .skill-category-card h4 {
                    color: var(--skills-cyan);
                    font-size: .98rem;
                    font-weight: 750;
                    margin: 0 0 16px;
                }

                .skill-category-description {
                    color: var(--skills-muted);
                    font-size: .91rem;
                    line-height: 1.8;
                    margin: 0 0 23px;
                }

                /* TECHNOLOGY TAGS */

                .skill-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                }

                .skill-tag {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    min-height: 34px;
                    padding: 7px 12px;
                    box-sizing: border-box;
                    border: 1px solid rgba(32, 183, 223, .48);
                    border-radius: 4px;
                    background: rgba(1, 18, 40, .45);
                    color: #e8f5fc;
                    font-size: .78rem;
                    font-weight: 700;
                    line-height: 1.35;
                    transition:
                        color .25s ease,
                        background .25s ease,
                        border-color .25s ease,
                        transform .25s ease;
                }

                .skill-tag:hover {
                    color: #031936;
                    background: var(--skills-cyan);
                    border-color: var(--skills-cyan);
                    transform: translateY(-3px);
                }

                /* WORK PROCESS */

                .skills-process {
                    margin-top: 105px;
                }

                .skills-process-heading {
                    text-align: center;
                    margin-bottom: 48px;
                }

                .skills-process-grid {
                    display: grid;
                    grid-template-columns: repeat(5, minmax(0, 1fr));
                    gap: 15px;
                }

                .process-step {
                    position: relative;
                    min-width: 0;
                    padding: 25px 18px;
                    border-top: 2px solid var(--skills-cyan);
                    background: rgba(7, 36, 68, .75);
                    transition:
                        transform .25s ease,
                        background .25s ease;
                }

                .process-step:hover {
                    transform: translateY(-5px);
                    background: #0a2c50;
                }

                .process-number {
                    display: block;
                    color: var(--skills-cyan);
                    font-size: 1.15rem;
                    font-weight: 900;
                    margin-bottom: 17px;
                }

                .process-step h3 {
                    color: #ffffff;
                    font-size: 1rem;
                    font-weight: 800;
                    margin: 0 0 10px;
                }

                .process-step p {
                    color: var(--skills-muted);
                    font-size: .83rem;
                    line-height: 1.7;
                    margin: 0;
                }

                /* CLOSING */

                .skills-closing {
                    max-width: 790px;
                    margin: 80px auto 0;
                    text-align: center;
                }

                .skills-closing-line {
                    display: block;
                    width: 65px;
                    height: 3px;
                    margin: 0 auto 25px;
                    border-radius: 5px;
                    background: var(--skills-cyan);
                }

                .skills-closing p {
                    color: #d1dfeb;
                    font-size: 1.02rem;
                    line-height: 1.9;
                    font-weight: 600;
                    margin: 0;
                }

                /* TABLET */

                @media (max-width: 900px) {
                    .skills-category-grid {
                        gap: 18px;
                    }

                    .skill-category-card {
                        padding: 26px 23px;
                    }

                    .skills-process-grid {
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                    }
                }

                /* MOBILE */

                @media (max-width: 600px) {
                    .skills-showcase {
                        padding: 75px 6% 85px;
                    }

                    .skills-heading {
                        margin-bottom: 42px;
                    }

                    .skills-heading h2,
                    .skills-process-heading h2 {
                        font-size: 2.15rem;
                    }

                    .skills-category-grid {
                        grid-template-columns: 1fr;
                        gap: 18px;
                    }

                    .skill-category-card {
                        padding: 27px 22px;
                    }

                    .skill-category-card h3 {
                        font-size: 1.2rem;
                    }

                    .skills-process {
                        margin-top: 75px;
                    }

                    .skills-process-grid {
                        grid-template-columns: 1fr;
                        gap: 13px;
                    }

                    .process-step {
                        padding: 22px;
                    }

                    .skills-closing {
                        margin-top: 60px;
                    }

                    .skills-closing p {
                        font-size: .94rem;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .skills-showcase *,
                    .skills-showcase *::before,
                    .skills-showcase *::after {
                        animation-duration: .01ms !important;
                        transition-duration: .01ms !important;
                    }
                }
            `}</style>
        </section>
    );
};

export { Skills };
export default Skills;
