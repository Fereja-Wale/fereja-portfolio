
import React from 'react';
import { motion } from 'framer-motion';

const principles = [
    {
        number: '01',
        title: 'Web Application Development',
        description:
            'I build responsive web applications using React, JavaScript and modern frontend tools, with a focus on useful features and clear user experiences.'
    },
    {
        number: '02',
        title: 'Firebase & API Integration',
        description:
            'I work with Firebase Authentication, Firestore, Realtime Database, Hosting and Cloud Functions, as well as REST API integration.'
    },
    {
        number: '03',
        title: 'Systems & Infrastructure',
        description:
            'My experience also includes Windows Server, Linux, networking, relational database administration and IT infrastructure support.'
    }
];

const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: 'easeOut' }
    }
};

const About = () => {
    return (
        <section className="about-premium" id="about">
            <div className="about-inner">

                <motion.div
                    className="about-heading"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                >
                    <h2>
                        A little <span>about me.</span>
                    </h2>

                    <p>
                        Software development, systems administration
                        and solving real technical problems.
                    </p>
                </motion.div>

                <div className="about-main">
                    <motion.div
                        className="about-story"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeUp}
                    >
                        <h3>
                            I'm Fereja Wale.
                        </h3>

                        <p>
                            I'm a Software Engineer and IT Specialist with
                            over 7 years of professional experience. My work
                            covers web application development, backend
                            integration, database management and IT systems
                            administration.
                        </p>

                        <p>
                            I have developed applications using React,
                            JavaScript and Redux, integrated REST APIs and
                            Firebase services, and worked with relational
                            databases, Windows Server, Linux and computer
                            networks.
                        </p>

                        <p>
                            I hold a Bachelor's degree in Software Engineering
                            and a Microsoft MCSA: Windows Server 2016
                            certification. I enjoy learning new technologies
                            and applying them to practical engineering
                            challenges.
                        </p>

                        <div className="about-education">
                            <div>
                                <span>01</span>
                                <div>
                                    <strong>BSc in Software Engineering</strong>
                                    <small>Academic qualification</small>
                                </div>
                            </div>

                            <div>
                                <span>02</span>
                                <div>
                                    <strong>Microsoft MCSA</strong>
                                    <small>Windows Server 2016</small>
                                </div>
                            </div>
                        </div>

                        <div className="about-socials">
                            <a
                                href="https://www.upwork.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="about-social upwork"
                            >
                                <span className="social-wordmark">up</span>
                                Upwork
                                <span className="social-arrow">↗</span>
                            </a>

                            <a
                                href="https://www.fiverr.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="about-social fiverr"
                            >
                                <span className="social-wordmark">fi</span>
                                Fiverr
                                <span className="social-arrow">↗</span>
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-highlight"
                        initial={{ opacity: 0, x: 35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="highlight-number">7+</span>
                        <h3>Years of experience</h3>
                        <p>
                            Working across software development,
                            databases, servers and IT infrastructure.
                        </p>

                        <div className="highlight-line" />

                        <div className="highlight-details">
                            <div>
                                <strong>Frontend & Full-Stack</strong>
                                <span>React · JavaScript · APIs</span>
                            </div>

                            <div>
                                <strong>Cloud & Backend</strong>
                                <span>Firebase · Databases</span>
                            </div>

                            <div>
                                <strong>Systems Administration</strong>
                                <span>Windows Server · Linux</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    className="about-principles"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    variants={{
                        visible: {
                            transition: { staggerChildren: 0.15 }
                        }
                    }}
                >
                    {principles.map((item) => (
                        <motion.div
                            className="principle-item"
                            key={item.number}
                            variants={fadeUp}
                        >
                            <span className="principle-number">
                                {item.number}
                            </span>

                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            <style>{`
                .about-premium {
                    position: relative;
                    width: 100%;
                    overflow: hidden;
                    padding: 110px 7%;
                    color: #202b3c;
                    background:
                        radial-gradient(
                            circle at 5% 15%,
                            rgba(242, 154, 98, 0.13),
                            transparent 30%
                        ),
                        radial-gradient(
                            circle at 95% 75%,
                            rgba(22, 143, 145, 0.10),
                            transparent 32%
                        ),
                        linear-gradient(
                            120deg,
                            #fff9f0,
                            #fff1e6 52%,
                            #f3f8f3
                        );
                }

                .about-inner {
                    max-width: 1240px;
                    margin: 0 auto;
                }

                .about-heading {
                    max-width: 760px;
                    margin-bottom: 65px;
                }

                .about-heading h2 {
                    margin: 0 0 18px;
                    font-size: clamp(2.6rem, 5vw, 4.6rem);
                    line-height: 1.08;
                    font-weight: 850;
                    letter-spacing: -2.5px;
                    color: #202b3c;
                }

                .about-heading h2 span {
                    color: #ed765d;
                }

                .about-heading p {
                    max-width: 600px;
                    color: #657184;
                    font-size: 1.1rem;
                    line-height: 1.8;
                }

                .about-main {
                    display: grid;
                    grid-template-columns: 1.35fr 0.75fr;
                    gap: 85px;
                    align-items: center;
                }

                .about-story h3 {
                    font-size: 2rem;
                    font-weight: 800;
                    margin: 0 0 24px;
                    color: #202b3c;
                }

                .about-story > p {
                    font-size: 1rem;
                    line-height: 1.95;
                    color: #586679;
                    margin-bottom: 19px;
                }

                .about-education {
                    display: grid;
                    gap: 20px;
                    margin-top: 35px;
                }

                .about-education > div {
                    display: flex;
                    align-items: center;
                    gap: 17px;
                }

                .about-education > div > span {
                    color: #ed765d;
                    font-weight: 800;
                    font-size: 1rem;
                }

                .about-education strong,
                .about-education small {
                    display: block;
                }

                .about-education strong {
                    color: #263448;
                    font-size: 0.98rem;
                }

                .about-education small {
                    color: #7b8796;
                    margin-top: 5px;
                    font-size: 0.84rem;
                }

                .about-socials {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 14px;
                    margin-top: 35px;
                }

                .about-social {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 12px 19px;
                    border-radius: 9px;
                    text-decoration: none;
                    font-size: 0.95rem;
                    font-weight: 750;
                    transition: transform 0.25s ease,
                                box-shadow 0.25s ease;
                }

                .about-social:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 12px 25px rgba(32, 43, 60, 0.12);
                }

                .about-social.upwork {
                    background: #e8f7ef;
                    color: #10865b;
                }

                .about-social.fiverr {
                    background: #e9f8f0;
                    color: #168a55;
                }

                .social-wordmark {
                    font-size: 1.1rem;
                    font-weight: 900;
                    letter-spacing: -1px;
                }

                .social-arrow {
                    font-size: 1rem;
                }

                .about-highlight {
                    padding: 20px 0 20px 35px;
                    border-left: 2px solid rgba(237, 118, 93, 0.45);
                }

                .highlight-number {
                    display: block;
                    font-size: clamp(5rem, 9vw, 8rem);
                    line-height: 0.95;
                    font-weight: 900;
                    letter-spacing: -7px;
                    color: #ed765d;
                }

                .about-highlight h3 {
                    font-size: 1.45rem;
                    margin: 16px 0 10px;
                    color: #263448;
                    font-weight: 800;
                }

                .about-highlight > p {
                    color: #657184;
                    font-size: 0.98rem;
                    line-height: 1.8;
                }

                .highlight-line {
                    height: 1px;
                    width: 100%;
                    background: rgba(32, 43, 60, 0.14);
                    margin: 30px 0;
                }

                .highlight-details {
                    display: grid;
                    gap: 23px;
                }

                .highlight-details strong,
                .highlight-details span {
                    display: block;
                }

                .highlight-details strong {
                    font-size: 0.96rem;
                    color: #263448;
                    margin-bottom: 6px;
                }

                .highlight-details span {
                    font-size: 0.85rem;
                    color: #7b8796;
                }

                .about-principles {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 45px;
                    margin-top: 115px;
                    padding-top: 45px;
                    border-top: 1px solid rgba(32, 43, 60, 0.13);
                }

                .principle-number {
                    display: inline-block;
                    color: #168f91;
                    font-weight: 850;
                    font-size: 1rem;
                    margin-bottom: 18px;
                }

                .principle-item h3 {
                    font-size: 1.2rem;
                    font-weight: 800;
                    line-height: 1.4;
                    margin: 0 0 13px;
                    color: #263448;
                }

                .principle-item p {
                    font-size: 0.94rem;
                    line-height: 1.85;
                    color: #657184;
                    margin: 0;
                }

                @media (max-width: 900px) {
                    .about-main {
                        grid-template-columns: 1fr;
                        gap: 55px;
                    }

                    .about-highlight {
                        max-width: 550px;
                    }

                    .about-principles {
                        gap: 30px;
                    }
                }

                @media (max-width: 600px) {
                    .about-premium {
                        padding: 75px 6%;
                    }

                    .about-heading {
                        margin-bottom: 45px;
                    }

                    .about-heading h2 {
                        letter-spacing: -1.5px;
                    }

                    .about-story h3 {
                        font-size: 1.7rem;
                    }

                    .about-principles {
                        grid-template-columns: 1fr;
                        gap: 35px;
                        margin-top: 75px;
                    }

                    .about-highlight {
                        padding-left: 22px;
                    }

                    .highlight-number {
                        font-size: 6rem;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .about-premium *,
                    .about-premium *::before,
                    .about-premium *::after {
                        animation-duration: 0.01ms !important;
                        transition-duration: 0.01ms !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default About;
