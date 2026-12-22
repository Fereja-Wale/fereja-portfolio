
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
            staggerChildren: 0.07,
            delayChildren: 0.15,
        },
    },
};

const diamondVariants = {
    hidden: {
        opacity: 0,
        scale: 0.3,
        rotate: -45,
        y: 40,
    },
    visible: (index) => ({
        opacity: 1,
        scale: 1,
        rotate: 0,
        y: [0, -5, 0],
        transition: {
            opacity: { duration: 0.5 },
            scale: { duration: 0.6, type: 'spring', stiffness: 120 },
            rotate: { duration: 0.6 },
            y: {
                duration: 3 + (index % 4) * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: index * 0.04,
            },
        },
    }),
};

export const Skills = () => {
    return (
        <div className="section-box">

            <h3 className="section-heading">My Skills</h3>

            <h2 className="tagline">
                Technologies I Work
                <span className="color"> With</span>
            </h2>

            <motion.div
                className="circular-progress-box"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
            >
                {skillsList.map((skill, index) => (
                    <motion.div
                        className="diamond"
                        key={skill}
                        custom={index}
                        variants={diamondVariants}
                        whileHover={{
                            scale: 1.15,
                            y: -10,
                            zIndex: 10,
                            transition: {
                                duration: 0.25,
                                ease: 'easeOut',
                            },
                        }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <p className="diamond-text">
                            {skill}
                        </p>
                    </motion.div>
                ))}
            </motion.div>

        </div>
    );
};
