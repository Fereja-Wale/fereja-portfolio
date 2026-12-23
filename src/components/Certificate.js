
import React from 'react';

import introduction from '../images/introduction.png';
import htmlcss from '../images/htmlcss.png';
import javascript from '../images/javascript.png';
import versioncontrol from '../images/versioncontrol.png';
import reactbasics from '../images/reactbasics.png';

const certificates = [
    {
        image: introduction,
        title: 'Introduction to Front-End Development',
        alt: 'Meta Introduction to Front-End Development Certificate'
    },
    {
        image: htmlcss,
        title: 'HTML and CSS in Depth',
        alt: 'Meta HTML and CSS in Depth Certificate'
    },
    {
        image: javascript,
        title: 'Programming with JavaScript',
        alt: 'Meta Programming with JavaScript Certificate'
    },
    {
        image: versioncontrol,
        title: 'Version Control',
        alt: 'Meta Version Control Certificate'
    },
    {
        image: reactbasics,
        title: 'React Basics',
        alt: 'Meta React Basics Certificate'
    }
];

export const Certificate = () => {
    return (
        <section className="section-box certificate-section">

            <div className="certificate-header">
                <span className="certificate-eyebrow">
                    PROFESSIONAL DEVELOPMENT
                </span>

                <h3 className="section-heading">
                    Certificates
                </h3>

                <h2 className="tagline">
                    Meta Front-End Developer
                    <span className="color"> Professional Certificate</span>
                </h2>

                <p className="certificate-description">
                    Professional training and certifications in modern
                    front-end development, including HTML, CSS, JavaScript,
                    React, and version control.
                </p>
            </div>

            <div className="certificate-grid">
                {certificates.map((certificate, index) => (
                    <article className="certificate-card" key={certificate.title}>
                        <div className="certificate-card-header">
                            <span className="certificate-number">
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            <h4>{certificate.title}</h4>
                        </div>

                        <div className="certificate-image">
                            <img
                                src={certificate.image}
                                alt={certificate.alt}
                                loading="lazy"
                            />
                        </div>
                    </article>
                ))}
            </div>

        </section>
    );
};
