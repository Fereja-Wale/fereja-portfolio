
import React from 'react';

// React icons kit
import { Icon } from 'react-icons-kit';
import { ic_speed } from 'react-icons-kit/md/ic_speed';
import { ic_devices_other } from 'react-icons-kit/md/ic_devices_other';
import { ic_emoji_objects_outline } from 'react-icons-kit/md/ic_emoji_objects_outline';

// Framer Motion
import { motion } from 'framer-motion';

// Engineering principles
const principles = [
    {
        title: 'Performance & Reliability',
        description:
            'Developing efficient applications and maintaining reliable, high-performing systems.',
        icon: ic_speed,
        className: 'card',
    },
    {
        title: 'Systems & Infrastructure',
        description:
            'Managing server environments, databases, networks, and IT infrastructure.',
        icon: ic_devices_other,
        className: 'card black',
    },
    {
        title: 'Automation & Integration',
        description:
            'Connecting services, automating workflows, and simplifying software delivery.',
        icon: ic_emoji_objects_outline,
        className: 'card',
    },
];

export const About = () => {
    return (
        <section className="section-box about-section">

            {/* Section heading */}
            <h3 className="section-heading">
                About Me
            </h3>

            <h2 className="tagline">
                Software, Systems &amp;
                <span className="color"> Infrastructure</span>
            </h2>

            {/* About description */}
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
                            className={item.className}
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
                                transition: {
                                    duration: 0.2,
                                },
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
