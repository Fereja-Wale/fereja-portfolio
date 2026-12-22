
import React from 'react';

// React icons kit
import { Icon } from 'react-icons-kit';
import { ic_speed } from 'react-icons-kit/md/ic_speed';
import { ic_devices_other } from 'react-icons-kit/md/ic_devices_other';
import { ic_emoji_objects_outline } from 'react-icons-kit/md/ic_emoji_objects_outline';

// Framer Motion
import { motion } from 'framer-motion';

const principles = [
    {
        title: 'Performance & Reliability',
        description:
            'Creating dependable solutions by improving application performance, database efficiency, and system stability.',
        icon: ic_speed,
        className: 'card',
    },
    {
        title: 'Systems & Infrastructure',
        description:
            'Building and maintaining reliable server environments, networks, and infrastructure across different platforms.',
        icon: ic_devices_other,
        className: 'card black',
    },
    {
        title: 'Automation & Integration',
        description:
            'Simplifying technical workflows through automation, API integrations, and efficient software delivery.',
        icon: ic_emoji_objects_outline,
        className: 'card',
    },
];

export const About = () => {
    return (
        <section className="section-box">

            <h3 className="section-heading">About Me</h3>

            <h2 className="tagline">
                Engineering Beyond the
                <span className="color"> Code</span>
            </h2>

            <p className="info">
                I’m a Software Engineer and IT Specialist with 6+ years
                of experience across software development, systems
                administration, and database management.

                <br /><br />

                My approach goes beyond writing code. I focus on building
                reliable systems, improving performance, automating
                processes, and developing practical solutions to real-world
                technical challenges.

                <br /><br />

                With a BSc in Software Engineering and Microsoft MCSA:
                Windows Server certification, I bring together software
                development and infrastructure knowledge to deliver
                dependable technical solutions.
            </p>

            <div className="contact-btns-group">

                <motion.a
                    className="upwork-btn"
                    href="https://www.upwork.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    aria-label="Visit my Upwork profile"
                >
                    Upwork
                </motion.a>

                <motion.a
                    className="fiverr-btn"
                    href="https://www.fiverr.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    aria-label="Visit my Fiverr profile"
                >
                    Fiverr
                </motion.a>

            </div>

            <div className="core-programming-section">

                <h2 className="core-programming-heading">
                    Core Engineering Principles
                </h2>

                <div className="principles-cards-box">

                    {principles.map((principle, index) => (
                        <motion.div
                            className={principle.className}
                            key={principle.title}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.12,
                            }}
                            whileHover={{
                                y: -7,
                                transition: { duration: 0.2 },
                            }}
                        >
                            <span className="card-icon">
                                <Icon
                                    icon={principle.icon}
                                    size={68}
                                />
                            </span>

                            <h5 className="card-heading">
                                {principle.title}
                            </h5>

                            <p className="card-text">
                                {principle.description}
                            </p>
                        </motion.div>
                    ))}

                </div>

            </div>

        </section>
    );
};
