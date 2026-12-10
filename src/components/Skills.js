import React from 'react';
import './css/Skills.css';

const skillsList = [
    'React',
    'TypeScript',
    'Next.js',
    'JavaScript',
    'Node.js',
    'Python',
    'Java',
    'PostgreSQL',
    'Firebase',
    'REST APIs',
    'Tailwind CSS',
    'Git',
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
                            style={{ textAlign: 'center', margin: 0 }}
                        >
                            {skill}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};
