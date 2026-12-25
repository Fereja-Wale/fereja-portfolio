import React from 'react';
import { motion } from 'framer-motion';

const principles = [
    {
        number: '01',
        category: 'PRODUCT DEVELOPMENT',
        title: 'Business-Focused Software',
        description:
            'Turning business requirements into useful web applications, clear user journeys, connected data, and workflows that make everyday work easier.',
        icon: 'speed'
    },
    {
        number: '02',
        category: 'CLOUD ENGINEERING',
        title: 'Cloud & Backend Solutions',
        description:
            'Building connected application experiences with Firebase Authentication, Firestore, Realtime Database, Hosting, Cloud Functions, APIs, and backend services.',
        icon: 'responsive'
    },
    {
        number: '03',
        category: 'SYSTEMS & DELIVERY',
        title: 'Reliable Systems & Delivery',
        description:
            'Bringing software, databases, servers, networking, and deployment practices together to support maintainable applications and dependable IT environments.',
        icon: 'dynamic'
    }
];

const principlesIcons = {
    speed: (
        <svg viewBox="0 0 64 64" fill="none">
            <path d="M9 43a23 23 0 1 1 46 0" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            <path d="M9 43h46" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            <path d="m32 33 13-13" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            <circle cx="32" cy="33" r="4" fill="currentColor" />
        </svg>
    ),
    responsive: (
        <svg viewBox="0 0 64 64" fill="none">
            <rect x="5" y="10" width="43" height="33" rx="3" stroke="currentColor" strokeWidth="5" />
            <path d="M18 53h18M27 43v10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <rect x="42" y="28" width="17" height="27" rx="3" stroke="currentColor" strokeWidth="4" />
            <circle cx="50.5" cy="49" r="1.5" fill="currentColor" />
        </svg>
    ),
    dynamic: (
        <svg viewBox="0 0 64 64" fill="none">
            <path d="M32 7c-11 0-19 8-19 19 0 8 5 13 10 18h18c5-5 10-10 10-18C51 15 43 7 32 7Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
            <path d="M23 44h18M25 51h14M28 57h8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="m25 26 6 6 9-11" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
};

const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: 'easeOut' }
    }
};

export const About = () => {
    return (
        <section className="about-reference" id="about">
            <div className="about-reference-glow" />
            <div className="about-reference-stars" aria-hidden="true" />

            <div className="about-reference-inner">

                {/* ABOUT STORY */}
                <motion.div
                    className="about-intro"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                >
                    <span className="about-intro-label">My Story</span>

                    <h2>
                        Software, Systems
                        <br />
                        <span>& Infrastructure.</span>
                    </h2>

                    <div className="about-intro-text">
                        <p>
                            With <strong>7+ years of professional experience</strong>{' '}
                            across software development, systems administration,
                            and database management, I help turn technical
                            requirements into <strong>working software and
                            dependable IT solutions.</strong> My work spans
                            frontend and full-stack development, backend and
                            API integration, cloud-connected applications,
                            databases, and infrastructure.
                        </p>

                        <p>
                            I have hands-on experience with{' '}
                            <strong>Firebase Authentication, Cloud Firestore,
                            Realtime Database, Firebase Hosting, and Cloud
                            Functions</strong>—alongside practical experience
                            administering systems and supporting application
                            delivery. I hold a <strong>BSc in Software
                            Engineering from Jigjiga University, Ethiopia</strong>{' '}
                            and a <strong>Microsoft MCSA: Windows Server</strong>{' '}
                            certification.
                        </p>
                    </div>

                    <div className="about-social-links">
                        <a
                            href="https://www.upwork.com/freelancers/~01865df8319a1f9a7d?mp_source=share"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="about-social-link upwork-link"
                        >
                            <span className="freelance-icon">up</span>
                            Upwork <span className="external-arrow">↗</span>
                        </a>

                        <a
                            href="https://www.fiverr.com/ferejawalen?public_mode=true"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="about-social-link fiverr-link"
                        >
                            <span className="freelance-icon">fi</span>
                            Fiverr <span className="external-arrow">↗</span>
                        </a>
                    </div>
                </motion.div>

                {/* PROFESSIONAL JOURNEY */}
                <motion.div
                    className="about-journey-reference"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                >
                    <h3>Professional Journey</h3>

                    <p className="journey-quote">
                        “I connect application development, cloud services,
                        databases, and IT infrastructure to deliver solutions
                        that solve practical business and technical problems.”
                    </p>

                    <div className="about-stats-reference">
                        <div className="about-stat-reference">
                            <strong>7+</strong>
                            <span>Years of Experience</span>
                            <small>Professional IT & Software</small>
                        </div>

                        <div className="about-stat-reference">
                            <strong>BSc</strong>
                            <span>Software Engineering</span>
                            <small>Jigjiga University, Ethiopia</small>
                        </div>

                        <div className="about-stat-reference">
                            <strong>IT</strong>
                            <span>Microsoft MCSA</span>
                            <small>Windows Server Certification</small>
                        </div>
                    </div>
                </motion.div>

                {/* PRINCIPLES */}
                <div className="about-principles-reference">
                    <motion.div
                        className="principles-intro-reference"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeUp}
                    >
                        <span className="about-intro-label">
                            HOW I APPROACH ENGINEERING
                        </span>

                        <h2>What drives my work.</h2>

                        <p>
                            The principles behind how I develop software,
                            manage infrastructure, and approach technical
                            challenges.
                        </p>
                    </motion.div>

                    <motion.div
                        className="principles-grid-reference"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.12 }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: { staggerChildren: 0.18 }
                            }
                        }}
                    >
                        {principles.map((item, index) => (
                            <motion.article
                                key={item.number}
                                className={`principle-card-reference ${
                                    index === 1 ? 'principle-card-dark' : ''
                                }`}
                                variants={fadeUp}
                            >
                                <div className="principle-icon-reference">
                                    {principlesIcons[item.icon]}
                                </div>

                                <span className="principle-number-reference">
                                    {item.number}
                                </span>

                                <span className="principle-category-reference">
                                    {item.category}
                                </span>

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>

                                <span className="principle-card-arrow">↗</span>
                            </motion.article>
                        ))}
                    </motion.div>
                </div>
            </div>

            <style>{`
                .about-reference {
                    --about-bg: #031936;
                    --about-card: #ffffff;
                    --about-cyan: #20b7df;
                    --about-white: #f7f9fc;
                    --about-muted: #c1d0df;

                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    overflow: hidden;
                    padding: 95px 6% 110px;
                    box-sizing: border-box;
                    color: var(--about-white);
                    background: var(--about-bg);
                }

                /* BACKGROUND GLOW */

                .about-reference-glow {
                    position: absolute;
                    z-index: 0;
                    width: 550px;
                    height: 550px;
                    top: 15%;
                    left: 50%;
                    transform: translateX(-50%);
                    border-radius: 50%;
                    background: rgba(16, 91, 163, .12);
                    filter: blur(110px);
                    pointer-events: none;
                }

                /* PARALLAX PIXEL STARS */

                .about-reference-stars {
                    position: absolute;
                    z-index: 0;
                    inset: 0;
                    overflow: hidden;
                    pointer-events: none;
                    opacity: .55;

                    background-image:
                        radial-gradient(1px 1px at 25px 35px, #ffffff 99%, transparent),
                        radial-gradient(1.5px 1.5px at 85px 115px, #35dce9 99%, transparent),
                        radial-gradient(2px 2px at 145px 65px, #8298ff 99%, transparent),
                        radial-gradient(1px 1px at 190px 175px, #ffffff 99%, transparent);

                    background-size:
                        190px 190px,
                        270px 270px,
                        350px 350px,
                        430px 430px;

                    background-repeat: repeat;

                    animation: aboutStarParallax 90s linear infinite;
                }

                @keyframes aboutStarParallax {
                    0% {
                        background-position:
                            0 0,
                            0 0,
                            0 0,
                            0 0;
                    }

                    50% {
                        background-position:
                            100px 150px,
                            -130px 90px,
                            175px -120px,
                            -90px 160px;
                    }

                    100% {
                        background-position:
                            200px 300px,
                            -260px 180px,
                            350px -240px,
                            -180px 320px;
                    }
                }

                .about-reference-inner {
                    position: relative;
                    z-index: 1;
                    width: 100%;
                    max-width: 1200px;
                    margin: 0 auto;
                }

                /* STORY */

                .about-intro {
                    max-width: 800px;
                    margin: 0 auto;
                    text-align: center;
                }

                .about-intro-label {
                    display: block;
                    color: var(--about-cyan);
                    font-size: .85rem;
                    font-weight: 800;
                    letter-spacing: 2px;
                    margin-bottom: 17px;
                }

                .about-intro h2 {
                    color: var(--about-white);
                    font-size: clamp(2.3rem, 5vw, 3.5rem);
                    line-height: 1.15;
                    font-weight: 850;
                    letter-spacing: -1.7px;
                    margin: 0 0 27px;
                }

                .about-intro h2 span {
                    color: var(--about-cyan);
                }

                .about-intro-text {
                    max-width: 740px;
                    margin: 0 auto;
                }

                .about-intro-text p {
                    color: var(--about-muted);
                    font-size: 1rem;
                    line-height: 1.85;
                    margin: 0 0 17px;
                }

                .about-intro-text strong {
                    color: #ffffff;
                    font-weight: 750;
                }

                /* FREELANCE LINKS */

                .about-social-links {
                    display: flex;
                    justify-content: center;
                    flex-wrap: wrap;
                    gap: 20px;
                    margin-top: 32px;
                }

                .about-social-link {
                    min-width: 120px;
                    min-height: 43px;
                    box-sizing: border-box;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 9px;
                    padding: 10px 18px;
                    border: 1px solid;
                    border-radius: 3px;
                    text-decoration: none;
                    font-size: .9rem;
                    font-weight: 800;
                    transition: transform .25s ease,
                                background .25s ease,
                                box-shadow .25s ease;
                }

                .about-social-link:hover {
                    transform: translateY(-4px);
                }

                .upwork-link {
                    color: #27d17f;
                    border-color: #27d17f;
                    background: transparent;
                }

                .upwork-link:hover {
                    background: rgba(39, 209, 127, .12);
                    box-shadow: 0 5px 22px rgba(39, 209, 127, .15);
                }

                .fiverr-link {
                    color: #ffffff;
                    border-color: #1dbf73;
                    background: #1dbf73;
                }

                .fiverr-link:hover {
                    background: #16a967;
                    box-shadow: 0 5px 22px rgba(29, 191, 115, .2);
                }

                .freelance-icon {
                    font-size: 1rem;
                    font-weight: 950;
                    letter-spacing: -1px;
                }

                .external-arrow {
                    font-size: 1rem;
                }

                /* JOURNEY */

                .about-journey-reference {
                    max-width: 950px;
                    margin: 85px auto 0;
                    padding: 36px 0;
                    border-top: 1px solid rgba(255,255,255,.13);
                    border-bottom: 1px solid rgba(255,255,255,.13);
                    text-align: center;
                }

                .about-journey-reference > h3 {
                    color: var(--about-white);
                    font-size: 1.65rem;
                    font-weight: 800;
                    margin: 0 0 15px;
                }

                .journey-quote {
                    max-width: 760px;
                    margin: 0 auto;
                    color: var(--about-muted);
                    font-size: .98rem;
                    line-height: 1.85;
                    font-style: italic;
                }

                .about-stats-reference {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 25px;
                    margin-top: 38px;
                }

                .about-stat-reference {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 7px;
                }

                .about-stat-reference strong {
                    color: var(--about-cyan);
                    font-size: 2.8rem;
                    font-weight: 900;
                    line-height: 1;
                }

                .about-stat-reference span {
                    color: #ffffff;
                    font-size: .98rem;
                    font-weight: 800;
                }

                .about-stat-reference small {
                    color: #9fb2c7;
                    font-size: .82rem;
                }

                /* PRINCIPLES */

                .about-principles-reference {
                    margin-top: 85px;
                }

                .principles-intro-reference {
                    text-align: center;
                    margin-bottom: 50px;
                }

                .principles-intro-reference h2 {
                    color: var(--about-white);
                    font-size: clamp(2rem, 4vw, 2.7rem);
                    font-weight: 850;
                    letter-spacing: -1.2px;
                    margin: 0 0 14px;
                }

                .principles-intro-reference > p {
                    color: var(--about-muted);
                    font-size: .98rem;
                    line-height: 1.7;
                    margin: 0 auto;
                    max-width: 650px;
                }

                .principles-grid-reference {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 30px;
                    align-items: stretch;
                }

                .principle-card-reference {
                    position: relative;
                    min-height: 330px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: flex-start;
                    padding: 42px 27px 38px;
                    box-sizing: border-box;
                    overflow: hidden;
                    border: 1px solid rgba(255,255,255,.12);
                    border-radius: 11px;
                    background: #ffffff;
                    color: #15243b;
                    text-align: center;
                    transition: transform .3s ease,
                                box-shadow .3s ease;
                }

                .principle-card-reference:hover {
                    transform: translateY(-9px);
                    box-shadow: 0 18px 40px rgba(0,0,0,.22);
                }

                .principle-card-dark {
                    background: #001126;
                    border-color: rgba(32,183,223,.25);
                    color: #ffffff;
                }

                .principle-icon-reference {
                    width: 65px;
                    height: 65px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #20a9d1;
                    margin-bottom: 20px;
                }

                .principle-icon-reference svg {
                    width: 62px;
                    height: 62px;
                }

                .principle-number-reference {
                    color: #159fc8;
                    font-size: .76rem;
                    font-weight: 900;
                    letter-spacing: 1px;
                    margin-bottom: 9px;
                }

                .principle-card-dark .principle-number-reference {
                    color: #47c9e7;
                }

                .principle-category-reference {
                    color: #168eb3;
                    font-size: .68rem;
                    font-weight: 850;
                    letter-spacing: 1.3px;
                    margin-bottom: 11px;
                }

                .principle-card-dark .principle-category-reference {
                    color: #48c6e4;
                }

                .principle-card-reference h3 {
                    color: #16253a;
                    font-size: 1.25rem;
                    font-weight: 850;
                    line-height: 1.3;
                    margin: 0 0 14px;
                }

                .principle-card-dark h3 {
                    color: #ffffff;
                }

                .principle-card-reference p {
                    color: #465467;
                    font-size: .91rem;
                    line-height: 1.75;
                    margin: 0;
                }

                .principle-card-dark p {
                    color: #c0cedc;
                }

                .principle-card-arrow {
                    position: absolute;
                    right: 19px;
                    bottom: 15px;
                    color: #159fc8;
                    font-size: 1.2rem;
                    opacity: 0;
                    transform: translate(-5px, 5px);
                    transition: opacity .25s ease,
                                transform .25s ease;
                }

                .principle-card-reference:hover .principle-card-arrow {
                    opacity: 1;
                    transform: translate(0, 0);
                }

                /* TABLET */

                @media (max-width: 900px) {
                    .principles-grid-reference {
                        gap: 18px;
                    }

                    .principle-card-reference {
                        padding: 35px 18px;
                    }

                    .principle-card-reference h3 {
                        font-size: 1.1rem;
                    }
                }

                /* MOBILE */

                @media (max-width: 650px) {
                    .about-reference {
                        padding: 75px 6% 85px;
                    }

                    .about-intro h2 {
                        font-size: 2.35rem;
                    }

                    .about-intro-text p {
                        font-size: .94rem;
                    }

                    .about-journey-reference {
                        margin-top: 65px;
                    }

                    .about-stats-reference {
                        grid-template-columns: 1fr;
                        gap: 27px;
                    }

                    .about-stat-reference strong {
                        font-size: 2.5rem;
                    }

                    .about-principles-reference {
                        margin-top: 70px;
                    }

                    .principles-intro-reference {
                        margin-bottom: 35px;
                    }

                    .principles-grid-reference {
                        grid-template-columns: 1fr;
                        gap: 22px;
                    }

                    .principle-card-reference {
                        min-height: 285px;
                        padding: 35px 25px;
                    }

                    .principle-card-reference h3 {
                        font-size: 1.25rem;
                    }

                    .about-reference-stars {
                        opacity: .3;
                        animation-duration: 120s;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .about-reference-stars {
                        animation: none;
                    }

                    .about-reference *,
                    .about-reference *::before,
                    .about-reference *::after {
                        animation-duration: .01ms !important;
                        transition-duration: .01ms !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default About;
