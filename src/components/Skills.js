import React from 'react';
import { motion } from 'framer-motion';
import './css/Skills.css';

const skillsList = [
    'React',
    'TypeScript',
    'Next.js',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
    'Node.js',
    'Python',
    'Java',
    'REST APIs',
    'Firebase',
    'PostgreSQL',
    'MySQL',
    'SQL Server',
    'Database Administration',
    'Windows Server',
    'Linux',
    'Networking',
    'Server Administration',
    'Docker',
    'CI/CD',
    'Git',
    'GitHub',
    'Application Deployment',
    'API Integration',
    'AI Integration',
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.06,
            delayChildren: 0.1,
        },
    },
};

const diamondVariants = {
    hidden: {
        opacity: 0,
        scale: 0.75,
        y: 25,
    },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            duration: 0.55,
            ease: 'easeOut',
        },
    },
};

export const Skills = () => {
    return (
        <section className="section-box skills-section">
            <h3 className="section-heading">My Skills</h3>

            <h2 className="tagline">
                Technologies I Work
                <span className="color"> With</span>
            </h2>

            <p className="skills-description">
                A practical combination of software development, infrastructure,
                database management, and deployment technologies.
            </p>

            <motion.div
                className="circular-progress-box"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
            >
                {skillsList.map((skill, index) => (
                    <motion.div
                        className="diamond"
                        key={skill}
                        variants={diamondVariants}
                        whileHover={{
                            scale: 1.07,
                            y: -7,
                            transition: {
                                duration: 0.2,
                                ease: 'easeOut',
                            },
                        }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <div className="diamond-inner">
                            <span className="diamond-number">
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            <p className="diamond-text">{skill}</p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};
