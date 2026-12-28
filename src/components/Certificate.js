
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import introduction from '../images/introduction.png';
import htmlcss from '../images/htmlcss.png';
import javascript from '../images/javascript.png';
import versioncontrol from '../images/versioncontrol.png';
import reactbasics from '../images/reactbasics.png';

import mcsa from '../images/MCSA.png';
import oracle from '../images/Oracle Foundations Associate.png';
import ncrprs from '../images/NCRPRS Training.png';
import sqlDatabase from '../images/Administering a SQL Database.png';
import windowsServer from '../images/Windows Server 2016.png';

const certificates = [
    {
        image: introduction,
        title: 'Introduction to Front-End Development',
        alt: 'Meta Introduction to Front-End Development Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate'
    },
    {
        image: htmlcss,
        title: 'HTML and CSS in Depth',
        alt: 'Meta HTML and CSS in Depth Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate'
    },
    {
        image: javascript,
        title: 'Programming with JavaScript',
        alt: 'Meta Programming with JavaScript Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate'
    },
    {
        image: versioncontrol,
        title: 'Version Control',
        alt: 'Meta Version Control Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate'
    },
    {
        image: reactbasics,
        title: 'React Basics',
        alt: 'Meta React Basics Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate'
    },
    {
        image: mcsa,
        title: 'Microsoft Certified Solutions Associate (MCSA)',
        alt: 'Microsoft MCSA Windows Server 2016 Certificate',
        provider: 'MICROSOFT CERTIFICATION',
        issuer: 'Microsoft MCSA - Windows Server 2016'
    },
    {
        image: oracle,
        title: 'Oracle Cloud Infrastructure 2023 Certified Foundations Associate',
        alt: 'Oracle Certified Foundations Associate Certificate',
        provider: 'ORACLE CERTIFICATION',
        issuer: 'Oracle University'
    },
    {
        image: ncrprs,
        title: 'National Cadaster and Real Property Registration System (NCRPRS)',
        alt: 'National Cadaster and Real Property Registration System Training Certificate',
        provider: 'PROFESSIONAL TRAINING',
        issuer: 'WSU / BUDC (UIDP)'
    },
    {
        image: sqlDatabase,
        title: 'Administering a SQL Database',
        alt: 'Microsoft Administering a SQL Database Certificate',
        provider: 'MICROSOFT LEARNING',
        issuer: 'Microsoft Learning Solutions'
    },
    {
        image: windowsServer,
        title: 'Installation, Storage and Compute with Windows Server 2016',
        alt: 'Microsoft Installation Storage and Compute with Windows Server 2016 Certificate',
        provider: 'MICROSOFT LEARNING',
        issuer: 'Microsoft Learning Solutions'
    }
];

export const Certificate = () => {
    const [selectedCertificate, setSelectedCertificate] = useState(null);

    // Close preview using Escape and prevent background scrolling.
    useEffect(() => {
        if (!selectedCertificate) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSelectedCertificate(null);
            }
        };

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedCertificate]);

    const openCertificate = (certificate) => {
        setSelectedCertificate(certificate);
    };

    const closeCertificate = () => {
        setSelectedCertificate(null);
    };

    return (
        <>
            <section className="certificate-showcase" id="certificates">

                <div className="certificate-light certificate-light-one" />
                <div className="certificate-light certificate-light-two" />

                <div className="certificate-container">

                    {/* BACK TO HOME */}

                    <Link to="/" className="certificate-back">
                        <span aria-hidden="true">&#8592;</span>
                        <span>Back to Home</span>
                    </Link>

                    {/* SECTION HEADER */}

                    <motion.header
                        className="certificate-header"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="certificate-heading-small">
                            Professional Development
                        </span>

                        <h2>
                            My <span>Certificates</span>
                        </h2>

                        <h3>
                            Professional Certifications &amp; Technical Training
                        </h3>

                        <p>
                            A collection of professional certifications and
                            technical training in software development,
                            databases, cloud infrastructure, and systems
                            administration.
                        </p>

                        <div className="certificate-count">
                            <span className="count-number">
                                {String(certificates.length).padStart(2, '0')}
                            </span>

                            <span>
                                Professional Certificates &amp; Training
                            </span>
                        </div>

                        <p className="certificate-instruction">
                            Select any certificate to view it in full size.
                        </p>
                    </motion.header>

                    {/* CERTIFICATE GRID */}

                    <div className="certificate-grid">

                        {certificates.map((certificate, index) => (
                            <motion.button
                                type="button"
                                className="certificate-card"
                                key={certificate.title}
                                onClick={() => openCertificate(certificate)}
                                aria-label={`View ${certificate.title} certificate`}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.5,
                                    delay: (index % 2) * 0.08
                                }}
                                whileHover={{ y: -5 }}
                                whileTap={{ scale: 0.985 }}
                            >

                                <div className="certificate-card-heading">

                                    <span className="certificate-number">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>

                                    <div className="certificate-title-wrap">

                                        <span className="certificate-course-label">
                                            {certificate.provider}
                                        </span>

                                        <h4>
                                            {certificate.title}
                                        </h4>

                                    </div>

                                    <span className="certificate-verified">
                                        &#10003;
                                    </span>

                                </div>

                                <div className="certificate-preview">
                                    <img
                                        src={certificate.image}
                                        alt={certificate.alt}
                                        loading="lazy"
                                    />
                                </div>

                                <div className="certificate-card-footer">

                                    <span>
                                        {certificate.issuer}
                                    </span>

                                    <span className="certificate-accent">
                                        View &#8599;
                                    </span>

                                </div>

                            </motion.button>
                        ))}

                    </div>

                    {/* BOTTOM MESSAGE */}

                    <motion.div
                        className="certificate-footer"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.7 }}
                    >
                        <span />

                        <p>
                            Continuous learning. Practical skills. Better solutions.
                        </p>

                        <span />
                    </motion.div>

                </div>
            </section>

            {/* FULL-SCREEN CERTIFICATE PREVIEW */}

            <AnimatePresence>
                {selectedCertificate && (
                    <motion.div
                        className="certificate-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label={selectedCertificate.title}
                        onClick={closeCertificate}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >

                        <motion.div
                            className="certificate-modal-content"
                            onClick={(event) => event.stopPropagation()}
                            initial={{ opacity: 0, scale: 0.94, y: 15 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 15 }}
                            transition={{ duration: 0.25 }}
                        >

                            <div className="certificate-modal-header">

                                <div>
                                    <span>Certificate Preview</span>
                                    <h3>{selectedCertificate.title}</h3>
                                </div>

                                <button
                                    type="button"
                                    className="certificate-modal-close"
                                    onClick={closeCertificate}
                                    aria-label="Close certificate preview"
                                >
                                    &#10005;
                                </button>

                            </div>

                            <div className="certificate-modal-image">
                                <img
                                    src={selectedCertificate.image}
                                    alt={selectedCertificate.alt}
                                />
                            </div>

                            <div className="certificate-modal-footer">
                                <span>{selectedCertificate.issuer}</span>

                                <button
                                    type="button"
                                    onClick={closeCertificate}
                                >
                                    Close Preview
                                </button>
                            </div>

                        </motion.div>

                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`

                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                /* MAIN SECTION */

                .certificate-showcase {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    min-height: 100vh;
                    padding: 35px 5% 90px;
                    overflow: hidden;
                    background:
                        radial-gradient(
                            ellipse at 50% -20%,
                            rgba(13, 108, 192, 0.3),
                            transparent 55%
                        ),
                        linear-gradient(
                            115deg,
                            #03152f 0%,
                            #031b3b 52%,
                            #062c60 100%
                        );
                    color: #fff;
                    font-family: 'DM Sans', sans-serif;
                    border-top: 3px solid #168fd0;
                }

                .certificate-showcase *,
                .certificate-showcase *::before,
                .certificate-showcase *::after {
                    box-sizing: border-box;
                }

                /* BACKGROUND LIGHTS */

                .certificate-light {
                    position: absolute;
                    z-index: -1;
                    width: 390px;
                    height: 390px;
                    border-radius: 50%;
                    filter: blur(110px);
                    opacity: 0.17;
                    pointer-events: none;
                }

                .certificate-light-one {
                    top: 5%;
                    left: -220px;
                    background: #00bce9;
                }

                .certificate-light-two {
                    right: -220px;
                    bottom: 5%;
                    background: #1769db;
                }

                .certificate-container {
                    position: relative;
                    width: 100%;
                    max-width: 1200px;
                    margin: 0 auto;
                }

                /* BACK BUTTON */

                .certificate-back {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 35px;
                    padding: 11px 17px;
                    border: 1px solid rgba(35, 185, 231, 0.35);
                    background: rgba(0, 20, 45, 0.75);
                    color: #dceeff;
                    text-decoration: none;
                    font-size: 13px;
                    font-weight: 600;
                    transition: all 0.25s ease;
                }

                .certificate-back span:first-child {
                    color: #22bce9;
                    font-size: 20px;
                }

                .certificate-back:hover {
                    color: #22bce9;
                    border-color: #22bce9;
                    transform: translateX(-3px);
                }

                /* HEADER */

                .certificate-header {
                    max-width: 780px;
                    margin: 0 auto 55px;
                    text-align: center;
                }

                .certificate-heading-small {
                    display: block;
                    margin-bottom: 14px;
                    color: #23bce8;
                    font-size: 16px;
                    font-weight: 600;
                }

                .certificate-header h2 {
                    margin: 0 0 18px;
                    color: #fff;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(38px, 5vw, 55px);
                    font-weight: 800;
                    letter-spacing: -2px;
                }

                .certificate-header h2 span {
                    color: #21b9e7;
                }

                .certificate-header h3 {
                    margin: 0 auto 14px;
                    color: #f1b82d;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(18px, 2.5vw, 25px);
                    font-weight: 700;
                    line-height: 1.5;
                }

                .certificate-header p {
                    max-width: 650px;
                    margin: 0 auto;
                    color: #bdcce0;
                    font-size: 14px;
                    line-height: 1.9;
                }

                .certificate-count {
                    display: inline-flex;
                    align-items: center;
                    gap: 12px;
                    margin-top: 25px;
                    padding: 11px 17px;
                    border: 1px solid rgba(32, 185, 232, 0.35);
                    background: rgba(0, 18, 42, 0.65);
                    color: #d6e3f2;
                    font-size: 12px;
                    font-weight: 600;
                }

                .count-number {
                    color: #f1b82d;
                    font-family: 'Manrope', sans-serif;
                    font-size: 21px;
                    font-weight: 800;
                }

                .certificate-header .certificate-instruction {
                    margin-top: 15px;
                    color: #7fa6c9;
                    font-size: 12px;
                }

                /* GRID */

                .certificate-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 22px;
                    align-items: stretch;
                }

                /* CERTIFICATE CARD */

                .certificate-card {
                    display: flex;
                    flex-direction: column;
                    width: 100%;
                    min-width: 0;
                    height: 100%;
                    padding: 21px;
                    border: 1px solid rgba(35, 185, 231, 0.16);
                    border-radius: 3px;
                    background: #00142d;
                    color: inherit;
                    text-align: left;
                    font-family: inherit;
                    cursor: pointer;
                    appearance: none;
                    -webkit-appearance: none;
                    transition:
                        border-color 0.3s ease,
                        background 0.3s ease,
                        box-shadow 0.3s ease;
                }

                .certificate-card:hover,
                .certificate-card:focus-visible {
                    border-color: rgba(35, 185, 231, 0.75);
                    background: #041e3c;
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
                    outline: none;
                }

                .certificate-card:focus-visible {
                    outline: 2px solid #22bce9;
                    outline-offset: 4px;
                }

                /* CARD HEADING */

                .certificate-card-heading {
                    display: flex;
                    align-items: center;
                    gap: 13px;
                    min-height: 55px;
                    margin-bottom: 17px;
                }

                .certificate-number {
                    display: flex;
                    flex: 0 0 42px;
                    align-items: center;
                    justify-content: center;
                    width: 42px;
                    height: 42px;
                    border: 1px solid rgba(32, 185, 232, 0.45);
                    background: rgba(32, 185, 232, 0.08);
                    color: #22bce9;
                    font-family: 'Manrope', sans-serif;
                    font-size: 13px;
                    font-weight: 800;
                }

                .certificate-title-wrap {
                    flex: 1;
                    min-width: 0;
                }

                .certificate-course-label {
                    display: block;
                    margin-bottom: 5px;
                    color: #22bce9;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 1.5px;
                }

                .certificate-title-wrap h4 {
                    margin: 0;
                    color: #fff;
                    font-family: 'Manrope', sans-serif;
                    font-size: 15px;
                    font-weight: 700;
                    line-height: 1.5;
                }

                .certificate-verified {
                    display: flex;
                    flex: 0 0 25px;
                    align-items: center;
                    justify-content: center;
                    width: 25px;
                    height: 25px;
                    border: 1px solid rgba(241, 184, 45, 0.6);
                    color: #f1b82d;
                    font-size: 13px;
                    font-weight: 800;
                }

                /* IMAGE PREVIEW */

                .certificate-preview {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    aspect-ratio: 1.4 / 1;
                    overflow: hidden;
                    border: 1px solid rgba(35, 185, 231, 0.25);
                    background: #fff;
                }

                .certificate-preview img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    transition: transform 0.4s ease;
                }

                .certificate-card:hover .certificate-preview img {
                    transform: scale(1.025);
                }

                /* CARD FOOTER */

                .certificate-card-footer {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 10px;
                    margin-top: auto;
                    padding-top: 15px;
                    color: #9fb3cb;
                    font-size: 11px;
                    font-weight: 600;
                }

                .certificate-accent {
                    flex-shrink: 0;
                    color: #f1b82d;
                    font-size: 12px;
                }

                /* BOTTOM MESSAGE */

                .certificate-footer {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 18px;
                    margin-top: 48px;
                }

                .certificate-footer span {
                    width: 45px;
                    height: 1px;
                    background: #20b9e7;
                }

                .certificate-footer p {
                    margin: 0;
                    color: #c4d3e5;
                    font-size: 12px;
                    font-weight: 600;
                    text-align: center;
                }

                /* FULL-SCREEN MODAL */

                .certificate-modal {
                    position: fixed;
                    inset: 0;
                    z-index: 99999;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 25px;
                    overflow-y: auto;
                    background: rgba(0, 8, 22, 0.94);
                    backdrop-filter: blur(10px);
                    -webkit-backdrop-filter: blur(10px);
                }

                .certificate-modal-content {
                    display: flex;
                    flex-direction: column;
                    width: 100%;
                    max-width: 1100px;
                    max-height: 94vh;
                    overflow: hidden;
                    border: 1px solid rgba(35, 185, 231, 0.5);
                    background: #03152f;
                    box-shadow: 0 25px 80px rgba(0, 0, 0, 0.5);
                }

                .certificate-modal-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 20px;
                    padding: 17px 22px;
                    border-bottom: 1px solid rgba(35, 185, 231, 0.2);
                    background: #00142d;
                }

                .certificate-modal-header span {
                    display: block;
                    margin-bottom: 5px;
                    color: #22bce9;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 1.5px;
                    text-transform: uppercase;
                }

                .certificate-modal-header h3 {
                    margin: 0;
                    color: #fff;
                    font-size: 15px;
                    font-weight: 700;
                    line-height: 1.5;
                }

                .certificate-modal-close {
                    display: flex;
                    flex: 0 0 40px;
                    align-items: center;
                    justify-content: center;
                    width: 40px;
                    height: 40px;
                    border: 1px solid rgba(241, 184, 45, 0.5);
                    border-radius: 50%;
                    background: transparent;
                    color: #f1b82d;
                    font-size: 18px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .certificate-modal-close:hover {
                    background: #f1b82d;
                    color: #03152f;
                }

                .certificate-modal-image {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-height: 0;
                    padding: 15px;
                    overflow: auto;
                    background: #e9edf3;
                }

                .certificate-modal-image img {
                    display: block;
                    width: 100%;
                    height: auto;
                    max-width: 100%;
                    max-height: calc(94vh - 145px);
                    object-fit: contain;
                }

                .certificate-modal-footer {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 15px;
                    padding: 13px 20px;
                    border-top: 1px solid rgba(35, 185, 231, 0.2);
                    background: #00142d;
                }

                .certificate-modal-footer span {
                    color: #a8bdd4;
                    font-size: 11px;
                }

                .certificate-modal-footer button {
                    padding: 9px 17px;
                    border: 1px solid #20b9e7;
                    background: transparent;
                    color: #20b9e7;
                    font-size: 12px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .certificate-modal-footer button:hover {
                    background: #20b9e7;
                    color: #03152f;
                }

                /* TABLET */

                @media (max-width: 850px) {
                    .certificate-showcase {
                        padding: 30px 4% 80px;
                    }

                    .certificate-grid {
                        gap: 17px;
                    }

                    .certificate-card {
                        padding: 16px;
                    }
                }

                /* MOBILE */

                @media (max-width: 620px) {
                    .certificate-showcase {
                        padding: 22px 16px 65px;
                    }

                    .certificate-back {
                        margin-bottom: 30px;
                    }

                    .certificate-header {
                        margin-bottom: 35px;
                    }

                    .certificate-header h2 {
                        font-size: 42px;
                    }

                    .certificate-header h3 {
                        font-size: 19px;
                    }

                    .certificate-header p {
                        font-size: 12px;
                    }

                    .certificate-grid {
                        grid-template-columns: 1fr;
                        gap: 18px;
                    }

                    .certificate-card {
                        padding: 16px;
                    }

                    .certificate-title-wrap h4 {
                        font-size: 15px;
                    }

                    .certificate-footer {
                        gap: 10px;
                        margin-top: 35px;
                    }

                    .certificate-footer span {
                        width: 23px;
                    }

                    .certificate-footer p {
                        font-size: 10px;
                    }

                    .certificate-modal {
                        align-items: center;
                        padding: 10px;
                    }

                    .certificate-modal-content {
                        max-height: 96vh;
                    }

                    .certificate-modal-header {
                        padding: 12px;
                    }

                    .certificate-modal-header h3 {
                        font-size: 12px;
                    }

                    .certificate-modal-close {
                        flex-basis: 36px;
                        width: 36px;
                        height: 36px;
                    }

                    .certificate-modal-image {
                        padding: 8px;
                    }

                    .certificate-modal-image img {
                        max-height: calc(96vh - 140px);
                    }

                    .certificate-modal-footer {
                        padding: 10px 12px;
                    }
                }

                @media (max-width: 380px) {
                    .certificate-showcase {
                        padding-right: 12px;
                        padding-left: 12px;
                    }

                    .certificate-header h2 {
                        font-size: 36px;
                    }

                    .certificate-card {
                        padding: 12px;
                    }

                    .certificate-title-wrap h4 {
                        font-size: 13px;
                    }

                    .certificate-modal-footer span {
                        font-size: 9px;
                    }
                }

                /* REDUCED MOTION */

                @media (prefers-reduced-motion: reduce) {
                    .certificate-showcase *,
                    .certificate-modal *,
                    .certificate-showcase *::before,
                    .certificate-showcase *::after {
                        animation: none !important;
                        transition: none !important;
                    }
                }

            `}</style>
        </>
    );
};

export default Certificate;
