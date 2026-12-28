import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
        id: 'mcsa',
        image: mcsa,
        title: 'Microsoft Certified Solutions Associate (MCSA)',
        alt: 'Microsoft MCSA Windows Server 2016 Certificate',
        provider: 'MICROSOFT CERTIFICATION',
        issuer: 'Microsoft MCSA - Windows Server 2016',
        featured: true,
    },
    {
        id: 'oracle',
        image: oracle,
        title: 'Oracle Cloud Infrastructure 2023 Certified Foundations Associate',
        alt: 'Oracle Certified Foundations Associate Certificate',
        provider: 'ORACLE CERTIFICATION',
        issuer: 'Oracle University',
        featured: true,
    },
    {
        id: 'react',
        image: reactbasics,
        title: 'React Basics',
        alt: 'Meta React Basics Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate',
        featured: true,
    },
    {
        id: 'sql',
        image: sqlDatabase,
        title: 'Administering a SQL Database',
        alt: 'Microsoft Administering a SQL Database Certificate',
        provider: 'MICROSOFT LEARNING',
        issuer: 'Microsoft Learning Solutions',
        featured: true,
    },
    {
        id: 'windows-server',
        image: windowsServer,
        title: 'Installation, Storage and Compute with Windows Server 2016',
        alt: 'Microsoft Installation Storage and Compute with Windows Server 2016 Certificate',
        provider: 'MICROSOFT LEARNING',
        issuer: 'Microsoft Learning Solutions',
        featured: true,
    },
    {
        id: 'introduction',
        image: introduction,
        title: 'Introduction to Front-End Development',
        alt: 'Meta Introduction to Front-End Development Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate',
        featured: false,
    },
    {
        id: 'html-css',
        image: htmlcss,
        title: 'HTML and CSS in Depth',
        alt: 'Meta HTML and CSS in Depth Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate',
        featured: false,
    },
    {
        id: 'javascript',
        image: javascript,
        title: 'Programming with JavaScript',
        alt: 'Meta Programming with JavaScript Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate',
        featured: false,
    },
    {
        id: 'version-control',
        image: versioncontrol,
        title: 'Version Control',
        alt: 'Meta Version Control Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate',
        featured: false,
    },
    {
        id: 'ncrprs',
        image: ncrprs,
        title: 'National Cadaster and Real Property Registration System (NCRPRS)',
        alt: 'National Cadaster and Real Property Registration System Training Certificate',
        provider: 'PROFESSIONAL TRAINING',
        issuer: 'WSU / BUDC (UIDP)',
        featured: false,
    },
];

const Certificate = () => {
    const [showAll, setShowAll] = useState(false);
    const [selectedCertificate, setSelectedCertificate] = useState(null);

    const visibleCertificates = showAll
        ? certificates
        : certificates.filter((certificate) => certificate.featured);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSelectedCertificate(null);
            }
        };

        if (selectedCertificate) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [selectedCertificate]);

    return (
        <>
            <section className="certificate-showcase" id="certificates">
                <div className="certificate-light certificate-light-one" />
                <div className="certificate-light certificate-light-two" />

                <div className="certificate-container">

                    <motion.header
                        className="certificate-header"
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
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
                            <span>Professional Certificates &amp; Training</span>
                        </div>
                    </motion.header>

                    <motion.div className="certificate-grid" layout>
                        <AnimatePresence mode="popLayout">
                            {visibleCertificates.map((certificate, index) => (
                                <motion.article
                                    className="certificate-card"
                                    key={certificate.id}
                                    layout
                                    initial={{ opacity: 0, y: 25 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 15 }}
                                    transition={{
                                        duration: 0.4,
                                        delay: (index % 2) * 0.06,
                                    }}
                                >
                                    <div className="certificate-card-heading">
                                        <span className="certificate-number">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>

                                        <div className="certificate-title-wrap">
                                            <span className="certificate-course-label">
                                                {certificate.provider}
                                            </span>

                                            <h4>{certificate.title}</h4>
                                        </div>

                                        <span className="certificate-verified">
                                            ✓
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        className="certificate-preview"
                                        onClick={() =>
                                            setSelectedCertificate(certificate)
                                        }
                                        aria-label={`View ${certificate.title}`}
                                    >
                                        <img
                                            src={certificate.image}
                                            alt={certificate.alt}
                                            loading="lazy"
                                        />

                                        <span className="certificate-zoom">
                                            View Certificate <span>↗</span>
                                        </span>
                                    </button>

                                    <div className="certificate-card-footer">
                                        <span>{certificate.issuer}</span>
                                        <span className="certificate-accent">↗</span>
                                    </div>
                                </motion.article>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    <div className="certificate-actions">
                        <button
                            type="button"
                            className="certificate-toggle"
                            onClick={() => setShowAll((previous) => !previous)}
                            aria-expanded={showAll}
                        >
                            {showAll
                                ? 'Show Featured Certificates'
                                : 'View All Certificates'}

                            <span className={`toggle-arrow ${showAll ? 'rotated' : ''}`}>
                                ↓
                            </span>
                        </button>

                        <p className="certificate-results">
                            Showing {visibleCertificates.length} of {certificates.length} certificates
                        </p>
                    </div>

                    <motion.div
                        className="certificate-footer"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span />
                        <p>Continuous learning. Practical skills. Better solutions.</p>
                        <span />
                    </motion.div>

                </div>
            </section>

            <AnimatePresence>
                {selectedCertificate && (
                    <motion.div
                        className="certificate-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${selectedCertificate.title} preview`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCertificate(null)}
                    >
                        <motion.div
                            className="certificate-modal-content"
                            initial={{ opacity: 0, scale: 0.92, y: 15 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 10 }}
                            transition={{ duration: 0.25 }}
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button
                                type="button"
                                className="certificate-modal-close"
                                onClick={() => setSelectedCertificate(null)}
                                aria-label="Close certificate preview"
                            >
                                ×
                            </button>

                            <div className="certificate-modal-heading">
                                <span>{selectedCertificate.provider}</span>
                                <h3>{selectedCertificate.title}</h3>
                            </div>

                            <div className="certificate-modal-image">
                                <img
                                    src={selectedCertificate.image}
                                    alt={selectedCertificate.alt}
                                />
                            </div>

                            <div className="certificate-modal-footer">
                                <span>{selectedCertificate.issuer}</span>
                                <span className="modal-verified">✓ Certificate</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                .certificate-showcase {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    padding: 95px 5% 105px;
                    overflow: hidden;
                    background:
                        radial-gradient(ellipse at 50% -20%, rgba(13,108,192,.3), transparent 55%),
                        linear-gradient(115deg, #03152f 0%, #031b3b 52%, #062c60 100%);
                    color: #fff;
                    font-family: 'DM Sans', sans-serif;
                    border-top: 3px solid #168fd0;
                }

                .certificate-showcase *,
                .certificate-showcase *::before,
                .certificate-showcase *::after {
                    box-sizing: border-box;
                }

                .certificate-light {
                    position: absolute;
                    z-index: -1;
                    width: 390px;
                    height: 390px;
                    border-radius: 50%;
                    filter: blur(110px);
                    opacity: .17;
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
                    border: 1px solid rgba(32,185,232,.35);
                    background: rgba(0,18,42,.65);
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

                .certificate-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 22px;
                    align-items: stretch;
                }

                .certificate-card {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    min-width: 0;
                    padding: 21px;
                    border: 1px solid rgba(35,185,231,.16);
                    border-radius: 3px;
                    background: #00142d;
                    transition: border-color .3s ease, background .3s ease, box-shadow .3s ease;
                }

                .certificate-card:hover {
                    border-color: rgba(35,185,231,.65);
                    background: #041e3c;
                    box-shadow: 0 15px 35px rgba(0,0,0,.2);
                }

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
                    border: 1px solid rgba(32,185,232,.45);
                    background: rgba(32,185,232,.08);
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
                    border: 1px solid rgba(241,184,45,.6);
                    color: #f1b82d;
                    font-size: 13px;
                    font-weight: 800;
                }

                .certificate-preview {
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    aspect-ratio: 1.4 / 1;
                    padding: 0;
                    overflow: hidden;
                    border: 1px solid rgba(35,185,231,.25);
                    background: #fff;
                    cursor: zoom-in;
                    font: inherit;
                }

                .certificate-preview img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    transition: transform .5s ease;
                }

                .certificate-card:hover .certificate-preview img {
                    transform: scale(1.025);
                }

                .certificate-zoom {
                    position: absolute;
                    right: 10px;
                    bottom: 10px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 9px 12px;
                    background: rgba(3,21,47,.9);
                    border: 1px solid rgba(35,185,231,.5);
                    color: #fff;
                    font-size: 10px;
                    font-weight: 700;
                    opacity: 0;
                    transform: translateY(5px);
                    transition: .25s ease;
                }

                .certificate-preview:hover .certificate-zoom,
                .certificate-preview:focus-visible .certificate-zoom {
                    opacity: 1;
                    transform: translateY(0);
                }

                .certificate-zoom span {
                    color: #21b9e7;
                    font-size: 15px;
                }

                .certificate-preview:focus-visible {
                    outline: 2px solid #21b9e7;
                    outline-offset: 3px;
                }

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
                    color: #f1b82d;
                    font-size: 17px;
                }

                .certificate-actions {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin-top: 38px;
                    gap: 12px;
                }

                .certificate-toggle {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 15px;
                    min-width: 235px;
                    padding: 14px 22px;
                    border: 1px solid #20b9e7;
                    background: transparent;
                    color: #fff;
                    font-family: 'DM Sans', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: .3s ease;
                }

                .certificate-toggle:hover {
                    background: #20b9e7;
                    color: #03152f;
                    box-shadow: 0 8px 25px rgba(32,185,231,.2);
                }

                .toggle-arrow {
                    display: inline-block;
                    color: #21b9e7;
                    font-size: 17px;
                    transition: transform .3s ease;
                }

                .certificate-toggle:hover .toggle-arrow {
                    color: #03152f;
                }

                .toggle-arrow.rotated {
                    transform: rotate(180deg);
                }

                .certificate-results {
                    margin: 0;
                    color: #8da6c2;
                    font-size: 11px;
                }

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

                /* MODAL */

                .certificate-modal {
                    position: fixed;
                    inset: 0;
                    z-index: 99999;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 25px;
                    overflow-y: auto;
                    background: rgba(0,8,22,.94);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                }

                .certificate-modal-content {
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    width: 100%;
                    max-width: 1050px;
                    max-height: 94vh;
                    padding: 25px;
                    border: 1px solid rgba(35,185,231,.4);
                    background: #03152f;
                    box-shadow: 0 25px 80px rgba(0,0,0,.5);
                }

                .certificate-modal-close {
                    position: absolute;
                    top: 12px;
                    right: 15px;
                    z-index: 2;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 38px;
                    height: 38px;
                    border: 1px solid rgba(255,255,255,.2);
                    border-radius: 50%;
                    background: #092747;
                    color: #fff;
                    font-size: 27px;
                    line-height: 1;
                    cursor: pointer;
                    transition: .25s ease;
                }

                .certificate-modal-close:hover {
                    border-color: #21b9e7;
                    background: #21b9e7;
                    color: #03152f;
                    transform: rotate(90deg);
                }

                .certificate-modal-heading {
                    padding: 5px 45px 20px 0;
                }

                .certificate-modal-heading span {
                    display: block;
                    margin-bottom: 7px;
                    color: #21b9e7;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 1.5px;
                }

                .certificate-modal-heading h3 {
                    margin: 0;
                    color: #fff;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(16px, 2vw, 21px);
                    line-height: 1.5;
                }

                .certificate-modal-image {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    min-height: 0;
                    flex: 1;
                    overflow: auto;
                    background: #fff;
                    border: 1px solid rgba(35,185,231,.35);
                }

                .certificate-modal-image img {
                    display: block;
                    max-width: 100%;
                    max-height: 68vh;
                    width: auto;
                    height: auto;
                    object-fit: contain;
                }

                .certificate-modal-footer {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 15px;
                    padding-top: 15px;
                    color: #a9bdd4;
                    font-size: 11px;
                    font-weight: 600;
                }

                .modal-verified {
                    color: #f1b82d;
                    white-space: nowrap;
                }

                /* TABLET */

                @media (max-width: 850px) {
                    .certificate-showcase {
                        padding: 80px 4% 90px;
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
                        padding: 70px 16px 75px;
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

                    .certificate-zoom {
                        opacity: 1;
                        transform: translateY(0);
                    }

                    .certificate-actions {
                        margin-top: 30px;
                    }

                    .certificate-toggle {
                        width: 100%;
                        max-width: 300px;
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
                        padding: 12px;
                    }

                    .certificate-modal-content {
                        max-height: 96vh;
                        padding: 15px;
                    }

                    .certificate-modal-close {
                        top: 8px;
                        right: 8px;
                        width: 34px;
                        height: 34px;
                    }

                    .certificate-modal-heading {
                        padding-right: 35px;
                    }

                    .certificate-modal-image img {
                        max-height: 70vh;
                        max-width: 100%;
                    }

                    .certificate-modal-footer {
                        font-size: 9px;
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

                    .certificate-modal-content {
                        padding: 12px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .certificate-showcase *,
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
