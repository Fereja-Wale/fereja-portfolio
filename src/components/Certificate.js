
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
        <>
            <style>{`
                .certificate-section {
                    width: 100%;
                    max-width: 100%;
                    padding: 75px 20px 85px;
                    box-sizing: border-box;
                    overflow: hidden;
                    background: #06152e;
                }

                .certificate-header {
                    width: min(760px, 100%);
                    margin: 0 auto 45px;
                    text-align: center;
                }

                .certificate-eyebrow {
                    display: inline-block;
                    margin-bottom: 15px;
                    color: #38c7f4;
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 2.5px;
                }

                .certificate-header .section-heading {
                    margin: 0 0 15px;
                    color: #f1f5f9;
                    font-size: 34px;
                    font-weight: 800;
                }

                .certificate-header .tagline {
                    margin: 0;
                    color: #f1f5f9;
                    font-size: clamp(22px, 3vw, 30px);
                    font-weight: 800;
                    line-height: 1.4;
                }

                .certificate-header .color {
                    color: #38c7f4;
                }

                .certificate-description {
                    max-width: 650px;
                    margin: 18px auto 0;
                    color: #94a3b8;
                    font-family: 'Roboto', sans-serif;
                    font-size: 15px;
                    line-height: 1.8;
                }

                .certificate-grid {
                    width: min(1050px, 100%);
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 25px;
                }

                .certificate-card {
                    min-width: 0;
                    padding: 20px;
                    border: 1px solid rgba(56, 199, 244, 0.15);
                    border-radius: 16px;
                    background: linear-gradient(
                        145deg,
                        rgba(17, 39, 62, 0.97),
                        rgba(7, 22, 40, 0.99)
                    );
                    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
                    transition: transform 0.3s ease, border-color 0.3s ease;
                }

                .certificate-card:hover {
                    transform: translateY(-5px);
                    border-color: rgba(56, 199, 244, 0.45);
                }

                .certificate-card-header {
                    display: flex;
                    align-items: center;
                    gap: 13px;
                    margin-bottom: 18px;
                }

                .certificate-number {
                    width: 38px;
                    height: 38px;
                    flex: 0 0 38px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 1px solid rgba(56, 199, 244, 0.25);
                    border-radius: 10px;
                    background: rgba(29, 174, 222, 0.1);
                    color: #38c7f4;
                    font-size: 12px;
                    font-weight: 800;
                }

                .certificate-card-header h4 {
                    margin: 0;
                    color: #e2e8f0;
                    font-family: 'Raleway', sans-serif;
                    font-size: 16px;
                    font-weight: 700;
                    line-height: 1.5;
                }

                .certificate-image {
                    width: 100%;
                    overflow: hidden;
                    border-radius: 9px;
                    background: #ffffff;
                    border: 1px solid rgba(148, 163, 184, 0.2);
                }

                .certificate-image img {
                    display: block;
                    width: 100%;
                    max-width: 100%;
                    height: auto;
                    object-fit: contain;
                }

                /* Tablet */
                @media (max-width: 800px) {
                    .certificate-section {
                        padding: 60px 18px 70px;
                    }

                    .certificate-grid {
                        gap: 18px;
                    }

                    .certificate-card {
                        padding: 16px;
                    }
                }

                /* Mobile */
                @media (max-width: 600px) {
                    .certificate-section {
                        padding: 45px 16px 55px;
                    }

                    .certificate-header {
                        margin-bottom: 30px;
                    }

                    .certificate-header .section-heading {
                        font-size: 29px;
                    }

                    .certificate-description {
                        font-size: 14px;
                    }

                    .certificate-grid {
                        grid-template-columns: minmax(0, 1fr);
                        gap: 20px;
                    }

                    .certificate-card {
                        padding: 16px;
                        border-radius: 13px;
                    }

                    .certificate-card-header h4 {
                        font-size: 15px;
                    }
                }

                /* Small phones */
                @media (max-width: 380px) {
                    .certificate-section {
                        padding-right: 12px;
                        padding-left: 12px;
                    }

                    .certificate-card {
                        padding: 12px;
                    }

                    .certificate-eyebrow {
                        font-size: 10px;
                        letter-spacing: 1.8px;
                    }
                }

                /* Reduced motion */
                @media (prefers-reduced-motion: reduce) {
                    .certificate-card {
                        transition: none;
                    }

                    .certificate-card:hover {
                        transform: none;
                    }
                }
            `}</style>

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
                        <article
                            className="certificate-card"
                            key={certificate.title}
                        >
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
        </>
    );
};
