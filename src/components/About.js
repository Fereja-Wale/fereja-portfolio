
import React from 'react';

import { Icon } from 'react-icons-kit';
import { ic_speed } from 'react-icons-kit/md/ic_speed';
import { ic_devices_other } from 'react-icons-kit/md/ic_devices_other';
import { ic_emoji_objects_outline } from 'react-icons-kit/md/ic_emoji_objects_outline';

import { motion } from 'framer-motion';

const principles = [
    {
        title: 'Performance & Reliability',
        description:
            'Developing efficient applications and maintaining reliable, high-performing systems.',
        icon: ic_speed,
    },
    {
        title: 'Systems & Infrastructure',
        description:
            'Managing server environments, databases, networks, and IT infrastructure.',
        icon: ic_devices_other,
    },
    {
        title: 'Automation & Integration',
        description:
            'Connecting services, automating workflows, and simplifying software delivery.',
        icon: ic_emoji_objects_outline,
    },
];

export const About = () => {
    return (
        <section className="section-box about-section">

            <style>{`
                .about-section {
                    width: 100%;
                    box-sizing: border-box;
                    padding: 60px 5% 65px;
                    text-align: center;
                    overflow: hidden;
                }

                .about-section .section-heading {
                    margin-bottom: 0;
                }

                .about-section .tagline {
                    max-width: 950px;
                    margin: 12px auto 0;
                    line-height: 1.3;
                }

                /* About description */

                .about-description {
                    width: 100%;
                    max-width: 850px;
                    margin: 22px auto 0;
                }

                .about-description p {
                    color: #cbd5e1;
                    font-size: 16px;
                    font-weight: 400;
                    line-height: 1.7;
                    letter-spacing: 0.1px;
                    margin: 0 0 14px;
                }

                /* Profile buttons */

                .about-section .contact-btns-group {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 20px;
                    flex-wrap: wrap;
                    margin: 28px auto 0;
                }

                .about-section .contact-btns-group a {
                    min-width: 145px;
                    padding: 13px 24px;
                    box-sizing: border-box;
                    text-align: center;
                    text-decoration: none;
                    border-radius: 3px;
                    font-weight: 600;
                }

                /* Engineering principles */

                .about-section .core-programming-section {
                    width: 100%;
                    max-width: 1100px;
                    margin: 65px auto 0;
                }

                .about-section .core-programming-heading {
                    color: #f1f5f9;
                    font-size: 27px;
                    font-weight: 600;
                    line-height: 1.4;
                    margin: 0 0 32px;
                }

                .about-section .principles-cards-box {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 24px;
                    width: 100%;
                }

                .about-section .principles-cards-box .card {
                    min-width: 0;
                    box-sizing: border-box;
                    padding: 32px 24px;
                    border: 1px solid rgba(29, 174, 222, 0.22);
                    border-radius: 12px;
                    background: linear-gradient(
                        145deg,
                        rgba(15, 38, 65, 0.9),
                        rgba(5, 22, 45, 0.98)
                    );
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
                    transition: border-color 0.3s ease,
                                box-shadow 0.3s ease;
                }

                .about-section .principles-cards-box .card:hover {
                    border-color: rgba(29, 174, 222, 0.7);
                    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.22);
                }

                .about-section .card-icon {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    margin-bottom: 20px;
                    color: #1daede;
                }

                .about-section .card-heading {
                    color: #f1f5f9;
                    font-size: 18px;
                    font-weight: 600;
                    line-height: 1.4;
                    margin: 0 0 12px;
                }

                .about-section .card-text {
                    color: #aebed0;
                    font-size: 14px;
                    line-height: 1.8;
                    margin: 0;
                }

                /* Tablet */

                @media (max-width: 900px) {
                    .about-section .principles-cards-box {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                }

                /* Mobile */

                @media (max-width: 600px) {
                    .about-section {
                        padding: 45px 5% 50px;
                    }

                    .about-section .tagline {
                        font-size: 27px;
                    }

                    .about-description {
                        margin-top: 20px;
                    }

                    .about-description p {
                        font-size: 15px;
                        line-height: 1.75;
                        margin-bottom: 14px;
                    }

                    .about-section .contact-btns-group {
                        gap: 14px;
                        margin-top: 24px;
                    }

                    .about-section .contact-btns-group a {
                        min-width: 125px;
                    }

                    .about-section .core-programming-section {
                        margin-top: 50px;
                    }

                    .about-section .core-programming-heading {
                        font-size: 23px;
                        margin-bottom: 25px;
                    }

                    .about-section .principles-cards-box {
                        grid-template-columns: 1fr;
                        gap: 18px;
                    }

                    .about-section .principles-cards-box .card {
                        padding: 28px 22px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .about-section .principles-cards-box .card {
                        transition: none;
                    }
                }
            `}</style>

            {/* About heading */}

            <h3 className="section-heading">
                About Me
            </h3>

            <h2 className="tagline">
                Software, Systems &amp;
                <span className="color"> Infrastructure</span>
            </h2>

            {/* Professional introduction */}

            <div className="about-description">

                <p>
                    With 7 years of professional experience across software
                    development, systems administration, and database
                    management, I build dependable applications, manage IT
                    infrastructure, and solve complex technical challenges.
                </p>

                <p>
                    I hold a BSc in Software Engineering and a Microsoft
                    MCSA: Windows Server certification, combining software
                    engineering knowledge with practical infrastructure
                    expertise.
                </p>

            </div>

            {/* Professional profiles */}

            <div className="contact-btns-group">

                <motion.a
                    className="upwork-btn"
                    href="https://www.upwork.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                >
                    Upwork
                </motion.a>

                <motion.a
                    className="fiverr-btn"
                    href="https://www.fiverr.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                >
                    Fiverr
                </motion.a>

            </div>

            {/* Core engineering principles */}

            <div className="core-programming-section">

                <h2 className="core-programming-heading">
                    Core Engineering Principles
                </h2>

                <div className="principles-cards-box">

                    {principles.map((item, index) => (
                        <motion.div
                            className="card"
                            key={item.title}
                            initial={{
                                opacity: 0,
                                y: 25,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{
                                once: true,
                                amount: 0.2,
                            }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.12,
                            }}
                            whileHover={{
                                y: -6,
                            }}
                        >
                            <span className="card-icon">
                                <Icon
                                    icon={item.icon}
                                    size={68}
                                />
                            </span>

                            <h5 className="card-heading">
                                {item.title}
                            </h5>

                            <p className="card-text">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}

                </div>

            </div>

        </section>
    );
};
