import React from 'react';
import { motion } from 'framer-motion';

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

const Certificate = () => {
    return (
        <>
            <section className="certificate-showcase" id="certificates">

                <div className="certificate-light certificate-light-one" />
                <div className="certificate-light certificate-light-two" />

                <div className="certificate-container">

                    {/* SECTION HEADER */}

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

                            <span>
                                Professional Certificates &amp; Training
                            </span>
                        </div>
                    </motion.header>

                    {/* CERTIFICATE GRID */}

                    <div className="certificate-grid">

                        {certificates.map((certificate, index) => (
                            <motion.article
                                className="certificate-card"
                                key={certificate.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.12 }}
                                transition={{
                                    duration: 0.55,
                                    delay: (index % 2) * 0.12
                                }}
                                whileHover={{ y: -5 }}
                            >

                                {/* CARD HEADING */}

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
                                        ✓
                                    </span>

                                </div>

                                {/* CERTIFICATE IMAGE */}

                                <div className="certificate-preview">
                                    <img
                                        src={certificate.image}
                                        alt={certificate.alt}
                                        loading="lazy"
                                    />
                                </div>

                                {/* CARD FOOTER */}

                                <div className="certificate-card-footer">

                                    <span>
                                        {certificate.issuer}
                                    </span>

                                    <span className="certificate-accent">
                                        ↗
                                    </span>

                                </div>

                            </motion.article>
                        ))}

                    </div>

                    {/* BOTTOM MESSAGE */}

                    <motion.div
                        className="certificate-footer"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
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

            <style>{`

                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                /* =================================
                   MAIN SECTION
                ================================= */

                .certificate-showcase {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    padding: 95px 5% 105px;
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

                /* =================================
                   SECTION HEADER
                ================================= */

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

                /* CERTIFICATE COUNT */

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

                /* =================================
                   CERTIFICATE GRID
                ================================= */

                .certificate-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 22px;
                    align-items: stretch;
                }

                /* =================================
                   EQUAL HEIGHT CARDS
                ================================= */

                .certificate-card {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    min-width: 0;
                    padding: 21px;

                    border: 1px solid rgba(35, 185, 231, 0.16);
                    border-radius: 3px;
                    background: #00142d;

                    transition:
                        border-color 0.3s ease,
                        background 0.3s ease,
                        box-shadow 0.3s ease;
                }

                .certificate-card:hover {
                    border-color: rgba(35, 185, 231, 0.65);
                    background: #041e3c;
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
                }

                /* =================================
                   CARD HEADING
                ================================= */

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

                /* =================================
                   EQUAL IMAGE AREAS
                ================================= */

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
                    transition: transform 0.5s ease;
                }

                .certificate-card:hover .certificate-preview img {
                    transform: scale(1.025);
                }

                /* =================================
                   CARD FOOTER
                ================================= */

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

                /* =================================
                   BOTTOM MESSAGE
                ================================= */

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

                /* =================================
                   TABLET
                ================================= */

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

                /* =================================
                   MOBILE
                ================================= */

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
                }

                /* =================================
                   ACCESSIBILITY
                ================================= */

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

/* SUPPORT BOTH NAMED AND DEFAULT IMPORTS */
export { Certificate };
export default Certificate;
