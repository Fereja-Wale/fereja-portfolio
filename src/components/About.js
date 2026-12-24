
import React from 'react';
import { motion } from 'framer-motion';

const principles = [
    {
        number: '01',
        category: 'PRODUCT DEVELOPMENT',
        title: 'Business-Focused Software',
        description:
            'Turning business requirements into useful web applications, clear user journeys, connected data, and workflows that make everyday work easier.'
    },
    {
        number: '02',
        category: 'CLOUD ENGINEERING',
        title: 'Cloud & Backend Solutions',
        description:
            'Building connected application experiences with Firebase Authentication, Firestore, Realtime Database, Hosting, Cloud Functions, APIs, and backend services.'
    },
    {
        number: '03',
        category: 'SYSTEMS & DELIVERY',
        title: 'Reliable Systems & Delivery',
        description:
            'Bringing software, databases, servers, networking, and deployment practices together to support maintainable applications and dependable IT environments.'
    }
];

const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.75,
            ease: 'easeOut'
        }
    }
};

export const About = () => {
    return (
        <section className="about-premium" id="about">
            <div className="about-background-glow about-glow-one" />
            <div className="about-background-glow about-glow-two" />

            <div className="about-inner">

                {/* MY STORY */}
                <motion.div
                    className="about-story-section"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    variants={fadeUp}
                >
                    <div className="about-section-heading">
                        <span className="about-section-line" />
                        <span>MY STORY</span>
                    </div>

                    <h2 className="about-main-title">
                        Software, Systems
                        <br />
                        <span>& Infrastructure.</span>
                    </h2>

                    <div className="about-story-content">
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
                            delivery. I hold a{' '}
                            <strong>BSc in Software Engineering</strong> and a{' '}
                            <strong>Microsoft MCSA: Windows Server</strong>{' '}
                            certification.
                        </p>
                    </div>
                </motion.div>

                {/* PROFESSIONAL JOURNEY */}
                <motion.div
                    className="about-journey"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                >
                    <div className="journey-main">
                        <div className="journey-heading">
                            <span className="about-section-line" />
                            <span>PROFESSIONAL JOURNEY</span>
                        </div>

                        <div className="journey-experience">
                            <span className="journey-number">7+</span>
                            <div>
                                <h3>Years of Experience</h3>
                                <p>Professional IT & Software</p>
                            </div>
                        </div>

                        <blockquote>
                            “I connect application development, cloud services,
                            databases, and IT infrastructure to deliver
                            solutions that solve practical business and
                            technical problems.”
                        </blockquote>

                        <div className="about-social-links">
                            <a
                                href="https://www.upwork.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="about-social-link upwork-link"
                                aria-label="Visit Upwork"
                            >
                                <span className="social-brand-icon">up</span>
                                Upwork
                                <span className="social-link-arrow">↗</span>
                            </a>

                            <a
                                href="https://www.fiverr.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="about-social-link fiverr-link"
                                aria-label="Visit Fiverr"
                            >
                                <span className="social-brand-icon">fi</span>
                                Fiverr
                                <span className="social-link-arrow">↗</span>
                            </a>
                        </div>
                    </div>

                    <div className="journey-stats">
                        <div className="journey-stat">
                            <span className="stat-value">7+</span>
                            <div>
                                <h4>Years of Experience</h4>
                                <p>Professional IT & Software</p>
                            </div>
                        </div>

                        <div className="journey-stat">
                            <span className="stat-value">BSc</span>
                            <div>
                                <h4>Software Engineering</h4>
                                <p>Bachelor's Degree</p>
                            </div>
                        </div>

                        <div className="journey-stat">
                            <span className="stat-value stat-it">IT</span>
                            <div>
                                <h4>Microsoft MCSA</h4>
                                <p>Windows Server Certification</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* ENGINEERING PRINCIPLES */}
                <div className="about-principles-section">
                    <motion.div
                        className="principles-heading"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeUp}
                    >
                        <div className="about-section-heading">
                            <span className="about-section-line" />
                            <span>HOW I APPROACH ENGINEERING</span>
                        </div>

                        <h2>
                            What drives <span>my work.</span>
                        </h2>

                        <p>
                            The principles behind how I develop software,
                            manage infrastructure, and approach technical
                            challenges.
                        </p>
                    </motion.div>

                    <motion.div
                        className="about-principles"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.12 }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.18
                                }
                            }
                        }}
                    >
                        {principles.map((item) => (
                            <motion.article
                                className="principle-item"
                                key={item.number}
                                variants={fadeUp}
                            >
                                <div className="principle-top">
                                    <span className="principle-number">
                                        {item.number}
                                    </span>
                                    <span className="principle-arrow">↗</span>
                                </div>

                                <span className="principle-category">
                                    {item.category}
                                </span>

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>
                            </motion.article>
                        ))}
                    </motion.div>
                </div>

            </div>

            <style>{`
                .about-premium {
                    --about-ink: #f5f4ef;
                    --about-secondary: #c1c9ce;
                    --about-muted: #98a5ad;
                    --about-orange: #f0a36e;
                    --about-teal: #70cdbb;
                    --about-green: #42d69a;

                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    overflow: hidden;
                    padding: 115px 7% 120px;
                    color: var(--about-ink);

                    background:
                        radial-gradient(
                            circle at 12% 20%,
                            rgba(31, 113, 145, 0.13),
                            transparent 35%
                        ),
                        radial-gradient(
                            circle at 90% 65%,
                            rgba(237, 139, 92, 0.10),
                            transparent 35%
                        ),
                        linear-gradient(
                            115deg,
                            #101b24 0%,
                            #17232b 48%,
                            #302e2d 100%
                        );
                }

                .about-inner {
                    position: relative;
                    z-index: 2;
                    max-width: 1250px;
                    margin: 0 auto;
                }

                .about-background-glow {
                    position: absolute;
                    pointer-events: none;
                    border-radius: 50%;
                    filter: blur(100px);
                    opacity: .16;
                    z-index: 0;
                }

                .about-glow-one {
                    width: 330px;
                    height: 330px;
                    background: #168fbb;
                    top: 12%;
                    left: -180px;
                }

                .about-glow-two {
                    width: 380px;
                    height: 380px;
                    background: #ed765d;
                    right: -220px;
                    bottom: 5%;
                }

                /* SECTION LABELS */

                .about-section-heading,
                .journey-heading {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    margin-bottom: 27px;
                    color: #c0cbd0;
                    font-size: .77rem;
                    font-weight: 800;
                    letter-spacing: 2.5px;
                }

                .about-section-line {
                    display: inline-block;
                    width: 42px;
                    height: 3px;
                    flex-shrink: 0;
                    border-radius: 5px;
                    background: linear-gradient(
                        90deg,
                        var(--about-orange),
                        var(--about-teal)
                    );
                }

                /* STORY */

                .about-story-section {
                    max-width: 1030px;
                }

                .about-main-title {
                    margin: 0 0 32px;
                    color: var(--about-ink);
                    font-size: clamp(2.7rem, 6vw, 5.3rem);
                    font-weight: 900;
                    letter-spacing: -3.5px;
                    line-height: 1.04;
                }

                .about-main-title span {
                    background: linear-gradient(
                        100deg,
                        #f0a36e,
                        #f3c58e,
                        #70cdbb
                    );
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent;
                }

                .about-story-content {
                    max-width: 930px;
                }

                .about-story-content p {
                    color: var(--about-secondary);
                    font-size: 1.04rem;
                    line-height: 1.95;
                    margin: 0 0 19px;
                }

                .about-story-content strong {
                    color: #fff8ed;
                    font-weight: 750;
                }

                /* PROFESSIONAL JOURNEY */

                .about-journey {
                    display: grid;
                    grid-template-columns: 1.2fr .8fr;
                    gap: 85px;
                    align-items: center;
                    margin-top: 100px;
                    padding: 55px 0;
                    border-top: 1px solid rgba(255,255,255,.13);
                    border-bottom: 1px solid rgba(255,255,255,.13);
                }

                .journey-heading {
                    margin-bottom: 28px;
                }

                .journey-experience {
                    display: flex;
                    align-items: center;
                    gap: 25px;
                }

                .journey-number {
                    font-size: clamp(5rem, 9vw, 7.5rem);
                    line-height: .9;
                    font-weight: 900;
                    letter-spacing: -7px;
                    background: linear-gradient(
                        110deg,
                        #f0a36e,
                        #f3c58e,
                        #70cdbb
                    );
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent;
                }

                .journey-experience h3 {
                    color: var(--about-ink);
                    font-size: 1.35rem;
                    font-weight: 850;
                    margin: 0 0 8px;
                }

                .journey-experience p {
                    color: var(--about-muted);
                    font-size: .95rem;
                    margin: 0;
                }

                .journey-main blockquote {
                    max-width: 650px;
                    margin: 35px 0 0;
                    padding: 0 0 0 22px;
                    border-left: 3px solid var(--about-teal);
                    color: #d0d7d8;
                    font-size: 1.02rem;
                    font-weight: 500;
                    font-style: italic;
                    line-height: 1.9;
                }

                /* FREELANCE LINKS */

                .about-social-links {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 14px;
                    margin-top: 32px;
                }

                .about-social-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 11px;
                    padding: 12px 19px;
                    border: 1px solid rgba(255,255,255,.13);
                    border-radius: 9px;
                    text-decoration: none;
                    font-size: .95rem;
                    font-weight: 800;
                    transition: transform .3s ease,
                                background .3s ease,
                                border-color .3s ease;
                }

                .about-social-link:hover {
                    transform: translateY(-4px);
                }

                .upwork-link {
                    color: #42d69a;
                    background: rgba(20,168,112,.12);
                }

                .upwork-link:hover {
                    background: rgba(20,168,112,.22);
                    border-color: rgba(66,214,154,.5);
                }

                .fiverr-link {
                    color: #42d69a;
                    background: rgba(20,168,112,.12);
                }

                .fiverr-link:hover {
                    background: rgba(20,168,112,.22);
                    border-color: rgba(66,214,154,.5);
                }

                .social-brand-icon {
                    font-size: 1.15rem;
                    font-weight: 950;
                    letter-spacing: -1px;
                }

                .social-link-arrow {
                    font-size: 1.05rem;
                    transition: transform .25s ease;
                }

                .about-social-link:hover .social-link-arrow {
                    transform: translate(3px, -3px);
                }

                /* STATS */

                .journey-stats {
                    display: grid;
                    gap: 30px;
                }

                .journey-stat {
                    display: flex;
                    align-items: center;
                    gap: 22px;
                }

                .stat-value {
                    width: 78px;
                    flex-shrink: 0;
                    color: var(--about-orange);
                    font-size: 2.65rem;
                    font-weight: 900;
                    letter-spacing: -2px;
                }

                .stat-it {
                    color: var(--about-teal);
                }

                .journey-stat h4 {
                    color: var(--about-ink);
                    font-size: 1rem;
                    font-weight: 800;
                    margin: 0 0 6px;
                }

                .journey-stat p {
                    color: var(--about-muted);
                    font-size: .85rem;
                    margin: 0;
                }

                /* PRINCIPLES */

                .about-principles-section {
                    margin-top: 105px;
                }

                .principles-heading {
                    max-width: 730px;
                    margin-bottom: 55px;
                }

                .principles-heading h2 {
                    margin: 0 0 17px;
                    color: var(--about-ink);
                    font-size: clamp(2.4rem, 5vw, 4rem);
                    font-weight: 900;
                    line-height: 1.1;
                    letter-spacing: -2px;
                }

                .principles-heading h2 span {
                    color: var(--about-orange);
                }

                .principles-heading > p {
                    color: var(--about-secondary);
                    font-size: 1.02rem;
                    line-height: 1.8;
                    margin: 0;
                }

                .about-principles {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 45px;
                }

                .principle-item {
                    position: relative;
                    padding-top: 22px;
                    border-top: 1px solid rgba(255,255,255,.2);
                    transition: border-color .3s ease,
                                transform .3s ease;
                }

                .principle-item:hover {
                    border-color: var(--about-teal);
                    transform: translateY(-7px);
                }

                .principle-top {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 26px;
                }

                .principle-number {
                    color: var(--about-teal);
                    font-size: 1.35rem;
                    font-weight: 900;
                }

                .principle-arrow {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 38px;
                    height: 38px;
                    border: 1px solid rgba(255,255,255,.2);
                    border-radius: 50%;
                    color: var(--about-orange);
                    font-size: 1.15rem;
                    transition: background .3s ease,
                                transform .3s ease;
                }

                .principle-item:hover .principle-arrow {
                    background: rgba(112,205,187,.13);
                    transform: rotate(45deg);
                }

                .principle-category {
                    display: block;
                    margin-bottom: 13px;
                    color: var(--about-teal);
                    font-size: .7rem;
                    font-weight: 850;
                    letter-spacing: 1.8px;
                }

                .principle-item h3 {
                    color: var(--about-ink);
                    font-size: 1.35rem;
                    line-height: 1.35;
                    font-weight: 850;
                    margin: 0 0 15px;
                }

                .principle-item p {
                    color: var(--about-secondary);
                    font-size: .94rem;
                    line-height: 1.9;
                    margin: 0;
                }

                /* RESPONSIVE */

                @media (max-width: 950px) {
                    .about-journey {
                        grid-template-columns: 1fr;
                        gap: 55px;
                    }

                    .journey-stats {
                        grid-template-columns: repeat(3, 1fr);
                        gap: 20px;
                    }

                    .journey-stat {
                        align-items: flex-start;
                        flex-direction: column;
                        gap: 10px;
                    }

                    .about-principles {
                        gap: 28px;
                    }
                }

                @media (max-width: 650px) {
                    .about-premium {
                        padding: 80px 6% 90px;
                    }

                    .about-main-title {
                        font-size: clamp(2.6rem, 11vw, 4rem);
                        letter-spacing: -2px;
                    }

                    .about-story-content p {
                        font-size: .96rem;
                    }

                    .about-journey {
                        margin-top: 70px;
                        padding: 40px 0;
                    }

                    .journey-number {
                        font-size: 5.5rem;
                    }

                    .journey-experience {
                        gap: 18px;
                    }

                    .journey-experience h3 {
                        font-size: 1.1rem;
                    }

                    .journey-stats {
                        grid-template-columns: 1fr;
                        gap: 25px;
                    }

                    .journey-stat {
                        align-items: center;
                        flex-direction: row;
                        gap: 20px;
                    }

                    .stat-value {
                        font-size: 2.3rem;
                    }

                    .about-principles-section {
                        margin-top: 75px;
                    }

                    .about-principles {
                        grid-template-columns: 1fr;
                        gap: 35px;
                    }

                    .principles-heading h2 {
                        font-size: 2.5rem;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .about-premium *,
                    .about-premium *::before,
                    .about-premium *::after {
                        animation-duration: .01ms !important;
                        transition-duration: .01ms !important;
                    }
                }
            `}</style>
        </section>
    );
};
