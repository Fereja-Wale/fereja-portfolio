
import React from 'react';
import './css/Skills.css';

const skillsList = [
    // Frontend Development
    'React',
    'TypeScript',
    'Next.js',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Tailwind CSS',

    // Backend Development
    'Node.js',
    'Python',
    'Java',
    'REST APIs',
    'Firebase',

    // Databases
    'PostgreSQL',
    'MySQL',
    'SQL Server',
    'Database Administration',

    // Systems Administration
    'Windows Server',
    'Linux',
    'Networking',
    'Server Administration',

    // DevOps & Tools
    'Docker',
    'CI/CD',
    'Git',
    'GitHub',
    'Application Deployment',

    // Integration
    'API Integration',
    'AI Integration',
];

export const Skills = () => {
    return (
        <div className='section-box'>
            <h3 className='section-heading'>My Skills</h3>

            <h2 className='tagline'>
                Technologies I Work
                <span className='color'> With</span>
            </h2>

            <div className='circular-progress-box'>
                {skillsList.map((skill) => (
                    <div className='diamond' key={skill}>
                        <p
                            className='diamond-text'
                            style={{
                                textAlign: 'center',
                                margin: 0
                            }}
                        >
                            {skill}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};
