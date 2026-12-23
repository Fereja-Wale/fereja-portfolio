
import React from 'react';
import { motion } from 'framer-motion';
import './css/Skills.css';

import { Icon } from 'react-icons-kit';
import { ic_code } from 'react-icons-kit/md/ic_code';
import { ic_storage } from 'react-icons-kit/md/ic_storage';
import { ic_dns } from 'react-icons-kit/md/ic_dns';
import { ic_settings } from 'react-icons-kit/md/ic_settings';

const skillCategories = [
    {
        title: 'Front-End Development',
        description: 'Building responsive, modern user interfaces.',
        icon: ic_code,
        skills: [
            'React',
            'TypeScript',
            'Next.js',
            'JavaScript',
            'HTML5',
            'CSS3',
            'Tailwind CSS',
        ],
    },
    {
        title: 'Backend & Databases',
        description: 'Developing APIs and managing data systems.',
        icon: ic_storage,
        skills: [
            'Node.js',
            'Python',
            'Java',
            'REST APIs',
            'Firebase',
            'PostgreSQL',
            'MySQL',
            'SQL Server',
            'Database Administration',
            'API Integration',
        ],
    },
    {
        title: 'Systems & Infrastructure',
        description: 'Managing reliable systems and IT infrastructure.',
        icon: ic_dns,
        skills: [
            'Windows Server',
            'Linux',
            'Networking',
            'Server Administration',
        ],
    },
    {
        title: 'DevOps & Engineering Tools',
        description: 'Supporting delivery, automation and deployment.',
        icon: ic_settings,
        skills: [
            'Docker',
            'CI/CD',
            'Git',
            'GitHub',
            'Application Deployment',
            'AI Integration',
        ],
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 25,
    },
    visible: {
        opacity: 1,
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

            <div className="skills-header">
                <span className="skills-eyebrow">
                    TECHNICAL EXPERTISE
                </span>

                <h3 className="section-heading">
                    My Skills
                </h3>

                <h2 className="tagline">
                    Technologies I Work
                    <span className="color"> With</span>
                </h2>

                <p className="skills-description">
                    A practical combination of software development,
                    systems administration, database management,
                    infrastructure and deployment technologies.
                </p>
            </div>

            <motion.div
                className="skills-category-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                {skillCategories.map((category, index) => (
                    <motion.article
                        className="skills-category-card"
                        key={category.title}
                        variants={cardVariants}
                        whileHover={{
                            y: -6,
                            transition: { duration: 0.25 },
                        }}
                    >
                        <div className="skills-card-heading">
                            <div className="skills-category-icon">
                                <Icon icon={category.icon} size={27} />
                            </div>

                            <span className="skills-category-number">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                        </div>

                        <h3>{category.title}</h3>

                        <p className="skills-category-description">
                            {category.description}
                        </p>

                        <div className="skills-tags">
                            {category.skills.map((skill) => (
                                <span className="skill-tag" key={skill}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.article>
                ))}
            </motion.div>

        </section>
    );
};
